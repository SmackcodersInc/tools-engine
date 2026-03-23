<?php

/**
 * Admin Functions and CSV Filters - Tools Engine Plugin
 *
 * This file manages admin-side enhancements including script management
 * and provides filter handling for CSV imports under Smackcoders namespaces.
 *
 * @copyright Copyright (C) 2010-2020, Smackcoders Inc - info@smackcoders.com
 */

namespace Smackcoders\FCSV;

use Smackcoders\TOOLSENGINE\TEFunctions;

class SmackFilters
{
    public static function smack_csv_image_handling_function($image_url)
    {
        $image_field = TEFunctions::get_te_field('images');
        if ($image_field) {
            return '<img src="' . esc_url($image_field) . '" />';
        }
        return $image_url;
    }

    public static function smack_csv_field_handling_function($field_name)
    {
        $field_value = TEFunctions::get_te_field($field_name);
        return $field_value ? $field_value : '';
    }
}

add_filter('smack_csv_field_handling', function ($value, $image_url) {
    return SmackFilters::smack_csv_image_handling_function($image_url);
}, 10, 2);

add_filter('smack_csv_field_handling', function ($value, $field_name) {
    return SmackFilters::smack_csv_field_handling_function($field_name);
}, 10, 2);

add_filter('color_picker', function ($color_picker_field_value) {
    return str_replace('class="', 'class="my-custom-class ', $color_picker_field_value);
});

add_filter('my_custom_filter', function ($choice_code) {
    return SmackFilters::smack_csv_field_handling_function($choice_code);
});

namespace Smackcoders\TOOLSENGINE;

if (!defined('ABSPATH')) {
    exit;
}
// Load languages
$folders = [
    'src/php/languages/'
];

foreach ($folders as $folder) {
    foreach (glob(TOOLS_ENGINE_PATH . $folder . '*.php') as $file) {
        require_once $file;
    }
}

class Admin
{
    protected static $instance = null, $plugin;
    public $pluginScreenHookSuffix = null;

    public function __construct()
    {
    }

    /**
     * Load the Admin singleton instance.
     */
    public static function getInstance()
    {
        if (null === self::$instance) {
            self::$instance = new self;
            self::$plugin = Plugin::getInstance(); // Ensures plugin core is loaded
            self::$instance->doHooks();
        }
        return self::$instance;
    }

    /**
     * Register all admin-related WordPress hooks.
     */
    public function doHooks()
    {
        // Post types and statuses
        add_action('init', [$this, 'register_post_types'], 5);
        add_action('init', [$this, 'register_post_status'], 5);

        // Replace anonymous function with method
        add_action('edit_form_after_title', [$this, 'render_tools_engine_react_root']);
        add_action('init', [$this, 'remove_tools_engine_title_support'], 100);


        // Admin UI
        add_action('admin_menu', [$this, 'addpluginAdminmenu']);
        add_action('current_screen', [$this, 'current_screen']);
        add_action('admin_enqueue_scripts', [$this, 'enqueueAdminScripts']);
        //  add_action('admin_enqueue_scripts', [$this, 'enqueue_conditional_fields_js']);

        // Editor & Scripts
        // add_action('wp_default_scripts', [__CLASS__, 'replace_scripts'], -1);
        if (!class_exists('_WP_Editors', false)) {
            require ABSPATH . WPINC . '/class-wp-editor.php';
        }
        add_action('admin_print_footer_scripts', ['_WP_Editors', 'print_default_editor_scripts']);

        // Columns
        add_filter('manage_edit-tools-engine_columns', [$this, 'smack_group_columns'], 10);
        add_action('manage_tools-engine_posts_custom_column', [$this, 'smack_group_columns_html'], 10, 2);
    }
    // Function to remove 'title' support
    public function remove_tools_engine_title_support()
    {
        remove_post_type_support('tools-engine', 'title');
        remove_post_type_support('tools-engine-cpt', 'title');
        remove_post_type_support('tools-engine-tax', 'title');
    }
    public function render_tools_engine_react_root()
    {
        global $post;

        if (!isset($post) || !is_object($post)) {
            return;
        }
        if ($post->post_type === 'tools-engine' || $post->post_type === 'tools-engine-cpt' || $post->post_type === 'tools-engine-tax') {
            echo '<div id="root"></div>';
        }
    }

    private function registerDynamicCPTs()
    {
        $cpt_posts = get_posts([
            'post_type' => 'tools-engine-cpt',
            'post_status' => 'publish',
            'posts_per_page' => -1,
        ]);

        foreach ($cpt_posts as $post) {
            $post_type = sanitize_key($post->post_title);
            $raw_args = maybe_unserialize($post->post_content);

            // Validate deserialized content
            if (!is_array($raw_args)) {
                continue;
            }
            // Ensure required fields exist
            if (empty($raw_args['labels']) || !isset($raw_args['public'])) {
                continue;
            }

            // Only register if not already registered and active
            if (!post_type_exists($post_type) && !empty($raw_args['active'])) {
                // Remove fields not supported by register_post_type
                $args = $raw_args;
                unset(
                    $args['post_type'],
                    $args['key'],
                    $args['active'],
                    $args['advanced_configuration']
                );

                // Normalize taxonomies: flatten array of objects [{label,value}] → ['value']
                if (!empty($args['taxonomies']) && is_array($args['taxonomies'])) {
                    $args['taxonomies'] = array_values(array_filter(array_map(function ($tax) {
                        if (is_array($tax) && isset($tax['value'])) {
                            return sanitize_key($tax['value']);
                        }
                        if (is_string($tax)) {
                            return sanitize_key($tax);
                        }
                        return null;
                    }, $args['taxonomies'])));
                }

                // Map singular/plural labels to standard WordPress labels if missing
                if (!empty($raw_args['singularLabel']) && empty($args['labels']['singular_name'])) {
                    $args['labels']['singular_name'] = $raw_args['singularLabel'];
                }
                if (!empty($raw_args['pluralLabel']) && empty($args['labels']['name'])) {
                    $args['labels']['name'] = $raw_args['pluralLabel'];
                }

                // Default show_in_rest to true for Gutenberg support
                if (!isset($args['show_in_rest'])) {
                    $args['show_in_rest'] = true;
                }

                register_post_type($post_type, $args);
            }
        }
    }

    private function registerDynamicTaxonomy()
    {
        $cpt_posts = get_posts([
            'post_type' => 'tools-engine-tax',
            'post_status' => 'publish',
            'posts_per_page' => -1,
        ]);
        foreach ($cpt_posts as $post) {
            $taxonomy_key = sanitize_key($post->post_title);
            $raw_args = maybe_unserialize($post->post_content);

            // Validate structure
            if (!is_array($raw_args) || empty($raw_args['labels']) || !isset($raw_args['public'])) {
                continue;
            }

            // Only register if marked active
            if (!empty($raw_args['active'])) {
                // Extract post types separately
                $post_types = isset($raw_args['post_types']) ? $raw_args['post_types'] : ['post'];

                // Normalize post types: flatten array of objects [{label,value}] → ['value']
                if (is_array($post_types)) {
                    $post_types = array_values(array_filter(array_map(function ($pt) {
                        if (is_array($pt) && isset($pt['value'])) {
                            return sanitize_key($pt['value']);
                        }
                        if (is_string($pt)) {
                            return sanitize_key($pt);
                        }
                        return null;
                    }, $post_types)));
                }

                if (!taxonomy_exists($taxonomy_key)) {
                    // Prepare taxonomy args
                    $args = $raw_args;

                    // Cleanup
                    unset(
                    $args['taxonomy_key'],
                    $args['active'],
                    $args['advanced_configuration'],
                    $args['post_types']
                    );

                    // Map singular/plural labels to standard WordPress labels if missing
                    if (!empty($raw_args['singular_label']) && empty($args['labels']['singular_name'])) {
                        $args['labels']['singular_name'] = $raw_args['singular_label'];
                    }
                    if (!empty($raw_args['plural_label']) && empty($args['labels']['name'])) {
                        $args['labels']['name'] = $raw_args['plural_label'];
                    }

                    // Default show_in_rest to true for Gutenberg support
                    if (!isset($args['show_in_rest'])) {
                        $args['show_in_rest'] = true;
                    }

                    // Handle custom query_var properly
                    if (isset($args['query_var'])) {
                        if ($args['query_var'] === true || $args['query_var'] === 1) {
                            $args['query_var'] = $taxonomy_key;
                        }
                        elseif (is_string($args['query_var'])) {
                            $args['query_var'] = sanitize_title($args['query_var']);
                        }
                        else {
                            unset($args['query_var']); // Remove if invalid
                        }
                    }

                    // Fix meta_box_cb if true or 1
                    if (isset($args['meta_box_cb']) && $args['meta_box_cb']) {
                        $args['meta_box_cb'] = !empty($args['hierarchical']) ? 'post_categories_meta_box' : 'post_tags_meta_box';
                    }

                    // Fix show_admin_column if empty string
                    if (isset($args['show_admin_column']) && $args['show_admin_column'] === '') {
                        $args['show_admin_column'] = false;
                    }
                    
                    // Register taxonomy
                    register_taxonomy($taxonomy_key, $post_types, $args);

                    // Add default term if provided
                    if (!empty($raw_args['default_term']) && is_array($raw_args['default_term'])) {
                        $term = $raw_args['default_term'];
                        if (!term_exists($term['slug'], $taxonomy_key)) {
                            wp_insert_term($term['name'], $taxonomy_key, [
                                'slug' => $term['slug'],
                                'description' => $term['description'] ?? '',
                            ]);
                        }
                    }
                } else {
                    // Even if taxonomy exists, ensure it is associated with the post types
                    foreach ($post_types as $post_type) {
                        register_taxonomy_for_object_type($taxonomy_key, $post_type);
                    }
                }
            }
        }
    }

    /**
     * Register both custom post types.
     */
    public function register_post_types()
    {
        $this->registerFieldGroupPostType();
        $this->registerFieldPostType();
        $this->registerCustomPostTypePostType(); // ✅ add this
        $this->registerDynamicCPTs();
        $this->registerCustomTaxonomyPostType();
        $this->registerDynamicTaxonomy();
    }
    private function registerCustomTaxonomyPostType()
    {
        register_post_type('tools-engine-tax', [
            'labels' => [
                'name' => 'Taxonomies',
                'singular_name' => 'Taxonomy',
                'add_new_item' => 'Add New Taxonomy',
                'edit_item' => 'Edit Taxonomy',
                'view_item' => 'View Taxonomy',
                'search_items' => 'Search Taxonomies',
                'not_found' => 'No Taxonomies found',
                'not_found_in_trash' => 'No Taxonomies found in Trash',
            ],
            'public' => false,
            'show_ui' => true,
            'show_in_menu' => 'edit.php?post_type=tools-engine',
            'supports' => ['title'],
            'capability_type' => 'post',
            'hierarchical' => false,
            'rewrite' => false,
            'query_var' => false,
        ]);
    }

    private function registerCustomPostTypePostType()
    {
        register_post_type('tools-engine-cpt', [
            'labels' => [
                'name' => 'Post Types',
                'singular_name' => 'Post Type',
                'add_new' => 'Add New',
                'add_new_item' => 'Add New Post Type',
                'edit_item' => 'Edit Post Type',
                'new_item' => 'New Post Type',
                'view_item' => 'View Post Type',
                'search_items' => 'Search Post Types',
                'not_found' => 'No Post Types found',
                'not_found_in_trash' => 'No Post Types found in Trash',
            ],
            'public' => false,
            'show_ui' => true,
            'show_in_menu' => 'edit.php?post_type=tools-engine', // Nest under Tools Engine
            'supports' => ['title'], // Title = post type slug, Editor = serialized args
            'capability_type' => 'post',
            'capabilities' => $this->getAdminCapabilities(),
            'hierarchical' => false,
            'rewrite' => false,
            'query_var' => false,
        ]);
    }

    private function registerFieldGroupPostType()
    {
        register_post_type('tools-engine', [
            'labels' => $this->getFieldGroupLabels(),
            'public' => false,
            'show_ui' => true,
            'capability_type' => 'post',
            'capabilities' => $this->getAdminCapabilities(),
            'hierarchical' => true,
            'rewrite' => false,
            'query_var' => false,
            'supports' => ['title'],
            'show_in_menu' => false,
        ]);
    }


    private function registerFieldPostType()
    {
        register_post_type('smack-field', [
            'labels' => $this->getFieldLabels(),
            'public' => false,
            'show_ui' => false,
            'capability_type' => 'post',
            'capabilities' => $this->getAdminCapabilities(),
            'hierarchical' => true,
            'rewrite' => false,
            'query_var' => false,
            'supports' => [],
            'show_in_menu' => false,
        ]);
    }

    /**
     * Field group post type labels.
     */
    private function getFieldGroupLabels()
    {
        return [
            'name' => 'Field Groups',
            'singular_name' => 'Field Group',
            'add_new' => 'Add New',
            'add_new_item' => 'Add New Field Group',
            'edit_item' => 'Edit Field Group',
            'new_item' => 'New Field Group',
            'view_item' => 'View Field Group',
            'search_items' => 'Search Field Groups',
            'not_found' => 'No Field Groups found',
            'not_found_in_trash' => 'No Field Groups found in Trash',
        ];
    }
    /**
     * Field post type labels.
     */
    private function getFieldLabels()
    {
        return [
            'name' => 'Fields',
            'singular_name' => 'Field',
            'add_new' => 'Add New',
            'add_new_item' => 'Add New Field',
            'edit_item' => 'Edit Field',
            'new_item' => 'New Field',
            'view_item' => 'View Field',
            'search_items' => 'Search Fields',
            'not_found' => 'No Fields found',
            'not_found_in_trash' => 'No Fields found in Trash',
        ];
    }
    /**
     * Admin-only capabilities (basic for now).
     */
    private function getAdminCapabilities()
    {
        return [
            'edit_post' => 'administrator',
            'delete_post' => 'administrator',
            'edit_posts' => 'administrator',
            'delete_posts' => 'administrator',
        ];
    }

    /**
     * Register custom post status for disabled field groups.
     */
    public function register_post_status()
    {
        register_post_status('smack-disabled', [
            'label' => 'Inactive',
            'public' => true,
            'exclude_from_search' => false,
            'show_in_admin_all_list' => true,
            'show_in_admin_status_list' => true,
            'label_count' => _n_noop('Inactive <span class="count">(%s)</span>', 'Inactive <span class="count">(%s)</span>', 'smack'),
        ]);
    }

    /**
     * Add plugin admin menu and submenus.
     */
    public function addpluginAdminmenu()
    {
        $this->pluginScreenHookSuffix = add_menu_page(
            'Tools Engine',
            'Tools Engine',
            'manage_options',
            'edit.php?post_type=tools-engine',
            '',
            plugins_url('assets/images/tools-engine-logo.png', __DIR__)
        );

        // Existing submenus
        add_submenu_page('edit.php?post_type=tools-engine', 'Field Groups', 'Field Groups', 'administrator', 'edit.php?post_type=tools-engine');
        add_submenu_page('edit.php?post_type=tools-engine', 'Add New', 'Add New', 'administrator', 'post-new.php?post_type=tools-engine');
        add_submenu_page('edit.php?post_type=tools-engine', 'Add New CPT', 'Add New CPT', 'manage_options', 'post-new.php?post_type=tools-engine-cpt');

        // ✅ Submenu for Taxonomies
        add_submenu_page('edit.php?post_type=tools-engine', 'Add New Taxonomies', 'Add New Taxonomies', 'manage_options', 'post-new.php?post_type=tools-engine-tax');
        // ✅ Submenu for Import/Export
        add_submenu_page('edit.php?post_type=tools-engine', 'Tools', 'Tools', 'administrator', 'tools', [$this, 'importExport']);
    }

    public function renderToolsReactApp()
    {
        echo '<div id="root"></div>';
    }


    /**
     * Callback for import/export screen.
     */
    public function importExport()
    {
        // Future implementation: import/export JSON, XML, etc.
        wp_register_script(self::$plugin->getPluginSlug() . 'smack_react_script', plugins_url('assets/js/tools-engine.js', __DIR__), array('jquery'));
        wp_enqueue_script(self::$plugin->getPluginSlug() . 'smack_react_script');
        wp_enqueue_style(self::$plugin->getPluginSlug() . 'ultimate-tools-css', plugins_url('assets/css/ultimate_tools.css', __DIR__));
?>
<div id="tools" class="tools"></div>
<?php
    }

    /**
     * Replace jQuery with custom version.
     */
    public static function replace_scripts($scripts)
    {
        $assets_url = plugins_url('assets/js/', __DIR__);
        // Register your custom "jquery-core" script
        // WordPress will now use this file instead of its built-in jQuery
        self::set_script($scripts, 'jquery-core', $assets_url . 'jquery-1.12.4-wp.min.js', [], '1.12.4-wp');
        // Register the main "jquery" handle
        // This is used by most plugins and themes
        // It depends on your "jquery-core" file
        self::set_script($scripts, 'jquery', false, ['jquery-core'], '1.12.4-wp');
    }

    private static function set_script($scripts, $handle, $src, $deps = [], $ver = false, $in_footer = false)
    {
        $script = $scripts->query($handle, 'registered');

        if ($script) {
            $script->src = $src;
            $script->deps = $deps;
            $script->ver = $ver;
            $script->args = $in_footer;
            unset($script->extra['group']);
            if ($in_footer) {
                $script->add_data('group', 1);
            }
        }
        else {
            $scripts->add($handle, $src, $deps, $ver, $in_footer ? 1 : false);
        }
    }

    public function display_plugin_admin_page()
    {
        wp_redirect(admin_url() . 'edit.php?post_type=tools-engine');
    }

    /**
     * Customize admin columns (stub).
     */
    public function smack_group_columns($columns)
    {
        // Add custom column headers here
        return array(
            'cb' => '<input type="checkbox" />',
            'title' => __('Title', 'smack'),
            'smack-fg-count' => __('Fields', 'smack'),
            'date' => __('Date', 'smack'),
        );
    }

    /**
     * Render custom column content (stub).
     */
    public function smack_group_columns_html($column, $post_id)
    {
        // Render custom column content here
        if ($column == 'smack-fg-count') {
            global $wpdb;
            $count = $wpdb->get_var("SELECT count(*) FROM {$wpdb->prefix}posts WHERE post_parent = $post_id AND post_type = 'smack-field' ");
            echo esc_html($count);
        }
    }

    /**
     * Handle current screen logic (stub).
     */
    public function current_screen()
    {
        // Use this for screen-specific loading or logic
        self::$instance->admin_head();
        global $wp_post_statuses;
        $wp_post_statuses['publish']->label_count = _n_noop('Active <span class="count">(%s)</span>', 'Active <span class="count">(%s)</span>', 'smack-custom-fields');
    }

    /**
     * Added meta box in field groups
     */
    public static function admin_head()
    {
        // add_meta_box('tools-engine-options', "Tools Engine", array(self::$instance, 'rootDiv'), 'tools-engine', 'normal', 'high');
        // remove_meta_box('metabox_id', 'post_type', 'default_position');
        add_action('add_meta_boxes', function () {
            remove_meta_box('submitdiv', 'tools-engine-cpt', 'side');
            remove_meta_box('submitdiv', 'tools-engine-tax', 'side');
            remove_meta_box('submitdiv', 'tools-engine', 'side');
        });
    }


    function hide_publish_metabox()
    {
        $post_types = get_post_types('', 'names');

        if (!empty($post_types)) {
            foreach ($post_types as $type) {
                remove_meta_box('submitdiv', $type, 'side');
            }
        }
    }


    public function rootDiv()
    {

        global $post;

        echo ' <div id="root" class="root">
                <div id="wp-ultimate-field-display"></div>
                <div id="wp-ultimate-location-display"></div>
                <div id="wp-ultimate-setting-display"></div>
            </div>';
    }

    /**
     * Placeholder for saving custom fields.
     */
    public function saveCustomFields($postID)
    {
    // Save logic if needed
    }

    /**
     * Enqueue admin scripts and styles for Tools Engine plugin.
     */
    public function enqueueAdminScripts()
    {
        wp_enqueue_editor();
        if (!isset($this->pluginScreenHookSuffix))
            return;

        $screen = get_current_screen();

        // Check if the production build directory exists
        $build_dir = plugin_dir_path(__DIR__) . 'my-app/build';
        $dev_mode = true;
        // $dev_mode = false;

        // Base acceptable screens
        $acceptable_screens = [
            'tools-engine',
            'tools-engine-cpt',
            'tools-engine-tax',
            'edit-tools-engine',
            'post',
            'page',
            'user',
            'user-edit',
            'profile',
            'edit-category',
            'edit-post_tag',
            'product',
            'tools-engine_page_tools-engine-tools-page', // ✅ Needed for React submenu
        ];

        // Optional: Add dynamically generated screens
        $groupInst = FieldGroup::getInstance();
        $fieldGroups = $groupInst->getFieldGroupsView([]);
        $posttype = [];

        if (!empty($fieldGroups)) {
            foreach ($fieldGroups as $fieldGroup) {
                if ($fieldGroup['type_rule'] === 'basic') {
                    foreach ($fieldGroup['location'] as $locations) {
                        foreach ($locations as $key => $values) {
                            foreach ($values as $value) {
                                if ($value['selected']) {
                                    if ($key === 'postTypes') {
                                        if ($value['label'] === 'All') {
                                            $posttype = array_merge($posttype, LocationRule::getInstance()->getAllPostTypes([]));
                                        }
                                        else {
                                            $posttype[] = $value['label'];
                                        }
                                    }
                                    else {
                                        $posttype[] = 'edit-' . $value['label'];
                                    }
                                }
                            }
                        }
                    }
                }
                elseif ($fieldGroup['type_rule'] === 'advanced') {
                    foreach ($fieldGroup['location']['group_0'][0] as $ruleGroup) {
                        if ($ruleGroup[0]['param'] === 'Post Type') {
                            $posttype[] = $ruleGroup[2]['value'];
                        }
                        else {
                            $posttype[] = 'edit-' . $ruleGroup[2]['value'];
                        }
                    }
                }
            }
        }

        // Merge allowed screens
        $acceptable_screens = array_merge($acceptable_screens, $posttype);
        if ($this->pluginScreenHookSuffix === $screen->id || in_array($screen->id, $acceptable_screens)) {

            $slug = self::$plugin->getPluginSlug();

            if (in_array($screen->id, $acceptable_screens)) {
                if ($dev_mode) {
                    // Load from React dev server
                    wp_enqueue_script(
                        $slug . 'smack_react_script',
                        'http://localhost:3000/static/js/bundle.js', // React dev server URL
                    [],
                        null,
                        true // Load script in the footer
                    );
                }
                else {
                    // Load the built JS from production path
                    $base_url = plugins_url('my-app/build/static/js/', __DIR__);
                    $css_url = plugins_url('my-app/build/static/css/', __DIR__);

                    // Enqueue the main React JS file
                    wp_enqueue_script(
                        $slug . 'smack_react_script',
                        $base_url . 'main.180f6c85.js', // Path to production React build main JS
                    ['jquery'],
                        null,
                        true
                    );

                    // Enqueue chunk JS if necessary
                    wp_enqueue_script(
                        $slug . 'smack_react_script',
                        $base_url . '453.32ec0147.chunk.js', // Path to chunk JS
                    [$slug . 'smack_react_main'], // Ensure chunk.js loads after main.js
                        null,
                        true
                    );

                    // Enqueue the CSS file
                    wp_enqueue_style(
                        $slug . 'smack_react_script',
                        $css_url . 'main.9e8fda74.css', // Path to the CSS
                    [],
                        null
                    );
                }
                $user_id = get_current_user_id();
                $language = get_user_meta($user_id, 'locale', true);
                //error_log(print_r(['language' => $language], true), 3, '/var/www/html/antony.log');
                $this->localize_language_contents($language);
            }
        }

        // Localize script with AJAX nonce
        wp_localize_script(self::$plugin->getPluginSlug() . 'smack_react_script', 'smack_tools_engine_object', [
            'url' => admin_url('admin-ajax.php'),
            'nonce' => wp_create_nonce('smack-tools-engine-key'),
        ]);
    }

    private function localize_language_contents($language)
    {
        $lang_class_map = [
            'en_US' => LangEN::class ,
            'it_IT' => LangIT::class ,
            'fr_FR' => LangFR::class ,
            'fr_BE' => LangFR::class ,
            'de_DE' => LangGE::class ,
            'de_AT' => LangGE::class ,
            'es_ES' => LangES::class ,
            'ja' => LangJA::class ,
            'nl_NL' => LangNL::class ,
            'en_CA' => LangAR::class ,
            'en_GB' => LangEN_GB::class ,
            'tr_TR' => LangTR::class ,
            'en_ZA' => LangEN_ZA::class ,
            'ru_RU' => LangRU::class ,
            'pt_BR' => LangPT::class ,
            'ar' => LangAR::class ,
            'zh_CN' => LangZH::class ,
        ];

        // Default to English if not found
        $lang_class = $lang_class_map[$language] ?? LangEN::class;

        $contents = $lang_class::getInstance()->contents();
        $response = wp_json_encode($contents);
        $conditional_rules = $this->enqueue_conditional_fields_js();

        wp_localize_script(
            self::$plugin->getPluginSlug() . 'smack_react_script',
            'smack_tools_engine_object',
        [
            'contents' => $response,
            'conditional_rules' => $conditional_rules,
            'imagePath' => plugins_url('/assets/images/', __DIR__),
        ]
        );
    }

    private function enqueue_conditional_fields_js()
    {
        global $wpdb;

        $postContent = $wpdb->get_results("
        SELECT post_content, post_name 
        FROM {$wpdb->prefix}posts 
        WHERE post_type = 'smack-field' 
        AND post_title <> 'Auto Draft' 
        AND post_status != 'trash'
    ", ARRAY_A);

        $conditional_rules = [];

        foreach ($postContent as $post) {
            $post_data = @unserialize($post['post_content']);
            if (
            is_array($post_data) &&
            !empty($post_data['conditionGroups']) &&
            is_array($post_data['conditionGroups'])
            ) {
                $target_field = $post['post_name'];
                $rules = [];

                foreach ($post_data['conditionGroups'] as $rule) {
                    $logic = strtolower($rule['conditionOperator'] ?? '');

                    $single_rule = [
                        'field' => $rule['d1'] ?? '',
                        'operator' => $rule['d2'] ?? '',
                        'value' => $rule['d3'] ?? '',
                        'type' => $rule['type'] ?? 'text',
                    ];

                    if (in_array($logic, ['and', 'or'])) {
                        $single_rule['logic'] = $logic;
                    }

                    if (!empty($single_rule['field']) && !empty($single_rule['operator'])) {
                        $rules[] = $single_rule;
                    }
                }

                if (!empty($rules)) {
                    $conditional_rules[$target_field] = $rules;
                }
            }
        }
        // ✅ Return JSON string
        return json_encode($conditional_rules);
    }
}