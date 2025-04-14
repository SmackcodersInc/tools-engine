<?php
/**
 * Plugin Name:  Tools Engine 
 * Description:  Tools engine provides an easy-to-use interface for registering and managing custom fields for your website.
 * Version:      1.1
 * Author:       Smackcoders
 * Author URI:   https://www.smackcoders.com/wordpress.html
 * Text Domain:  tools-engine
 * Domain Path:  /languages
 * License:      GPL v3
 *
 * @package   Smackcoders\TOOLSENGINE
 */

namespace Smackcoders\TOOLSENGINE;

if (!defined('ABSPATH')) {
    exit;
}

define('TOOLS_ENGINE_VERSION', '1.1');
define('TOOLS_ENGINE_PATH', plugin_dir_path(__FILE__));
define('TOOLS_ENGINE_URL', plugin_dir_url(__FILE__));

include_once ABSPATH . 'wp-admin/includes/plugin.php';

require_once TOOLS_ENGINE_PATH . 'includes/bootstrap.php';
require_once TOOLS_ENGINE_PATH . 'includes/admin-functions.php';

register_activation_hook(__FILE__, [Plugin::class, 'activate']);
register_deactivation_hook(__FILE__, [Plugin::class, 'deactivate']);
