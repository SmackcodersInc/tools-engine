<?php

/**
 * The plugin bootstrap file
 * @link              https://smackcoders.com
 * @since             1.0.0
 * @package           ultimate-custom-fields
 *
 * @wordpress-plugin
 * Plugin Name:       Ultimate Custom Fields 
 * Plugin URI:        https://smackcoders.com
 * Description:       Create custom fields
 * Version:           1.0.0
 * Author:            Smackcoders
 * Author URI:        https://smackcoders.com
 * License:           GPL-2.0+
 * License URI:       http://www.gnu.org/licenses/gpl-2.0.txt
 * Text Domain:       ultimate-custom-fields
 * Domain Path:       /languages
 */

namespace Smackcoders\ULTIMATECF;
// If this file is called directly, abort.
if ( ! defined( 'ABSPATH' ) ) {
	die;
}

define( 'ULTIMATE_CUSTOM_FIELD', '1.0.0' );

include_once(ABSPATH.'wp-admin/includes/plugin.php');

/**
 * When plugin loads 
 */
add_action( 'plugins_loaded', 'Smackcoders\\ULTIMATECF\\pluginInit' );
add_action( 'admin_enqueue_scripts', 'Smackcoders\\ULTIMATECF\\specific_enqueue' );

require_once(__DIR__.'/admin-functions.php');
require_once(__DIR__.'/plugin.php');

require_once(__DIR__.'/smack-theme-functions.php');
require_once(__DIR__.'/smack-theme-code.php');

add_filter( 'page_row_actions', 'Smackcoders\\ULTIMATECF\\remove_row_actions', 10, 2 );
add_action('wp_ajax_smack_duplicate','Smackcoders\\ULTIMATECF\\smack_duplicate');

add_shortcode("smackucf", 'Smackcoders\\ULTIMATECF\\smack_field_shortcode_function');

function smack_field_shortcode_function($atts){
	// global $post;
	// preg_match_all("/\\[(.*?)\\]/", $post->post_content, $matches); 
	// $shortcode = $matches[1][0];	
	// $attr = substr($shortcode, strpos($shortcode, "=") + 1);
	// $attr = preg_match('/"([^"]+)"/', $attr, $m);
	// $get_value = get_post_meta($post->ID, 'wp-smack-'.$m[1], true);

	extract( shortcode_atts( array(
		'field'			=> '',
		'post_id'		=> false,
		'format_value'	=> true
	), $atts ) );

	global $post;
	global $wpdb;

	$theme_obj = SmackThemeFunctions::getInstance();
	$result = $theme_obj->returnFieldValues($post->ID, $field, 'string');
	return $result;
}

function smack_duplicate(){
	global $wpdb;
	$post_id = $_POST['postId'];
	$get_parent_data = $wpdb->get_results("SELECT * FROM {$wpdb->prefix}posts WHERE ID = $post_id AND post_type = 'ultimate-field-group' ", ARRAY_A);

	$save = array(
		'post_status'	=> $get_parent_data[0]['post_status'],
		'post_type'		=> 'ultimate-field-group',
		'post_title'	=> $get_parent_data[0]['post_title'] . ' (copy)',
		'post_name'		=> $get_parent_data[0]['post_name'] . '-copy',
		'post_excerpt'	=> $get_parent_data[0]['post_excerpt'] . '-copy',
		'post_content'	=> $get_parent_data[0]['post_content'],
		'menu_order'	=> $get_parent_data[0]['menu_order'],
		'comment_status' => 'closed',
		'ping_status'	=> 'closed',
	);

	$save = wp_slash( $save );
	$new_id = wp_insert_post( $save );

	$get_child_fields_data = $wpdb->get_results("SELECT * FROM {$wpdb->prefix}posts WHERE post_type = 'smack-field' AND post_parent = $post_id ", ARRAY_A);
	foreach($get_child_fields_data as $child_fields_data){

		$field_save = array(
			'post_status'	=> 'publish',
			'post_type'		=> 'smack-field',
			'post_title'	=> $child_fields_data['post_title'],
			'post_name'		=> $child_fields_data['post_name'],
			'post_excerpt'	=> $child_fields_data['post_excerpt'],
			'post_content'	=> $child_fields_data['post_content'],
			'post_parent'	=> $new_id,
			'menu_order'	=> $child_fields_data['menu_order'],
		);
		$field_save = wp_slash( $field_save );
		$new_field_id = wp_insert_post( $field_save );

	}

	$response['success'] = true;
	echo wp_json_encode($response);
	wp_die();

}

function remove_row_actions( $actions, $post )
{
	
    if( get_post_type() === 'ultimate-field-group' ){
        unset( $actions['Quick Edit'] );
		unset( $actions['inline hide-if-no-js'] );

		$get_edit_data = $actions['edit'];
		$get_post_id = $post->ID;
		$actions['Duplicate'] = '<a href="#" title="" onclick="theFunction('.$get_post_id.');" rel="permalink">Duplicate</a>';
		
		?>
			<script>
				
				function theFunction(postIds){
					jQuery(document).ready(function($){
						console.log('id', postIds);
	
						$.ajax({
							type: "POST",
							url: ajaxurl,

							data: {"action":"smack_duplicate",
								"postId": postIds
							},
							
							success: function(data){
								location.reload(true);
							}
						});
					});	
				}				
			</script>

		<?php

		return $actions;
    }
}


$ctrlExtensions = glob(__DIR__ . '/controller/*.php');

foreach ($ctrlExtensions as $ctrlExtensionVal) {
	require_once $ctrlExtensionVal;
}

$ctrlGroupExtensions = glob(__DIR__ . '/controller/groups/*.php');

foreach ($ctrlGroupExtensions as $ctrlGroupExtensionVal) {
	require_once $ctrlGroupExtensionVal;
}

$ctrlViewExtensions = glob(__DIR__ . '/controller/views/*.php');

foreach ($ctrlViewExtensions as $ctrlViewExtensionVal) {
	require_once $ctrlViewExtensionVal;
}

require_once(__DIR__ . '/controller/fields/class-smack-helper.php');

$basicFieldsViewExtensions = glob(__DIR__ . '/controller/fields/basicFields/*.php');
foreach ($basicFieldsViewExtensions as $basicFielViewExtensionVal) {
	require_once $basicFielViewExtensionVal;
}

$choiceFieldsViewExtensions = glob(__DIR__ . '/controller/fields/choiceFields/*.php');
foreach ($choiceFieldsViewExtensions as $choiceFielViewExtensionVal) {
	require_once $choiceFielViewExtensionVal;
}

$contentFieldsViewExtensions = glob(__DIR__ . '/controller/fields/contentFields/*.php');
foreach ($contentFieldsViewExtensions as $contentFielViewExtensionVal) {
	require_once $contentFielViewExtensionVal;
}

$jqueryFieldsViewExtensions = glob(__DIR__ . '/controller/fields/jqueryFields/*.php');
foreach ($jqueryFieldsViewExtensions as $jqueryFielViewExtensionVal) {
	require_once $jqueryFielViewExtensionVal;
}

$layoutFieldsViewExtensions = glob(__DIR__ . '/controller/fields/layoutFields/*.php');
foreach ($layoutFieldsViewExtensions as $layoutFielViewExtensionVal) {
	require_once $layoutFielViewExtensionVal;
}

$relationalFieldsViewExtensions = glob(__DIR__ . '/controller/fields/relationalFields/*.php');
foreach ($relationalFieldsViewExtensions as $relationalFielViewExtensionVal) {
	require_once $relationalFielViewExtensionVal;
}

/**
 * Plugin Init Function 
 */
function pluginInit() {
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

function specific_enqueue($hook_suffix){
	if( 'post.php' == $hook_suffix || 'post-new.php' == $hook_suffix ) {
		wp_register_script('ultimate-custom-fields__smack_react_script', plugins_url('assets/js/admin.js', __FILE__), array('jquery'));
		wp_enqueue_script('ultimate-custom-fields__smack_react_script');
	}
}

register_activation_hook( __FILE__, array('Smackcoders\\ULTIMATECF\\Plugin','activate' ));
register_deactivation_hook( __FILE__, array('Smackcoders\\ULTIMATECF\\Plugin','deactivate' ));