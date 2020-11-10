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
	protected static $instance = null,$widgetInst,$smacktypeInst,$attachInst,$comInst,$plugin,$helperInst,$groupInst,$formTaxInst,$fieldInst,$formmenuInst,$ultimatefield,$userInst,$smacktextInst;

	/**
	 * PostView constructor.
	 */
	public function __construct()
	{
		add_action('wp_ajax_smack_get_posttype',array($this,'smack_get_posttype'));
		add_action('wp_ajax_smack_posttype_based_filter',array($this,'smack_posttype_based_filter'));
		add_action('wp_ajax_smack_taxo_based_filter',array($this,'smack_taxo_based_filter'));
	}

	/**
	 * PostView Instances
	 */
	public static function getInstance() {
		if ( null == self::$instance ) {
			self::$instance = new self;
			self::$widgetInst=Widgets::getInstance();
			self::$plugin = Plugin::getInstance();
			self::$groupInst = FieldGroup::getInstance();
			self::$comInst=Comments::getInstance();
			self::$helperInst = UltimateHelper::getInstance();
			self::$formTaxInst=Taxonomy::getInstance();
			self::$userInst=Users::getInstance();
			self::$formmenuInst=Taxmenu::getInstance();
			self::$attachInst=Attachments::getInstance();
			self::$smacktypeInst=SmackFieldtype::getInstance();
			self::$ultimatefield=UltimateFields::getInstance();
			//self::$smacktextInst=SmackfieldText::getInstance();
			self::$instance->doHooks();
		}
		return self::$instance;
	}

	public static function doHooks(){
		add_action('load-post.php',		array(self::$instance, 'startView'));
		add_action('load-post-new.php',	array(self::$instance, 'startView'));
		add_action( 'save_post', array(self::$instance,'save_field_data'));
		//	add_action('current_screen',array(self::$instance, 'current_screen'));
		//	add_action('save_post', 	array(self::$instance, function() use ( $_POST['ultimate-smack-field'] ) {  save_field_data( $_POST['ultimate-smack-field'] ); }));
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
	
		if( $fieldGroups ) {
			foreach( $fieldGroups as $fieldGroup ) {	
                  
				$id = "ultimate-{$fieldGroup['key']}";			
				$title = $fieldGroup['title'];				
				$context = $fieldGroup['position'];		
				$priority = 'high';	
				
				$posttypes=$fieldGroup['location']['group_0'][0]['rule_0'][0]['param'];
				
				$operator=$fieldGroup['location']['group_0'][0]['rule_0'][1]['operator'];
				
				$posttype=$fieldGroup['location']['group_0'][0]['rule_0'][2]['value']; 
				
				$postarray[]=$posttypes;
				if($context=='Normal (after content)'){
					$context='normal';
				}
				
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
			
				if($operator=='is equal to'){
					if($posttypes=='Post Type'){
						if($posttype=='Post'){
							error_log(print_r('1',true),3,'/var/log/leads.log');
							//self::$instance->groupinpost($id,$title,$post_type,$context,$priority,$fieldGroup);
							add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),'post', $context, $priority, array('field_group' => $fieldGroup) );
						}
						else if($posttype=='Page'){
							add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),'page', $context, $priority, array('field_group' => $fieldGroup) );
						}
					
					}
					if($posttypes=='Post Template'){ 
						global $pagenow;
						if($posttype=='Default Template'){
							
								add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),'page', $context, $priority, array('field_group' => $fieldGroup) ); 
							
						}
						if($posttype=='templates/template-cover.php'){
                            
							if(is_page_template('templates/template-cover.php')){
								add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) ); 
							}

						}
						if($posttype=='templates/template-full-width.php'){
                           if($pagenow=='templates/template-full-width.php'){
							add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  
						   }
						}
							
						}
					if($posttypes=='Post Status'){
						global $wpdb;
						if($posttype=='publish'){
							
							$postid=$wpdb->get_results("SELECT ID FROM wp_posts WHERE post_status='publish' AND post_type in('post','page')");
						
							$array = json_decode(json_encode($postid), true);
							foreach($array as $key){
								$ids=$key['ID'];
								if($ids==$post->ID){
									error_log(print_r('2',true),3,'/var/log/leads.log');
									add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
								}
							}
							
						}
						if($posttype=='future'){
							$postid=$wpdb->get_results("SELECT ID FROM wp_posts WHERE post_status='future' AND post_type in('post','page')");
							$array = json_decode(json_encode($postid), true);
							foreach($array as $key){
								$ids=$key['ID'];
								if($ids==$post->ID){
									add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
								}
							}

						}
						if($posttype=='draft'){
							$postid=$wpdb->get_results("SELECT ID FROM wp_posts WHERE post_status='draft' AND post_type in('post','page')");
							$array = json_decode(json_encode($postid), true);
							foreach($array as $key){
								$ids=$key['ID'];
								if($ids==$post->ID){
									add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
								}
							}
						}
						if($posttype=='pending'){
							$postid=$wpdb->get_results("SELECT ID FROM wp_posts WHERE post_status='pending' AND post_type in('post','page')");
							$array = json_decode(json_encode($postid), true);
							foreach($array as $key){
								$ids=$key['ID'];
								if($ids==$post->ID){
									add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
								}
							}	
						}
						if($posttype=='private'){
							$postid=$wpdb->get_results("SELECT ID FROM wp_posts WHERE post_status='private' AND post_type in('post','page')");
							$array = json_decode(json_encode($postid), true);
							foreach($array as $key){
								$ids=$key['ID'];
								if($ids==$post->ID){
									add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
								}
							}	
						}
						if($posttype=='trash'){
							$postid=$wpdb->get_results("SELECT ID FROM wp_posts WHERE post_status='trash' AND post_type in('post','page')");
							$array = json_decode(json_encode($postid), true);
							foreach($array as $key){
								$ids=$key['ID'];
								if($ids==$post->ID){
									add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
								}
							}		
						}
                       if($posttype=='auto-draft'){
						$postid=$wpdb->get_results("SELECT ID FROM wp_posts WHERE post_status='auto-draft' AND post_type in('post','page')");
						$array = json_decode(json_encode($postid), true);
						foreach($array as $key){
							$ids=$key['ID'];
							if($ids==$post->ID){
								add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
							}
						}		 
					   }
					   if($posttype=='inherit'){
						$postid=$wpdb->get_results("SELECT ID FROM wp_posts WHERE post_status='inherit' AND post_type in('post','page')");
						$array = json_decode(json_encode($postid), true);
						foreach($array as $key){
							$ids=$key['ID'];
							if($ids==$post->ID){
								add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
							}
						}		 
					   }
					   if($posttype=='request-confirmed'){
						$postid=$wpdb->get_results("SELECT ID FROM wp_posts WHERE post_status='request-confirmed' AND post_type in('post','page')");
						$array = json_decode(json_encode($postid), true);
						foreach($array as $key){
							$ids=$key['ID'];
							if($ids==$post->ID){
								add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
							}
						}		   
					   }
					   if($posttype=='request-failed'){
						$postid=$wpdb->get_results("SELECT ID FROM wp_posts WHERE post_status='request-failed' AND post_type in('post','page')");
						$array = json_decode(json_encode($postid), true);
						foreach($array as $key){
							$ids=$key['ID'];
							if($ids==$post->ID){
								add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
							}
						}		     
					   }
					   if($posttype=='request-completed'){
						$postid=$wpdb->get_results("SELECT ID FROM wp_posts WHERE post_status='request-completed' AND post_type in('post','page')");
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
					if($posttypes=='Post Taxonomy'){
						global $wpdb;
						$postid=$wpdb->get_results("SELECT term_id FROM wp_terms where name in('$posttype','post-format-$posttype')");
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
					
						foreach($ids as $key=>$values){
							$postid=$values;
							if($post->ID==$postid){ 
								error_log(print_r('3',true),3,'/var/log/leads.log');
								add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
							}
						}		
					}	
				 
					if($posttypes=='Page Template')
					{
						if($posttype=='Default Template'){
							add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),'page', $context, $priority, array('field_group' => $fieldGroup) ); 	
						}
						if($posttype=='templates/template-cover.php'){
							if(is_page_template('template-cover.php')){ 
								add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) ); 
							}
						}
						if($posttype=='templates/template-full-width.php'){
							if($pagenow=='template-full-width.php'){
								add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  
							}
						}	
					}
					if($posttypes=='Page Type'){
						if($posttype=='front_page'){
							$frontpage_id = get_option( 'page_on_front' );
							if($frontpage_id==$post->ID){	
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
						else if($posttype=='parent_page'){
							$parent=$post->post_parent;
							if($parent==0){
								add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );		
							}	
						}
						else if($posttype=='child_page'){
							$parent=$post->post_parent;
							if($parent!=0){
								add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );		
							}	
						}
					}	
					
					if($posttypes=='Page Parent'){ 
						$page = get_page_by_title($posttype); 
						$ids = $page->ID;
						if($post->ID==$ids){ 
							add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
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
								add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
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
				}
				else{
					if($posttypes=='Post Type'){
						if($posttype=='Post'){
							add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),'page', $context, $priority, array('field_group' => $fieldGroup) );
						}
						else if($posttype=='Page'){
							add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),'post', $context, $priority, array('field_group' => $fieldGroup) );
						}
					
					}
                    if($posttypes=='Post Template'){ 
						global $pagenow;
						if($posttype=='Default Template'){
							if(is_page_template('default')){
								add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) ); 
							}
						}
						if($posttype=='templates/template-cover.php'){
                            
							if(is_page_template('template-cover.php')){
								add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) ); 
							}

						}
						if($posttype=='template-full-width.php'){
                           if($pagenow=='templates/template-full-width.php'){
							add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  
						   }
						}
							
					}
                    if($posttypes=='Post Status'){
						global $wpdb;
						if($posttype=='publish'){
							
							$postid=$wpdb->get_results("SELECT ID FROM wp_posts WHERE post_status='publish' AND post_type in('post','page')");
						
							$array = json_decode(json_encode($postid), true);
							foreach($array as $key){
								$ids=$key['ID'];
								if($ids!=$post->ID){
									add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
								}
							}
							
						}
						if($posttype=='future'){
							$postid=$wpdb->get_results("SELECT ID FROM wp_posts WHERE post_status='future' AND post_type in('post','page')");
							$array = json_decode(json_encode($postid), true);
							foreach($array as $key){
								$ids=$key['ID'];
								if($ids!=$post->ID){
									add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
								}
							}

						}
						if($posttype=='draft'){
							$postid=$wpdb->get_results("SELECT ID FROM wp_posts WHERE post_status='draft' AND post_type in('post','page')");
							$array = json_decode(json_encode($postid), true);
							foreach($array as $key){
								$ids=$key['ID'];
								if($ids!=$post->ID){
									add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
								}
							}
						}
						if($posttype=='pending'){
							$postid=$wpdb->get_results("SELECT ID FROM wp_posts WHERE post_status='pending' AND post_type in('post','page')");
							$array = json_decode(json_encode($postid), true);
							foreach($array as $key){
								$ids=$key['ID'];
								if($ids!=$post->ID){
									add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
								}
							}	
						}
						if($posttype=='private'){
							$postid=$wpdb->get_results("SELECT ID FROM wp_posts WHERE post_status='private' AND post_type in('post','page')");
							$array = json_decode(json_encode($postid), true);
							foreach($array as $key){
								$ids=$key['ID'];
								if($ids!=$post->ID){
									add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
								}
							}	
						}
						if($posttype=='trash'){
							$postid=$wpdb->get_results("SELECT ID FROM wp_posts WHERE post_status='trash' AND post_type in('post','page')");
							$array = json_decode(json_encode($postid), true);
							foreach($array as $key){
								$ids=$key['ID'];
								if($ids!=$post->ID){
									add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
								}
							}		
						}
						if($posttype=='auto-draft'){
							$postid=$wpdb->get_results("SELECT ID FROM wp_posts WHERE post_status='auto-draft' AND post_type in('post','page')");
							$array = json_decode(json_encode($postid), true);
							foreach($array as $key){
								$ids=$key['ID'];
								if($ids!=$post->ID){
									add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
								}
							}		 
						}
						if($posttype=='inherit'){
							$postid=$wpdb->get_results("SELECT ID FROM wp_posts WHERE post_status='inherit' AND post_type in('post','page')");
							$array = json_decode(json_encode($postid), true);
							foreach($array as $key){
								$ids=$key['ID'];
								if($ids!=$post->ID){
									add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
								}
							}		 
						}
						if($posttype=='request-confirmed'){
							$postid=$wpdb->get_results("SELECT ID FROM wp_posts WHERE post_status='request-confirmed' AND post_type in('post','page')");
							$array = json_decode(json_encode($postid), true);
							foreach($array as $key){
								$ids=$key['ID'];
								if($ids!=$post->ID){
									add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
								}
							}		   
						}
						if($posttype=='request-failed'){
							$postid=$wpdb->get_results("SELECT ID FROM wp_posts WHERE post_status='request-failed' AND post_type in('post','page')");
							$array = json_decode(json_encode($postid), true);
							foreach($array as $key){
								$ids=$key['ID'];
								if($ids!=$post->ID){
									add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
								}
							}		     
						}
						if($posttype=='request-completed'){
							$postid=$wpdb->get_results("SELECT ID FROM wp_posts WHERE post_status='request-completed' AND post_type in('post','page')");
							$array = json_decode(json_encode($postid), true);
							foreach($array as $key){
								$ids=$key['ID'];
								if($ids!=$post->ID){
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
									if($ids2!=$post->ID){
										add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
									}
								}
							}
						}
					}
					if($posttypes=='Post Taxonomy'){
						global $wpdb;
						$postid=$wpdb->get_results("SELECT term_id FROM wp_terms where name in('$posttype','post-format-$posttype')");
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
									if($ids2!=$post->ID){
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
									if($ids2!=$post->ID){
										add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
									}
								}
							}
						}
					}	
					if($posttypes=='Post'){ 
						$page=get_posts($posttype);
						$ids=wp_list_pluck( $page, 'ID' );
						
						foreach($ids as $key=>$values){
							$postid=$values;
							if($post->ID!=$postid){ 
								error_log(print_r('4',true),3,'/var/log/leads.log');
							  add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
						  	}
						}		
					}	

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
						else if($posttype=='Editor'){	
							if(!current_user_can('editor')){
								
								add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
							}
						}
						else if($posttype=='Author'){
							
							if( !current_user_can('author') ) {
								add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
							}
						}
						else if($posttype=='Contributor'){
							
							if( !current_user_can('contributor')){
								add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
							}
						}
						else if($posttype=='Subcriber'){
							if( !current_user_can('subscriber')){
								add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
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

	public function current_screen() {
		self::$instance->add_meta_boxes;
		global $wp_post_statuses;
		$wp_post_statuses['publish']->label_count = _n_noop( 'Active <span class="count">(%s)</span>', 'Active <span class="count">(%s)</span>', 'smack-custom-fields' );
	}

	public static function groupinpost($id,$title,$post_type,$context,$priority,$fieldGroup){
		error_log(print_r('5',true),3,'/var/log/leads.log');
		add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
	}

	public static function renderMetaBox( $post, $metabox ) {
		error_log(print_r('inside falsee',true),3,'/var/log/leads.log');
		$id = $metabox['id'];
		$field_group = $metabox['args']['field_group'];
		$fields = self::$ultimatefield->getFields( $field_group );	
		self::$instance->renderFields( $fields, $post->ID, 'div', 'label' );
	}
	
	public static function renderFields( $fields, $post_id = 0, $el = 'div', $instruction = 'label' ) {
		
		// Parameter order changed in ACF 5.6.9.
		if( is_array($post_id) ) {
			$args = func_get_args();
			$fields = $args[1];
			$post_id = $args[0];
		}
		$fields = apply_filters( 'acf/pre_render_fields', $fields, $post_id );
		//$fields = array_filter( $fields );

		if( $fields ) {
			foreach( $fields as $field ) { 
				/*if( $field['value'] === null ) {
					$field['value'] = self::$instance->getValue( $post_id, $field );
				}*/ 
				self::$instance->renderFieldWrap( $field, $el, $instruction );
				//add_action( 'save_post', array(self::$instance,'save_amenities') );
			}
		}
		do_action( 'acf/render_fields', $fields, $post_id );
	}
	public static function renderFieldWrap( $field, $element = 'div', $instruction = 'label' ) {
		
		$field = self::$ultimatefield->validateField( $field );
		$field = self::$instance->prepareField( $field );
		if( !$field ) {
			return;
		}
		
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
		
		$wrapper['class'] .= " smack-field-{$field['type']}";
		
		if( $field['key'] ) {
			$wrapper['class'] .= " smack-field-{$field['key']}";
		}
		
		if( $field['required'] ) {
			$wrapper['class'] .= ' is-required';
			$wrapper['data-required'] = 1;
		}
		
		$wrapper['class'] = str_replace( '_', '-', $wrapper['class'] );
		$wrapper['class'] = str_replace( 'field-field-', 'field-', $wrapper['class'] );
		
		if( $field['wrapper'] ) {
			$wrapper = self::$instance->acf_merge_attributes( $wrapper, $field['wrapper'] );
		}
		
		$width = self::$groupInst->extractVar( $wrapper, 'width' );
		$wrapper = array_map( 'trim', $wrapper );
		$wrapper = array_filter( $wrapper );
		
		if( !empty($field['conditional_logic']) ) {
			$wrapper['data-conditions'] = $field['conditional_logic'];
		}
		if( !empty($field['conditions']) ) {
			$wrapper['data-conditions'] = $field['conditions'];
		}
		
		global $post;
		$attributes_html = self::$instance->escAttrs( $wrapper );
		echo "<$element $attributes_html>" . "\n";
		if( $element !== 'td' ) {
			echo "<$inner_element class=\"acf-label\">" . "\n";
			self::$instance->renderFieldLabel( $field );
				
			echo "</$inner_element>" . "\n";
		}
		echo "<$inner_element class=\"acf-input\">" . "\n";

		$smack_field_label = $field['label'];
		$smack_field_name = 'wp-smack-'. $field['_name'];
		$smack_field_value = get_post_meta( get_the_ID(), $smack_field_name, true );

		if($field['type'] =='Text'){
			?><div id="wp-ultimate-custom-fields-text" data-name="<?php echo $smack_field_name ?>" data-label="<?php echo $smack_field_label ?>" data-value="<?php echo $smack_field_value ?>"></div><?php
		}
		if($field['type'] == 'Text Area'){
			?><div id="wp-ultimate-custom-fields-textarea" data-name="<?php echo $smack_field_name ?>" data-label="<?php echo $smack_field_label ?>" data-value="<?php echo $smack_field_value ?>"></div><?php
		}
		if($field['type'] =='Number'){
			?><div id="wp-ultimate-custom-fields-number" data-name="<?php echo $smack_field_name ?>" data-label="<?php echo $smack_field_label ?>" data-value="<?php echo $smack_field_value ?>"></div><?php
		}
		if($field['type'] == 'Range'){
			?><div id="wp-ultimate-custom-fields-range" data-name="<?php echo $smack_field_name ?>" data-label="<?php echo $smack_field_label ?>" data-value="<?php echo $smack_field_value ?>"></div><?php
		}
		if($field['type'] == 'Email'){
			?><div id="wp-ultimate-custom-fields-email" data-name="<?php echo $smack_field_name ?>" data-label="<?php echo $smack_field_label ?>" data-value="<?php echo $smack_field_value ?>"></div><?php
		}
		if($field['type'] == 'Url'){
			?><div id="wp-ultimate-custom-fields-url" data-name="<?php echo $smack_field_name ?>" data-label="<?php echo $smack_field_label ?>" data-value="<?php echo $smack_field_value ?>"></div><?php
		}
		if($field['type'] == 'Password'){
			?><div id="wp-ultimate-custom-fields-password" data-name="<?php echo $smack_field_name ?>" data-label="<?php echo $smack_field_label ?>" data-value="<?php echo $smack_field_value ?>"></div><?php
		}
		if($field['type'] == 'Date Picker'){
			?><div id="wp-ultimate-custom-fields-datepicker" data-name="<?php echo $smack_field_name ?>" data-label="<?php echo $smack_field_label ?>" data-value="<?php echo $smack_field_value ?>"></div><?php
		}
		if($field['type'] == 'Date Time Picker'){
			?><div id="wp-ultimate-custom-fields-datetimepicker" data-name="<?php echo $smack_field_name ?>" data-label="<?php echo $smack_field_label ?>" data-value="<?php echo $smack_field_value ?>"></div><?php
		}
		if($field['type'] == 'Time Picker'){
			?><div id="wp-ultimate-custom-fields-timepicker" data-name="<?php echo $smack_field_name ?>" data-label="<?php echo $smack_field_label ?>" data-value="<?php echo $smack_field_value ?>"></div><?php
		}
		if($field['type'] == 'Color Picker'){
			?><div id="wp-ultimate-custom-fields-colorpicker" data-name="<?php echo $smack_field_name ?>" data-label="<?php echo $smack_field_label ?>" data-value="<?php echo $smack_field_value ?>"></div><?php
		}

		if($field['type'] == 'Select'){
			$get_choices = explode('n', $field['choices']);
			?><div id="wp-ultimate-custom-fields-select" data-name="<?php echo $smack_field_name ?>" data-label="<?php echo $smack_field_label ?>" data-value="<?php echo $smack_field_value ?>" data-params="<?php echo htmlspecialchars(json_encode($get_choices), ENT_QUOTES, 'UTF-8'); ?>"></div><?php
		}

		if($field['type'] == 'Radio Button'){
			$get_choices = explode('n', $field['choices']);
			?><div id="wp-ultimate-custom-fields-radiobutton" data-name="<?php echo $smack_field_name ?>" data-label="<?php echo $smack_field_label ?>" data-value="<?php echo $smack_field_value ?>" data-params="<?php echo htmlspecialchars(json_encode($get_choices), ENT_QUOTES, 'UTF-8'); ?>"></div><?php
		}

		if($field['type'] == 'True/False'){
			?><div id="wp-ultimate-custom-fields-truefalse" data-name="<?php echo $smack_field_name ?>" data-label="<?php echo $smack_field_label ?>" data-value="<?php echo $smack_field_value ?>"></div><?php
		}

		if($field['type'] == 'Button Group'){
			$get_choices = explode('n', $field['choices']);
			$get_choice_arr = [];
			$temp = 0;

			if(empty($smack_field_value)){
				foreach($get_choices as $get_choice){
					$get_choice_arr[$temp]['label'] = $get_choice;
					if($temp == 0){
						$get_choice_arr[$temp]['selected'] = true;
					}else{
						$get_choice_arr[$temp]['selected'] = false;
					}
					$temp++;
				}
			}
			else{
				foreach($get_choices as $get_choice){
					$get_choice_arr[$temp]['label'] = $get_choice;
					if($smack_field_value == $get_choice){
						$get_choice_arr[$temp]['selected'] = true;
					}else{
						$get_choice_arr[$temp]['selected'] = false;
					}
					$temp++;
				}
			}

			?><div id="wp-ultimate-custom-fields-buttongroup" data-name="<?php echo $smack_field_name ?>" data-label="<?php echo $smack_field_label ?>" data-value="<?php echo $smack_field_value ?>" data-params="<?php echo htmlspecialchars(json_encode($get_choice_arr), ENT_QUOTES, 'UTF-8'); ?>"></div><?php
		}

		if($field['type'] == 'Checkbox'){
			if(empty($smack_field_value)){
				$smack_field_value = [];
			}
			$get_choices = explode('n', $field['choices']);
			?><div id="wp-ultimate-custom-fields-checkbox" data-name="<?php echo $smack_field_name ?>" data-label="<?php echo $smack_field_label ?>" data-value="<?php echo htmlspecialchars(json_encode($smack_field_value), ENT_QUOTES, 'UTF-8'); ?>" data-params="<?php echo htmlspecialchars(json_encode($get_choices), ENT_QUOTES, 'UTF-8'); ?>"></div><?php
		}


		if($field['type'] == 'Post Object' || $field['type'] == 'Page Link' || $field['type'] == 'User'){
			global $wpdb;
			$field_array = [];
			if(!empty($smack_field_value)){
				if($field['type'] == 'Post Object' || $field['type'] == 'Page Link'){
					$smack_field_title = $wpdb->get_var("SELECT post_title FROM {$wpdb->prefix}posts WHERE ID = $smack_field_value ");
				}
				if($field['type'] == 'User'){
					$smack_user_login = $wpdb->get_var("SELECT user_login FROM {$wpdb->prefix}users WHERE ID = $smack_field_value ");
					$smack_display_name = $wpdb->get_var("SELECT display_name FROM {$wpdb->prefix}users WHERE ID = $smack_field_value ");
					$smack_field_title = $smack_user_login .'('. $smack_display_name .')';
				}	
				$field_array['label'] = $smack_field_title;
				$field_array['value'] = $smack_field_value;
			}

			if($field['type'] == 'Post Object'){
				$get_titles = self::$instance->get_all_post_titles();
				?><div id="wp-ultimate-custom-fields-postobject" data-name="<?php echo $smack_field_name ?>" data-label="<?php echo $smack_field_label ?>" data-value="<?php echo htmlspecialchars(json_encode($field_array), ENT_QUOTES, 'UTF-8'); ?>" data-params="<?php echo htmlspecialchars(json_encode($get_titles), ENT_QUOTES, 'UTF-8'); ?>"></div><?php
			}
			if($field['type'] == 'Page Link'){
				$get_titles = self::$instance->get_all_post_titles();
				?><div id="wp-ultimate-custom-fields-pagelink" data-name="<?php echo $smack_field_name ?>" data-label="<?php echo $smack_field_label ?>" data-value="<?php echo htmlspecialchars(json_encode($field_array), ENT_QUOTES, 'UTF-8'); ?>" data-params="<?php echo htmlspecialchars(json_encode($get_titles), ENT_QUOTES, 'UTF-8'); ?>"></div><?php
			}
			if($field['type'] == 'User'){
				$get_users = self::$instance->get_all_users();
				?><div id="wp-ultimate-custom-fields-user" data-name="<?php echo $smack_field_name ?>" data-label="<?php echo $smack_field_label ?>" data-value="<?php echo htmlspecialchars(json_encode($field_array), ENT_QUOTES, 'UTF-8'); ?>" data-params="<?php echo htmlspecialchars(json_encode($get_users), ENT_QUOTES, 'UTF-8'); ?>"></div><?php
			}
		}

		if($field['type'] == 'Taxonomy'){
			$smack_field_array = [];
			if(!empty($smack_field_value)){
				$temp = 0;
				foreach($smack_field_value as $smack_ids){
					$smack_field_array[$temp]['label'] = get_term( $smack_ids )->name;
					$smack_field_array[$temp]['id'] = $smack_ids;
					$temp++;
				}
			}
			
			$get_choices = self::$instance->get_all_terms();

			?><div id="wp-ultimate-custom-fields-taxonomy" data-name="<?php echo $smack_field_name ?>" data-label="<?php echo $smack_field_label ?>" data-value="<?php echo htmlspecialchars(json_encode($smack_field_array), ENT_QUOTES, 'UTF-8'); ?>" data-params="<?php echo htmlspecialchars(json_encode($get_choices), ENT_QUOTES, 'UTF-8'); ?>"></div><?php
		}
		
		if($field['type']== 'Image'){
			$smack_image_field = 'wp-smack-'. $field['_name'];
			$attachment_id=$_POST['ad_image'];
			echo wp_get_attachment_image( $attachment_id , 'thumbnail' );
			echo '<label for="upload_image">';
			echo ' <input id="upload_image" type="text" size="40" name="ad_image" value="http://'.get_post_meta( get_the_ID(), 'ad_image', true ).'" />';
			echo ' <input id="upload_image_button" class="button" type="button" value="Add Image" />';
			echo' <br />';
			echo '</label>';
			echo '<p id="image" value="'.wp_get_attachment_image_src($_POST['ad_image']).'">';

			add_action('admin_enqueue_scripts', array(self::$instance,'my_admin_scripts'));

			/*function my_admin_scripts() {
				if (isset($_GET['page']) && $_GET['page'] == 'my_plugin_page') {
					wp_enqueue_media();
					wp_register_script('my-admin-js', WP_PLUGIN_URL.'/my-plugin/my-admin.js', array('jquery'));
					wp_enqueue_script('my-admin-js');
				}
			}*/

			?>

			<script>
				jQuery(document).ready(function($){
					var custom_uploader;

					$('#upload_image_button').click(function(e) {

						e.preventDefault();

						//If the uploader object has already been created, reopen the dialog
						if (custom_uploader) {
							custom_uploader.open();
							return;
						}

						//Extend the wp.media object
						custom_uploader = wp.media.frames.file_frame = wp.media({
							title: 'Select',
							button: {
								text: 'Select'
							},
							multiple: true
						});
						custom_uploader.on('select', function() {
								console.log(custom_uploader.state().get('selection').toJSON());
								attachment = custom_uploader.state().get('selection').first().toJSON();
							// $('#upload_image').val(attachment.url);
							$('#upload_image').val(attachment.id);
						});

						//Open the uploader dialog
						custom_uploader.open();

					});
				});
			</script>
		
			<?php	
			add_filter( 'wp_get_attachment_image_src', 'my_get_attachment_image_src', 10, 4);
		}

		if($field['type'] == 'File'){
			echo '<label for="upload_image">';
			echo ' <input id="upload_file" type="text" size="40" name="ad_file" value="http://'.get_post_meta( get_the_ID(), 'ad_file', true ).'" />';
			echo ' <input id="upload_file_button" class="button" type="button" value="Add File" />';
			echo' <br />';
			echo '</label>';
			add_action('admin_enqueue_scripts', array(self::$instance,'my_admin_scripts'));

			?>

			<script>
				jQuery(document).ready(function($){
					var custom_uploader;

					$('#upload_file_button').click(function(e) {

						e.preventDefault();

						//If the uploader object has already been created, reopen the dialog
						if (custom_uploader) {
							custom_uploader.open();
							return;
						}

						//Extend the wp.media object
						custom_uploader = wp.media.frames.file_frame = wp.media({
							title: 'Select',
							button: {
								text: 'Select'
							},
							multiple: true
						});
						custom_uploader.on('select', function() {
							console.log(custom_uploader.state().get('selection').toJSON());
							attachment = custom_uploader.state().get('selection').first().toJSON();
							$('#upload_file').val(attachment.url);
							// $('#upload_image').val(attachment.id);
						});

						//Open the uploader dialog
						custom_uploader.open();
					});
				});
			</script>
			<?php
		}

		if($field['type'] == 'Wysiwyg Editor'){
			?><div id="wp-ultimate-custom-fields-wysiwyg" data-name="<?php echo $smack_field_name ?>" data-label="<?php echo $smack_field_label ?>" data-value="<?php echo $smack_field_value ?>"></div><?php
		}

		if($field['type']=='oEmbed'){
			echo '<input type="url"  id="smack_oembed_field" name="smack_oembed_field" value="'.get_post_meta( get_the_ID(), 'smack_oembed_field', true ).'"/>';
		}

		if($field['type'] == 'Link'){
			if(empty($smack_field_value)){
				$smack_field_value = array(array('url' => ''),
									array('title' => ''),
									array('target' => '')
								);
			}

			$get_titles = self::$instance->get_all_post_titles('link');
			?><div id="wp-ultimate-custom-fields-link" data-name="<?php echo $smack_field_name ?>" data-label="<?php echo $smack_field_label ?>" data-value="<?php echo htmlspecialchars(json_encode($smack_field_value), ENT_QUOTES, 'UTF-8'); ?>" data-params="<?php echo htmlspecialchars(json_encode($get_titles), ENT_QUOTES, 'UTF-8'); ?>"></div><?php	
		}

		if($field['type'] == 'Relationship'){
			//self::$instance->smack_relationship_field($field);

			$get_taxonomies = self::$instance->smack_get_taxonomies();
			$get_filer_array = self::$instance->get_all_post_titles();
		
			$get_post_types = get_post_types();
			$other_taxo = array('nav_menu','action-group','product_type','product_visibility','product_shipping_class','wpsc-variation','wpsc_log_type','post_format','link_category', 'revision', 'nav_menu_item', 'custom_css', 'customize_changeset', 'oembed_cache', 'user_request', 'wp_block', 'smack-field', 'ultimate-field-group');
			$post_types = [];
			$temp = 0;
			foreach($get_post_types as $get_post_type){
				if(!in_array($get_post_type, $other_taxo)){
					$post_types[$temp]['label'] = $get_post_type;
					$post_types[$temp]['value'] = $get_post_type;
					$temp++;
				}
			}
	
			$temps = 0;
			if(!empty($smack_field_value)){
				global $wpdb;
				foreach($smack_field_value as $field_value){
					$get_field_title = $wpdb->get_var("SELECT post_title FROM {$wpdb->prefix}posts WHERE ID = $field_value");
					$field_arr[$temps]['label'] = $get_field_title;
					$field_arr[$temps]['value'] = $field_value;
					$temps++;
				}
			}
			else{
				$field_arr = [];
			}
	
			?><div id="wp-ultimate-custom-fields-relational" 
					data-name="<?php echo $smack_field_name ?>" 
					data-label="<?php echo $smack_field_label ?>" 
					data-value="<?php echo htmlspecialchars(json_encode($field_arr), ENT_QUOTES, 'UTF-8'); ?>" 
					data-params="<?php echo htmlspecialchars(json_encode($post_types), ENT_QUOTES, 'UTF-8'); ?>" 
					data-taxos="<?php echo htmlspecialchars(json_encode($get_taxonomies), ENT_QUOTES, 'UTF-8'); ?>"
					data-filters="<?php echo htmlspecialchars(json_encode($get_filer_array), ENT_QUOTES, 'UTF-8'); ?>"
					></div><?php	
		}

		echo "</$inner_element>" . "\n";
		echo "</$element>" . "\n";

	}

	public function get_all_terms(){
		global $wpdb;
		$terms_arg = array('taxonomy' => 'category',
						'hide_empty' => false,
		);
		$get_all_terms = get_terms($terms_arg);
	
		$all_terms = [];
		$temp = 0;
		foreach($get_all_terms as $each_term){
			$all_terms[$temp]['label'] = $each_term->name;
			$all_terms[$temp]['id'] = $each_term->term_id;
			$temp++;
		}
		return $all_terms;
	}

	public function smack_relationship_field(){

		?>
		<head>
			<style>

				.smack-relationship-wrap{
					border: 1px solid #888;
					height: 210px;
					width: 800px;
					align-content: center;
				}

				.smack-search-wrap{
					border: 1px solid #888;
					width: 800px;
					align-content: center;
					margin: 0px;
					float:	none;
				}
			
				.smack-relation-taxo-select{	
					color: #444;
					min-height: 40px;
					padding: 4px 8px;
					position:relative;
					float:right;
					bottom:38px;
				}

				.smack-relation-posttype-select{	
					color: #444;
					float: right;	
					min-height: 40px;
					position:relative;
					bottom:38px;
					padding: 4px 8px;
				}

				.rel-list-content{
					float: right;
					bottom: 20px;
					height: 150px;
					box-sizing: border-box;
					border: 1px solid #ddd;
					width: 350px;
					margin-left: 420px;
					position:absolute;
					overflow:auto;
					display: none;
				
				}

				.rel-list-content a {
					color: black;
					padding: 5px 10px;
					text-decoration: none;
					display: block;
				}

				/* .rel-list-content a:hover {background-color: #ddd;}
				 */

				.rel-dropdown-content {
					display: none;
					position: absolute;
					background-color: #f6f6f6;
					width: 400px;
					overflow: scroll;
					border: 1px solid #ddd;
					z-index: 1;
					margin: 5px;
					height: 150px;
				}

				.rel-dropdown-content a {
					color: black;
					padding: 5px 10px;
					text-decoration: none;
					display: block;
				}

				.rel-dropdown-content a:hover {background-color: #ddd;}
				.show {display: block;}


				
				#rel-myInput {
					box-sizing: border-box;
					background-image: url('searchicon.png');
					background-position: 14px 12px;
					background-repeat: no-repeat;
					font-size: 16px;
					padding: 5px 5px 5px 5px;
					border: none;
					border-bottom: 1px solid #ddd;
					width: 400px;
				}

				#rel-myInput:focus {outline: 3px solid #ddd;}
					.dropdown {
						position: relative;
						display: inline-block;
					}

				/* .dropdown a:hover {background-color: #ddd;} */
				.show {display: block;}


			</style>
		</head>

		<div class="smack-relationship-wrap">

			<div class="smack-search-wrap">
				<input type="text" placeholder="Search.." id="rel-myInput" onkeyup="filterFunction()">
				
				<div>
					<select class="smack-relation-taxo-select"   onfocus='this.size=10;' onblur='this.size=1;' onchange='this.size=1; this.blur();'>
						<?php 
							global $wpdb;	
							$get_taxo_types = $this->smack_get_taxonomies();
							foreach($get_taxo_types as $get_taxo_key => $get_taxo_type){
								if(!empty($get_taxo_type)){
									?>
									<optgroup label="<?php echo $get_taxo_key ?>">
										<?php
											foreach($get_taxo_type as $per_taxo){
												?>
												<option value="<?php echo $per_taxo ?>"><?php echo $per_taxo ?></option>
												<br>
												<?php
											}
										?>
									</optgroup>
									<?php
								}
							}		
						?>	
					</select>

					<select id="smack-relation-posttype-select-id" class="smack-relation-posttype-select"  onfocus='this.size=10;' onblur='this.size=1;' onchange='this.size=1; this.blur();'>
						<?php 
							global $wpdb;	
							$get_post_types = get_post_types();
							foreach($get_post_types as $get_post_title){
								?>
									<option value="<?php echo $get_post_title ?>"><?php echo $get_post_title ?></option>
									<br>
								<?php
							}
								
						?>	
					</select>
				<div>
			</div>

			<div id="myRelDropdown" class="rel-dropdown-content">
					<?php 
						$get_titles = $this->get_all_post_titles();
						foreach($get_titles as $get_key => $get_post_title){
							?>
							<?php 
								global $wpdb;
								foreach($get_post_title as $each_title){
									$get_id = $wpdb->get_var("SELECT ID FROM {$wpdb->prefix}posts WHERE post_title = '$each_title' AND post_type = '$get_key' ");
									$get_permalink = get_permalink($get_id);

									?>	
										<a href="#" onclick='set_params("<?php echo $get_permalink;?>" , "<?php echo $each_title;?>")'><?php echo $each_title ?></a>								
									<?php
								}
							?>
							<?php
						}	
					?>
			</div>

			
			<div id="myRelList" class="rel-list-content">
				<a href="#">one</a>	
				<a href="#">two</a>	
				<a href="#">three</a>	
				<a href="#">four</a>						
			</div>
		
		</div>
		<script>
			var start = document.getElementById("myRelDropdown").classList.toggle("show");
			var list = document.getElementById("myRelList").classList.toggle("show");

			function filterFunction() {
				var input, filter, ul, li, a, i;
				input = document.getElementById("rel-myInput");
				filter = input.value.toUpperCase();
				div = document.getElementById("myRelDropdown");
				a = div.getElementsByTagName("a");
				for (i = 0; i < a.length; i++) {
					txtValue = a[i].textContent || a[i].innerText;
					if (txtValue.toUpperCase().indexOf(filter) > -1) {
					a[i].style.display = "";
					} else {
					a[i].style.display = "none";
					}
				}
			}

			jQuery(document).ready(function(){
        		jQuery('#smack-relation-posttype-select-id').on('click', function() {
					var posttype = jQuery(this).val();

					jQuery.ajax({
						type: "POST",
						url: ajaxurl,

						data: {"action":"smack_get_posttype",
							"posttype": posttype
						},
						
						success: function(data){
							var newdata = JSON.parse(data);
							var len = newdata.length;
							jQuery("#myRelDropdown").empty();
							for( var i = 0; i<len; i++){
								//var id = newdata[i]['id'];
								//var name = newdata[i]['name'];
								var posts = newdata[i];
								jQuery("#myRelDropdown").append("<a href='#'>"+posts+"</a>");
							}
						}
					});
				});
			});

		</script>
		
		<?php
	}

	public function smack_get_posttype(){
		global $wpdb;
		$get_posttype = $_POST['posttype'];
		$get_related_posts = $wpdb->get_results("SELECT post_title FROM {$wpdb->prefix}posts WHERE post_type = '$get_posttype' AND post_status = 'publish' ", ARRAY_A);
		
		$related_posts_arr = [];
		foreach($get_related_posts as $related_posts){
			$related_posts_arr[] = $related_posts['post_title'];
		}
	
		echo json_encode($related_posts_arr);
		wp_die();
	}

	public function smack_get_taxonomies(){
		$taxo_arr = [];
		$temps = 0;
        $taxo = get_taxonomies();
        foreach($taxo as $tax){ 
            $terms_arg = array('taxonomy' => $tax,
                                'hide_empty' => false,
                            );
            $get_terms_arg = get_terms($terms_arg);
        
			$get_related_terms = [];
			$temp = 0;
            foreach($get_terms_arg as $term_arg){
				$get_related_terms[$temp]['label'] = $term_arg->name;
				$get_related_terms[$temp]['value'] = $term_arg->term_id;
				$temp++;
            }
			//$taxo_arr[$tax] = $get_related_terms;
			$taxo_arr[$temps]['label'] = $tax;
			$taxo_arr[$temps]['options'] = $get_related_terms;
			$temps++;
		}
		return $taxo_arr;
	}

	public function acf_get_file_input( $attrs = array() ) {	
		return sprintf( '<input type="file" %s/>', self::$instance->escAttrs($attrs) );
	}

	public function get_all_users(){
		global $wpdb;
		global $wp_roles;
        $all_roles = $wp_roles->role_names;
		$all_users_array = [];
		$temps = 0;

		foreach($all_roles as $each_role){
			$args = array(
				'role'    => $each_role,
				'orderby' => 'ID',
				'order'   => 'ASC'
			);
			$all_users = get_users( $args );
	
			$all_users_label_value = [];
			$temp = 0;
			foreach($all_users as $per_user){
				$user_name = $per_user->data->user_login .'('. $per_user->data->display_name . ')';
				$user_id = $per_user->data->ID;

				$all_users_label_value[$temp]['label'] = $user_name;
				$all_users_label_value[$temp]['value'] = $user_id;
				$temp++;
			}

			$all_users_array[$temps]['label'] = $each_role;
			$all_users_array[$temps]['options'] =  $all_users_label_value;
			$temps++;
		}
		return $all_users_array;
	}
	
	public function get_all_post_titles($type = null){
		global $wpdb;
        $all_post_titles = [];
        $final_array = [];
        $temps = 0;
		$other_taxo = array('nav_menu','action-group','product_type','product_visibility','product_shipping_class','wpsc-variation','wpsc_log_type','post_format','link_category', 'revision', 'nav_menu_item', 'custom_css', 'customize_changeset', 'oembed_cache', 'user_request', 'wp_block', 'smack-field', 'ultimate-field-group');

		$get_all_post_types = get_post_types();	
		foreach($get_all_post_types as $post_types){
			if(!in_array($post_types, $other_taxo)){
				if($post_types == 'attachment'){
					$all_post_titles = $wpdb->get_results("SELECT post_title, ID FROM {$wpdb->prefix}posts WHERE post_type = '$post_types' AND post_status = 'inherit' ", ARRAY_A);
				}
				else{
					$all_post_titles = $wpdb->get_results("SELECT post_title, ID FROM {$wpdb->prefix}posts WHERE post_type = '$post_types' AND post_status = 'publish' ", ARRAY_A);
				}
				
				$allpost_titles = array_column($all_post_titles, 'post_title');
				$allpost_ids = array_column($all_post_titles, 'ID');
				
				$all_post_title_label_value = [];
				$temp = 0;
				foreach($allpost_titles as $all_post_title_value){
					$post_title_value = $allpost_ids[$temp];
					if($type == 'link'){
						$get_id = $wpdb->get_var("SELECT ID FROM {$wpdb->prefix}posts WHERE post_title = '$all_post_title_value' AND post_type = '$post_types' ");
						$post_title_value = get_permalink($get_id);
					}

					$all_post_title_label_value[$temp]['label'] = $all_post_title_value;
					$all_post_title_label_value[$temp]['value'] = $post_title_value;
					$temp++;
				}
               
                $final_array[$temps]['label'] = $post_types;
                $final_array[$temps]['options'] =  $all_post_title_label_value;
                $temps++;
            }
		}
	
        return $final_array;
	}

	public function get_link( $value = '' ) {
		$link = array(
			'title'		=> '',
			'url'		=> '',
			'target'	=> ''
		);
	
		// array (ACF 5.6.0)
		if( is_array($value) ) {	
			$link = array_merge($link, $value);
		// post id (ACF < 5.6.0)
		} elseif( is_numeric($value) ) {	
			$link['title'] = get_the_title( $value );
			$link['url'] = get_permalink( $value );
		// string (ACF < 5.6.0)
		} elseif( is_string($value) ) {	
			$link['url'] = $value;
		}
		return $link;
	}

	public static function my_admin_scripts() {
		if (isset($_GET['page']) && $_GET['page'] == 'my_plugin_page') {
			wp_enqueue_media();
			wp_register_script('my-admin-js', WP_PLUGIN_URL.'/my-plugin/my-admin.js', array('jquery'));
			wp_enqueue_script('my-admin-js');
		}
	}	

	public static function media_selector_settings_page_callback() {

		// Save attachment ID
		if ( isset( $_POST['submit_image_selector'] ) && isset( $_POST['image_attachment_id'] ) ) :
			update_option( 'media_selector_attachment_id', absint( $_POST['image_attachment_id'] ) );
		endif;

		wp_enqueue_media();

		?><form method='post'>
			<div class='image-preview-wrapper'>
				<img id='image-preview' src='<?php echo wp_get_attachment_url( get_option( 'media_selector_attachment_id' ) ); ?>' height='100'>
			</div>
			<input id="upload_image_button" type="button" class="button" value="<?php _e( 'Upload image' ); ?>" />
			<input type='hidden' name='image_attachment_id' id='image_attachment_id' value='<?php echo get_option( 'media_selector_attachment_id' ); ?>'>
			<input type="submit" name="submit_image_selector" value="Save" class="button-primary">
		</form><?php
	}

	public static function my_get_attachment_image_src($image, $attachment_id, $size, $icon){
		if (empty($attachment_id)) return $image;
		if (
			(string) intval($attachment_id) != (string) $attachment_id && 
			$attachment_id != ''
		) {
			$image[0]= $attachment_id;
		}
		return $image;
	}

	public function smack_get_hidden_input( $attrs = array() ) {
		return sprintf( '<input type="hidden" %s/>', self::$instance->escAttrs($attrs) );
	}

	public static function wp_oembed_get( $url = '', $width = 0, $height = 0 ) {	
		// vars
		$embed = '';
		$res = array(
			'width'		=> $width,
			'height'	=> $height
		);
		
		// get emebed
		$embed = @wp_oembed_get( $url, $res );
		
		// try shortcode
		if( !$embed ) {
			// global
			global $wp_embed;

			// get emebed
			$embed = $wp_embed->shortcode($res, $url);
		
		}		
		// return
		return $embed;
	}

	public static function smack_get_text_input( $attrs = array() ) {
		$attrs = wp_parse_args($attrs, array(
			'type' => 'text'
		));
		return sprintf( '<input %s/>', self::$instance->escAttrs($attrs) );
	}

	public static function save_field_data( $post_id ) {

		if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) return;
		if ( $parent_id = wp_is_post_revision( $post_id ) ) {
			$post_id = $parent_id;
		}

		if(empty($post_id)){
			$post_id = $_POST['ID'];
		}
	
		$get_array_keys = array_keys($_POST);
		foreach($get_array_keys as $all_post_values){
			if (strpos($all_post_values, 'wp-smack-') !== false) {

				if(!is_array($_POST[$all_post_values])){

					if ((strpos($_POST[$all_post_values], '[\"') !== false) || (strpos($_POST[$all_post_values], '[{\"url\":\"') !== false)) {
						$result_array =  str_replace("\\" , '' , $_POST[$all_post_values]);
						$result_array = json_decode($result_array, True);
						update_post_meta( $post_id, $all_post_values, $result_array  );
					}
					elseif(strpos($_POST[$all_post_values], '[{\"label\":\"') !== false) {
						$result_array =  str_replace("\\" , '' , $_POST[$all_post_values]);
						$result_array = json_decode($result_array, True);
					
						if($result_array[0]['value']){
							$get_ids = array_column($result_array, 'value');
						}
						elseif($result_array[0]['id']){
							$get_ids = array_column($result_array, 'id');
						}
						
						update_post_meta( $post_id, $all_post_values, $get_ids  );
					}
					else{
						update_post_meta( $post_id, $all_post_values, sanitize_text_field( $_POST[$all_post_values] ) );
					}
					
				}
				else{ 
					update_post_meta( $post_id, $all_post_values, $_POST[$all_post_values]  );
				}
			}
		}
	}

	public static function escAttrs( $attrs ) {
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

	public static function renderFieldLabel( $field ) {
		
		// Get label.
		$label = self::$instance->getFieldLabel( $field );
		
		//return $label;
		if( $label ) {
			//echo '<label' . ($field['id'] ? ' for="' . esc_attr($field['id']) . '"' : '' ) . '>' . self::$instance->acf_esc_html($label) . '</label>';
		}
	}

	public static function acf_esc_html( $string = '' ) {
		$string = strval($string);
		
		
		if( strpos($string, '<script') !== false ) {
			$string = str_replace('<script', htmlspecialchars('<script'), $string);
			$string = str_replace('</script', htmlspecialchars('</script'), $string);
		}
		return $string;
	}

	public static function getFieldLabel( $field, $context = '' ) {
		
		// Get label.
		$label = $field['label'];
		
		if( $context == 'admin' && $label === '' ) {
			$label = __('(no label)', 'acf');
		}
		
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

	public static function prepareField( $field ) {
		
		if( !empty($field['_prepare']) ) {
			return $field;
		}
		
		if( $field['key'] ) {
			$field['name'] = $field['key'];
		}

		if( $field['prefix'] ) {
			$field['name'] = "{$field['prefix']}[{$field['name']}]";
		}
		
		$field['id'] =self::$instance-> acf_idify( $field['name'] );
		$field['_prepare'] = true;	
		$field = apply_filters( "acf/prepare_field", $field );
		
		// return
		return $field;
	}

    public static function acf_idify( $str = '' ) {
		return str_replace(array('][', '[', ']'), array('-', '-', ''), strtolower($str));
    }

	public static function getFieldGroupEditLink( $post_id ) {
		if( $post_id ) {
			return admin_url('post.php?post=' . $post_id . '&action=edit');
		}
		return '';
	}
  
	public static function saveFields($post_id) {
		
		global $post;
	    $_POST['ultimate_smack_fields']['ID'] = $post_id;
		$_POST['ultimate_smack_fields']['label'] = $_POST['post_title'];
	
		self::$instance->postSave( $post_id );
		if( post_type_supports($post->post_type, 'revisions') ) { 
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
		if( $_POST['ultimate_smack_fields'] ) {
			self::$instance->postUpdateValues( $_POST['ultimate_smack_fields'], $post_id );
		}	
	}

	public static  function postUpdateValues($values = array(), $postId = 0){
		$values=$_POST['ultimate_smack_fields'];
		$fields=wp_unslash($values);
		
		if(!empty($fields)){
			foreach( $fields as $key => $value ) {
               //die('123');
				$field = self::$ultimatefield->getField( $key );
				
				if( $field ) {
					self::$instance->postUpdateValue( $value, $postId, $field );
				}
			}
		}	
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
			$autoload = (bool) smackGetSetting('autoload');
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

	public function smack_posttype_based_filter(){
		global $wpdb;
		$get_post_type = $_POST['post_type'];
		$get_taxo_type = $_POST['taxo_type'];
	
		// $category_query_args = array(
		// 	'post_type' => 'post',
		// 	'cat' => 2
		// );
		// $category_query = new \WP_Query( $category_query_args );


	
		if($get_post_type == 'attachment'){
			$all_post_titles = $wpdb->get_results("SELECT post_title, ID FROM {$wpdb->prefix}posts WHERE post_type = '$get_post_type' AND post_status = 'inherit' ", ARRAY_A);
		}
		else{
			$all_post_titles = $wpdb->get_results("SELECT post_title, ID FROM {$wpdb->prefix}posts WHERE post_type = '$get_post_type' AND post_status = 'publish' ", ARRAY_A);
		}

		$allpost_titles = array_column($all_post_titles, 'post_title');
		$allpost_ids = array_column($all_post_titles, 'ID');

		$all_post_title_ids = array_combine($allpost_ids, $allpost_titles);

		if(empty($get_taxo_type) || $get_taxo_type == 'undefined'){
			$all_post_title_label_value = [];
			$temp = 0;
			foreach($allpost_titles as $all_post_title_value){
				$post_title_value = $allpost_ids[$temp];
				$all_post_title_label_value[$temp]['label'] = $all_post_title_value;
				$all_post_title_label_value[$temp]['value'] = $post_title_value;
				$temp++;
			}
			$response['post_fields'] = $all_post_title_label_value;
			
		}
		else{
			$get_taxoid = $wpdb->get_var("SELECT term_taxonomy_id FROM {$wpdb->prefix}term_taxonomy WHERE term_id = $get_taxo_type ");
			$get_taxo_posts = $wpdb->get_results("SELECT object_id FROM {$wpdb->prefix}term_relationships WHERE term_taxonomy_id = $get_taxoid ", ARRAY_A);
			if(!empty($get_taxo_posts)){
				$get_taxo_post_ids = array_column($get_taxo_posts, 'object_id');

				$get_posts_taxos = array_intersect($allpost_ids, $get_taxo_post_ids);
				
				$all_post_taxos_label_value = [];
				$temp = 0;
				foreach($get_posts_taxos as $get_posts_taxos_ids){
					$all_post_taxos_label_value[$temp]['label'] = $all_post_title_ids[$get_posts_taxos_ids];
					$all_post_taxos_label_value[$temp]['value'] = $get_posts_taxos_ids;
					$temp++;
				}

				$response['post_fields'] = $all_post_taxos_label_value;
			}
			else{
				$response['post_fields'] = [];
			}
		}

		echo wp_json_encode($response);
		wp_die();
	}

	public function smack_taxo_based_filter(){
		global $wpdb;
		$get_post_type = $_POST['post_type'];
		$get_taxo_type = $_POST['taxo_type'];

		if(empty($get_post_type) || $get_post_type == 'undefined'){
			$get_taxoid = $wpdb->get_var("SELECT term_taxonomy_id FROM {$wpdb->prefix}term_taxonomy WHERE term_id = $get_taxo_type ");
			$get_taxo_posts = $wpdb->get_results("SELECT object_id FROM {$wpdb->prefix}term_relationships WHERE term_taxonomy_id = $get_taxoid ", ARRAY_A);
		
			if(!empty($get_taxo_posts)){
				$get_taxo_post_ids = array_column($get_taxo_posts, 'object_id');

				$all_post_taxos_label_value = [];
				
				$post_type_title = [];
				$post_title_ids = [];
				foreach($get_taxo_post_ids as $get_taxo_post_id){
					$get_taxo_posttype = $wpdb->get_var("SELECT post_type FROM {$wpdb->prefix}posts WHERE ID = $get_taxo_post_id");
					$get_taxo_posttitle = $wpdb->get_var("SELECT post_title FROM {$wpdb->prefix}posts WHERE ID = $get_taxo_post_id");

					$post_type_title[$get_taxo_posttitle] = $get_taxo_posttype;
					$post_title_ids[$get_taxo_post_id] = $get_taxo_posttitle;
				}

				$final_array = [];
				$temp = 0;
				$get_postType = array_unique($post_type_title);
				foreach($get_postType as $postType){
					
					$get_posts_basedon_types = array_keys($post_type_title, $postType);
					$posts_basedon_types = [];
					$temps = 0;
					foreach($get_posts_basedon_types as $per_posts){
						$per_posts_ids = array_search($per_posts, $post_title_ids);
						$posts_basedon_types[$temps]['label'] = $per_posts;
						$posts_basedon_types[$temps]['value'] = $per_posts_ids;
						$temps++;
					}

					$final_array[$temp]['label'] = $postType;
					$final_array[$temp]['options'] = $posts_basedon_types;
					$temp++;
				}
				
				$response['taxo_fields'] = $final_array;
			}
			else{
				$response['taxo_fields'] = [];
			}
		}
		else{
			if($get_post_type == 'attachment'){
				$all_post_titles = $wpdb->get_results("SELECT post_title, ID FROM {$wpdb->prefix}posts WHERE post_type = '$get_post_type' AND post_status = 'inherit' ", ARRAY_A);
			}
			else{
				$all_post_titles = $wpdb->get_results("SELECT post_title, ID FROM {$wpdb->prefix}posts WHERE post_type = '$get_post_type' AND post_status = 'publish' ", ARRAY_A);
			}
			$allpost_titles = array_column($all_post_titles, 'post_title');
			$allpost_ids = array_column($all_post_titles, 'ID');

			$all_post_title_ids = array_combine($allpost_ids, $allpost_titles);

			$get_taxoid = $wpdb->get_var("SELECT term_taxonomy_id FROM {$wpdb->prefix}term_taxonomy WHERE term_id = $get_taxo_type ");
			$get_taxo_posts = $wpdb->get_results("SELECT object_id FROM {$wpdb->prefix}term_relationships WHERE term_taxonomy_id = $get_taxoid ", ARRAY_A);
			if(!empty($get_taxo_posts)){
				$get_taxo_post_ids = array_column($get_taxo_posts, 'object_id');

				$get_posts_taxos = array_intersect($allpost_ids, $get_taxo_post_ids);
				
				$all_post_taxos_label_value = [];
				$temp = 0;
				foreach($get_posts_taxos as $get_posts_taxos_ids){
					$all_post_taxos_label_value[$temp]['label'] = $all_post_title_ids[$get_posts_taxos_ids];
					$all_post_taxos_label_value[$temp]['value'] = $get_posts_taxos_ids;
					$temp++;
				}

				$response['taxo_fields'] = $all_post_taxos_label_value;
			}
			else{
				$response['taxo_fields'] = [];
			}
		}
		echo wp_json_encode($response);
		wp_die();
	}
}