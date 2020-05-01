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
	protected static $instance = null,$plugin,$helperInst,$groupInst,$formTaxInst,$fieldInst,$formmenuInst,$ultimatefield,$userInst;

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
			self::$userInst=Users::getInstance();
			self::$formmenuInst=Taxmenu::getInstance();
			self::$ultimatefield=UltimateFields::getInstance();
			self::$instance->doHooks();
		}
		return self::$instance;
	}
	public static function doHooks(){

		add_action('load-post.php',		array(self::$instance, 'startView'));
		add_action('load-post-new.php',	array(self::$instance, 'startView'));
		//add_action('wp_ajax_saveFields',array(self::$instance, 'postSave'), 10, 2);
	   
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
		//print_r($fieldGroups);
		if( $fieldGroups ) {
			foreach( $fieldGroups as $fieldGroup ) {	
                  
				$id = "ultimate-{$fieldGroup['key']}";			
				$title = $fieldGroup['title'];				
				$context = $fieldGroup['position'];		
				$priority = 'high';	
				//error_log(print_r(['$locations'=>$fieldGroup['location']],true),3,'/var/log/err1.log');
				$posttypes=$fieldGroup['location']['group_0'][0]['rule_0'][0]['param'];
				//error_log(print_r(['$posttypes'=>$posttypes],true),3,'/var/log/err1.log');
				$operator=$fieldGroup['location']['group_0'][0]['rule_0'][1]['operator'];
				//error_log(print_r(['$operator'=>$operator],true),3,'/var/log/err1.log');
				$posttype=$fieldGroup['location']['group_0'][0]['rule_0'][2]['value']; 
				//error_log(print_r(['location'=>$posttype],true),3,'/var/log/err1.log');
				$postarray[]=$posttypes;
				if($context=='Normal (after content)'){
					$context='normal';
				}
				
				if( $context == 'side' ) {
					$priority = 'core';
				}
               // error_log(print_r(['$location'=>$context],true),3,'/var/log/err1.log');
				$postboxes[] = array(
					'id'		=> $id,
					'key'		=> $fieldGroup['key'],
					'style'		=> $fieldGroup['style'],
					'label'		=> $fieldGroup['label_placement'],
					'edit'		=> self::$instance->getFieldGroupEditLink( $fieldGroup['ID'] )
				);
				
				//add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
				if($operator=='is equal to'){
					if($posttypes=='Post Type'){
						if($posttype=='Post'){
							add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),'post', $context, $priority, array('field_group' => $fieldGroup) );
						}
						else if($posttype=='Page'){
							add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),'page', $context, $priority, array('field_group' => $fieldGroup) );
						}
					
					}
					if($posttypes=='Post Template'){
						global $pagenow;
						if($posttype=='default'){
						}
						if($posttype=='Cover Template'){
                            
							if($pagenow=='templates/template-cover.php'){
								add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) ); 
							}

						}
						if($posttype=='Ful Width Template'){
                           if($pagenow=='templates/template-full-width.php'){
							add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  
						   }
						}
							
						}
					if($posttypes=='Post Status'){
						global $wpdb;
						if($posttype=='publish'){
							
							$postid=$wpdb->get_results("SELECT ID FROM wp_posts WHERE post_status='publish' AND post_type='post' OR post_type='page'");
							//$array=(array)$postid;
							//$args=array('post_status'=>'publish');
							//$array=get_posts($args);
							$array = json_decode(json_encode($postid), true);
							foreach($array as $key){
								$ids=$key['ID'];
								if($ids==$post->ID){
									add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
								}
							}
							
						}
						if($posttype=='future'){
							$postid=$wpdb->get_results("SELECT ID FROM wp_posts WHERE post_status='future' AND post_type='post' OR post_type='page'");
							$array = json_decode(json_encode($postid), true);
							foreach($array as $key){
								$ids=$key['ID'];
								if($ids==$post->ID){
									add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
								}
							}

						}
						if($posttype=='draft'){
							$postid=$wpdb->get_results("SELECT ID FROM wp_posts WHERE post_status='draft' AND post_type='post' OR post_type='page'");
							$array = json_decode(json_encode($postid), true);
							foreach($array as $key){
								$ids=$key['ID'];
								if($ids==$post->ID){
									add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
								}
							}
						}
						if($posttype=='pending'){
							$postid=$wpdb->get_results("SELECT ID FROM wp_posts WHERE post_status='pending' AND post_type='post' OR post_type='page'");
							$array = json_decode(json_encode($postid), true);
							foreach($array as $key){
								$ids=$key['ID'];
								if($ids==$post->ID){
									add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
								}
							}	
						}
						if($posttype=='private'){
							$postid=$wpdb->get_results("SELECT ID FROM wp_posts WHERE post_status='private' AND post_type='post' OR post_type='page'");
							$array = json_decode(json_encode($postid), true);
							foreach($array as $key){
								$ids=$key['ID'];
								if($ids==$post->ID){
									add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
								}
							}	
						}
						if($posttype=='trash'){
							$postid=$wpdb->get_results("SELECT ID FROM wp_posts WHERE post_status='trash' AND post_type='post' OR post_type='page'");
							$array = json_decode(json_encode($postid), true);
							foreach($array as $key){
								$ids=$key['ID'];
								if($ids==$post->ID){
									add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
								}
							}		
						}
                       if($posttype=='auto-draft'){
						$postid=$wpdb->get_results("SELECT ID FROM wp_posts WHERE post_status='auto-draft' AND post_type='post' OR post_type='page'");
						$array = json_decode(json_encode($postid), true);
						foreach($array as $key){
							$ids=$key['ID'];
							if($ids==$post->ID){
								add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
							}
						}		 
					   }
					   if($posttype=='inherit'){
						$postid=$wpdb->get_results("SELECT ID FROM wp_posts WHERE post_status='inherit' AND post_type='post' OR post_type='page'");
						$array = json_decode(json_encode($postid), true);
						foreach($array as $key){
							$ids=$key['ID'];
							if($ids==$post->ID){
								add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
							}
						}		 
					   }
					   if($posttype=='request-confirmed'){
						$postid=$wpdb->get_results("SELECT ID FROM wp_posts WHERE post_status='request-confirmed' AND post_type='post' OR post_type='page'");
						$array = json_decode(json_encode($postid), true);
						foreach($array as $key){
							$ids=$key['ID'];
							if($ids==$post->ID){
								add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
							}
						}		   
					   }
					   if($posttype=='request-failed'){
						$postid=$wpdb->get_results("SELECT ID FROM wp_posts WHERE post_status='request-failed' AND post_type='post' OR post_type='page'");
						$array = json_decode(json_encode($postid), true);
						foreach($array as $key){
							$ids=$key['ID'];
							if($ids==$post->ID){
								add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
							}
						}		     
					   }
					   if($posttype=='request-completed'){
						$postid=$wpdb->get_results("SELECT ID FROM wp_posts WHERE post_status='request-completed' AND post_type='post' OR post_type='page'");
						$array = json_decode(json_encode($postid), true);
						foreach($array as $key){
							$ids=$key['ID'];
							if($ids==$post->ID){
								add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
							}
						}	 
					   }

					}
					
				if($posttypes=='Post Category'){
					global $wpdb;
					$postid=$wpdb->get_results("SELECT term_id FROM wp_terms where slug='$posttype'");
					$array = json_decode(json_encode($postid), true);
					foreach($array as $key){
						$ids=$key['term_id'];
						$posttaxid=$wpdb->get_results("SELECT term_taxonomy_id FROM  wp_term_taxonomy where term_id=$ids");
						 $array1=json_decode(json_encode($posttaxid), true);
						 foreach($array1 as $key1){
							$ids1=$key1['term_taxonomy_id'];
							$postobjid=$wpdb->get_results("SELECT object_id FROM wp_term_relationships WHERE term_taxonomy_id=$ids1");
							$array2=json_decode(json_encode($postobjid), true);
							foreach($array2 as $key2){
								$ids2=$key2['object_id'];
								if($ids2==$post->ID){
									add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
								}
							}
						}
				    }
				}
				if($posttypes=='Post Format'){
					global $wpdb;
					$postid=$wpdb->get_results("SELECT term_id FROM wp_terms where name='post-format-$posttype'");
				$array=json_decode(json_encode($postid),true);
				//error_log(print_r(['$locationid'=>$postid],true),3,'/var/log/err1.log');
				foreach($array as $key){
					$ids=$key['term_id'];
					$ids=$key['term_id'];
						$posttaxid=$wpdb->get_results("SELECT term_taxonomy_id FROM  wp_term_taxonomy where term_id=$ids");
						 $array1=json_decode(json_encode($posttaxid), true);
						 foreach($array1 as $key1){
							$ids1=$key1['term_taxonomy_id'];
							$postobjid=$wpdb->get_results("SELECT object_id FROM wp_term_relationships WHERE term_taxonomy_id=$ids1");
							$array2=json_decode(json_encode($postobjid), true);
							foreach($array2 as $key2){
								$ids2=$key2['object_id'];
								if($ids2==$post->ID){
									add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
								}
							}
						}

				}
				}	
				if($posttypes=='Post'){ 
				  $page=get_posts($posttype);
				   $ids=wp_list_pluck( $page, 'ID' );
				  // error_log(print_r(['choice id' => $ids],true),3,'/var/log/err1.log');
				   foreach($ids as $key=>$values){
					   $postid=$values;
					   if($post->ID==$postid){ 
						add_meta_box( $id, $title, array(self::$instance, 'render_meta_box'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
					}
				   }		
				}	
				 
				if($posttypes=='Page Template')
				{
					if($posttype=='Default Template'){
						
						$procedures = get_pages(array(
							'meta_key' => '_wp_page_template'));
							foreach($procedures as $procedure){
								$ids=$procedure->ID;
								
								if($post->ID ==$ids){
									add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
								}	
							}
							
						}
				}
				if($posttypes=='Page Type'){
					if($posttype=='front_page'){
						 $frontpage_id = get_option( 'page_on_front' );
						    if($post->ID==$frontpage_id){
								
								add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
							}	
	
						
					}
					else if($posttype=='posts_page'){
						
						$posts_page =  get_option('page_for_posts');
						if($post->ID==$posts_page){
							add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
						}

					}
					else if($posttype=='top_page'){
					   
						$parent=$post->post_parent;
						if($parent==0){
							add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );		
						}
						
						  
					}
					else if($posttype=='parent'){
						$parent=$post->post_parent;
						
						if($post->ID==$parent){
							add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );		
						}
							
					}
					else if($posttype=='child'){
						$parent=$post->post_parent;
						
							if($parent!=0){
								add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );		
							
							}	
					}
				}	
					
				if($posttypes=='Page Parent'){ 
					
					$page = get_page_by_title($posttype); 

                    $ids = $page->ID; 
					//error_log(print_r(['choice id' => $page],true),3,'/var/log/err1.log');
					if($post->ID==$ids){ 
						add_meta_box( $id, $title, array(self::$instance, 'render_meta_box'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
					}
				}
				 if($posttypes=='Page'){
					$page = get_page_by_title($posttype); 
					$ids=$page->ID;
				    if($post->ID==$ids){
						add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
					}
				}
				
			    if($posttypes=='Current User'){
					if($posttype=='logged_in'){
						if(is_user_logged_in()){
							//error_log(print_r(['choice id' => $id],true),3,'/var/log/err1.log');
						//	add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'), $post_type, $context, $priority, array('field_group' => $fieldGroup) );
					    self::$instance->addBox($id,$title,$context,$post_type,$priority,$fieldGroup);		
						}
					}
					
					else if($posttype=='viewing_front'){
						
						if(!is_admin()){
							add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );		
						}

					}
					else if($posttype=='viewing_back'){
						
                       if(is_admin()){
						
						add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );	
					   }
					}
				}
				if($posttypes=='Current User Role'){
					if($posttype=='Administrator'){
						if(current_user_can('administrator')) {
							add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
						}
					}
					else if($posttype=='Editor'){	
						if(current_user_can('editor')){
							
                            add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
						}
					}
					else if($posttype=='Author'){
						
						if( current_user_can('author') ) {
							add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
						}
					}
					else if($posttype=='Contributor'){
						
						if( current_user_can('contributor')){
							add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
						}
					}
					else if($posttype=='Subcriber'){
						if( current_user_can('subscriber')){
							add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
						}
					}
				}
				if($posttypes=='User Form'){
					if($posttype=='all'){
						//add_action('edit_user_profile',array(self::$instance,'extra_user_profile_fields'));
						
						self::$instance->extra_user_profile_fields($post_type);
						
					}
					else if($posttype=='edit'){
						
						add_action('edit_user_profile',array(self::$instance,'extra_user_profile_fields'));
						
						$meta_boxes['user_edit']=array('id'=>$id,'title'=> $title,'pages'=>array('user'));
						
					}
					else if($posttype=='register'){
						
						add_action('edit_user_profile',array(self::$instance,'extra_user_profile_fields'));
						
					}

				}
				if($posttypes=='User Role'){
					if($posttype=='all'){ 
						
						if( is_user_logged_in() ) {
							$user = wp_get_current_user();
							$roles = ( array ) $user->roles;
							
							if($roles){
								add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
							}
						}
					}
					else if($posttype=='administrator'){ 
						if( is_user_logged_in() ) {
							$user = wp_get_current_user();
							$roles = ( array ) $user->roles;
							
							if(in_array( 'administrator', $roles, true )){
								add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
							}
						}
					}
					else if($posttype=='editor'){ 
						if( is_user_logged_in() ) {
							$user = wp_get_current_user();
							$roles = ( array ) $user->roles;
							
							if(in_array( 'editor', $roles, true )){
								add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
						}
					}
					}
					else if($posttype=='author'){
						if( is_user_logged_in() ) {
							$user = wp_get_current_user();
							$roles = ( array ) $user->roles;
							
							if(in_array( 'author', $roles, true )){
								add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
					
						}
					}
					}
					else if($posttype=='contributor'){
                        if( is_user_logged_in() ) {
							$user = wp_get_current_user();
							$roles = ( array ) $user->roles;
							
							if(in_array( 'contributor', $roles, true )){
								add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
						}
					}
					}
					else if($posttype=='subscriber'){
                        if( is_user_logged_in() ) {
							$user = wp_get_current_user();
							$roles = ( array ) $user->roles;
							
							if(in_array( 'subscriber', $roles, true )){
								add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
						}
					}
					}
				}
				
				}
				else{
					if($posttypes=='Page Template'){
						if($posttype=='default'){
							$procedures = get_pages(array(
								'meta_key' => '_wp_page_template'));
								foreach($procedures as $procedure){
									$ids=$procedure->ID;
									
									if($post->ID !=$ids){
								add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
							}
						}
					}
				}
				if($posttypes=='Page Type'){
					if($posttype=='front_page'){
						 $frontpage_id = get_option( 'page_on_front' );
						    if($post->ID!=$frontpage_id){
								
								add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
							}	
	
						
					}
					else if($posttype=='posts_page'){
						
						$posts_page =  get_option('page_for_posts');
						if($post->ID!=$posts_page){
							add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
						}

					}
					else if($posttype=='top_page'){
					   
						$parent=$post->post_parent;
						if($parent!=0){
							add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );		
						}
						
						  
					}
					else if($posttype=='parent'){
						$parent=$post->post_parent;
						
						if($post->ID!=$parent){
							add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );		
						}
							
					}
					else if($posttype=='child'){
						$parent=$post->post_parent;
						
							if($parent==0){
								add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );		
							
							}	
					}
				}
				
				if($posttypes=='Page Parent'){
					$ids=$posttype;
					if($post->ID!=$ids){
						add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
					}
				}
				 if($posttypes=='Page'){
					$ids=$posttype;
					add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),'attachment', $context, $priority, array('field_group' => $fieldGroup) );
					
					if($post->ID!=$ids){
						add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
					}
				}

				if($posttypes=='Current User'){
					if($posttype=='logged_in'){
						if(!is_user_logged_in()){
							add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
							
						}
					}
					
					else if($posttype=='viewing_front'){
						
						if(is_admin()){
							add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );		
						}

					}
					else if($posttype=='viewing_back'){
						
                       if(!is_admin()){
						
						add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );	
					   }
					}
				}

				if($posttypes=='Current User Role'){
					if($posttype=='administrator'){
						if(!current_user_can('administrator')) {
							add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
						}
					}
					else if($posttype=='editor'){	
						if(!current_user_can('editor')){
							
                            add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
						}
					}
					else if($posttype=='author'){
						
						if( !current_user_can('author') ) {
							add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
						}
					}
					else if($posttype=='contributor'){
						
						if( !current_user_can('contributor')){
							add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
						}
					}
					else if($posttype=='subcriber'){
						if( !current_user_can('subscriber')){
							add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
						}
					}
				}
				if($posttypes=='User Form'){
					if($posttype=='all'){
						//add_action('edit_user_profile',array(self::$instance,'extra_user_profile_fields'));
						self::$instance->extra_user_profile_fields($post_type);
						
						
					}
					else if($posttype=='edit'){
						
						add_action('edit_user_profile',array(self::$instance,'extra_user_profile_fields'));
						
						$meta_boxes['user_edit']=array('id'=>$id,'title'=> $title,'pages'=>array('user'));
						
					}
					else if($posttype=='register'){
						
						add_action('edit_user_profile',array(self::$instance,'extra_user_profile_fields'));
						
					}

				}
				if($posttypes=='User Role'){
					if($posttype=='all'){ 
						
						if( is_user_logged_in() ) {
							$user = wp_get_current_user();
							$roles = ( array ) $user->roles;
							
							if(!$roles){
								add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
							}
						}
					}
					else if($posttype=='administrator'){ 
						if( is_user_logged_in() ) {
							$user = wp_get_current_user();
							$roles = ( array ) $user->roles;
							
							if(!in_array( 'administrator', $roles, true )){
								add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
							}
						}
					}
					else if($posttype=='editor'){ 
						if( is_user_logged_in() ) {
							$user = wp_get_current_user();
							$roles = ( array ) $user->roles;
							
							if(!in_array( 'editor', $roles, true )){
								add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
						}
					}
					}
					else if($posttype=='author'){
						if( is_user_logged_in() ) {
							$user = wp_get_current_user();
							$roles = ( array ) $user->roles;
						
							if(!in_array( 'author', $roles, true )){
								add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
					
						}
					}
					}
					else if($posttype=='contributor'){
                        if( is_user_logged_in() ) {
							$user = wp_get_current_user();
							$roles = ( array ) $user->roles;
							
							if(!in_array( 'contributor', $roles, true )){
								add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
						}
					}
					}
					else if($posttype=='subscriber'){
                        if( is_user_logged_in() ) {
							$user = wp_get_current_user();
							$roles = ( array ) $user->roles;
							
							if(!in_array( 'subscriber', $roles, true )){
								add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
						}
					}
					}
				}

			}
			//if($posttypes!='page_template' && $posttypes!='page_type' && $posttypes!='page_parent' && $posttypes!='page' && $posttypes!='current_user_role' && $posttypes!='current_user' && $posttypes!='user_form' && $posttypes!='user_role' && $posttypes!='taxonomy' && $posttypes!='widget' && $posttypes!='nav_menu' && $posttypes!='nav_menu_item' && $posttypes!='comment'){
				if(!in_array($posttypes,$postarray)){
				add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
		
		   }
			
	    }
	}
}

public static function addBox($id,$title,$context,$post_type,$priority,$fieldGroup){ 
	add_meta_box( $id, $title, array(self::$instance, 'render_metaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
}

    public static function extra_user_profile_fields($post_type){ 
		global $post;
		
		global $pagenow;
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
				if( $pagenow !=='profile.php' && $pagenow !=='user-edit.php' )
				{ //die('89');
					if( current_user_can( 'manage_options' ) )
					{
						add_meta_box( $id, $title, array(self::$instance, 'render_metaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
					}
				
				}
	        }
		
        }
	}

		
	
	public static function renderMetaBox( $post, $metabox ) {
		$id = $metabox['id'];
		$field_group = $metabox['args']['field_group'];
	//	error_log(print_r(['field_group' => $field_group],true),3,'/var/log/err1.log');
		// Render fields.
		$fields = self::$ultimatefield->getFields( $field_group );
		//error_log(print_r(['fieldsinpost' => $fields],true),3,'/var/log/err1.log');
		self::$instance->acf_render_fields( $fields, $post->ID, 'div', 'label' );
	}
public static function acf_render_fields( $fields, $post_id = 0, $el = 'div', $instruction = 'label' ) {
	
	// Parameter order changed in ACF 5.6.9.
	if( is_array($post_id) ) {
		$args = func_get_args();
		$fields = $args[1];
		$post_id = $args[0];
	}
	
	$fields = apply_filters( 'acf/pre_render_fields', $fields, $post_id );
	
	// Filter our false results.
	$fields = array_filter( $fields );
//	error_log(print_r(['fields1' => $fields],true),3,'/var/log/err1.log');
	// Loop over and render fields.
	if( $fields ) {
		foreach( $fields as $field ) { 

			self::$instance->acf_render_field_wrap( $field, $el, $instruction );
		}
	}
	
	do_action( 'acf/render_fields', $fields, $post_id );
}
public static function acf_render_field_wrap( $field, $element = 'div', $instruction = 'label' ) {
	
	$field = self::$ultimatefield->validateField( $field );

	$field = self::$instance->acf_prepare_field( $field );
//	error_log(print_r(['fieldpre' => $field],true),3,'/var/log/err1.log');
	// Allow filters to cancel render.
	if( !$field ) {
		return;
	}
	
	// Determine wrapping element.
	$elements = array(
		'div'	=> 'div',
		'tr'	=> 'td',
		'td'	=> 'div',
		'ul'	=> 'li',
		'ol'	=> 'li',
		'dl'	=> 'dt',
	);
	
	if( isset($elements[$element]) ) {
		$inner_element = $elements[$element];
	} else {
		$element = $inner_element = 'div';
	}
		
	// Generate wrapper attributes.
	$wrapper = array(
		'id'		=> '',
		'class'		=> 'smack-field',
		'width'		=> '',
		'style'		=> '',
		'data-name'	=> $field['_name'],
		'data-type'	=> $field['type'],
		'data-key'	=> $field['key'],
	);
	//error_log(print_r(['wraper' => $wrapper],true),3,'/var/log/err1.log');
	//print_r($field['key']);
	// Add field type attributes.
	$wrapper['class'] .= " smack-field-{$field['type']}";
	//error_log(print_r(['wrpcls' => $wrapper['class']],true),3,'/var/log/err1.log');
//	print_r($wrapper);
	// add field key attributes
	if( $field['key'] ) {
		$wrapper['class'] .= " smack-field-{$field['key']}";
	}
	
	// Add required attributes.
	// Todo: Remove data-required
	if( $field['required'] ) {
		$wrapper['class'] .= ' is-required';
		$wrapper['data-required'] = 1;
	}
	
	// Clean up class attribute.
	$wrapper['class'] = str_replace( '_', '-', $wrapper['class'] );
	$wrapper['class'] = str_replace( 'field-field-', 'field-', $wrapper['class'] );
	
	// Merge in field 'wrapper' setting without destroying class and style.
	if( $field['wrapper'] ) {
		$wrapper = self::$instance->acf_merge_attributes( $wrapper, $field['wrapper'] );
	}
	
	// Extract wrapper width and generate style.
	// Todo: Move from $wrapper out into $field.
	$width = self::$groupInst->extractVar( $wrapper, 'width' );
	/*if( $width ) {
		$width = acf_numval( $width );
		if( $element !== 'tr' && $element !== 'td' ) {
			$wrapper['data-width'] = $width;
			$wrapper['style'] .= " width:{$width}%;";
		}
	}*/
	
	// Clean up all attributes.
	$wrapper = array_map( 'trim', $wrapper );
	$wrapper = array_filter( $wrapper );
	
	/**
	 * Filters the $wrapper array before rendering.
	 *
	 * @date	21/1/19
	 * @since	5.7.10
	 *
	 * @param	array $wrapper The wrapper attributes array.
	 * @param	array $field The field array.
	 */
	//$wrapper = apply_filters( 'acf/field_wrapper_attributes', $wrapper, $field );
//	print_r($wrapper);
	// Append conditional logic attributes.
	if( !empty($field['conditional_logic']) ) {
		$wrapper['data-conditions'] = $field['conditional_logic'];
	}
	if( !empty($field['conditions']) ) {
		$wrapper['data-conditions'] = $field['conditions'];
	}
	
	// Vars for render.
	//$attributes_html = self::$instance->acf_esc_attrs( $wrapper );
	//print_r($inner_element);
	// Render HTML
	//echo "<$element $attributes_html>" . "\n";
		if( $element !== 'td' ) {
			//echo "<$inner_element class=\"acf-label\">" . "\n";
		echo	self::$instance->acf_render_field_label( $field );
			
				/*if( $instruction == 'label' ) {
					acf_render_field_instructions( $field );
				}*/
			//echo "</$inner_element>" . "\n";
		}
		//echo "<$inner_element class=\"acf-input\">" . "\n";
		//	self::$instance->acf_render_field( $field );
			/*if( $instruction == 'field' ) {
				acf_render_field_instructions( $field );
			}*/
	//	echo "</$inner_element>" . "\n";
//	echo "</$element>" . "\n";
}
public static function acf_esc_attrs( $attrs ) {
	$html = '';
	
	// Loop over attrs and validate data types.
	foreach( $attrs as $k => $v ) {
		
		// String (but don't trim value).
		if( is_string($v) && ($k !== 'value') ) {
			$v = trim($v);
			
		// Boolean	
		} elseif( is_bool($v) ) {
			$v = $v ? 1 : 0;
			
		// Object
		} elseif( is_array($v) || is_object($v) ) {
			$v = json_encode($v);
		}
		
		// Generate HTML.
		$html .= sprintf( ' %s="%s"', esc_attr($k), esc_attr($v) );
	}
	
	// Return trimmed.
	return trim( $html );
}
public static function acf_render_field( $field ) {
	
	// Ensure field is complete (adds all settings).
	$field = self::$fieldInst->validateField( $field );
	
	// Prepare field for input (modifies settings).
	$field = self::$instance->acf_prepare_field( $field );
	
	// Allow filters to cancel render.
	if( !$field ) {
		return;
	}
	
	/**
	 * Fires when rendering a field.
	 *
	 * @date	12/02/2014
	 * @since	5.0.0
	 *
	 * @param	array $field The field array.
	 */
	do_action( "acf/render_field", $field );
}
public static function acf_render_field_label( $field ) {
	
	// Get label.
	$label = self::$instance->acf_get_field_label( $field );
	//error_log(print_r(['label' => $label],true),3,'/var/log/err1.log');
	//return $label;
	//print_r($label);
	// Output label.
	if( $label ) {
		echo '<label' . ($field['id'] ? ' for="' . esc_attr($field['id']) . '"' : '' ) . '>' . self::$instance->acf_esc_html($label) . '</label>';
	}
}
public static function acf_esc_html( $string = '' ) {
	$string = strval($string);
	
	// Encode "<script" tags to invalidate DOM elements.
	if( strpos($string, '<script') !== false ) {
		$string = str_replace('<script', htmlspecialchars('<script'), $string);
		$string = str_replace('</script', htmlspecialchars('</script'), $string);
	}
	return $string;
}
public static function acf_get_field_label( $field, $context = '' ) {
	
	// Get label.
	$label = $field['label'];
	//$label=$_POST['label'];print_r($label);die('12');
	
	// Display empty text when editing field.
	if( $context == 'admin' && $label === '' ) {
		$label = __('(no label)', 'acf');
	}
	
	// Add required HTML.
	if( $field['required'] ) {
		$label .= ' <span class="acf-required">*</span>';
	}
	$label = apply_filters( "acf/get_field_label", $label, $field, $context );
	
	// Return label.
	return $label;
}
public static function acf_merge_attributes( $array1, $array2 ) {
	
	// Merge together attributes.
	$array3 = array_merge( $array1, $array2 );
	
	// Append together special attributes.
	foreach( array('class', 'style') as $key ) {
		if( isset($array1[$key]) && isset($array2[$key]) ) {
			$array3[$key] = trim($array1[$key]) . ' ' . trim($array2[$key]);
		}
	}
	
	// Return.
	return $array3;
}

public static function acf_prepare_field( $field ) {
	
	// Bail early if already prepared.
	if( !empty($field['_prepare']) ) {
		return $field;
	}
	
	// Use field key to override input name.
	if( $field['key'] ) {
		$field['name'] = $field['key'];
	}

	// Use field prefix to modify input name.
	if( $field['prefix'] ) {
		$field['name'] = "{$field['prefix']}[{$field['name']}]";
	}
	
	// Generate id attribute from name.
	$field['id'] =self::$instance-> acf_idify( $field['name'] );
	
	// Add state to field.
	$field['_prepare'] = true;
	
	
	$field = apply_filters( "acf/prepare_field", $field );
	
	// return
	return $field;
}
public static function acf_idify( $str = '' ) {
	return str_replace(array('][', '[', ']'), array('-', '-', ''), strtolower($str));
}
public static function acf_get_value( $post_id = 0, $field ) {
	
	// Allow filter to short-circuit load_value logic.
	$value = apply_filters( "acf/pre_load_value", null, $post_id, $field );
    if( $value !== null ) {
	    return $value;
    }
    
    // Get field name.
    $field_name = $field['name'];
   // error_log(print_r(['fieldname' => $field_name],true),3,'/var/log/err1.log');
    // Check store.
	$store =self::$instance-> acf_get_store( 'values' );
/*	if( $store->self::$instance->has( "$post_id:$field_name" ) ) {
		return $store->self::$instance->get( "$post_id:$field_name" );
	}*/
	
	// Load value from database.
	$value = self::$instance->acf_get_metadata( $post_id, $field_name );
	
	// Use field's default_value if no meta was found.
	if( $value === null && isset($field['default_value']) ) {
		$value = $field['default_value'];
	}
	
	$value = apply_filters( "acf/load_value", $value, $post_id, $field );
	
	// Update store.
//	$store->set( "$post_id:$field_name", $value );

	// Return value.
	return $value;
}

	public static function getFieldGroupEditLink( $post_id ) {
		if( $post_id ) {
			return admin_url('post.php?post=' . $post_id . '&action=edit');
		}
		return '';
	}

	public static function saveFields($post_id) {
		//die('12');
		global $post;
	    $_POST['ultimate_smack_fields']['ID'] = $post_id;
		$_POST['ultimate_smack_fields']['label'] = $_POST['post_title'];
		
		self::$instance->postSave( $post_id );
		if( post_type_supports($post->post_type, 'revisions') ) { //die('8');
			self::$instance->savePostRevision( $post_id );
		}
			return $post_id;	
       do_action('wp_ajax_saveFields',$post_id);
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
   
	
	public static function labelNameFormat($staticValue){

		if (is_array($staticValue) || is_object($staticValue)){
			foreach($staticValue as $sKey=>$sValue){
				$labelName[] = array('label' => $sKey,
					'value' => $sValue			
				);
			}
		}
		return $labelName;

	}
	public static function doSave( $post_id = 0 ) {
      // die('3');
		if( $_POST['ultimate_smack_fields'] ) {
			self::$instance->postUpdateValues( $_POST['ultimate_smack_fields'], $post_id );
		}	
     //do_action('doSave',$post_id);
	}

	public static  function postUpdateValues($values = array(), $postId = 0){
		  // die('12');
		  $values=$_POST['ultimate_smack_fields'];
		  $fields=wp_unslash($values);
		//  $fields = wp_json_encode($values);
		 // echo $fields;
		//  error_log(print_r(['value' => $fields],true),3,'/var/log/err.log');
		if(!empty($fields)){
			foreach( $fields as $key => $value ) {
               //die('123');
				$field = self::$ultimatefield->getField( $key );
				
				if( $field ) {
					self::$instance->postUpdateValue( $value, $postId, $field );
				}
	
			}
		}
		//echo wp_json_encode($field);
		//die('122');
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
