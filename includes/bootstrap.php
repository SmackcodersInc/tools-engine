<?php

namespace Smackcoders\TOOLSENGINE;

if (!defined('ABSPATH')) {
    exit;
}

include_once ABSPATH . 'wp-admin/includes/plugin.php';

// Load core files
require_once TOOLS_ENGINE_PATH . 'plugin.php';
require_once TOOLS_ENGINE_PATH . 'src/php/modules/theme/smack-theme-functions.php';
require_once TOOLS_ENGINE_PATH . 'src/php/modules/theme/SmackThemeCode.php';

//Load Interface
require_once TOOLS_ENGINE_PATH . 'src/php/Interfaces/FieldRendererInterface.php';

// Load helpers
$folders = [
    'src/php/helpers/'
];
foreach ($folders as $folder) {
    foreach (glob(TOOLS_ENGINE_PATH . $folder . '*.php') as $file) {
        require_once $file;
    }
}
foreach ($folders as $folder) {
    foreach (glob(TOOLS_ENGINE_PATH . $folder . '*.php') as $file) {
        require_once $file;
    }
}
// Load languages
$folders = [
    'src/php/languages/'
];
// Auto-load all relevant PHP files from key module directories
$folders = [
    'src/php/modules/',
    'src/php/modules/groups/',
    'src/php/modules/views/',
    'src/php/modules/theme/',
    'src/php/modules/fields/basicFields/',
    'src/php/modules/fields/optionsFields/',
    'src/php/modules/fields/advancedFields/',
    'src/php/modules/fields/layoutFields/',
    'src/php/modules/fields/relationshipFields/'
];

foreach ($folders as $folder) {
    foreach (glob(TOOLS_ENGINE_PATH . $folder . '*.php') as $file) {
        require_once $file;
    }
}

// Hook plugin lifecycle
add_action('plugins_loaded', __NAMESPACE__ . '\pluginInit');
add_action('admin_enqueue_scripts', __NAMESPACE__ . '\load_wp_media_files');
add_action('enqueue_block_editor_assets', __NAMESPACE__ . '\ToolsEngineBlock');
add_filter('page_row_actions', __NAMESPACE__ . '\remove_row_actions', 10, 2);
add_action('wp_ajax_smack_duplicate', __NAMESPACE__ . '\smack_duplicate');
add_shortcode('toolsengine', __NAMESPACE__ . '\smack_field_shortcode_function');
add_action('rest_api_init', function () {
    register_rest_route('tools-engine/fields', '/mydata', [
        'method' => 'GET',
        'callback' => __NAMESPACE__ . '\SelectBoxValues',
        'permission_callback' => '__return_true'
    ]);
});

function pluginInit()
{
    Plugin::getInstance();
    Admin::getInstance();
    FieldType::getInstance();
    LocationRule::getInstance();
    FieldGroup::getInstance();
    UltimateHelper::getInstance();
    UltimateFields::getInstance();
    PostView::getInstance();
    SmackThemeCode::getInstance();
}

function load_wp_media_files()
{
    wp_enqueue_media();
}

function ToolsEngineBlock()
{
    $block_url = plugins_url('app/blocks/', TOOLS_ENGINE_PATH . 'tools-engine.php');
    wp_enqueue_script('tools-engine-block', $block_url . 'tools-engine-block.js', ['wp-blocks', 'wp-components', 'wp-element', 'wp-i18n', 'wp-editor'], true);
}

function SelectBoxValues()
{
    global $wpdb;
    $response = $wpdb->get_results("SELECT * FROM {$wpdb->prefix}posts WHERE (post_type = 'tools-engine' OR post_type = 'smack-field') AND post_title <> 'Auto Draft'");

    foreach ($response as $res) {
        $res->post_content = unserialize($res->post_content);
    }

    return rest_ensure_response($response);
}

function smack_field_shortcode_function($atts)
{
    extract(shortcode_atts([
        'field'        => '',
        'post_id'      => false,
        'format_value' => true,
    ], $atts));

    global $post;
    $theme_obj = TEFunctions::getInstance();
    $value = $theme_obj->returnFieldValues($post->ID, $field, 'string', 'basic');
    return $value;
}

function smack_duplicate()
{
    check_ajax_referer('smack-tools-engine-key', 'securekey');
    global $wpdb;
    $post_id = intval($_POST['postId']);

    $parent = $wpdb->get_row("SELECT * FROM {$wpdb->prefix}posts WHERE ID = $post_id AND post_type = 'tools-engine'", ARRAY_A);
    if (!$parent) return;

    $new_post = wp_insert_post(wp_slash([
        'post_status'    => $parent['post_status'],
        'post_type'      => 'tools-engine',
        'post_title'     => $parent['post_title'] . ' (copy)',
        'post_name'      => $parent['post_name'] . '-copy',
        'post_excerpt'   => $parent['post_excerpt'] . '-copy',
        'post_content'   => $parent['post_content'],
        'menu_order'     => $parent['menu_order'],
        'comment_status' => 'closed',
        'ping_status'    => 'closed',
    ]));

    $children = $wpdb->get_results("SELECT * FROM {$wpdb->prefix}posts WHERE post_type = 'smack-field' AND post_parent = $post_id", ARRAY_A);
    foreach ($children as $child) {
        wp_insert_post(wp_slash([
            'post_status'  => 'publish',
            'post_type'    => 'smack-field',
            'post_title'   => $child['post_title'],
            'post_name'    => $child['post_name'],
            'post_excerpt' => $child['post_excerpt'],
            'post_content' => $child['post_content'],
            'post_parent'  => $new_post,
            'menu_order'   => $child['menu_order'],
        ]));
    }

    echo wp_json_encode(['success' => true]);
    wp_die();
}

function remove_row_actions($actions, $post)
{
    if ($post->post_type === 'tools-engine') {
        unset($actions['inline hide-if-no-js'], $actions['inline'], $actions['quick edit']);
        $actions['Duplicate'] = '<a href="#" onclick="theFunction(' . $post->ID . '); return false;">Duplicate</a>';
        add_action('admin_footer', function () {
            echo '<script>
				function theFunction(postId) {
					jQuery(document).ready(function($) {
						$.post(ajaxurl, {
							action: "smack_duplicate",
							postId: postId,
							securekey: smack_tools_engine_object.nonce
						}, function() {
							location.reload();
						});
					});
				}
			</script>';
        });
    }
    return $actions;
}
