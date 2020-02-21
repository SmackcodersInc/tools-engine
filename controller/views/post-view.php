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
		add_action('save_post', 						array(self::$instance, 'savePost'), 10, 2);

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

	public function savePost( $post_id, $post ) {

		self::$instance->postSave( $post_id );

		if( post_type_supports($post->post_type, 'revisions') ) {
			self::$instance->savePostRevision( $post_id );
		}

		return $post_id;	

	}

	public static function savePostRevision( $post_id = 0 ) {

		$revision = self::$instance->getPostLatestRevision( $post_id );

		if( $revision ) {

			self::$instance->copyPostMeta( $post_id, $revision->ID );

		}

	}

	public static function copyPostMeta($from_post_id = 0, $to_post_id = 0){

		$meta = self::$instance->getMeta( $from_post_id );

		if( $meta ) {

			$meta = wp_slash( $meta );

			foreach( $meta as $name => $value ) {
				self::$instance->postUpdateMetadata( $to_post_id, $name, $value );	
			}

		}
	}

	public static function getPostLatestRevision( $post_id ) {

		$revisions = wp_get_post_revisions( $post_id );
		$revision = array_shift($revisions);
		return $revision;	

	}

	public static function postSave($post_id = 0){

		if( empty($_POST['ulimate_smack_fields']) ) {
			return false;
		}

		do_action( 'save_post', $post_id );
		add_action( 'save_post', array(self::$instance,'doSave' ));

		return true;

	}

	public static function doSave( $post_id = 0 ) {

		if( $_POST['ulimate_smack_fields'] ) {
			self::$instance->postUpdateValues( $_POST['ulimate_smack_fields'], $post_id );
		}	

	}

	public static  function postUpdateValues($values = array(), $postId = 0){

		foreach( $values as $key => $value ) {

			$field = self::$instance->getField( $key );

			if( $field ) {
				self::$instance->postUpdateValue( $value, $postId, $field );
			}

		}

	}

	public static function getField( $id = 0 ) {

		// Allow WP_Post to be passed.
		if( is_object($id) ) {
			$id = $id->ID;
		}

		// Check store.
		$store = acf_get_store( 'fields' );
		if( $store->has( $id ) ) {
			return $store->get( $id );
		}

		// Check local fields first.
		if( acf_is_local_field($id) ) {
			$field = acf_get_local_field( $id );

			// Then check database.
		} else {
			$field = acf_get_raw_field( $id );
		}

		// Bail early if no field.
		if( !$field ) {
			return false;
		}

		// Validate field.
		$field = acf_validate_field( $field );

		// Set input prefix.
		$field['prefix'] = 'acf';

		/**
		 * Filters the $field array after it has been loaded.
		 *
		 * @date	12/02/2014
		 * @since	5.0.0
		 *
		 * @param	array The field array.
		 */
		$field = apply_filters( "acf/load_field", $field );

		// Store field using aliasses to also find via key, ID and name.
		$store->set( $field['key'], $field );
		$store->alias( $field['key'], $field['ID'], $field['name'] );

		// Return.
		return $field;
	}

	public static function postUpdateValue($value = null, $postId = 0, $field ){

		if( $value === null ) {
			return self::$instance->postDeleteValue( $postId, $field );
		}

		$return = acf_update_metadata( $postId, $field['name'], $value );

		self::$instance->postUpdateMetadata( $postId, $field['name'], $field['key'], true );

		acf_flush_value_cache( $postId, $field['name'] );

		return $return;

	}

	public static function postUpdateMetadata( $post_id = 0, $name = '', $value = '', $hidden = false ) {

		$data = array(
			'type'	=> 'post',
			'id'	=> 0
		);

		if( is_numeric($post_id) ) {
			$data['id'] = (int) $post_id;

		} elseif( is_string($post_id) ) {

			$bits = explode( '_', $post_id );
			$id = array_pop( $bits );
			$type = implode( '_', $bits );

			if( function_exists("get_{$type}_meta") && is_numeric($id) ) {
				$data['type'] = $type;
				$data['id'] = (int) $id;

			} elseif( taxonomy_exists($type) && is_numeric($id) ) {
				$data['type'] = 'term';
				$data['id'] = (int) $id;

			} else {
				$data['type'] = 'option';
				$data['id'] = $post_id;
			}
		}	
		if( $type === 'option' ) {

			$value = wp_unslash( $value );
			$autoload = (bool) acf_get_setting('autoload');
			return update_option( "{$id}_{$name}", $value, $autoload );

		}
		else{

			return update_metadata( $type, $id, "{$name}", $value );

		}
	}

	public static function postDeleteValue( $post_id, $field ) {

		$return = self::$instance->postDeleteMetaData( $post_id, $field['name'] );
		self::$instance->postDeleteMetaData( $post_id, $field['name'], true );
		return $return;

	}

	public static function postDeleteMetaData( $post_id = 0, $name = '', $hidden = false ) {

		extract( self::$instance->decodePostId()($post_id) );
		$prefix = $hidden ? '_' : '';

		if( !$id ) {
			return false;
		}

		if( $type === 'option' ) {
			$autoload = (bool) acf_get_setting('autoload');
			return delete_option( "{$prefix}{$id}_{$name}" );

		} else {
			return delete_metadata( $type, $id, "{$prefix}{$name}" );
		}
	}

	public static function decodePostId( $post_id = 0 ) {

		$data = array(
			'type'	=> 'post',
			'id'	=> 0
		);

		if( is_numeric($post_id) ) {
			$data['id'] = (int) $post_id;

		} elseif( is_string($post_id) ) {

			$bits = explode( '_', $post_id );
			$id = array_pop( $bits );
			$type = implode( '_', $bits );

			if( function_exists("get_{$type}_meta") && is_numeric($id) ) {
				$data['type'] = $type;
				$data['id'] = (int) $id;

			} elseif( taxonomy_exists($type) && is_numeric($id) ) {
				$data['type'] = 'term';
				$data['id'] = (int) $id;

			} else {
				$data['type'] = 'option';
				$data['id'] = $post_id;
			}
		}

	}

}
