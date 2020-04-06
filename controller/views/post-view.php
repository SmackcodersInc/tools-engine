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
	protected static $instance = null,$plugin,$helperInst,$groupInst,$formTaxInst,$formmenuInst;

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
			self::$formTaxInst=Taxonomy::getInstance();
			self::$formmenuInst=Taxmenu::getInstance();
			self::$instance->doHooks();
		}
		return self::$instance;
	}
	public static function doHooks(){

		add_action('load-post.php',		array(self::$instance, 'startView'));
		add_action('load-post-new.php',	array(self::$instance, 'startView'));
		add_action('save_post',array(self::$instance, 'savePost'), 10, 2);
	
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
		 global $post;
		 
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
				$posttypes=$fieldGroup['location'][0][0]['param'];
				$operator=$fieldGroup['location'][0][0]['operator'];
				$posttype=$fieldGroup['location'][0][0]['value']; 
				$postarray[]=$posttypes;
				
				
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
				if($operator=='=='){
				 
					if($posttypes=='page_template')
				{
					if($posttype=='default'){
						
						$procedures = get_pages(array(
							'meta_key' => '_wp_page_template'));
							foreach($procedures as $procedure){
								$ids=$procedure->ID;
								
								if($post->ID ==$ids){
									add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
								}	
							}
							
						}
				}
				if($posttypes=='page_type'){
					if($posttype=='front_page'){
						 $frontpage_id = get_option( 'page_on_front' );
						    if($post->ID==$frontpage_id){
								
								add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
							}	
	
						
					}
					else if($posttype=='posts_page'){
						
						$posts_page =  get_option('page_for_posts');
						if($post->ID==$posts_page){
							add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
						}

					}
					else if($posttype=='top_page'){
					   
						$parent=$post->post_parent;
						if($parent==0){
							add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );		
						}
						
						  
					}
					else if($posttype=='parent'){
						$parent=$post->post_parent;
						
						if($post->ID==$parent){
							add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );		
						}
							
					}
					else if($posttype=='child'){
						$parent=$post->post_parent;
						
							if($parent!=0){
								add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );		
							
							}	
					}
				}	
					
				if($posttypes=='page_parent'){
					$ids=$posttype;
					if($post->ID==$ids){
						add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
					}
				}
				 if($posttypes=='page'){
					$ids=$posttype;
					add_meta_box( $id, $title, array($this, 'renderMetaBox'),'attachment', $context, $priority, array('field_group' => $fieldGroup) );
					
					if($post->ID==$ids){
						add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
					}
				}
				
			    if($posttypes=='current_user'){
					if($posttype=='logged_in'){
						if(is_user_logged_in()){
							add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
							
						}
					}
					
					else if($posttype=='viewing_front'){
						
						if(!is_admin()){
							add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );		
						}

					}
					else if($posttype=='viewing_back'){
						
                       if(is_admin()){
						
						add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );	
					   }
					}
				}
				if($posttypes=='current_user_role'){
					if($posttype=='administrator'){
						if(current_user_can('administrator')) {
							add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
						}
					}
					else if($posttype=='editor'){	
						if(current_user_can('editor')){
							
                            add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
						}
					}
					else if($posttype=='author'){
						
						if( current_user_can('author') ) {
							add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
						}
					}
					else if($posttype=='contributor'){
						
						if( current_user_can('contributor')){
							add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
						}
					}
					else if($posttype=='subcriber'){
						if( current_user_can('subscriber')){
							add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
						}
					}
				}
				if($posttypes=='user_form'){
					if($posttype=='all'){
						add_action('edit_user_profile',array(self::$instance,'extra_user_profile_fields'));
						
						
						
					}
					else if($posttype=='edit'){
						
						add_action('edit_user_profile',array(self::$instance,'extra_user_profile_fields'));
						
						$meta_boxes['user_edit']=array('id'=>$id,'title'=> $title,'pages'=>array('user'));
						
					}
					else if($posttype=='register'){
						
						add_action('edit_user_profile',array(self::$instance,'extra_user_profile_fields'));
						
					}

				}
				if($posttypes=='user_role'){
					if($posttype=='all'){ 
						
						if( is_user_logged_in() ) {
							$user = wp_get_current_user();
							$roles = ( array ) $user->roles;
							
							if($roles){
								add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
							}
						}
					}
					else if($posttype=='administrator'){ 
						if( is_user_logged_in() ) {
							$user = wp_get_current_user();
							$roles = ( array ) $user->roles;
							
							if(in_array( 'administrator', $roles, true )){
								add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
							}
						}
					}
					else if($posttype=='editor'){ 
						if( is_user_logged_in() ) {
							$user = wp_get_current_user();
							$roles = ( array ) $user->roles;
							
							if(in_array( 'editor', $roles, true )){
								add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
						}
					}
					}
					else if($posttype=='author'){
						if( is_user_logged_in() ) {
							$user = wp_get_current_user();
							$roles = ( array ) $user->roles;
							
							if(in_array( 'author', $roles, true )){
								add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
					
						}
					}
					}
					else if($posttype=='contributor'){
                        if( is_user_logged_in() ) {
							$user = wp_get_current_user();
							$roles = ( array ) $user->roles;
							
							if(in_array( 'contributor', $roles, true )){
								add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
						}
					}
					}
					else if($posttype=='subscriber'){
                        if( is_user_logged_in() ) {
							$user = wp_get_current_user();
							$roles = ( array ) $user->roles;
							
							if(in_array( 'subscriber', $roles, true )){
								add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
						}
					}
					}
				}
				
				}
				else{
					if($posttypes=='page_template'){
						if($posttype=='default'){
							$procedures = get_pages(array(
								'meta_key' => '_wp_page_template'));
								foreach($procedures as $procedure){
									$ids=$procedure->ID;
									
									if($post->ID !=$ids){
								add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
							}
						}
					}
				}
				if($posttypes=='page_type'){
					if($posttype=='front_page'){
						 $frontpage_id = get_option( 'page_on_front' );
						    if($post->ID!=$frontpage_id){
								
								add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
							}	
	
						
					}
					else if($posttype=='posts_page'){
						
						$posts_page =  get_option('page_for_posts');
						if($post->ID!=$posts_page){
							add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
						}

					}
					else if($posttype=='top_page'){
					   
						$parent=$post->post_parent;
						if($parent!=0){
							add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );		
						}
						
						  
					}
					else if($posttype=='parent'){
						$parent=$post->post_parent;
						
						if($post->ID!=$parent){
							add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );		
						}
							
					}
					else if($posttype=='child'){
						$parent=$post->post_parent;
						
							if($parent==0){
								add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );		
							
							}	
					}
				}
				
				if($posttypes=='page_parent'){
					$ids=$posttype;
					if($post->ID!=$ids){
						add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
					}
				}
				 if($posttypes=='page'){
					$ids=$posttype;
					add_meta_box( $id, $title, array($this, 'renderMetaBox'),'attachment', $context, $priority, array('field_group' => $fieldGroup) );
					
					if($post->ID!=$ids){
						add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
					}
				}

				if($posttypes=='current_user'){
					if($posttype=='logged_in'){
						if(!is_user_logged_in()){
							add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
							
						}
					}
					
					else if($posttype=='viewing_front'){
						
						if(is_admin()){
							add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );		
						}

					}
					else if($posttype=='viewing_back'){
						
                       if(!is_admin()){
						
						add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );	
					   }
					}
				}

				if($posttypes=='current_user_role'){
					if($posttype=='administrator'){
						if(!current_user_can('administrator')) {
							add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
						}
					}
					else if($posttype=='editor'){	
						if(!current_user_can('editor')){
							
                            add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
						}
					}
					else if($posttype=='author'){
						
						if( !current_user_can('author') ) {
							add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
						}
					}
					else if($posttype=='contributor'){
						
						if( !current_user_can('contributor')){
							add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
						}
					}
					else if($posttype=='subcriber'){
						if( !current_user_can('subscriber')){
							add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
						}
					}
				}
				if($posttypes=='user_form'){
					if($posttype=='all'){
						add_action('edit_user_profile',array(self::$instance,'extra_user_profile_fields'));
						
						
						
					}
					else if($posttype=='edit'){
						
						add_action('edit_user_profile',array(self::$instance,'extra_user_profile_fields'));
						
						$meta_boxes['user_edit']=array('id'=>$id,'title'=> $title,'pages'=>array('user'));
						
					}
					else if($posttype=='register'){
						
						add_action('edit_user_profile',array(self::$instance,'extra_user_profile_fields'));
						
					}

				}
				if($posttypes=='user_role'){
					if($posttype=='all'){ 
						
						if( is_user_logged_in() ) {
							$user = wp_get_current_user();
							$roles = ( array ) $user->roles;
							
							if(!$roles){
								add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
							}
						}
					}
					else if($posttype=='administrator'){ 
						if( is_user_logged_in() ) {
							$user = wp_get_current_user();
							$roles = ( array ) $user->roles;
							
							if(!in_array( 'administrator', $roles, true )){
								add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
							}
						}
					}
					else if($posttype=='editor'){ 
						if( is_user_logged_in() ) {
							$user = wp_get_current_user();
							$roles = ( array ) $user->roles;
							
							if(!in_array( 'editor', $roles, true )){
								add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
						}
					}
					}
					else if($posttype=='author'){
						if( is_user_logged_in() ) {
							$user = wp_get_current_user();
							$roles = ( array ) $user->roles;
						
							if(!in_array( 'author', $roles, true )){
								add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
					
						}
					}
					}
					else if($posttype=='contributor'){
                        if( is_user_logged_in() ) {
							$user = wp_get_current_user();
							$roles = ( array ) $user->roles;
							
							if(!in_array( 'contributor', $roles, true )){
								add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
						}
					}
					}
					else if($posttype=='subscriber'){
                        if( is_user_logged_in() ) {
							$user = wp_get_current_user();
							$roles = ( array ) $user->roles;
							
							if(!in_array( 'subscriber', $roles, true )){
								add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
						}
					}
					}
				}

			}
			//if($posttypes!='page_template' && $posttypes!='page_type' && $posttypes!='page_parent' && $posttypes!='page' && $posttypes!='current_user_role' && $posttypes!='current_user' && $posttypes!='user_form' && $posttypes!='user_role' && $posttypes!='taxonomy' && $posttypes!='widget' && $posttypes!='nav_menu' && $posttypes!='nav_menu_item' && $posttypes!='comment'){
				if(!in_array($posttypes,$postarray)){
				add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
		
		   }
			
	    }
	}
}
    public static function extra_user_profile_fields(){ 
		global $post;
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
				$posttypes=$fieldGroup['location'][0][0]['param'];
				$posttype=$fieldGroup['location'][0][0]['value']; 
				
				
				if( $context == 'side' ) {
					$priority = 'core';
				}
		add_meta_box( $id, $title, array($this, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
	}
}
do_action('edit_user_profile','extra_user_profile_fields');
	}
		
	public static function updateField( $field, $specific = array() ) {

		$field = self::$instance->validateField( $field );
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
       
		if( empty($_POST['ultimate_smack_fields']) ) {
			return false;
		}

		do_action( 'save_post', $post_id );
		add_action( 'save_post', array(self::$instance,'doSave' ));

		return true;

	}

	public static function doSave( $post_id = 0 ) {

		if( $_POST['ultimate_smack_fields'] ) {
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

		if( is_object($id) ) {
			$id = $id->ID;
		}

		$store = acf_get_store( 'fields' );
		if( $store->has( $id ) ) {
			return $store->get( $id );
		}

		if( acf_is_local_field($id) ) {
			$field = acf_get_local_field( $id );

		} else {
			$field = acf_get_raw_field( $id );
		}

		if( !$field ) {
			return false;
		}

		$field = acf_validate_field( $field );

		$field['prefix'] = 'acf';

		$field = apply_filters( "acf/load_field", $field );

		$store->set( $field['key'], $field );
		$store->alias( $field['key'], $field['ID'], $field['name'] );
		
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
