<?php

namespace Smackcoders\ULTIMATECF;

if ( ! defined( 'ABSPATH' ) ) {
	die;
}

/**
 * Class LocationRule
 * @package Smackcoders\ULTIMATECF
 */
class FieldGroup
{
	protected static $instance = null,$plugin,$helperInst,$fieldInst,$postinst;

	/**
	 * FieldGroup constructor.
	 */
	public function __construct()
	{

	}

	/**
	 * FieldGroup Instances
	 */
	public static function getInstance() {
		if ( null == self::$instance ) {
			self::$instance = new self;
			self::$plugin = Plugin::getInstance();
			self::$helperInst = UltimateHelper::getInstance();
			self::$fieldInst =  UltimateFields::getInstance();
			self::$postinst=PostView::getInstance();
			self::$instance->doHooks();
		}
		return self::$instance;
	}

	public static function doHooks(){
	//	add_action('save_post', array(self::$instance, 'save_post'), 10, 2);
	//add_action('wp_ajax_saveFields',array(self::$instance, 'save_post'), 10, 2);
	}

/*	public static function save_post($post_id,$post){
//		echo '<pre>';print_r($_POST);
		//die('d');
		//return true;
		if( defined('DOING_AUTOSAVE') && DOING_AUTOSAVE ) {
			return $post_id; 
		}

		if( $post->post_type !== 'ultimate-field-group' ) { 
			return $post_id;
		}

		if( wp_is_post_revision($post_id) ) { 
			return $post_id;
		}				

		if( empty($_POST['ultimate_smack_fields']) ) {
           
			foreach( $_POST['ultimate_smack_fields'] as $field ) {

				$specific = false;
				$save = self::$helperInst->formattedVar( $field, 'save' );							

				if( $save == 'meta' ) {
					$specific = array(
						'menu_order',
						'post_parent',
					);
				}

				if( !$field['parent'] ) {
					$field['parent'] = $post_id;
				}

				self::$fieldInst->updateField( $field, $specific );

			}
		}

		/*if( $_POST['ultimate_smack_delete_fields'] ) {

			$ids = explode('|', $_POST['ultimate_smack_delete_fields']);
			$ids = array_map( 'intval', $ids );

			foreach( $ids as $id ) {

				if( !$id ) continue;
				acf_delete_field( $id );

			}			

		}
		
		$_POST['field_group_name']['ID'] = $post_id;
	//	$_POST['field_group_name'] = $_POST['post_title'];        
		self::$instance->updateFieldGroup( $_POST['field_group_name'] );
		return $post_id;
	}*/

	public static function updateFieldGroup( $field_group ) {
      // die('123');
		$field_group = self::$instance->validateFieldGroup( $field_group );
		$field_group = wp_unslash( $field_group );		
		$field_group = self::$instance->parseType( $field_group );

		if( !$field_group['location'] ) { 
			$fieldgrp1=$_POST['ultimate_field_group'];
		$field_group['location']=str_replace( "\\", "", $fieldgrp1 );
		$field_group['location'] = json_decode( $field_group['location'], true );

			//$field_group['location'] = array_filter( $field_group['location'] );
			//$field_group['location'] = array_values( $field_group['location'] );

		}

		$_field_group = $field_group;
		self::$instance->extractVars( $_field_group, array( 'ID', 'key', 'title', 'menu_order', 'fields', 'active', '_valid' ) );
         
		$save = array(
			'ID'			=> $field_group['ID'],
			'post_status'	=> $field_group['active'] ? 'publish' : 'smack-disabled',
			'post_type'		=> 'ultimate-field-group',
			'post_title'	=> $field_group['title'],
			'post_name'		=> $field_group['key'],
			'post_excerpt'	=> sanitize_title( $field_group['title'] ),
			'post_content'	=> maybe_serialize( $_field_group ),
			'menu_order'	=> $field_group['menu_order'],
			'comment_status' => 'closed',
			'ping_status'	=> 'closed',
		);

		$save = wp_slash( $save );
		//error_log(print_r(['save' => $save],true),3,'/var/log/err1.log');
       //  print_r($save); 
		if( $field_group['ID'] ) { //die("1");
			wp_update_post( $save );
			
		} else	{ 
			$field_group['ID'] = wp_insert_post( $save );
		}
	
	    echo wp_json_encode($field_group);
		return $field_group;
	}

	public static function validateFieldGroup( $field_group = array() ) { //die('01');
		
		if( is_array($field_group) && !empty($field_group['_valid']) ) { 
			return $field_group;
		}

		$field_group = wp_parse_args($field_group, array(
			'ID'					=> $post_id,
			'key'					=> '',
			'title'					=> $_POST['field_group_name'],
			'fields'				=> array(),
			'location'				=> array(),
			'menu_order'			=> 0,
			'position'				=> 'normal',
			'style'					=> 'default',
			'label_placement'		=> 'top',
			'instruction_placement'	=> 'label',
			'hide_on_screen'		=> array(),
			'active'				=> true,
			'description'			=> '',
		));

		$field_group['ID'] = (int) $field_group['ID'];
		//error_log(print_r(['id' => $field_group['ID']],true),3,'/var/log/err.log');
		$field_group['menu_order'] = (int) $field_group['menu_order'];
		//error_log(print_r(['menu' => $field_group['menu_order']],true),3,'/var/log/err.log');
		$field_group['_valid'] = 1;
	//	print_r($field_group);
	//error_log(print_r(['group' => $field_group],true),3,'/var/log/err1.log');	
		return $field_group;
	}

	public static function extractVars( &$array, $keys ) {
		
		$r = array();

		foreach( $keys as $key ) {

			$r[ $key ] = self::$instance->extractVar( $array, $key );

		}
	   // print_r($r);
	  // error_log(print_r(['r' => $r],true),3,'/var/log/err1.log');
		return $r;
	}

	public static function extractVar( &$array, $key, $default = null ) {

		if( is_array($array) && array_key_exists($key, $array) ) { 

			$v = $array[ $key ];
			unset( $array[ $key ] );	
			//error_log(print_r(['rwp' => $v],true),3,'/var/log/err1.log');
			return $v;

		}
		
		 //echo $default;
		// die('09') ;
		return $default;
	}
	public static function parseType( $v ) {

		if( is_string($v) ) {

			$v = trim( $v );

			if( is_numeric($v) && strval(intval($v)) === $v ) {

				$v = intval( $v );

			}

		}
		return $v;
	}

	public function getFieldGroupsView( $filter = array() ) {
		$fieldGroups = array();
		$rawFieldGroups = self::$instance->getRawFieldGroups();

		if( $rawFieldGroups ) {

			foreach( $rawFieldGroups as $rawFieldGroup ) {
				$fieldGroups[] = self::$instance->getFieldGroup( $rawFieldGroup['ID'] );
			}

		}
           // print_r($fieldGroups);
		return $fieldGroups;
	}

	public function getRawFieldGroups() {

		$posts = get_posts(array(
			'posts_per_page'			=> -1,
			'post_type'					=> 'ultimate-field-group',
			'orderby'					=> 'menu_order title',
			'order'						=> 'ASC',
			'suppress_filters'			=> false,
			'cache_results'				=> true,
			'update_post_meta_cache'	=> false,
			'update_post_term_cache'	=> false,
			'post_status'				=> array('publish', 'acf-disabled'),
		));
		$postIds = array();
		foreach( $posts as $post ) {
			$postIds[] = $post->ID;
		}
		$fieldGroups = array();

		foreach( $postIds as $postId ) {
			$fieldGroups[] = self::$instance->getRawFieldGroup( $postId );
		}

		return $fieldGroups;

	}

	public function getFieldGroup( $id = 0 ) {

		if( is_object($id) ) {
			$id = $id->ID;
		}

		$fieldGroup = self::$instance->getRawFieldGroup( $id );

		if( !$fieldGroup ) {
			return false;
		}
		$fieldGroup = self::$instance->validateFieldGroup( $fieldGroup );
		$fieldGroup = apply_filters( 'acf/get_field_group', $fieldGroup );
		$fieldGroup = apply_filters( 'acf/load_field_group', $fieldGroup );
		return $fieldGroup;

	}

	public function getRawFieldGroup( $id = 0 ) {
		$post = self::$instance->getFieldGroupPost( $id );
		if( !$post ) {
			return false;
		}
		if( $post->post_type !== 'ultimate-field-group' ) {
			return false;
		}
		$fieldGroup = (array) maybe_unserialize( $post->post_content );
		$fieldGroup['ID'] = $post->ID;
		$fieldGroup['title'] = $post->post_title;
		$fieldGroup['key'] = $post->post_name;
		$fieldGroup['menu_order'] = $post->menu_order;
		$fieldGroup['active'] = in_array($post->post_status, array('publish', 'auto-draft'));
		return $fieldGroup;
	}

	public function getFieldGroupPost( $id = 0 ) {
		if( is_numeric($id) ) {
			return get_post( $id );
		} elseif( is_string($id) ) {
			$posts = get_posts(array(
				'posts_per_page'			=> 1,
				'post_type'					=> 'ultimate-field-group',
				'post_status'				=> array('publish', 'smack-disabled', 'trash'),
				'orderby' 					=> 'menu_order title',
				'order'						=> 'ASC',
				'suppress_filters'			=> false,
				'cache_results'				=> true,
				'update_post_meta_cache'	=> false,
				'update_post_term_cache'	=> false,
				'acf_group_key'				=> $id
			));
			$post_id = $posts ? $posts[0]->ID : 0;
		}
		if( $post_id ) {
			return get_post( $post_id );
		}
		return false;	
	}
}

