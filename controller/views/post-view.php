<?php

namespace Smackcoders\ULTIMATECF;

if ( ! defined( 'ABSPATH' ) ) {
	die;
}

/**
 * Class PostView
 * @package Smackcoders\ULTIMATECF
 */
class PostView
{
	protected static $instance = null,$plugin,$helperInst,$groupInst;

	/**
	 * PostView constructor.
	 */
	public function __construct()
	{

	}

	/**
	 * PostView Instances
	 */
	public static function getInstance() {
		if ( null == self::$instance ) {
			self::$instance = new self;
			self::$plugin = Plugin::getInstance();
			self::$groupInst = FieldGroup::getInstance();
			self::$helperInst = UltimateHelper::getInstance();
			self::$instance->doHooks();
		}
		return self::$instance;
	}

	public static function doHooks(){

		add_action('load-post.php',		array(self::$instance, 'startView'));
		add_action('load-post-new.php',	array(self::$instance, 'startView'));
		//add_filter('wp_insert_post_empty_content',		array(self::$instance, 'wp_insert_post_empty_content'), 10, 2);
		//add_action('save_post', 						array(self::$instance, 'save_post'), 10, 2);

	}

	public static function startView(){

		global $typenow;
		$exceptType = array('ultimate-field-group', 'attachment');
		if( in_array($typenow, $exceptType) ) {
			return;
		}
		add_action('add_meta_boxes', array(self::$instance, 'add_meta_boxes'), 10, 2);

	}   

	public static function add_meta_boxes( $post_type, $post ) {

		$postboxes = array();
		$fieldGroups = self::$groupInst->getFieldGroupsView(array(
			'post_id'	=> $post->ID, 
			'post_type'	=> $post_type
		));

		if( $fieldGroups ) {
			foreach( $fieldGroups as $fieldGroup ) {	

				$id = "ultimate-{$fieldGroup['key']}";			
				$title = $fieldGroup['title'];				
				$context = $fieldGroup['position'];		
				$priority = 'high';							

				if( $context == 'side' ) {
					$priority = 'core';
				}

				$priority = apply_filters('acf/input/meta_box_priority', $priority, $fieldGroup);

				$postboxes[] = array(
					'id'		=> $id,
					'key'		=> $fieldGroup['key'],
					'style'		=> $fieldGroup['style'],
					'label'		=> $fieldGroup['label_placement'],
					'edit'		=> self::$instance->getFieldGroupEditLink( $fieldGroup['ID'] )
				);

				add_meta_box( $id, $title, array($this, 'render_meta_box'), $post_type, $context, $priority, array('field_group' => $fieldGroup) );

			}

		}

		add_action('edit_form_after_title', array($this, 'edit_form_after_title'));

	}

	public static function updateField( $field, $specific = array() ) {

		$field = validateField( $field );
		$field = wp_unslash( $field );        
		$field = self::$groupInst->parseType( $field );

		if( $field['conditional_logic'] ) {

			$field['conditional_logic'] = array_filter( $field['conditional_logic'] );
			$field['conditional_logic'] = array_values( $field['conditional_logic'] );
			$field['conditional_logic'] = array_map( 'array_filter', $field['conditional_logic'] );
			$field['conditional_logic'] = array_map( 'array_values', $field['conditional_logic'] );

		}

		if( $field['parent'] && !is_numeric($field['parent']) ) {
			$parent = self::$instance->getFieldPost( $field['parent'] );
			$field['parent'] = $parent ? $parent->ID : 0;
		}

		$_field = $field;
		self::$groupInst->extractVars( $_field, array( 'ID', 'key', 'label', 'name', 'prefix', 'value', 'menu_order', 'id', 'class', 'parent', '_name', '_prepare', '_valid' ) );

		$save = array(
			'ID'			=> $field['ID'],
			'post_status'	=> 'publish',
			'post_type'		=> 'ultimate-sm-field',
			'post_title'	=> $field['label'],
			'post_name'		=> $field['key'],
			'post_excerpt'	=> $field['name'],
			'post_content'	=> maybe_serialize( $_field ),
			'post_parent'	=> $field['parent'],
			'menu_order'	=> $field['menu_order'],
		);

		if( $specific ) {
			$specific[] = 'ID';
			$save = self::$helperInst->getSubArray( $save, $specific );
		}

		remove_filter( 'content_save_pre', 'wp_targeted_link_rel' );

		$save = wp_slash( $save );

		if( $field['ID'] ) {
			wp_update_post( $save );
		} else	{
			$field['ID'] = wp_insert_post( $save );
		}        

		return $field;
	}

	public static function validateField( $field = array() ) {

		if( is_array($field) && !empty($field['_valid']) ) {
			return $field;
		}

		$field = wp_parse_args($field, array(
			'ID'				=> 0,
			'key'				=> '',
			'label'				=> '',
			'name'				=> '',
			'prefix'			=> '',
			'type'				=> 'text',
			'value'				=> null,
			'menu_order'		=> 0,
			'instructions'		=> '',
			'required'			=> false,
			'id'				=> '',
			'class'				=> '',
			'conditional_logic'	=> false,
			'parent'			=> 0,
			'wrapper'			=> array()
		));

		$field['ID'] = (int) $field['ID'];
		$field['menu_order'] = (int) $field['menu_order'];
		$field['wrapper'] = wp_parse_args($field['wrapper'], array(
			'width'				=> '',
			'class'				=> '',
			'id'				=> ''
		));

		$field['_name'] = $field['name'];
		$field['_valid'] = 1;      

		return $field;
	}

	public static function getFieldPost( $id = 0 ) {

		if( is_numeric($id) ) {
			return get_post( $id );

		}

	}

	public static function isFieldKey( $id = '' ) {

		if( is_string($id) && substr($id, 0, 6) === 'field_' ) {
			return true;
		}

	}

	public static function getFieldGroupEditLink( $post_id ) {
		if( $post_id ) {
			return admin_url('post.php?post=' . $post_id . '&action=edit');
		}
		return '';
	}
}
