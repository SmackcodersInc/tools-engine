<?php
/**
* Tools Engine plugin file. 
*
* Copyright (C) 2010-2020, Smackcoders Inc - info@smackcoders.com 
*/

namespace Smackcoders\TOOLSENGINE;

if ( ! defined( 'ABSPATH' ) ) {
	die;
}

/**
 * Class LocationRule
 * @package Smackcoders\TOOLSENGINE
 */
class FieldGroup
{
	protected static $instance = null,$plugin,$helperInst,$fieldInst,$postinst, $themeCodeInst;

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
			self::$themeCodeInst = SmackThemeCode::getInstance();
			self::$instance->doHooks();
		}
		return self::$instance;
	}

	public static function doHooks(){
		add_action('save_post', array(self::$instance, 'save_post'), 10, 2);
		add_action('wp_ajax_saveFields',array(self::$instance, 'postSave'), 10, 2);
		add_action('wp_ajax_sendIdAction',array(self::$instance,'editAction'),10,2);
		add_action('wp_ajax_smack_group_add_fields',array(self::$instance,'smack_group_add_fields'));
		add_action('wp_ajax_smack_add_groups',array(self::$instance,'smack_add_groups'));
		add_action('wp_ajax_smack_delete_field',array(self::$instance,'smack_delete_field'));
		add_action('wp_ajax_ultimate_group_field',array(self::$instance,'ultimate_group_field'));
	}

	public static function save_post($post_id,$post){
		
		return true;
		//return $post_id;
		if( defined('DOING_AUTOSAVE') && DOING_AUTOSAVE ) {
			return $post_id; 
		}

		if( $post->post_type !== 'tools-engine' ) { 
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

		if( $_POST['ultimate_smack_delete_fields'] ) {

			$ids = explode('|', $_POST['ultimate_smack_delete_fields']);
			$ids = array_map( 'intval', $ids );

			foreach( $ids as $id ) {
				if( !$id ) continue;
				smack_delete_field( $id );
			}			
		}
		
		$_POST['field_group_name']['ID'] = $post_id;
	       
		//self::$instance->updateFieldGroup( $_POST['field_group_name'] );
		return $post_id;
	}
	
	public static function postSave($post_id){
		
		global $wpdb;
		$location = str_replace( "\\", "", $_POST['ultimate_field_group']);
		$location = json_decode($location,true);
		$position = wp_unslash($_POST['position']);
		$position = json_decode($position,true);
		$style = wp_unslash($_POST['style']);
		$style = json_decode($style,true);
	
		if(sanitize_text_field($_POST['type_rule']) == 'advanced'){
			foreach ($location as $keyloc=>$values){
				if(is_array($values)){
					$locations=$values[0];
					$posttypes=$values[0]['group_0'][0]['rule_0'][0]['param'];
					$posttype=$values[0]['group_0'][0]['rule_0'][2]['value'];
				}
			}
		}
		elseif(sanitize_text_field($_POST['type_rule']) == 'basic'){
			$locations = $location;
			// $locations = [];
			// foreach($location[0]['postTypes'] as $post_types){
			// 	if($post_types['selected']){
			// 		$locations['posttype'][] = $post_types['label'];
			// 	}
			// }
			// foreach($location[1]['users'] as $user_types){
			// 	if($user_types['selected']){
			// 		$locations['user'][] = $user_types['label'];
			// 	}
			// }
			// foreach($location[2]['taxonomies'] as $taxo_types){
			// 	if($taxo_types['selected']){
			// 		$locations['taxonomy'][] = $taxo_types['label'];
			// 	}
			// }
		}

		$labelins= wp_unslash($_POST['label_placement']);
		$labelins=json_decode($labelins,true);
		$inst=wp_unslash($_POST['instruction_placement']);
		$inst=json_decode($inst,true);
		$hide=wp_unslash( $_POST['hide_on_screen']);
		$hide=json_decode($hide,true);
		
		if( wp_is_post_revision($post_id) ) { 
			return $post_id;
		}
		
		//check for empty field name and group name
		if( !empty($_POST['ultimate_smack_fields']) ) {
			$fields = $_POST['ultimate_smack_fields'];
			$field = str_replace( "\\", "", $fields );
			$field = json_decode( $field, true );

			$missing_array = [];
			foreach($field as $field_key => $field_value){
				foreach($field_value as $field_per_value){
					if(empty($field_per_value[3]['label'])){
						array_push($missing_array, $field_per_value[5]['type']);
					}
				}
			}
			
			if(!empty($missing_array[0])){
				$missing_fields = implode(',', $missing_array);
				$missing_field = rtrim($missing_fields, ',');
				$response['success'] = false;
				$response['message'] = "Field name is mandatory for ". $missing_field . "field";
				echo wp_json_encode($response);
				wp_die();	
			}

			if(empty($_POST['field_group_name'])){
				$response['success'] = false;
				$response['message'] = "Group name is mandatory";
				echo wp_json_encode($response);
				wp_die();
			}
		}
		
		$fieldGroup=array(
			'ID'                    =>0,
			'key'                   =>$_POST['key'],
			'title'                 =>$_POST['field_group_name'],
			'location'				=> $locations,
			'menu_order'			=> 0,
			'position'				=> $position['value'],
			'style'					=> $style['value'],
			'label_placement'		=> $labelins['value'],
			'instruction_placement'	=> $inst['value'],
			'hide_on_screen'		=> array(),
			'active'				=> $_POST['active'],
			'description'			=> $_POST['description'],
			'type_rule'         => $_POST['type_rule'],
		);
	
		//$posttype=$_POST['posttype'];
		//$actiontype=$_POST['postaction'];
		$url=$_POST['url'];
		
		$parse=parse_url($url, PHP_URL_QUERY);
		$par=explode("=",$parse);
		$par1=explode("&",$par[1]);
		$id=$par1[0];
		$action=$par[2];
		$grp=self::$instance->updateFieldGroup( $fieldGroup,$url,$id);
		
		$Id=$grp['ID'];
	   
		$required_fields = [];
		if( !empty($_POST['ultimate_smack_fields']) ) {
			
			$fields=$_POST['ultimate_smack_fields'];
			$field = str_replace( "\\", "", $fields );
			$field = json_decode( $field, true );
		
			$key=str_replace("\\","",$_POST['key']);
			$key=json_decode($key,true);

			for($i=0;$i<count($field);$i++){
			
				foreach ($field[$i] as $fieldkey1){
					$newArray = array();
					foreach($fieldkey1 as $key => $value) {
								
						foreach($value as $key2 => $value2) {	
							$newArray[$key2] = $value2;		 
						}
						
						$specific = false;
						$save = self::$helperInst->formattedVar( $newArray, 'save' );							
					
						if( $save == 'meta' ) {
							$specific = array(
								'menu_order',
								'post_parent',
							);
						}
						/* if(!$newArray['ID']){
							$newArray['ID']=$_POST['field_id'];
						}*/
						if( !$newArray['parent'] ) {
							$newArray['parent'] = $Id;
						}
					}
					$field1=self::$fieldInst->updateField( $newArray, $specific ,$action, $i);	
				
					if(!empty($field1['required'])){
						array_push($required_fields,  'wp-smack-'. $field1['_name']);
					}	
				}
			}	
		}
		
		//$check_for_existing_required_fields = get_option('wp_smack_required_fields');
		//update_option('wp_smack_required_fields', $required_fields);
	
		$field_grp_array = [];
		$field_grp_array['title'] = $grp['title'];
		$fields=self::$fieldInst->getFields($grp['ID']);
	
		$result['field_group_name'] = $grp['title'];
		$url=admin_url('post.php?post=' . $grp['ID'] . '&action=edit');
		if($grp['title']){
			$result['success']= true;
		}
		else{
		 	$result['success']= false;
	   	}
	   	//if($field1['parent']==$grp['ID']){
			$result['fields']=$fields;
	  	// }  
	   

		if(sanitize_text_field($_POST['type_rule']) == 'advanced'){
			// added code to change term id to term name
			foreach($grp['location']['group_0'][0] as $fieldGroupKeys => $fieldGroupValues){
				$posttypes = $fieldGroupValues[0]['param'];
				$operator = $fieldGroupValues[1]['operator'];
				$posttype = $fieldGroupValues[2]['value'];

				if($posttypes == 'Post Taxonomy' && $operator == 'is equal to'){
					$term_name = get_term( $posttype )->name;
					$grp['location']['group_0'][0][$fieldGroupKeys][2]['value'] = $term_name;
				}

				if($posttypes == 'Post Category' && $operator == 'is equal to'){
					$term_name = $wpdb->get_var("SELECT name FROM {$wpdb->prefix}terms WHERE slug = '$posttype'");
					$fieldGroup['location']['group_0'][0][$fieldGroupKeys][2]['value'] = $term_name;
				}
			}		
		}
		
	   	$result['location']=$grp['location'];
		$result['url']=$url;	
		$result['code'] = self::$themeCodeInst->smack_theme_code($grp['ID']);

		echo wp_json_encode($result);
		wp_die();			
	}
	
	public static function updateFieldGroup( $field_group ,$url,$id) {
		
		$field_group = self::$instance->validateFieldGroup( $field_group );
		$field_group = wp_unslash( $field_group );		
		$field_group = self::$instance->parseType( $field_group );

		$_field_group = $field_group;
		
		self::$instance->extractVars( $_field_group, array( 'ID', 'key', 'title', 'menu_order', 'fields', 'active', '_valid' ) );
		if(is_numeric($id)){
			$save = array(
				'ID'			=> $id,
				'post_status'	=> $field_group['active'] == 'true' ? 'publish' : 'smack-disabled',
				'post_type'		=> 'tools-engine',
				'post_title'	=> $field_group['title'],
				'post_name'		=> $field_group['key'],
				'post_excerpt'	=> sanitize_title( $field_group['title'] ),
				'post_content'	=> maybe_serialize( $_field_group ),
				'menu_order'	=> $field_group['menu_order'],
				'comment_status' => 'closed',
				'ping_status'	=> 'closed',
			);
		}
		else{
			$save = array(
				'ID'			=> $field_group['ID'],
				'post_status'	=> $field_group['active'] ? 'publish' : 'smack-disabled',
				'post_type'		=> 'tools-engine',
				'post_title'	=> $field_group['title'],
				'post_name'		=> $field_group['key'],
				'post_excerpt'	=> sanitize_title( $field_group['title'] ),
				'post_content'	=> maybe_serialize( $_field_group ),
				'menu_order'	=> $field_group['menu_order'],
				'comment_status' => 'closed',
				'ping_status'	=> 'closed',
			);
		}

		$save = wp_slash( $save );
		
		if ($field_group['ID']!= 0){
		//	$field_group['ID'] = wp_insert_post( $save );
		   wp_update_post( $save );
		}
		else {
			$field_group['ID'] = wp_insert_post( $save );	
		}
		return $field_group;	
	}

    public static function editAction(){

		$id=$_POST['post_id'];
		$action=$_POST['action_type'];
		global $wpdb;
		if($action=='edit'){
			$result['success']=true;
		}
		$fieldgrp_title=$wpdb->get_results("SELECT post_title from {$wpdb->prefix}posts where ID=$id");
	
		$fieldGroup = self::$instance->getFieldGroup($id);
		$fields = self::$fieldInst->getFields($fieldGroup);
	
		if($fieldGroup['type_rule'] == 'advanced'){
			// added code to change term id to term name
			foreach($fieldGroup['location']['group_0'][0] as $fieldGroupKeys => $fieldGroupValues){
				$posttypes = $fieldGroupValues[0]['param'];
				$operator = $fieldGroupValues[1]['operator'];
				$posttype = $fieldGroupValues[2]['value'];

				if($posttypes == 'Post Taxonomy' && $operator == 'is equal to'){
					$term_name = get_term( $posttype )->name;
					$fieldGroup['location']['group_0'][0][$fieldGroupKeys][2]['value'] = $term_name;
				}

				if($posttypes == 'Post Category' && $operator == 'is equal to'){
					$term_name = $wpdb->get_var("SELECT name FROM {$wpdb->prefix}terms WHERE slug = '$posttype'");
					$fieldGroup['location']['group_0'][0][$fieldGroupKeys][2]['value'] = $term_name;
				}				
			}
		}
	
		$result['post_title']=$fieldgrp_title;
		$result['fields']=$fields;
		$result['location']=$fieldGroup['location'];
		$result['active']=$fieldGroup['active'];
		$result['style']=$fieldGroup['style'];
		$result['position']=$fieldGroup['position'];
		$result['label_placement']=$fieldGroup['label_placement'];
		$result['instruction_placement']=$fieldGroup['instruction_placement'];
		$result['menu_order']=$fieldGroup['menu_order'];
		$result['description']=$fieldGroup['description'];
		$result['type_rule']=$fieldGroup['type_rule'];
		$result['hide_on_screen']=$fieldGroup['hide_on_screen'];
		$result['key']=$fieldGroup['key'];
		//$result['url']=$url;
		$result['code'] = self::$themeCodeInst->smack_theme_code($id);
	
		echo wp_json_encode($result);
		wp_die();		
	}

	public static function validateFieldGroup( $field_group = array() ) { 
		
		if( is_array($field_group) && !empty($field_group['_valid']) ) { 
			return $field_group;
		}

		$field_group = wp_parse_args($field_group, array(
		 'ID'		    		=> 0,
		 'key'                => '',
		'title'					=> '',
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
		'type_rule'             => 'basic',
		));

		$field_group['ID'] = (int) $field_group['ID'];
		$field_group['menu_order'] = (int) $field_group['menu_order'];
		$field_group['_valid'] = 1;
		return $field_group;
	}

	public static function extractVars( &$array, $keys ) {
		$r = array();
		foreach( $keys as $key ) {
			$r[ $key ] = self::$instance->extractVar( $array, $key );
		}
		return $r;
	}

	public static function extractVar( &$array, $key, $default = null ) {
		if( is_array($array) && array_key_exists($key, $array) ) { 
			$v = $array[ $key ];
			unset( $array[ $key ] );	
		}	 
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
		
		return $fieldGroups;
	}

	public function getRawFieldGroups() {

		$posts = get_posts(array(
			'posts_per_page'			=> -1,
			'post_type'					=> 'tools-engine',
			'orderby'					=> 'menu_order title',
			'order'						=> 'ASC',
			'suppress_filters'			=> false,
			'cache_results'				=> true,
			'update_post_meta_cache'	=> false,
			'update_post_term_cache'	=> false,
			'post_status'				=> array('publish', 'smack-disabled'),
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
		
		return $fieldGroup;
	}

	public function getRawFieldGroup( $id = 0 ) {
		$post = self::$instance->getFieldGroupPost( $id );
	
		if( !$post ) {
			return false;
		}
		if( $post->post_type !== 'tools-engine' ) {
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
				'post_type'					=> 'tools-engine',
				'post_status'				=> array('publish', 'smack-disabled', 'trash'),
				'orderby' 					=> 'menu_order title',
				'order'						=> 'ASC',
				'suppress_filters'			=> false,
				'cache_results'				=> true,
				'update_post_meta_cache'	=> false,
				'update_post_term_cache'	=> false,
				'ultimate_smack_group_key'	=> $id
			));
			$post_id = $posts ? $posts[0]->ID : 0;
		}
		if( $post_id ) {
			return get_post( $post_id );
		}
		return false;	
	}

	public function smack_group_add_fields(){
		$group_id = $_POST['group_id'];

		$fieldGroup=self::$instance->getFieldGroup($group_id);
		$fields=self::$fieldInst->getFields($fieldGroup);
		
		$result['success']=true;
		$result['fields']=$fields;

		echo wp_json_encode($result);
		wp_die();
	}

	public function ultimate_group_field(){
		global $wpdb;
	
		$group_name = $_POST['field_group_name'];
		$Id = $wpdb->get_var("SELECT ID FROM {$wpdb->prefix}posts WHERE post_title = '$group_name' ");
		// $Id=$grp['ID'];
	
		if( !empty($_POST['ultimate_smack_fields']) ) {
			
			$fields=$_POST['ultimate_smack_fields'];
			$field = str_replace( "\\", "", $fields );
			$field = json_decode( $field, true );
		
			$key=str_replace("\\","",$_POST['key']);
			$key=json_decode($key,true);
		
			for($i=0;$i<count($field);$i++){
			
				foreach ($field[$i] as $fieldkey1){
					$newArray = array();
					foreach($fieldkey1 as $key => $value) {
								
						foreach($value as $key2 => $value2) {	
							$newArray[$key2] = $value2;		 
						}
						
						$specific = false;
						$save = self::$helperInst->formattedVar( $newArray, 'save' );							
					
						if( $save == 'meta' ) {
							$specific = array(
								'menu_order',
								'post_parent',
							);
						}
						/* if(!$newArray['ID']){
							$newArray['ID']=$_POST['field_id'];
						}*/
						if( !$newArray['parent'] ) {
							$newArray['parent'] = $Id;
						}
					}
					$field1=self::$fieldInst->updateField( $newArray, $specific ,'edit', $i);	
				
				}
			}	
		}
		
		$result['success']= true;

		echo wp_json_encode($result);
		wp_die();		
	}

	public function smack_add_groups(){
		$result['success'] = true;
		$result['url'] = admin_url(). 'post-new.php?post_type=tools-engine';
		echo wp_json_encode($result);
		wp_die();
	}

	public function smack_delete_field(){
		global $wpdb;
		$group_name = $_POST['group_name'];
		$field_name = $_POST['field_name'];
	
		$get_group_id = $wpdb->get_var("SELECT ID FROM {$wpdb->prefix}posts WHERE post_type = 'tools-engine' AND post_title = '$group_name' ");
		$get_field_id = $wpdb->get_var("SELECT ID FROM {$wpdb->prefix}posts WHERE post_type = 'smack-field' AND post_parent = $get_group_id AND post_name = '$field_name' ");
		wp_delete_post($get_field_id);

		$result['success'] = true;
		echo wp_json_encode($result);
		wp_die();
	}
}