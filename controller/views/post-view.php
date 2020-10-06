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
		add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );
	}
	public static function renderMetaBox( $post, $metabox ) {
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
	//error_log(print_r(['fields' =>$field],true),3,'/var/log/err1.log');
	global $post;
	$attributes_html = self::$instance->escAttrs( $wrapper );
	echo "<$element $attributes_html>" . "\n";
		if( $element !== 'td' ) {
			echo "<$inner_element class=\"acf-label\">" . "\n";
			self::$instance->renderFieldLabel( $field );
				
			echo "</$inner_element>" . "\n";
		}
		echo "<$inner_element class=\"acf-input\">" . "\n";
	       
    if($field['type']=='Text'){
		echo '<input type="text"  id="smack_text_field" name="smack_text_field" value="'.get_post_meta( get_the_ID(), 'smack_text_field', true ).'"/>';
	}
   if($field['type']== 'Text Area'){
		echo '<input type="textarea"  id="smack_textarea_field" name="smack_textarea_field" value="'.get_post_meta( get_the_ID(), 'smack_textarea_field', true ).'"/>';
	}
    if($field['type']=='Number'){
		echo '<input type="number"  id="smack_number_field" name="smack_number_field" value="'.get_post_meta( get_the_ID(), 'smack_number_field', true ).'"/>';
	}
	if($field['type']== 'Range'){
		echo '<input type="range"  id="smack_range_field" name="smack_range_field" value="'.get_post_meta( get_the_ID(), 'smack_range_field', true ).'"/>';
	}
	if($field['type']== 'Email'){
		echo '<input type="email"  id="smack_email_field" name="smack_email_field" value="'.get_post_meta( get_the_ID(), 'smack_email_field', true ).'"/>';
	}
	if($field['type']== 'Password'){
		echo '<input type="password"  id="smack_password_field" name="smack_password_field" value="'.get_post_meta( get_the_ID(), 'smack_password_field', true ).'"/>';
	}
	if($field['type']== 'Image'){
	
	$attachment_id=$_POST['ad_image'];
//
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
	?>	
	
	<textarea name="bodyText" style="width:500px;height:200px;font-size:<?php echo "text" ?>"></textarea>
	
<?php	

}

	if($field['type']=='oEmbed'){
		echo '<input type="url"  id="smack_oembed_field" name="smack_oembed_field" value="'.get_post_meta( get_the_ID(), 'smack_oembed_field', true ).'"/>';
	}

		echo "</$inner_element>" . "\n";
	echo "</$element>" . "\n";
	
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
public static function smack_get_hidden_input( $attrs = array() ) {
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
	//error_log(print_r(['htmlinacf' =>'<input %s/>', acf_esc_attrs($attrs)],true),3,'/var/log/err1.log');
	return sprintf( '<input %s/>', self::$instance->escAttrs($attrs) );
}
public static function save_field_data( $post_id ) {
	
    if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) return;
    if ( $parent_id = wp_is_post_revision( $post_id ) ) {
        $post_id = $parent_id;
	}
	$fields = [
	 'smack_text_field',
	 'editor1',
	 'smack_textarea_field',
	 'smack_number_field',
	 'smack_range_field',
	 'smack_email_field',
	 'smack_password_field',
	 'ad_image',
	 'ad_file',
	 'smack_oembed_field',
	 'image',
        
	];
	
    foreach ( $fields as $field ) {
        if ( array_key_exists( $field, $_POST ) ) {
            update_post_meta( $post_id, $field, sanitize_text_field( $_POST[$field] ) );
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
		echo '<label' . ($field['id'] ? ' for="' . esc_attr($field['id']) . '"' : '' ) . '>' . self::$instance->acf_esc_html($label) . '</label>';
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
      // die('3');
		if( $_POST['ultimate_smack_fields'] ) {
			self::$instance->postUpdateValues( $_POST['ultimate_smack_fields'], $post_id );
		}	
     
	}

	public static  function postUpdateValues($values = array(), $postId = 0){
		  // die('12');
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

}
