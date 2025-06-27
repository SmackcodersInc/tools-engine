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

    public function __construct() {}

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
        add_action('admin_enqueue_scripts', [$this, 'enqueue_conditional_fields_js']);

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
    }
    public function render_tools_engine_react_root()
    {
        global $post;

        if (!isset($post) || !is_object($post)) {
            return;
        }

        error_log(print_r(['render_tools_engine_react_root' => 'triggered'], true), 3, '/var/www/html/antony.log');

        error_log(print_r(['post_type' => $post->post_type], true), 3, '/var/www/html/antony.log');
        if ($post->post_type === 'tools-engine' || $post->post_type === 'tools-engine-cpt') {
            echo '<div id="root"></div>';
        }
    }

    private function registerDynamicCPTs()
    {
        $cpt_posts = get_posts([
            'post_type'      => 'tools-engine-cpt',
            'post_status'    => 'publish',
            'posts_per_page' => -1,
        ]);

        $allowed_args = [
            'labels',
            'description',
            'public',
            'hierarchical',
            'exclude_from_search',
            'publicly_queryable',
            'show_ui',
            'show_in_menu',
            'menu_position',
            'menu_icon',
            'capability_type',
            'supports',
            'taxonomies',
            'has_archive',
            'rewrite',
            'query_var',
            'can_export',
            'delete_with_user',
            'show_in_rest',
            'rest_base',
            'rest_namespace',
            'rest_controller_class',
            'register_meta_box_cb',
        ];

        foreach ($cpt_posts as $post) {
            $post_type = $post->post_title;
            $raw_args = maybe_unserialize($post->post_content);

            // Filter out only the allowed args
            $args = array_intersect_key($raw_args, array_flip($allowed_args));
            if (!post_type_exists($post_type)) {
                register_post_type($post_type, $args);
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

        add_submenu_page('edit.php?post_type=tools-engine', 'Field Groups', 'Field Groups', 'administrator', 'edit.php?post_type=tools-engine');
        add_submenu_page('edit.php?post_type=tools-engine', 'Add New', 'Add New', 'administrator', 'post-new.php?post_type=tools-engine');
        add_submenu_page(
            'edit.php?post_type=tools-engine',
            'Add New CPT',
            'Add New CPT',
            'manage_options',
            'post-new.php?post_type=tools-engine-cpt'
        );
        add_submenu_page('edit.php?post_type=tools-engine', 'Tools', 'Tools', 'administrator', 'tools', [$this, 'importExport']);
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
        } else {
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
            'cb'                     => '<input type="checkbox" />',
            'title'                 => __('Title', 'smack'),
            'smack-fg-count'         => __('Fields', 'smack'),
            'date'                    => __('Date', 'smack'),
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
            remove_meta_box('submitdiv', 'tools-engine', 'side');
        });
    }


    function hide_publish_metabox()
    {
        $post_types = get_post_types('', 'names');

        if (! empty($post_types)) {
            foreach ($post_types as $type) {
                remove_meta_box('submitdiv', $type, 'side');
            }
        }
    }


    public function rootDiv()
    {

        error_log(print_r(["RootDiv" => "Triggered"], true));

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

        error_log(print_r(['Enque' => 'Triggered'], true));

        wp_enqueue_editor();
        if (!isset($this->pluginScreenHookSuffix)) return;

        $screen = get_current_screen();
        $dev_mode = true; // ✅ Set to true when in development

        $screen = get_current_screen();

        // Base acceptable screens
        $acceptable_screens = [
            'tools-engine',
            'tools-engine-cpt',
            'edit-tools-engine',
            'post',
            'page',
            'user',
            'user-edit',
            'profile',
            'edit-category',
            'edit-post_tag',
            'product'
        ];


        // Dynamically add screens from field groups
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
                                        } else {
                                            $posttype[] = $value['label'];
                                        }
                                    } else {
                                        $posttype[] = 'edit-' . $value['label'];
                                    }
                                }
                            }
                        }
                    }
                } elseif ($fieldGroup['type_rule'] === 'advanced') {
                    foreach ($fieldGroup['location']['group_0'][0] as $ruleGroup) {
                        if ($ruleGroup[0]['param'] === 'Post Type') {
                            $posttype[] = $ruleGroup[2]['value'];
                        } else {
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
                    error_log(print_r(['devmode' => $screen->id, 'Acceptable Screen' => $acceptable_screens], true));

                    //  Load from React dev server
                    wp_enqueue_script($slug . 'smack_react_script', 'http://localhost:3000/static/js/bundle.js', [], null, true);
                }
                // else {
                //     // Load built JS
                //     wp_enqueue_script(
                //         'smack-react-prod',
                //         plugins_url('assets/js/tools-engine.js', __DIR__),
                //         ['jquery'],
                //         null,
                //         true
                //     );
                // }

            }

            // // Enqueue scripts
            // wp_register_script(self::$plugin->getPluginSlug() . 'smack_react_script', plugins_url('assets/js/tools-engine.js', __DIR__), ['jquery']);
            // wp_enqueue_script(self::$plugin->getPluginSlug() . 'smack_react_script');

            // // Enqueue styles
            // wp_enqueue_style($slug . 'boostrap-css', plugins_url('assets/css/bootstrap.min.css', __DIR__));
            // wp_enqueue_style($slug . 'font-awesome-css', plugins_url('assets/css/font-awesome.min.css', __DIR__));
            // wp_enqueue_style($slug . 'react-datepicker-css', plugins_url('assets/css/react-datepicker.css', __DIR__));
            // wp_enqueue_style($slug . 'react-datetimepicker-css', plugins_url('assets/css/react-datetime.css', __DIR__));
            // wp_enqueue_style($slug . 'react-timepicker-css', plugins_url('assets/css/react-timepicker.css', __DIR__));
            // wp_enqueue_style($slug . 'react-toastify-css', plugins_url('assets/css/ReactToastify.css', __DIR__));
            // wp_enqueue_style($slug . 'ultimate-fields-css', plugins_url('assets/css/ultimate_fields.css', __DIR__));
            // wp_enqueue_style($slug . 'rc-timepicker-css', plugins_url('assets/css/rc-timepicker.css', __DIR__));


            // Check user locale (language) and add localized content
            $user_id = get_current_user_id();
            $language = get_user_meta($user_id, 'locale', true);
            // error_log(print_r(['language' => $language], true), 3, '/var/www/html/antony.log');

            if ($language == 'en_US') {
                $contents = LangEN::getInstance()->contents();
                error_log(print_r(['contents' => $contents], true), 3, '/var/www/html/antony.log');
                $response = wp_json_encode($contents);

                // Localize the React script with language-specific data
                wp_localize_script(self::$plugin->getPluginSlug() . 'smack_react_script', 'smack_tools_engine_object', [
                    'file' => $response,
                    'imagePath' => plugins_url('/assets/images/', __DIR__)
                ]);
            } elseif ($language == 'it_IT') {
                $contents = LangIT::getInstance()->contents();
                $response = wp_json_encode($contents);
                wp_localize_script(self::$plugin->getPluginSlug() . 'smack_react_script', 'smack_tools_engine_object', [
                    'file' => $response,
                    'imagePath' => plugins_url('/assets/images/', __DIR__)
                ]);
            } elseif ($language == 'fr_FR' || $language == 'fr_BE') {
                $contents = LangFR::getInstance()->contents();
                $response = wp_json_encode($contents);
                wp_localize_script(self::$plugin->getPluginSlug() . 'smack_react_script', 'smack_tools_engine_object', [
                    'file' => $response,
                    'imagePath' => plugins_url('/assets/images/', __DIR__)
                ]);
            } elseif ($language == 'de_DE' || $language == 'de_AT') {
                $contents = LangGE::getInstance()->contents();
                $response = wp_json_encode($contents);
                wp_localize_script(self::$plugin->getPluginSlug() . 'smack_react_script', 'smack_tools_engine_object', [
                    'file' => $response,
                    'imagePath' => plugins_url('/assets/images/', __DIR__)
                ]);
            } elseif ($language == 'es_ES') {
                $contents = LangES::getInstance()->contents();
                $response = wp_json_encode($contents);
                wp_localize_script(self::$plugin->getPluginSlug() . 'smack_react_script', 'smack_tools_engine_object', [
                    'file' => $response,
                    'imagePath' => plugins_url('/assets/images/', __DIR__)
                ]);
            } elseif ($language == 'ja') {
                $contents = LangJA::getInstance()->contents();
                $response = wp_json_encode($contents);
                wp_localize_script(self::$plugin->getPluginSlug() . 'smack_react_script', 'smack_tools_engine_object', [
                    'file' => $response,
                    'imagePath' => plugins_url('/assets/images/', __DIR__)
                ]);
            } elseif ($language == 'nl_NL') {
                $contents = LangNL::getInstance()->contents();
                $response = wp_json_encode($contents);
                wp_localize_script(self::$plugin->getPluginSlug() . 'smack_react_script', 'smack_tools_engine_object', [
                    'file' => $response,
                    'imagePath' => plugins_url('/assets/images/', __DIR__)
                ]);
            } elseif ($language == 'en_CA') {
                $contents = LangAR::getInstance()->contents();
                $response = wp_json_encode($contents);
                wp_localize_script(self::$plugin->getPluginSlug() . 'smack_react_script', 'smack_tools_engine_object', [
                    'file' => $response,
                    'imagePath' => plugins_url('/assets/images/', __DIR__)
                ]);
            } elseif ($language == 'en_GB') {
                $contents = LangEN_GB::getInstance()->contents();
                $response = wp_json_encode($contents);
                wp_localize_script(self::$plugin->getPluginSlug() . 'smack_react_script', 'smack_tools_engine_object', [
                    'file' => $response,
                    'imagePath' => plugins_url('/assets/images/', __DIR__)
                ]);
            } elseif ($language == 'tr_TR') {
                $contents = LangTR::getInstance()->contents();
                $response = wp_json_encode($contents);
                wp_localize_script(self::$plugin->getPluginSlug() . 'smack_react_script', 'smack_tools_engine_object', [
                    'file' => $response,
                    'imagePath' => plugins_url('/assets/images/', __DIR__)
                ]);
            } elseif ($language == 'en_ZA') {
                $contents = LangEN_ZA::getInstance()->contents();
                $response = wp_json_encode($contents);
                wp_localize_script(self::$plugin->getPluginSlug() . 'smack_react_script', 'smack_tools_engine_object', [
                    'file' => $response,
                    'imagePath' => plugins_url('/assets/images/', __DIR__)
                ]);
            } elseif ($language == 'ru_RU') {
                $contents = LangRU::getInstance()->contents();
                $response = wp_json_encode($contents);
                wp_localize_script(self::$plugin->getPluginSlug() . 'smack_react_script', 'smack_tools_engine_object', [
                    'file' => $response,
                    'imagePath' => plugins_url('/assets/images/', __DIR__)
                ]);
            } elseif ($language == 'pt_BR') {
                $contents = LangPT::getInstance()->contents();
                $response = wp_json_encode($contents);
                wp_localize_script(self::$plugin->getPluginSlug() . 'smack_react_script', 'smack_tools_engine_object', [
                    'file' => $response,
                    'imagePath' => plugins_url('/assets/images/', __DIR__)
                ]);
            } elseif ($language == 'ar') {
                $contents = LangAR::getInstance()->contents();
                $response = wp_json_encode($contents);
                wp_localize_script(self::$plugin->getPluginSlug() . 'smack_react_script', 'smack_tools_engine_object', [
                    'file' => $response,
                    'imagePath' => plugins_url('/assets/images/', __DIR__)
                ]);
            } elseif ($language == 'zh_CN') {
                $contents = LangZH::getInstance()->contents();
                $response = wp_json_encode($contents);
                wp_localize_script(self::$plugin->getPluginSlug() . 'smack_react_script', 'smack_tools_engine_object', [
                    'file' => $response,
                    'imagePath' => plugins_url('/assets/images/', __DIR__)
                ]);
            }
        }

        // Localize script with AJAX nonce
        wp_localize_script(self::$plugin->getPluginSlug() . 'smack_react_script', 'smack_tools_engine_object', [
            'url'   => admin_url('admin-ajax.php'),
            'nonce' => wp_create_nonce('smack-tools-engine-key'),
        ]);
    }

    function enqueue_conditional_fields_js()
    {
        global $wpdb;
        $handle     = 'toolsengine-conditional-fields';
        $src        = TOOLS_ENGINE_URL . 'assets/js/conditional-fields.js';
        $deps       = ['jquery'];
        $ver        = '1.0.0';
        $in_footer  = true;

        $postContent = $wpdb->get_results("SELECT post_content , post_name FROM {$wpdb->prefix}posts WHERE (post_type = 'smack-field') AND post_title <> 'Auto Draft' AND post_status != 'trash'", ARRAY_A);

        $content_array = array();
        $conditional_rules = [];

        $conditional_rules = [];

        foreach ($postContent as $post) {
            $content_array = unserialize($post['post_content']);

            // Ensure conditional_logic is a valid non-empty array with rules
            if (
                isset($content_array['conditional_logic']) &&
                is_array($content_array['conditional_logic']) &&
                isset($content_array['conditional_logic']['status']) &&
                isset($content_array['conditional_logic']['rules']) &&
                is_array($content_array['conditional_logic']['rules']) &&
                count($content_array['conditional_logic']['rules']) > 0
            ) {
                $target_field = $post['post_name']; // This is the field the condition applies to

                $rules_group = [];
                foreach ($content_array['conditional_logic']['rules'] as $rule) {
                    $rules_group[] = [
                        'field'    => $rule['field'],
                        'operator' => $rule['operator'],
                        'value'    => $rule['value'],
                        'type'     => $rule['type'] ?? 'text',
                    ];
                }

                // Wrap the group in another array to match expected format
                $conditional_rules[$target_field] = [
                    'status'     => true,
                    'logic_type' => $content_array['conditional_logic']['logic_type'] ?? 'and',
                    'rules'      => [
                        ['rules' => $rules_group]
                    ],
                ];
            }
        }
        // Only enqueue if rules exist
        if (!empty($conditional_rules)) {
            wp_enqueue_script($handle, $src, $deps, $ver, $in_footer);
            wp_localize_script($handle, 'toolsEngineLogic', [
                'rules' => $conditional_rules
            ]);
        }
    }
}
