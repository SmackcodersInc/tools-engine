<?php

namespace Smackcoders\ULTIMATECF;

if ( ! defined( 'ABSPATH' ) ) {
	die;
}

/**
 * Class LocationRule
 * @package Smackcoders\ULTIMATECF
 */
class LocationRule
{
	protected static $instance = null,$plugin,$fieldGrpInstance;

	/**
	 * LocationRule constructor.
	 */
	public function __construct()
	{

	}

	/**
	 * LocationRule Instances
	 */
	public static function getInstance() {
		if ( null == self::$instance ) {
			self::$instance = new self;
			self::$plugin = Plugin::getInstance();
			self::$fieldGrpInstance = FieldGroup::getInstance();
			self::$instance->doHooks();
		}
		return self::$instance;
	}

	public static function doHooks(){
		add_action('wp_ajax_getLocationTypes', array(self::$instance,'getLocationTypes'));
		add_action('wp_ajax_getPostTemplateRule',array(self::$instance,'getPostTemplateRule'));
		add_action('wp_ajax_getPostTypeRule', array(self::$instance,'getPostTypeRule'));
		add_action('wp_ajax_getPostStatusRule', array(self::$instance,'getPostStatusRule'));
		add_action('wp_ajax_getPostFormatRule', array(self::$instance,'getPostFormatRule'));
		add_action('wp_ajax_getPostCategoryRule', array(self::$instance,'getPostCategoryRule'));
		add_action('wp_ajax_getPageTypeRule', array(self::$instance,'getPageTypeRule'));
		add_action('wp_ajax_getCurrentUserRole', array(self::$instance,'getCurrentUserRole'));	
		add_action('wp_ajax_getCurrentUsers', array(self::$instance,'getCurrentUsers'));	
		add_action('wp_ajax_getUserForm', array(self::$instance,'getUserForm'));
		add_action('wp_ajax_getPostTaxonomy', array(self::$instance,'getPostTaxonomy'));
		add_action('wp_ajax_getWidget', array(self::$instance,'getWidget'));
		add_action('wp_ajax_getMenu', array(self::$instance,'getMenu'));
		add_action('wp_ajax_getMenuItem', array(self::$instance,'getMenuItem'));
		add_action('wp_ajax_getPageTemplate', array(self::$instance,'getPageTemplate'));	

	}

	public static function getLocationTypes(){

		$field_type = array(array('Post'=> array(
			'Post Type' => 'post_type',
			'Post Template' => 'post_template',
			'Post Status' => 'post_status',
			'Post Format' => 'post_format',
			'Post Category' => 'post_category',
			'Post Taxonomy' => 'post_taxonomy',
			'Post' => 'post'
		)),array('Page'=> array(
			'Page Template' => 'page_template',
			'Page Type' => 'page_type',
			'Page Parent' => 'page_parent',
			'Page' => 'page'
		)),array('User'=>array(
			'Current User' => 'current_user',
			'Current User Role' => 'current_user_role',
			'User Form' => 'user_form',
			'User Role' => 'user_role'
		)),array('Forms'=>array(
			'Taxonomy' => 'taxonomy',
			'Attachment' => 'attachment',
			'Comment' => 'comment',
			'Widget' => 'widget',
			'Menu' => 'nav_menu',
			'Menu Item' => 'nav_menu_item',
			'Block' => 'block',
			'Options Page' => 'options_page'
		)));
		$locationTypes = $this->getFormattedArray($field_type);

		$response = $locationTypes ;
		echo wp_json_encode($response);
		wp_die();
	}

	public function getFormattedArray($static_value){

		if (is_array($static_value) || is_object($static_value)){
			foreach($static_value as $key=>$values){
				foreach($values as $tkey=>$tvalues){
					foreach($tvalues as $fkey=>$fvalues){
						$static_fields_getting[$tkey][$fkey] = array('label' => $fkey,
							'value' => $fvalues			
						);
					}
				}
			}
		}
		return $static_fields_getting;

	}
     
	public static function getPostTypeRule(){

		$postTypes = get_post_types();
		
		$postTypeLabel = self::$instance->getPostLabel($postTypes);
		$postTypeList = $this->labelNameFormat($postTypeLabel);
		echo wp_json_encode($postTypeList);
		wp_die();

	}
    public static function getPostTemplateRule(){
		$posttemplates=get_page_templates();
		//error_log(print_r(['posttype' => $posttemplates],true),3,'/var/log/err1.log');
		$postTemplateLabel = self::$instance->getPostLabel($posttemplates);
		$postTemplateList = $this->labelNameFormat($postTemplateLabel);
		echo wp_json_encode($postTemplateList);
		wp_die();

		
	}
	public static function getPostStatusRule() {

		global $wp_post_statuses;

		if( !empty($wp_post_statuses) ) {

			$i = 0;
			foreach( $wp_post_statuses as $status ) {

				$postStatuses[$i][ 'value' ] = $status->name;
				$postStatuses[$i][ 'label' ] = $status->label;
				$i++;

			}

		}

		echo wp_json_encode($postStatuses);
		wp_die();

	}

	public static function getPostFormatRule() {
		$formatChoices = get_post_format_strings();	
		//error_log(print_r(['choice' => $formatChoices],true),3,'/var/log/err.log');
		$postFormat = $this->labelNameFormat($formatChoices);
		//error_log(print_r(['choices' => $postFormat],true),3,'/var/log/err.log');		
		echo wp_json_encode($postFormat);
		wp_die();

	}

	public static function getPostCategoryRule(){
		$postCategory = get_categories('hide_empty=0');
		//error_log(print_r(['choice' => $postCategory],true),3,'/var/log/err.log');
		$i = 0;

		foreach ($postCategory as $pKey => $pValues){

			$formatChoicess[$i]['label'] = $pValues->name;
			$formatChoicess[$i]['value'] = $pValues->slug;
			$i++;

		}	
		echo wp_json_encode($formatChoicess);
		wp_die();
	}

	public function getPostLabel($postTypes){

		$ref = array();
		$r = array();

		foreach( $postTypes as $postType ) {	
			$label = self::$instance->getPostTypeLabels($postType);
			$r[ $postType ] = $label;

			if( !isset($ref[ $label ]) ) {
				$ref[ $label ] = 0;			
			}
			$ref[ $label ]++;
		}

		foreach( array_keys($r) as $i ) {

			$post_type = $r[ $i ];

			if( $ref[ $post_type ] > 1 ) {
				$r[ $i ] .= ' (' . $i . ')';
			}

		}


		// return
		return $r;

	}

	public static function getPostTypeLabels( $post_type ) {
		$label = $post_type;

		if( post_type_exists($post_type) ) {

			$obj = get_post_type_object($post_type);
			$label = $obj->labels->singular_name;

		}

		return $label;

	}


	public static function getPageTypeRule( $post_type ) {
		$pageType = array(
			'Post Template' => 'post_template',
			'Post Status' => 'post_status',
			'Post Format' => 'post_format',
			'Post Category' => 'post_category',
			'Post Taxonomy' => 'post_taxonomy',
			'Post' => 'post'
		);
		$pageTypeValues = $this->labelNameFormat($pageType);

		echo wp_json_encode($pageTypeValues);
		wp_die();

	}

	public static function getCurrentUserRole( ) {
		global $wp_roles;
		$currentUser = $wp_roles->get_names();
		$currentUserRole = $this->labelNameFormat($currentUser);		
		echo wp_json_encode($currentUserRole);
		wp_die();

	}

	public static function getCurrentUsers( $post_type ) {

		$currentUser = array(
			'Logged in' => 'logged_in',
			'Viewing front end' => 'viewing_front',
			'Viewing back end' => 'viewing_back'			
		);
		$currentUsers = $this->labelNameFormat($currentUser);
		echo wp_json_encode($currentUsers);
		wp_die();

	}

	public static function getUserForm() {

		$userForm = array(
			'All' => 'all',
			'Add' => 'add',
			'Add/Edit' => 'add/edit',
			'Register' => 'register'			
		);
		$userForms = $this->labelNameFormat($userForm);
		echo wp_json_encode($userForms);
		wp_die();

	}

	public static function getPostTaxonomy(){
		$i = 0;
		$taxonomy=get_taxonomies();
		/*foreach (get_taxonomies() as $key => $value) {
			$response['taxonomies'][$i] = $value;
			$i++;
		}*/
		$posttaxonomy = self::$instance->getPostLabel($taxonomy);
		$postTaxonomyList = $this->labelNameFormat($posttaxonomy);
		//error_log(print_r(['choices' => $taxonomy],true),3,'/var/log/err.log');
		echo wp_json_encode($postTaxonomyList);
		wp_die();
	}


	public static function getWidget() {
		global $wp_widget_factory;
		$choices = array('all' => 'All');
		if( !empty( $wp_widget_factory->widgets ) ) {

			foreach( $wp_widget_factory->widgets as $widget ) {
				$choices[ $widget->id_base ] = $widget->name;	
			}			

		}				
		echo wp_json_encode($choices);
		wp_die();		
	}

	public static function getMenu( $choices, $rule ) {

		$choices = array(
			'all' => 'All',
		);

		$navLocations = get_registered_nav_menus();
		if( !empty($navLocations) ) {
			$cat = 'Menu Locations';
			foreach( $navLocations as $slug => $title ) {
				$choices[ $cat ][ 'location/'.$slug ] = $title;
			}
		}

		$navMenus = wp_get_nav_menus();

		if( !empty($navMenus) ) {
			$cat = 'Menus';
			foreach( $navMenus as $navMenu ) {
				$choices[ $cat ][ $navMenu->term_id ] = $navMenu->name;
			}
		}

		echo wp_json_encode($choices);
		wp_die();

	}

	public function labelNameFormat($staticValue){

		if (is_array($staticValue) || is_object($staticValue)){
			foreach($staticValue as $sKey=>$sValue){
				$labelName[] = array('label' => $sKey,
					'value' => $sValue			
				);
			}
		}
		return $labelName;

	}

	public static function getPageTemplate(){
		$choices = array(
			'default' => apply_filters( 'default_page_template_title',  __('Default Template', 'acf') )
		);

		$post_templates = self::$instance->getPostTemplates();
		$choices = array_merge($choices, $post_templates);
        //error_log(print_r(['choices' => $choices],true),3,'/var/log/err.log');	
		return $choices;
	}

	public static function getPostTemplates(){

		$postTemplates = array(
			'page'	=> array()
		);

		if( method_exists('WP_Theme', 'get_page_templates') ) {
			$postTypes = self::$instance->getPostTypes();
			foreach( $postTypes as $postType ) {
				$templates = wp_get_theme()->get_page_templates( null, $postType );
				if( $templates ) {
					$post_templates[ $postType ] = $templates;
				}
			}
		}
		//error_log(print_r(['choice' => $postTemplates],true),3,'/var/log/err.log');
		return $postTemplates;

	}


	public static function getPostTypes( $args = array() ) {

		$post_types = array();
		$exclude = self::$fieldGrpInstance->extractVar( $args, 'exclude', array() );
		$exclude[] = 'acf-field';
		$exclude[] = 'acf-field-group';
		$objects = get_post_types( $args, 'objects' );
		foreach( $objects as $i => $object ) {
			if( in_array($i, $exclude) ) continue;
			if( $object->_builtin && !$object->public ) continue;
			$post_types[] = $i;
		}
		return $post_types;

	}

}
