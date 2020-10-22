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
}

function specific_enqueue($hook_suffix){
	if( 'post.php' == $hook_suffix || 'post-new.php' == $hook_suffix ) {
		wp_register_script('ultimate-custom-fields__smack_react_script', plugins_url('assets/js/admin.js', __FILE__), array('jquery'));
		wp_enqueue_script('ultimate-custom-fields__smack_react_script');
	}
}

register_activation_hook( __FILE__, array('Smackcoders\\ULTIMATECF\\Plugin','activate' ));
register_deactivation_hook( __FILE__, array('Smackcoders\\ULTIMATECF\\Plugin','deactivate' ));

