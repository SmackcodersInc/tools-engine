<?php

namespace Smackcoders\ULTIMATECF;

if ( ! defined( 'ABSPATH' ) ) {
	die;
}

/**
 * Class Admin
 * @package Smackcoders\ULTIMATECF
 */
class Admin
{
	protected static $instance = null,$plugin;
	public $plugisnScreenHookSuffix=null;
	/**
	 * Admin constructor.
	 */
	public function __construct()
	{

	}

	/**
	 * Admin Instances
	 */
	public static function getInstance() {
		if ( null == self::$instance ) {
			self::$instance = new self;
			self::$plugin = Plugin::getInstance();
			self::$instance->doHooks();
		}
		return self::$instance;
	}

	/**
	 * Admin Hooks
	 */
	public function doHooks(){

		add_action('admin_menu', array($this,'addpluginAdminmenu'));
		add_action('init',	array(self::$instance, 'register_post_types'), 5);
		add_action( 'init', array(self::$instance, 'register_post_status'), 5 );
		add_action('current_screen',array(self::$instance, 'current_screen'));
		add_action('admin_enqueue_scripts',array($this,'enqueueAdminScripts'));

		add_filter('manage_edit-ultimate-field-group_columns',			array(self::$instance, 'smack_group_columns'), 10, 1);
		add_action('manage_ultimate-field-group_posts_custom_column',	array(self::$instance, 'smack_group_columns_html'), 10, 2);
	}

	/**
	 * Register new post types
	 */
	public static function register_post_types() {

		register_post_type('ultimate-field-group', array(
			'labels'			=> array(
				'name'					=> 'Field Groups',
				'singular_name'			=> 'Field Group',
				'add_new'				=> 'Add New',
				'add_new_item'			=> 'Add New Field Group',
				'edit_item'				=> 'Edit Field Group',
				'new_item'				=> 'New Field Group' ,
				'view_item'				=> 'View Field Group', 
				'search_items'			=> 'Search Field Groups', 
				'not_found'				=> 'No Field Groups found',
				'not_found_in_trash'	=> 'No Field Groups found in Trash', 
			),
			'public'			=> false,
			'show_ui'			=> true,
			'_builtin'			=> false,
			'capability_type'	=> 'post',
			'capabilities'		=> array(
				'edit_post'			=> 'administrator',
				'delete_post'		=> 'administrator',
				'edit_posts'		=> 'administrator',
				'delete_posts'		=> 'administrator',
			),
			'hierarchical'		=> true,
			'rewrite'			=> false,
			'query_var'			=> false,
			'supports' 			=> array('title'),
			'show_in_menu'		=> false,
		));



		register_post_type('smack-field', array(
			'labels'			=> array(
				'name'					=>  'Fields', 
				'singular_name'			=>  'Field', 
				'add_new'				=>  'Add New' , 
				'add_new_item'			=>  'Add New Field' , 
				'edit_item'				=>  'Edit Field' , 
				'new_item'				=>  'New Field' ,
				'view_item'				=>  'View Field',
				'search_items'			=>  'Search Fields', 
				'not_found'				=>  'No Fields found',
				'not_found_in_trash'	=>  'No Fields found in Trash',
			),
			'public'			=> false,
			'show_ui'			=> false,
			'_builtin'			=> false,
			'capability_type'	=> 'post',
			'capabilities'		=> array(
				'edit_post'			=> 'administrator',
				'delete_post'		=> 'administrator',
				'edit_posts'		=> 'administrator',
				'delete_posts'		=> 'administrator',
			),
			'hierarchical'		=> true,
			'rewrite'			=> false,
			'query_var'			=> false,
			'supports' 			=> array('title'),
			'show_in_menu'		=> false,
		));

	}

	public static function register_post_status() {
	
		// Register the Disabled post status.
		register_post_status('smack-disabled', array(
			// 'label'                     => __( 'Inactive', 'acf' ),
			'label'                     => 'Inactive',
			'public'                    => true,
			'exclude_from_search'       => false,
			'show_in_admin_all_list'    => true,
			'show_in_admin_status_list' => true,
			'label_count'               => _n_noop( 'Inactive <span class="count">(%s)</span>', 'Inactive <span class="count">(%s)</span>', 'smack' ),
		));
	}

	/**
	 * Plugin Menus 
	 */
	public function addpluginAdminmenu(){
		$this->pluginScreenHookSuffix=add_menu_page(
			'Ultimate Custom Fields',
			'Ultimate Custom Fields', 
			'manage_options', 
			'ultimate-custom-fields-admin-menu',
			array($this,'display_plugin_admin_page')	
		);
		add_submenu_page('ultimate-custom-fields-admin-menu', 'Field Groups','Field Groups', "administrator", 'edit.php?post_type=ultimate-field-group' );
		add_submenu_page('ultimate-custom-fields-admin-menu', 'Add New','Add New', "administrator", 'post-new.php?post_type=ultimate-field-group' );		
	}


	public function display_plugin_admin_page(){
		wp_redirect(admin_url(). 'edit.php?post_type=ultimate-field-group');
	}

	public function current_screen() {
		self::$instance->admin_head();
		global $wp_post_statuses;
		$wp_post_statuses['publish']->label_count = _n_noop( 'Active <span class="count">(%s)</span>', 'Active <span class="count">(%s)</span>', 'smack-custom-fields' );
	}

	public function smack_group_columns( $columns ) {
		return array(
			'cb'	 				=> '<input type="checkbox" />',
			'title' 				=> __('Title', 'smack'),
			'smack-fg-count' 		=> __('Fields', 'smack'),
			'date'					=> __('Date', 'smack'),
		);	
	}

	public function smack_group_columns_html( $column, $post_id ) {
		if( $column == 'smack-fg-count' ) {	
			global $wpdb;
			$count = $wpdb->get_var("SELECT count(*) FROM {$wpdb->prefix}posts WHERE post_parent = $post_id AND post_type = 'smack-field' ");
			echo esc_html( $count );
        }
	}

	/**
	 * Added meta box in field groups
	 */
	public static function admin_head() {
		/*add_meta_box('ultimate-field-group-fields',"Fields", array(self::$instance, 'fieldDisplay'), 'ultimate-field-group', 'normal', 'high');
		add_meta_box('ultimate-field-group-locations', "Location", array(self::$instance, 'locationDisplay'), 'ultimate-field-group', 'normal', 'high');
		add_meta_box('ultimate-field-group-options', "Settings", array(self::$instance, 'settingsDisplay'), 'ultimate-field-group', 'normal', 'high');*/
		add_meta_box('ultimate-field-group-options', "Custom Fields", array(self::$instance, 'rootDiv'), 'ultimate-field-group', 'normal', 'high');
		remove_meta_box( 'metabox_id', 'post_type', 'default_position' );
		//remove_meta_box( 'submitdiv',  'post',      'side'             );	
		//add_action( 'do_meta_boxes', array(self::$instance, 'hide_publish_metabox') );
		// add_meta_box('submitdiv', 'Save Custom Fields', 'post_submit_meta_box', 'ultimate-field-group', 'side', 'core');
		// add_action('post_submitbox_misc_actions',	array(self::$instance, 'postSubmitboxMiscActions'), 10, 0);
		
	}

	function hide_publish_metabox() {
		$post_types = get_post_types( '', 'names' );
	
		if( ! empty( $post_types ) ) {
			foreach( $post_types as $type ) {
				remove_meta_box( 'submitdiv', $type, 'side' );
			}
		}
	}
	

	public static function postSubmitboxMiscActions() {	
	}
	
	/*public function fieldDisplay() {
		?><div id="wp-ultimate-field-display"></div><?php
	}

	public function locationDisplay() {
		?><div id="wp-ultimate-location-display"></div><?php
	}

	public function settingsDisplay() {
		?><div id="wp-ultimate-setting-display"></div><?php

	} */

	public function rootDiv() {
		?>
		<div id="root" class="root">
		<div id="wp-ultimate-field-display"></div>
		<div id="wp-ultimate-location-display"></div>
		<div id="wp-ultimate-setting-display"></div>
		</div>
		<?php
	} 

	/**
	 * Admin Scripts
	 */
	public function enqueueAdminScripts(){
		if(!isset($this->pluginScreenHookSuffix)){
			return;
		}
		$screen = get_current_screen();
		$acceptable_screens = array('ultimate-field-group', 'edit-ultimate-field-group', 
									'post', 'user', 'user-edit', 'profile', 'edit-category', 'edit-post_tag', 'product'	
								);
		// echo $screen->id;
	
		$groupInst = FieldGroup::getInstance();
		$fieldGroups = $groupInst->getFieldGroupsView(array());
		
		$posttype = [];
		if(!empty($fieldGroups)){
			//$posttype[] = 'edit-'.$fieldGroups[0]['location']['group_0'][0]['rule_0'][2]['value'];
			foreach($fieldGroups as $fieldGroup){
				if($fieldGroup['location']['group_0'][0]['rule_0'][0]['param'] == 'Post Type'){
					$posttype[] = $fieldGroup['location']['group_0'][0]['rule_0'][2]['value'];
				}else{
					$posttype[] = 'edit-'.$fieldGroup['location']['group_0'][0]['rule_0'][2]['value'];
				}  
			}
		}
		
		$acceptable_screens_arr = array_merge($acceptable_screens, $posttype);
		
		// if($this->pluginScreenHookSuffix == $screen->id || $screen->id == 'ultimate-field-group' || $screen->id == 'edit-ultimate-field-group' || $screen->id == 'post' || $screen->id == 'user' || $screen->id == 'user-edit' || $screen->id == 'profile' || $screen->id == 'edit-category' ){
		if($this->pluginScreenHookSuffix == $screen->id || in_array($screen->id, $acceptable_screens_arr) ){
			wp_register_script(self::$plugin->getPluginSlug() . 'jquery-ui-js', plugins_url('assets/js/deps/jquery-ui.min.js', __FILE__), array('jquery'));
			wp_enqueue_script(self::$plugin->getPluginSlug() . 'jquery-ui-js');
			wp_register_script(self::$plugin->getPluginSlug() . 'smack_react_script', plugins_url('assets/js/admin.js', __FILE__), array('jquery'));
        	wp_enqueue_script(self::$plugin->getPluginSlug() . 'smack_react_script');
			wp_enqueue_style(self::$plugin->getPluginSlug().'boostrap-css', plugins_url( 'assets/css/bootstrap.min.css',__FILE__));
			wp_enqueue_script(self::$plugin->getPluginSlug().'bootstrap',plugins_url( 'assets/js/deps/bootstrap.min.js', __FILE__), array( 'jquery' ),'',true );
			wp_enqueue_style(self::$plugin->getPluginSlug() . 'font-awesome-css', plugins_url('assets/css/font-awesome.min.css', __FILE__));
			wp_enqueue_style(self::$plugin->getPluginSlug() . 'ultimate-fields-css', plugins_url('assets/css/ultimate_fields.css', __FILE__));
			wp_enqueue_style(self::$plugin->getPluginSlug() . 'react-datepicker-css', plugins_url('assets/css/react-datepicker.css', __FILE__));
			wp_enqueue_style(self::$plugin->getPluginSlug() . 'react-datetimepicker-css', plugins_url('assets/css/react-datetime.css', __FILE__));
			wp_enqueue_style(self::$plugin->getPluginSlug() . 'react-timepicker-css', plugins_url('assets/css/react-timepicker.css', __FILE__));

			wp_enqueue_style(self::$plugin->getPluginSlug() . 'rc-timepicker-css', plugins_url('assets/css/rc-timepicker.css', __FILE__));
		}
	}
}