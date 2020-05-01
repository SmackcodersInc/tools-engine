<?php

namespace Smackcoders\ULTIMATECF;

if ( ! defined( 'ABSPATH' ) ) {
	die;
}

/**
 * Class UltimateField
 * @package Smackcoders\ULTIMATECF
 */
class UltimateFields
{
	protected static $instance = null,$plugin,$helperInst,$groupInst,$formTaxInst;

	/**
	 * UltimateField constructor.
	 */
	public function __construct()
	{

	}

	/**
	 * UltimateField Instances
	 */
	public static function getInstance() {
		if ( null == self::$instance ) {
			self::$instance = new self;
			self::$plugin = Plugin::getInstance();
			self::$groupInst = FieldGroup::getInstance();
			self::$helperInst = UltimateHelper::getInstance();
			self::$formTaxInst=Taxonomy::getInstance();
			
		}
		return self::$instance;
	}
   
	
	public static function updateField( $field, $specific = array() ) {
		// die('90');
		//global $wpdb;
		//$post_ids = $wpdb->get_results('SELECT MAX(ID) FROM wp_posts');
		//$postid=json_decode(json_encode($post_ids),true);
		//$post_id=$postid[0]['MAX(ID)'];
		//error_log(print_r(['id1'=>$postid[0]['MAX(ID)']],true),3,'/var/log/err1.log');	
		$field = self::$instance->validateField( $field );
		$field = wp_unslash( $field );        
		$field = self::$groupInst->parseType( $field );

		if( $field['conditional_logic'] ) {

			$field['conditional_logic'] = array_filter( $field['conditional_logic'] );
			$field['conditional_logic'] = array_values( $field['conditional_logic'] );
			$field['conditional_logic'] = array_map( 'array_filter', $field['conditional_logic'] );
			$field['conditional_logic'] = array_map( 'array_values', $field['conditional_logic'] );

		}
        //s $field['parent']=$field_group['ID'];
		if( $field['parent'] && !is_numeric($field['parent']) ) { //die('90');
			$parent = self::$instance->getFieldPost( $field['parent'] );
			$field['parent'] = $parent ? $parent->ID : 0;
		}

		$_field = $field;
		self::$groupInst->extractVars( $_field, array( 'ID', 'key', 'label', 'name', 'prefix', 'value', 'menu_order', 'id', 'class', 'parent', '_name', '_prepare', '_valid' ) );

		$save = array(
			'ID'			=> $field['ID'],
			'post_status'	=> 'publish',
			'post_type'		=> 'smack-field',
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
		//error_log(print_r(['save'=>$save],true),3,'/var/log/err1.log');
		remove_filter( 'content_save_pre', 'wp_targeted_link_rel' );

		$save = wp_slash( $save );
       // $field['ID']=60;
		if( $field['ID'] ) {
			wp_update_post( $save );
		} else	{
			$field['ID'] = wp_insert_post( $save );
		}        
	   //  echo wp_json_encode($field);
	  // error_log(print_r(['field1212' =>$field],true),3,'/var/log/err1.log');
		return $field;
	}

	public static function validateField( $field = array() ) {
       // error_log(print_r(['fieldvalidate1' => $field],true),3,'/var/log/err1.log');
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
		//error_log(print_r(['fieldvalidate' => $field],true),3,'/var/log/err1.log');    
        // print_r($field); //die('12');
		return $field;
	}

	public static function getFieldPost( $id = 0 ) {
		//die('12');
		if( is_numeric($id) ) { //die('1');
			return get_post( $id );

		}
		elseif( is_string($id) ) { //die('2');
		
			// Determine id type.
			$type = self::$instance->isFieldKey($id) ? 'key' : 'name';
			
			// Try cache.
			$cache_key = self::$instance->acf_cache_key( "getFieldPost:$type:$id" );
			$post_id = wp_cache_get( $cache_key, 'smack-field' );
			if( $post_id === false ) { 
				
				// Query posts.
				$posts = get_posts(array(
					'posts_per_page'			=> 1,
					'post_type'					=> 'smack-field',
					'orderby' 					=> 'menu_order title',
					'order'						=> 'ASC',
					'suppress_filters'			=> false,
					'cache_results'				=> true,
					'update_post_meta_cache'	=> false,
					'update_post_term_cache'	=> false,
					"acf_field_$type"			=> $id
				));
				//error_log(print_r(['posts' => $posts],true),3,'/var/log/err1.log');
				// Update $post_id with a non false value.
				$post_id = $posts ? $posts[0]->ID : 0;
				
				// Update cache.
			//	wp_cache_set( $cache_key, $post_id, 'acf' );
			}
			
			// Check $post_id and return the post when possible.
			if( $post_id ) {
				return get_post( $post_id );
			}
		}
		//error_log(print_r(['postid' => $post_id],true),3,'/var/log/err1.log');
		// Return false by default.
		return false;

	}
    public static function acf_cache_key($key = ''){ //die('90');
		return apply_filters( "get_cache_key", $key, $key );
	}
	public static function isFieldKey( $id = '' ) {
        //die('4');
		if( is_string($id) && substr($id, 0, 6) === 'field_' ) { //die('3');
			return true;
		}

	}
	public static function getField( $id = 0 ) { 
		
		 if( is_object($id) ) { 
			 $id = $id->ID;
		 }
		/* $store = self::$formTaxInst->getStore( 'fields' );
		 if( $store->has( $id ) ) {die('0');
			 return $store->get( $id );
		 }
		 
		 // Check local fields first.
		 if( self::$instance->acf_is_local_field($id) ) {
			 $field = self::$instance->acf_get_local_field( $id );
		 
		 // Then check database.
		 } else {
			 $field =self::$instance->getRawField( $id );
		 }
		 
		 
 
		 if( !$field ) {
			 return false;
		 }*/
		 $field =self::$instance->getRawField( $id );
		 $field = self::$instance->validateField( $field );
 
		 $field['prefix'] = 'smack-field';
 
		// $field = apply_filters( "acf/load_field", $field ); 
		// print_r($field);
		 return $field;
	 }
	 public static function acf_get_local_field( $key = '' ) {
		return self::$instance->acf_get_local_store( 'fields' )->get( $key );
	}
	 public static function acf_is_local_field( $key = '' ) {
		return self::$instance->acf_get_local_store( 'fields' )->has( $key );
	}
	 public static function acf_get_local_store( $name = '' ) {
	
		// Check if enabled.
		if( self::$instance->acf_is_local_enabled() ) {
			return self::$instance->acf_get_store( "local-$name" );
		
		// Return dummy store if not enabled.
		} else {
			return self::$instance->acf_get_store( "local-empty" );
		}
	}
	public static function acf_is_local_enabled() {
		return ( self::$instance->acf_is_filter_enabled('local') && self::$instance->acf_get_setting('local') );
	}
	public static function acf_get_setting( $name, $value = null ) {
	
		// validate name
		$name =self::$instance-> acf_validate_setting( $name );
		
		// check settings
		if( self::$instance->has_setting($name) ) {
			$value = self::$instance->get_setting( $name );
		}
		
		// filter
		$value = apply_filters( "acf/settings/{$name}", $value );
		
		// return
		return $value;
	}
	public static function has_setting( $name ) {
		return isset(self::$instance->settings[ $name ]);
	}
	public static function settings( $customizer ) {
		
		// vars
		$data = array();
		$settings = $customizer->settings();
		
		
		// bail ealry if no settings
		if( empty($settings) ) return false;
		
		
		// loop over settings
		foreach( $settings as $setting ) {
			
			// vars
			$id = $setting->id;
			
			
			// verify settings type
			if( substr($id, 0, 6) == 'widget' || substr($id, 0, 7) == 'nav_menu' ) {
				// allow
			} else {
				continue;
			}
			
			
			// get value
			$value = $setting->post_value();	
			
			
			// bail early if no acf
			if( !is_array($value) || !isset($value['smack-field']) ) continue;
			
			
			// set data	
			$setting->acf = $value['acf'];
			
			
			// append
			$data[] = $setting;
						
		}
		
		
		// bail ealry if no settings
		if( empty($data) ) return false;
		
		
		// return
		return $data;
		
	}
	public static function get_setting( $name ) {
		return isset(self::$instance->settings[ $name ]) ? self::$instance->settings[ $name ] : null;
	}
	public static function acf_validate_setting( $name = '' ) {
		return apply_filters( "acf/validate_setting", $name );
	}
	public static function acf_is_filter_enabled( $name = '' ) {
		return self::$instance->acf_get_store( 'filters' )->get( $name );
	}
	public static function acf_get_store( $name = '' ) {
		global $acf_stores;
		return isset( $acf_stores[ $name ] ) ? $acf_stores[ $name ] : false;
	}
	 public static function getRawField( $id = 0 ) {
		//die('1245');
		// Get raw field from database.
		$post =self::$instance-> getFieldPost( $id );
		//error_log(print_r(['post' => $post],true),3,'/var/log/err1.log');

		//print_r($post);//die('124');
		if( !$post ) { //die('90');
			return false;
		}
		
		// Bail early if incorrect post type.
		if( $post->post_type !== 'smack-field' ) {
			return false;
		}
		
		// Unserialize post_content.
		$field = (array) maybe_unserialize( $post->post_content );
		
		// update attributes
		$field['ID'] = $post->ID;
		$field['key'] = $post->post_name;
		$field['label'] = $post->post_title;
		$field['name'] = $post->post_excerpt;
		$field['menu_order'] = $post->menu_order;
		$field['parent'] = $post->post_parent;
	   // print_r($field);
	  // error_log(print_r(['fields' => $field],true),3,'/var/log/err1.log');
		// Return field.
		return $field;
	}
	function getFields( $parent ) {
	
		// Allow field group selector as $parent.
		if( !is_array($parent) ) { 
			$parent = self::$groupInst->getFieldGroup( $parent );//print_r($parent);
			if( !$parent ) {
				return array();
			}
		}
		
		// Vars.
	//	$fields = array();
		
		// Check local fields first.
		/*if( acf_have_local_fields($parent['key']) ) {
			$raw_fields = acf_get_local_fields( $parent['key'] );
			foreach( $raw_fields as $raw_field ) {
				$fields[] = self::$instance->getField( $raw_field['key'] );
			}
		
		// Then check database.
		}*/// else {
			$raw_fields = self::$instance->getRawFields( $parent['ID'] );
			//error_log(print_r(['fieldsraw' => $raw_fields],true),3,'/var/log/err1.log');
			foreach( $raw_fields as $raw_field ) {
				$fields[] = self::$instance->getField( $raw_field['ID'] );
			}
		//}
		//error_log(print_r(['fields123' => $fields],true),3,'/var/log/err1.log');
		/**
		 * Filters the $fields array.
		 *
		 * @date	12/02/2014
		 * @since	5.0.0
		 *
		 * @param	array $fields The array of fields.
		 */
		//$fields = apply_filters( 'acf/load_fields', $fields, $parent );
		//print_r($fields);
		// Return fields
		return $fields;	
	}
	public static function getRawFields( $id = 0 ) {
	//	die('12');
	
			
			// Query posts.
			$posts = get_posts(array(
				'posts_per_page'			=> -1,
				'post_type'					=> 'smack-field',
				'orderby'					=> 'menu_order',
				'order'						=> 'ASC',
				'suppress_filters'			=> true, // DO NOT allow WPML to modify the query
				'cache_results'				=> true,
				'update_post_meta_cache'	=> false,
				'update_post_term_cache'	=> false,
				//'post_parent'				=> $id,
				'post_status'				=> array('publish', 'trash'),
			));
			
			// Update $post_ids with a non false value.
			$post_ids = array();
			foreach( $posts as $post ) {
				$post_ids[] = $post->ID;
			}
			
		//error_log(print_r(['post' => $posts],true),3,'/var/log/err1.log');
			
		
		// Loop over ids and populate array of fields.
		$fields = array();
		foreach( $post_ids as $post_id ) {
			$fields[] =self::$instance->getRawField( $post_id );
		}
		//error_log(print_r(['fieldsraw1' => $fields],true),3,'/var/log/err1.log');
		//print_r($fields);
	//die('1');
		// Return fields.
		return $fields;
	}
	
}

