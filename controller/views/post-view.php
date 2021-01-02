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
	public $selected_image = '';

	/**
	 * PostView constructor.
	 */
	public function __construct()
	{
		add_action('wp_ajax_smack_get_posttype',array($this,'smack_get_posttype'));
		add_action('wp_ajax_smack_posttype_based_filter',array($this,'smack_posttype_based_filter'));
		add_action('wp_ajax_smack_taxo_based_filter',array($this,'smack_taxo_based_filter'));
		add_action('wp_ajax_smack_display_media',array($this,'smack_display_media'));
		add_action('wp_ajax_smack_get_oembed_link',array($this,'smack_get_oembed_link'));	
	}

	public function smack_display_media(){
		add_action('admin_enqueue_scripts', array(self::$instance,'my_admin_scripts'));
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
			
				// skip current loop if group is inactive
				if(!$fieldGroup['active']){
					continue;
				}

				$id = "ultimate-{$fieldGroup['key']}";			
				$title = $fieldGroup['title'];				
				$context = $fieldGroup['position'];		
				$priority = 'high';	
				
				// $posttypes=$fieldGroup['location']['group_0'][0]['rule_0'][0]['param'];
				// $operator=$fieldGroup['location']['group_0'][0]['rule_0'][1]['operator'];
				// $posttype=$fieldGroup['location']['group_0'][0]['rule_0'][2]['value']; 
					
				foreach($fieldGroup['location']['group_0'][0] as $fieldGroupKeys => $fieldGroupValues){

					$posttypes = $fieldGroupValues[0]['param'];
					$operator = $fieldGroupValues[1]['operator'];
					$posttype = $fieldGroupValues[2]['value']; 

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
								
								$postid=$wpdb->get_results("SELECT ID FROM {$wpdb->prefix}posts WHERE post_status='publish' AND post_type in('post','page')");
							
								$array = json_decode(json_encode($postid), true);
								foreach($array as $key){
									$ids=$key['ID'];
									if($ids==$post->ID){
										add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
									}
								}
								
							}
							if($posttype=='future'){
								$postid=$wpdb->get_results("SELECT ID FROM {$wpdb->prefix}posts WHERE post_status='future' AND post_type in('post','page')");
								$array = json_decode(json_encode($postid), true);
								foreach($array as $key){
									$ids=$key['ID'];
									if($ids==$post->ID){
										add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
									}
								}

							}
							if($posttype=='draft'){
								$postid=$wpdb->get_results("SELECT ID FROM {$wpdb->prefix}posts WHERE post_status='draft' AND post_type in('post','page')");
								$array = json_decode(json_encode($postid), true);
								foreach($array as $key){
									$ids=$key['ID'];
									if($ids==$post->ID){
										add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
									}
								}
							}
							if($posttype=='pending'){
								$postid=$wpdb->get_results("SELECT ID FROM {$wpdb->prefix}posts WHERE post_status='pending' AND post_type in('post','page')");
								$array = json_decode(json_encode($postid), true);
								foreach($array as $key){
									$ids=$key['ID'];
									if($ids==$post->ID){
										add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
									}
								}	
							}
							if($posttype=='private'){
								$postid=$wpdb->get_results("SELECT ID FROM {$wpdb->prefix}posts WHERE post_status='private' AND post_type in('post','page')");
								$array = json_decode(json_encode($postid), true);
								foreach($array as $key){
									$ids=$key['ID'];
									if($ids==$post->ID){
										add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
									}
								}	
							}
							if($posttype=='trash'){
								$postid=$wpdb->get_results("SELECT ID FROM {$wpdb->prefix}posts WHERE post_status='trash' AND post_type in('post','page')");
								$array = json_decode(json_encode($postid), true);
								foreach($array as $key){
									$ids=$key['ID'];
									if($ids==$post->ID){
										add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
									}
								}		
							}
						if($posttype=='auto-draft'){
							$postid=$wpdb->get_results("SELECT ID FROM {$wpdb->prefix}posts WHERE post_status='auto-draft' AND post_type in('post','page')");
							$array = json_decode(json_encode($postid), true);
							foreach($array as $key){
								$ids=$key['ID'];
								if($ids==$post->ID){
									add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
								}
							}		 
						}
						if($posttype=='inherit'){
							$postid=$wpdb->get_results("SELECT ID FROM {$wpdb->prefix}posts WHERE post_status='inherit' AND post_type in('post','page')");
							$array = json_decode(json_encode($postid), true);
							foreach($array as $key){
								$ids=$key['ID'];
								if($ids==$post->ID){
									add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
								}
							}		 
						}
						if($posttype=='request-confirmed'){
							$postid=$wpdb->get_results("SELECT ID FROM {$wpdb->prefix}posts WHERE post_status='request-confirmed' AND post_type in('post','page')");
							$array = json_decode(json_encode($postid), true);
							foreach($array as $key){
								$ids=$key['ID'];
								if($ids==$post->ID){
									add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
								}
							}		   
						}
						if($posttype=='request-failed'){
							$postid=$wpdb->get_results("SELECT ID FROM {$wpdb->prefix}posts WHERE post_status='request-failed' AND post_type in('post','page')");
							$array = json_decode(json_encode($postid), true);
							foreach($array as $key){
								$ids=$key['ID'];
								if($ids==$post->ID){
									add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
								}
							}		     
						}
						if($posttype=='request-completed'){
							$postid=$wpdb->get_results("SELECT ID FROM {$wpdb->prefix}posts WHERE post_status='request-completed' AND post_type in('post','page')");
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
							$postid=$wpdb->get_results("SELECT term_id FROM {$wpdb->prefix}terms where slug='$posttype'");
							$array = json_decode(json_encode($postid), true);
							foreach($array as $key){
								$ids=$key['term_id'];
								$posttaxid=$wpdb->get_results("SELECT term_taxonomy_id FROM {$wpdb->prefix}term_taxonomy where term_id=$ids");
								$array1=json_decode(json_encode($posttaxid), true);
								foreach($array1 as $key1){
									$ids1=$key1['term_taxonomy_id'];
									$postobjid=$wpdb->get_results("SELECT object_id FROM {$wpdb->prefix}term_relationships WHERE term_taxonomy_id=$ids1");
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
							$postid=$wpdb->get_results("SELECT term_id FROM {$wpdb->prefix}terms where name in('$posttype','post-format-$posttype')");
							$array = json_decode(json_encode($postid), true);
							foreach($array as $key){
								$ids=$key['term_id'];
								$posttaxid=$wpdb->get_results("SELECT term_taxonomy_id FROM  {$wpdb->prefix}term_taxonomy where term_id=$ids");
								$array1=json_decode(json_encode($posttaxid), true);
								foreach($array1 as $key1){
									$ids1=$key1['term_taxonomy_id'];
									$postobjid=$wpdb->get_results("SELECT object_id FROM {$wpdb->prefix}term_relationships WHERE term_taxonomy_id=$ids1");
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
							$postid=$wpdb->get_results("SELECT term_id FROM {$wpdb->prefix}terms where name='post-format-$posttype'");
							$array=json_decode(json_encode($postid),true);
							foreach($array as $key){
								$ids=$key['term_id'];
								$ids=$key['term_id'];
								$posttaxid=$wpdb->get_results("SELECT term_taxonomy_id FROM  {$wpdb->prefix}term_taxonomy where term_id=$ids");
								$array1=json_decode(json_encode($posttaxid), true);
								foreach($array1 as $key1){
									$ids1=$key1['term_taxonomy_id'];
									$postobjid=$wpdb->get_results("SELECT object_id FROM {$wpdb->prefix}term_relationships WHERE term_taxonomy_id=$ids1");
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
								
								$postid=$wpdb->get_results("SELECT ID FROM {$wpdb->prefix}posts WHERE post_status='publish' AND post_type in('post','page')");
							
								$array = json_decode(json_encode($postid), true);
								foreach($array as $key){
									$ids=$key['ID'];
									if($ids!=$post->ID){
										add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
									}
								}
								
							}
							if($posttype=='future'){
								$postid=$wpdb->get_results("SELECT ID FROM {$wpdb->prefix}posts WHERE post_status='future' AND post_type in('post','page')");
								$array = json_decode(json_encode($postid), true);
								foreach($array as $key){
									$ids=$key['ID'];
									if($ids!=$post->ID){
										add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
									}
								}

							}
							if($posttype=='draft'){
								$postid=$wpdb->get_results("SELECT ID FROM {$wpdb->prefix}posts WHERE post_status='draft' AND post_type in('post','page')");
								$array = json_decode(json_encode($postid), true);
								foreach($array as $key){
									$ids=$key['ID'];
									if($ids!=$post->ID){
										add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
									}
								}
							}
							if($posttype=='pending'){
								$postid=$wpdb->get_results("SELECT ID FROM {$wpdb->prefix}posts WHERE post_status='pending' AND post_type in('post','page')");
								$array = json_decode(json_encode($postid), true);
								foreach($array as $key){
									$ids=$key['ID'];
									if($ids!=$post->ID){
										add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
									}
								}	
							}
							if($posttype=='private'){
								$postid=$wpdb->get_results("SELECT ID FROM {$wpdb->prefix}posts WHERE post_status='private' AND post_type in('post','page')");
								$array = json_decode(json_encode($postid), true);
								foreach($array as $key){
									$ids=$key['ID'];
									if($ids!=$post->ID){
										add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
									}
								}	
							}
							if($posttype=='trash'){
								$postid=$wpdb->get_results("SELECT ID FROM {$wpdb->prefix}posts WHERE post_status='trash' AND post_type in('post','page')");
								$array = json_decode(json_encode($postid), true);
								foreach($array as $key){
									$ids=$key['ID'];
									if($ids!=$post->ID){
										add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
									}
								}		
							}
							if($posttype=='auto-draft'){
								$postid=$wpdb->get_results("SELECT ID FROM {$wpdb->prefix}posts WHERE post_status='auto-draft' AND post_type in('post','page')");
								$array = json_decode(json_encode($postid), true);
								foreach($array as $key){
									$ids=$key['ID'];
									if($ids!=$post->ID){
										add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
									}
								}		 
							}
							if($posttype=='inherit'){
								$postid=$wpdb->get_results("SELECT ID FROM {$wpdb->prefix}posts WHERE post_status='inherit' AND post_type in('post','page')");
								$array = json_decode(json_encode($postid), true);
								foreach($array as $key){
									$ids=$key['ID'];
									if($ids!=$post->ID){
										add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
									}
								}		 
							}
							if($posttype=='request-confirmed'){
								$postid=$wpdb->get_results("SELECT ID FROM {$wpdb->prefix}posts WHERE post_status='request-confirmed' AND post_type in('post','page')");
								$array = json_decode(json_encode($postid), true);
								foreach($array as $key){
									$ids=$key['ID'];
									if($ids!=$post->ID){
										add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
									}
								}		   
							}
							if($posttype=='request-failed'){
								$postid=$wpdb->get_results("SELECT ID FROM {$wpdb->prefix}posts WHERE post_status='request-failed' AND post_type in('post','page')");
								$array = json_decode(json_encode($postid), true);
								foreach($array as $key){
									$ids=$key['ID'];
									if($ids!=$post->ID){
										add_meta_box( $id, $title, array(self::$instance, 'renderMetaBox'),$post_type, $context, $priority, array('field_group' => $fieldGroup) );  	
									}
								}		     
							}
							if($posttype=='request-completed'){
								$postid=$wpdb->get_results("SELECT ID FROM {$wpdb->prefix}posts WHERE post_status='request-completed' AND post_type in('post','page')");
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
							$postid=$wpdb->get_results("SELECT term_id FROM {$wpdb->prefix}terms where slug='$posttype'");
							$array = json_decode(json_encode($postid), true);
							foreach($array as $key){
								$ids=$key['term_id'];
								$posttaxid=$wpdb->get_results("SELECT term_taxonomy_id FROM  {$wpdb->prefix}term_taxonomy where term_id=$ids");
								$array1=json_decode(json_encode($posttaxid), true);
								foreach($array1 as $key1){
									$ids1=$key1['term_taxonomy_id'];
									$postobjid=$wpdb->get_results("SELECT object_id FROM {$wpdb->prefix}term_relationships WHERE term_taxonomy_id=$ids1");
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
							$postid=$wpdb->get_results("SELECT term_id FROM {$wpdb->prefix}terms where name in('$posttype','post-format-$posttype')");
							$array = json_decode(json_encode($postid), true);
							foreach($array as $key){
								$ids=$key['term_id'];
								$posttaxid=$wpdb->get_results("SELECT term_taxonomy_id FROM  {$wpdb->prefix}term_taxonomy where term_id=$ids");
								$array1=json_decode(json_encode($posttaxid), true);
								foreach($array1 as $key1){
									$ids1=$key1['term_taxonomy_id'];
									$postobjid=$wpdb->get_results("SELECT object_id FROM {$wpdb->prefix}term_relationships WHERE term_taxonomy_id=$ids1");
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
							$postid=$wpdb->get_results("SELECT term_id FROM {$wpdb->prefix}terms where name='post-format-$posttype'");
							$array=json_decode(json_encode($postid),true);
							foreach($array as $key){
								$ids=$key['term_id'];
								$ids=$key['term_id'];
								$posttaxid=$wpdb->get_results("SELECT term_taxonomy_id FROM  {$wpdb->prefix}term_taxonomy where term_id=$ids");
								$array1=json_decode(json_encode($posttaxid), true);
								foreach($array1 as $key1){
									$ids1=$key1['term_taxonomy_id'];
									$postobjid=$wpdb->get_results("SELECT object_id FROM {$wpdb->prefix}term_relationships WHERE term_taxonomy_id=$ids1");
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
	
	public static function renderFields( $fields, $post_id = 0, $el = 'div', $instruction = 'label', $screen = null ) {
	
		if( is_array($post_id) ) {
			$args = func_get_args();
			$fields = $args[1];
			$post_id = $args[0];
		}
		$fields = apply_filters( 'smack/pre_render_fields', $fields, $post_id );
		//$fields = array_filter( $fields );
		
		if( $fields ) {
			?><div id="wp-ultimate-test-add-field"></div><?php
			?><div id="wp-ultimate-test-add-group"></div><?php
			foreach( $fields as $field ) { 
				/*if( $field['value'] === null ) {
					$field['value'] = self::$instance->getValue( $post_id, $field );
				}*/ 
				self::$instance->renderFieldWrap( $field, $el, $instruction, $post_id, $screen );
				//add_action( 'save_post', array(self::$instance,'save_amenities') );
			}
		}
		do_action( 'smack/render_fields', $fields, $post_id );
	}

	public static function renderFieldWrap( $field, $element = 'div', $instruction = 'label' , $postID, $screen) {
		
		?><div id="wp-ultimate-test-div"></div><?php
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
			$wrapper = self::$instance->smack_merge_attributes( $wrapper, $field['wrapper'] );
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

		$current_screen = get_current_screen();

		if($current_screen->id == 'post'){
			$page_type = 'post';
		}
		elseif($current_screen->base == 'edit-tags'){
			$page_type = 'taxonomy';
		}
		elseif($current_screen->base == 'term'){
			$page_type = 'taxonomy-edit';
		}
		elseif($current_screen->id == 'product'){
			$page_type = 'product';
		}
		elseif($current_screen->id == 'user' || $current_screen->id == 'user-edit' || $current_screen->id == 'profile'){
			$page_type = 'user';
		}

		if($page_type == 'post'){
			echo "<$element $attributes_html>" . "\n";
			if( $element !== 'td' ) {
				echo "<$inner_element class=\"smack-label\">" . "\n";
				self::$instance->renderFieldLabel( $field );
					
				echo "</$inner_element>" . "\n";
			}
			echo "<$inner_element class=\"smack-input\">" . "\n";
		}

		$smack_field_label = $field['label'];
		$smack_field_instructions = $field['instructions'];
		$smack_field_name = 'wp-smack-'. $field['_name'];

		$is_required = ($field['required']) ? 'true' : 'false';
		$check_for_required = get_option('wp_smack_required_fields_missing');
		if(in_array($smack_field_name, $check_for_required)){
			$required_message = 'true';
		}else{
			$required_message = 'false';
		}
		// $required_message = !empty($check_for_required) ? $check_for_required : 'false';
	
		if($screen == 'user'){
			global $user_id;
			$smack_field_value = get_user_meta( $user_id, $smack_field_name, true );
		}
		elseif($screen == 'taxonomy'){
			$get_term_id = explode('term_', $postID);
			$smack_field_value = get_term_meta( $get_term_id[1], $smack_field_name, true );
		}
		else{
			$smack_field_value = get_post_meta( get_the_ID(), $smack_field_name, true );
		}	
	
		if($field['type'] == 'textfield' || $field['type'] == 'textarea' || $field['type'] =='number' || $field['type'] == 'email' || $field['type'] == 'Url' || $field['type'] == 'Color Picker' || $field['type'] == 'range' || $field['type'] == 'Radio Button' || $field['type'] == 'truefalse' || $field['type'] == 'Wysiwyg Editor'){
			if($current_screen->action == 'add'){
				$smack_field_value = $field['default_value'];
			}
		}

		if($field['type'] == 'textfield' || $field['type'] == 'textarea' || $field['type'] =='number' || $field['type'] == 'email' || $field['type'] == 'Url' || $field['type'] == 'password'){
			$smack_field_placeholder = $field['placeholder'];
		}

		if($field['type'] == 'textfield' || $field['type'] == 'range' || $field['type'] =='number' || $field['type'] == 'email' || $field['type'] == 'password'){
			$smack_field_prepend = isset($field['prepend']) ? $field['prepend'] : " ";
			$smack_field_append = isset($field['append']) ? $field['append'] : " ";
		}

		if($field['type'] == 'textfield'){
			$text_id = "wp-ultimate-custom-fields-text-" . $field['key'];
		
			?><div 
					id="<?php echo $text_id ?>" 
					data-name="<?php echo $smack_field_name ?>" 
					data-label="<?php echo $smack_field_label ?>" 
					data-value="<?php echo $smack_field_value ?>"
					data-instructions="<?php echo $smack_field_instructions ?>"
					data-required="<?php echo $is_required ?>"
					data-required-alert="<?php echo $required_message ?>"
					data-prepend="<?php echo $smack_field_prepend ?>"
					data-append="<?php echo $smack_field_append ?>"
					data-page-type="<?php echo $page_type ?>">
				</div>
			<?php
		}
		if($field['type'] == 'textarea'){
			$textarea_id = "wp-ultimate-custom-fields-textarea-" . $field['key'];
			?><div 
					id="<?php echo $textarea_id ?>" 
					data-name="<?php echo $smack_field_name ?>" 
					data-label="<?php echo $smack_field_label ?>" 
					data-value="<?php echo $smack_field_value ?>"
					data-instructions="<?php echo $smack_field_instructions ?>"
					data-page-type="<?php echo $page_type ?>">
				</div>
			<?php
		}
		if($field['type'] =='number'){
			$number_id = "wp-ultimate-custom-fields-number-" . $field['key'];
			?><div 
					id="<?php echo $number_id ?>" 
					data-name="<?php echo $smack_field_name ?>" 
					data-label="<?php echo $smack_field_label ?>" 
					data-value="<?php echo $smack_field_value ?>"
					data-instructions="<?php echo $smack_field_instructions ?>"
					data-prepend="<?php echo $smack_field_prepend ?>"
					data-append="<?php echo $smack_field_append ?>"
					data-page-type="<?php echo $page_type ?>">
				</div>
			<?php
		}
		if($field['type'] == 'range'){
			$range_id = "wp-ultimate-custom-fields-range-" . $field['key'];
			?><div 
					id="<?php echo $range_id ?>" 
					data-name="<?php echo $smack_field_name ?>" 
					data-label="<?php echo $smack_field_label ?>" 
					data-value="<?php echo $smack_field_value ?>"
					data-instructions="<?php echo $smack_field_instructions ?>"
					data-prepend="<?php echo $smack_field_prepend ?>"
					data-append="<?php echo $smack_field_append ?>"
					data-page-type="<?php echo $page_type ?>">
				</div>
			<?php
		}
		if($field['type'] == 'email'){
			$email_id = "wp-ultimate-custom-fields-email-" . $field['key'];
			?><div 
					id="<?php echo $email_id ?>" 
					data-name="<?php echo $smack_field_name ?>" 
					data-label="<?php echo $smack_field_label ?>" 
					data-value="<?php echo $smack_field_value ?>"
					data-instructions="<?php echo $smack_field_instructions ?>"
					data-prepend="<?php echo $smack_field_prepend ?>"
					data-append="<?php echo $smack_field_append ?>"
					data-page-type="<?php echo $page_type ?>">
				</div>
			<?php
		}
		if($field['type'] == 'url'){
			$url_id = "wp-ultimate-custom-fields-url-" . $field['key'];
			?><div 
					id="<?php echo $url_id ?>" 
					data-name="<?php echo $smack_field_name ?>" 
					data-label="<?php echo $smack_field_label ?>" 
					data-value="<?php echo $smack_field_value ?>"
					data-instructions="<?php echo $smack_field_instructions ?>"
					data-page-type="<?php echo $page_type ?>">
				</div>
			<?php
		}
		if($field['type'] == 'password'){
			$password_id = "wp-ultimate-custom-fields-password-" . $field['key'];
			?><div 
					id="<?php echo $password_id ?>" 
					data-name="<?php echo $smack_field_name ?>" 
					data-label="<?php echo $smack_field_label ?>" 
					data-value="<?php echo $smack_field_value ?>"
					data-instructions="<?php echo $smack_field_instructions ?>" 
					data-placeholder="<?php echo $smack_field_placeholder ?>"
					data-prepend="<?php echo $smack_field_prepend ?>"
					data-append="<?php echo $smack_field_append ?>"
					data-page-type="<?php echo $page_type ?>">
				</div>
			<?php
		}
		if($field['type'] == 'datepicker'){
			$datepicker_id = "wp-ultimate-custom-fields-datepicker-" . $field['key'];

			if(!empty($field['display_format']) && !empty($smack_field_value)){ 
				$date_timestamp = strtotime($smack_field_value);
				$smack_field_value = date($field['display_format'], $date_timestamp);
			}

			if(!empty($field['display_format'])){
				if($field['display_format'] == 'd/m/y'){
					$datepicker_display_format = 'dd/MM/yyyy';
				}
				elseif($field['display_format'] == 'm/d/y'){
					$datepicker_display_format = 'MM/dd/yyyy';
				}
				elseif($field['display_format'] == 'F j, Y'){
					$datepicker_display_format = 'MMMM d, yyyy';
				}
				 
			}else{
				$datepicker_display_format = 'MM/dd/yyyy';
			}

			?><div 
					id="<?php echo $datepicker_id ?>" 
					data-name="<?php echo $smack_field_name ?>" 
					data-label="<?php echo $smack_field_label ?>" 
					data-value="<?php echo $smack_field_value ?>" 
					data-instructions="<?php echo $smack_field_instructions ?>"
					data-display-format="<?php echo $datepicker_display_format ?>"
					data-page-type="<?php echo $page_type ?>">
				</div>
			<?php
		}
		if($field['type'] == 'datetimepicker'){
			$datetimepicker_id = "wp-ultimate-custom-fields-datetimepicker-" . $field['key'];
			
			if(!empty($field['display_format']) && !empty($smack_field_value)){ 
				$date_timestamp = strtotime($smack_field_value);
				$smack_field_value = date($field['display_format'], $date_timestamp);
			}

			if(!empty($field['display_format'])){
				if($field['display_format'] == 'd/m/y g:i a'){
					$datetimepicker_display_date = 'DD/MM/YY';
					$datetimepicker_display_time = 'h:mm a';
				}
				elseif($field['display_format'] == 'm/d/y g:i a'){
					$datetimepicker_display_date = 'MM/DD/YY';
					$datetimepicker_display_time = 'h:mm a';
				}
				elseif($field['display_format'] == 'F j, Y g:i a'){
					$datetimepicker_display_date = 'MMMM DD, yyyy';
					$datetimepicker_display_time = 'h:mm a';
				}
				elseif($field['display_format'] == 'Y-m-d H:i s'){
					$datetimepicker_display_date = 'yyyy-MM-DD';
					$datetimepicker_display_time = 'H:mm:ss';
				} 
			}else{
				$datetimepicker_display_date = 'MM/DD/yyyy';
				$datetimepicker_display_time = 'h:mm a';
			}

			?><div 
					id="<?php echo $datetimepicker_id ?>" 
					data-name="<?php echo $smack_field_name ?>" 
					data-label="<?php echo $smack_field_label ?>" 
					data-value="<?php echo $smack_field_value ?>" 
					data-instructions="<?php echo $smack_field_instructions ?>"
					data-display-format-date="<?php echo $datetimepicker_display_date ?>" 
					data-display-format-time="<?php echo $datetimepicker_display_time ?>"
					data-page-type="<?php echo $page_type ?>">
				</div>
			<?php
		}
		if($field['type'] == 'timepicker'){
			if(empty($smack_field_value)){
				$smack_field_value = '12:00 am';
			}

			if(!empty($field['display_format']) && !empty($smack_field_value)){ 
				$smack_field_value = date($field['display_format'], strtotime($smack_field_value));
			}

			if(!empty($field['display_format'])){
				if($field['display_format'] == 'g:i a'){
					$timepicker_display_format = 'h:mm a';
				}
				elseif($field['display_format'] == 'H:i:s'){
					$timepicker_display_format = 'H:mm:ss';
				}
				
			}else{
				$timepicker_display_format = 'h:mm a';
			}

			$timepicker_id = "wp-ultimate-custom-fields-timepicker-" . $field['key'];
			?><div 
					id="<?php echo $timepicker_id ?>" 
					data-name="<?php echo $smack_field_name ?>" 
					data-label="<?php echo $smack_field_label ?>" 
					data-value="<?php echo $smack_field_value ?>" 
					data-instructions="<?php echo $smack_field_instructions ?>" 
					data-display-format="<?php echo $timepicker_display_format ?>"
					data-page-type="<?php echo $page_type ?>">
				</div>
			<?php
		}
		if($field['type'] == 'colorpicker'){
			$colorpicker_id = "wp-ultimate-custom-fields-colorpicker-" . $field['key'];
			?><div 
					id="<?php echo $colorpicker_id ?>" 
					data-name="<?php echo $smack_field_name ?>" 
					data-label="<?php echo $smack_field_label ?>" 
					data-value="<?php echo $smack_field_value ?>"
					data-instructions="<?php echo $smack_field_instructions ?>"
					data-page-type="<?php echo $page_type ?>">
				</div>
			<?php
		}

		if($field['type'] == 'select'){
			$select_id = "wp-ultimate-custom-fields-select-" . $field['key'];
			$get_choices = explode("\n", $field['choices']);

			$temp = 0;
			foreach($get_choices as $get_choice){
				$select_choices[$temp]['label'] = $get_choice;
				$select_choices[$temp]['value'] = $get_choice;
				$temp++;
			}

			if($current_screen->action == 'add'){
				if(!empty($field['default_value'])){
					$smack_field_value = explode("\n", $field['default_value']);
				}
			}

			$temps = 0;
			if(!empty($smack_field_value)){
				foreach($smack_field_value as $field_value){
					$field_array[$temps]['label'] = $field_value;
					$field_array[$temps]['value'] = $field_value;
					$temps++;
				}
			}

			?><div 
					id="<?php echo $select_id ?>" 
					data-name="<?php echo $smack_field_name ?>" 
					data-label="<?php echo $smack_field_label ?>" 
					data-value="<?php echo htmlspecialchars(json_encode($field_array), ENT_QUOTES, 'UTF-8'); ?>" 
					data-instructions="<?php echo $smack_field_instructions ?>"
					data-params="<?php echo htmlspecialchars(json_encode($select_choices), ENT_QUOTES, 'UTF-8'); ?>"
					data-page-type="<?php echo $page_type ?>">
				</div>
			<?php
		}

		if($field['type'] == 'radiobutton'){
			$radiobutton_id = "wp-ultimate-custom-fields-radiobutton-" . $field['key'];
			$get_choices = explode("\n", $field['choices']);

			if($field['layout'][1]['horizontal']){
				$smack_field_layout = "true";
			}else{
				$smack_field_layout = "false";
			}

			?><div 
					id="<?php echo $radiobutton_id ?>" 
					data-name="<?php echo $smack_field_name ?>" 
					data-label="<?php echo $smack_field_label ?>" 
					data-value="<?php echo $smack_field_value ?>" 
					data-instructions="<?php echo $smack_field_instructions ?>"
					data-layout="<?php echo $smack_field_layout ?>"
					data-params="<?php echo htmlspecialchars(json_encode($get_choices), ENT_QUOTES, 'UTF-8'); ?>"
					data-page-type="<?php echo $page_type ?>">
				</div>
			<?php
		}

		if($field['type'] == 'truefalse'){
			$truefalse_id = "wp-ultimate-custom-fields-truefalse-" . $field['key'];
			$smack_field_message = $field['message'];
		
			?><div 
					id="<?php echo $truefalse_id ?>" 
					data-name="<?php echo $smack_field_name ?>" 
					data-label="<?php echo $smack_field_label ?>" 
					data-value="<?php echo $smack_field_value ?>"
					data-instructions="<?php echo $smack_field_instructions ?>"
					data-message="<?php echo $smack_field_message ?>"
					data-page-type="<?php echo $page_type ?>">
				</div>
			<?php
		}

		if($field['type'] == 'buttongroup'){
			$buttongroup_id = "wp-ultimate-custom-fields-buttongroup-" . $field['key'];
			$get_choices = explode("\n", $field['choices']);
			$get_choice_arr = [];
			$temp = 0;

			if(empty($smack_field_value)){
				if($current_screen->action == 'add'){
					if(!empty($field['default_value'])){
						foreach($get_choices as $get_choice){
							$get_choice_arr[$temp]['label'] = $get_choice;
							if($field['default_value'] == $get_choice){
								$get_choice_arr[$temp]['selected'] = true;
							}else{
								$get_choice_arr[$temp]['selected'] = false;
							}
							$temp++;
						}
					}
				}
				else{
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

			?><div 
					id="<?php echo $buttongroup_id ?>" 
					data-name="<?php echo $smack_field_name ?>" 
					data-label="<?php echo $smack_field_label ?>" 
					data-value="<?php echo $smack_field_value ?>" 
					data-instructions="<?php echo $smack_field_instructions ?>"
					data-params="<?php echo htmlspecialchars(json_encode($get_choice_arr), ENT_QUOTES, 'UTF-8'); ?>"
					data-page-type="<?php echo $page_type ?>">
				</div>
			<?php
		}

		if($field['type'] == 'checkbox'){
			$checkbox_id = "wp-ultimate-custom-fields-checkbox-" . $field['key'];
			if(empty($smack_field_value)){
				$smack_field_value = [];
			}

			if($current_screen->action == 'add'){
				if(!empty($field['default_value'])){
					$smack_field_value = explode("\n", $field['default_value']);
				}
			}

			if($field['layout'][1]['horizontal']){
				$smack_field_layout = "true";
			}
			else{
				$smack_field_layout = "false";
			}

			$get_choices = explode("\n", $field['choices']);
			?><div 
					id="<?php echo $checkbox_id ?>" 
					data-name="<?php echo $smack_field_name ?>" 
					data-label="<?php echo $smack_field_label ?>" 
					data-value="<?php echo htmlspecialchars(json_encode($smack_field_value), ENT_QUOTES, 'UTF-8'); ?>" 
					data-instructions="<?php echo $smack_field_instructions ?>"
					data-layout="<?php echo $smack_field_layout ?>"
					data-params="<?php echo htmlspecialchars(json_encode($get_choices), ENT_QUOTES, 'UTF-8'); ?>"
					data-page-type="<?php echo $page_type ?>">
				</div>
			<?php
		}


		if($field['type'] == 'postobject' || $field['type'] == 'pagelink' || $field['type'] == 'user'){
			global $wpdb;
			$field_array = [];
			$temps = 0;
		
			if(!empty($smack_field_value)){
				foreach($smack_field_value as $field_value){
					if($field['type'] == 'postobject' || $field['type'] == 'pagelink'){
						$smack_field_title = $wpdb->get_var("SELECT post_title FROM {$wpdb->prefix}posts WHERE ID = $field_value ");
					}
					if($field['type'] == 'user'){
						$smack_user_login = $wpdb->get_var("SELECT user_login FROM {$wpdb->prefix}users WHERE ID = $field_value ");
						$smack_display_name = $wpdb->get_var("SELECT display_name FROM {$wpdb->prefix}users WHERE ID = $field_value ");
						$smack_field_title = $smack_user_login .'('. $smack_display_name .')';
					}	
					$field_array[$temps]['label'] = $smack_field_title;
					$field_array[$temps]['value'] = $field_value;
					$temps++;
				}
			}

			if($field['type'] == 'postobject'){
				$postobject_id = "wp-ultimate-custom-fields-postobject-" . $field['key'];
				$get_titles = self::$instance->get_all_post_titles('postobject', $field['filter_by_post_type'], $field['filter_by_taxonomy']);

				?><div 
						id="<?php echo $postobject_id ?>" 
						data-name="<?php echo $smack_field_name ?>" 
						data-label="<?php echo $smack_field_label ?>" 
						data-value="<?php echo htmlspecialchars(json_encode($field_array), ENT_QUOTES, 'UTF-8'); ?>" 
						data-instructions="<?php echo $smack_field_instructions ?>"
						data-params="<?php echo htmlspecialchars(json_encode($get_titles), ENT_QUOTES, 'UTF-8'); ?>"
						data-page-type="<?php echo $page_type ?>">
					</div>
				<?php
			}
			if($field['type'] == 'pagelink'){
				$pagelink_id = "wp-ultimate-custom-fields-pagelink-" . $field['key'];
				$get_titles = self::$instance->get_all_post_titles('pagelink', $field['filter_by_post_type'], $field['filter_by_taxonomy']);
				?><div 
						id="<?php echo $pagelink_id ?>" 
						data-name="<?php echo $smack_field_name ?>" 
						data-label="<?php echo $smack_field_label ?>" 
						data-value="<?php echo htmlspecialchars(json_encode($field_array), ENT_QUOTES, 'UTF-8'); ?>" 
						data-instructions="<?php echo $smack_field_instructions ?>"
						data-params="<?php echo htmlspecialchars(json_encode($get_titles), ENT_QUOTES, 'UTF-8'); ?>"
						data-page-type="<?php echo $page_type ?>">
					</div>
				<?php
			}
			if($field['type'] == 'user'){
				$users_id = "wp-ultimate-custom-fields-user-" . $field['key'];
				$get_users = self::$instance->get_all_users($field['filter_by_role']);
				?><div 
						id="<?php echo $users_id ?>" 
						data-name="<?php echo $smack_field_name ?>" 
						data-label="<?php echo $smack_field_label ?>" 
						data-value="<?php echo htmlspecialchars(json_encode($field_array), ENT_QUOTES, 'UTF-8'); ?>" 
						data-instructions="<?php echo $smack_field_instructions ?>"
						data-params="<?php echo htmlspecialchars(json_encode($get_users), ENT_QUOTES, 'UTF-8'); ?>"
						data-page-type="<?php echo $page_type ?>">
					</div>
				<?php
			}
		}

		if($field['type'] == 'taxonomy'){
			$taxonomys_id = "wp-ultimate-custom-fields-taxonomy-" . $field['key'];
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

			?><div 
					id="<?php echo $taxonomys_id ?>" 
					data-name="<?php echo $smack_field_name ?>" 
					data-label="<?php echo $smack_field_label ?>" 
					data-value="<?php echo htmlspecialchars(json_encode($smack_field_array), ENT_QUOTES, 'UTF-8'); ?>" 
					data-instructions="<?php echo $smack_field_instructions ?>"
					data-params="<?php echo htmlspecialchars(json_encode($get_choices), ENT_QUOTES, 'UTF-8'); ?>"
					data-page-type="<?php echo $page_type ?>">
				</div>
			<?php
		}
		
		if($field['type']== 'image'){

			global $wpdb;
			if(!empty($smack_field_value)){
				$get_image_url = $wpdb->get_var("SELECT guid FROM {$wpdb->prefix}posts WHERE ID = $smack_field_value");
			
				?>
				<script>
					jQuery(document).ready(function($){
						$("#upload_image_button").hide();
						$("#image_close_button").show();
					});					
				</script>
			<?php

			}else{
				$get_image_url = '';

				?>
					<script>
						jQuery(document).ready(function($){
							$("#upload_image_button").show();
							$("#image_close_button").hide();
						});					
					</script>
				<?php

			}

			?>
				<script>
					var imageId = "<?php echo $smack_field_value; ?>";
					jQuery(document).ready(function($){
						$("#upload_image_hidden").val(imageId);
					});					
				</script>
			<?php

			if(!empty($field['preview_size']['value'])){
				if($field['preview_size']['value'] == 'thumbnail'){
					$image_width = $image_height = '150px';
				}
				elseif($field['preview_size']['value'] == 'medium'){
					$image_width = $image_height = '300px';
				}
				elseif($field['preview_size']['value'] == 'large'){
					$image_width = $image_height = '1024px';
				}
				elseif($field['preview_size']['value'] == 'medium_large'){
					$image_width = '768px';
					$image_height = 'none';
				}
				elseif($field['preview_size']['value'] == 'post_thumbnail'){
					$image_width = '1200px';
					$image_height = '9999px';
				}
				elseif($field['preview_size']['value'] == 'full_size'){
					$image_width = $image_height = 'none';
				}
			}
			else{
				$image_width = $image_height = '150px';
			}
			

			$image_file_types = '';
			if(!empty($field['allowed_file_types'])){
				$image_file_types = array_column($field['allowed_file_types'], 'value');
				$image_file_types = implode(',', $image_file_types); 
			}
		
			?>
				<!-- <label for="upload_image"><b><?php echo $smack_field_label ?></b></label><br> -->
			<?php

			if(!empty($smack_field_instructions)){
				?>
					<p style="color:gray;"><?php echo $smack_field_instructions ?></p>
				<?php
			}

			// echo ' <style="max-width: '.$image_width.';max-height: '.$image_height.';"><img type="image" id="upload_image" name="ad_image" src= "'.$get_image_url.'"/>';
			//echo ' <input id="upload_image_button" class="button" type="button" value="Add Image" />';
			//echo ' <input id="image_close_button" class="button" type="button" value="Clear Image" />';
			// echo' <br />';
			// echo '</label>';
			// echo '<p id="image" value="'.wp_get_attachment_image_src($_POST['ad_image']).'">';

			add_action('admin_enqueue_scripts', array(self::$instance,'my_admin_scripts'));
			
			?>

			<script>
			
				jQuery(document).ready(function($){
					var custom_uploader;
					var allowedFileType = "<?php echo $image_file_types; ?>";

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
							multiple: true,
							library: {
								type: allowedFileType
							},
						});
						custom_uploader.on('select', function() {
							console.log('custom uploader', custom_uploader.state().get('selection').toJSON());
							attachment = custom_uploader.state().get('selection').first().toJSON();
							console.log('attchments', attachment);
							$("#upload_image").show();
							$("#upload_image").attr("src", attachment.url).val(attachment.url);
							$("#upload_image").attr("width", 300);
							$("#upload_image").attr("height", 200);
							$("#upload_image_hidden").val(attachment.id);
							$("#upload_image_button").hide();
							$("#image_close_button").show();
						});
						//Open the uploader dialog
						custom_uploader.open();
					});

					$("#image_close_button").click(function(e) {
						console.log('comessss');
						$("#upload_image").hide();
						$("#image_close_button").hide();
						$("#upload_image_button").show();
						$("#upload_image_hidden").val('');
					});
				});
	
			</script>
			
			<?php if($page_type == "post"){?>
				<div>
					<label for="upload_image"><b><?php echo $smack_field_label ?></b></label><br>
					<?php echo ' <style="max-width: '.$image_width.';max-height: '.$image_height.';"><img type="image" id="upload_image" name="ad_image" src= "'.$get_image_url.'"/>';?>
					<input id="upload_image_button" class="button" type="button" value="Add Image" />
					<input id="image_close_button" class="button" type="button" value="Clear Image" />
				</div>
			<?php } ?>

			<?php if($page_type == "user" || $page_type == "taxonomy-edit"){?>
				<table class="form-table">
					<tr>
						<th>
							<label for="upload_image"><b><?php echo $smack_field_label ?></b></label>
						</th>
						<td>	
							<?php echo ' <style="max-width: '.$image_width.';max-height: '.$image_height.';"><img type="image" id="upload_image" name="ad_image" src= "'.$get_image_url.'"/>';?>
							<input id="upload_image_button" class="button" type="button" value="Add Image" />
							<input id="image_close_button" class="button" type="button" value="Clear Image" />
						</td>
					</tr>
				</table>
			<?php } ?>

			<?php if($page_type == "taxonomy"){?>
				<div>
					<label for="upload_image"><b><?php echo $smack_field_label ?></b></label>
					<?php echo ' <style="max-width: '.$image_width.';max-height: '.$image_height.';"><img type="image" id="upload_image" name="ad_image" src= "'.$get_image_url.'"/>';?>
					<input id="upload_image_button" class="button" type="button" value="Add Image" />
					<input id="image_close_button" class="button" type="button" value="Clear Image" />
				</div>
			<?php } ?>
		
			<input type="hidden" id="upload_image_hidden" name=<?php echo $smack_field_name?> />
			<?php
			add_filter( 'wp_get_attachment_image_src', array(self::$instance,'my_get_attachment_image_src'), 10, 4);
		}

		if($field['type'] == 'file'){
			?>

			<head>
				<style>
					.file-info {
						padding: 10px;
						margin-left: 69px;
					}
					.file-icon {
						position: absolute;
						top: 0;
						left: 0;
						bottom: 0;
						padding: 10px;
						background: #F1F1F1;
						border-right: #d5d9dd solid 1px;
					}
					.file-info p {
						margin: 0 0 2px;
						font-size: 13px;
						line-height: 1.4em;
						word-break: break-all;
					}
					.file-wrap {
						position: relative;
						margin: 0;
						padding: 15px 12px;
						border-top: #EEEEEE solid 1px;
					}
					.file-close {
						float: right;
					}
				</style>
			</head>

			<!-- <label for="upload_file"><b><?php echo $smack_field_label ?></b></label><br> -->
			<?php

			$file_types = '';
			if(!empty($field['allowed_file_types'])){
				$file_types = array_column($field['allowed_file_types'], 'value');
				$file_types = implode(',', $file_types); 
			}

			if(!empty($smack_field_instructions)){
				?>
					<p style="color:gray;"><?php echo $smack_field_instructions ?></p>
				<?php
			}

			// echo ' <input id="upload_file_button" class="button" type="button" value="Add File" />';
			// echo' <br />';
			// echo '</label>';
			
			add_action('admin_enqueue_scripts', array(self::$instance,'my_admin_scripts'));
			
			$file_dummy_image = WP_PLUGIN_URL . '/wp-ultimate-custom-fields/assets/images/text.png';	
			
			if(!empty($smack_field_value)){
				global $wpdb;
				$get_file_guid = $wpdb->get_var("SELECT guid FROM {$wpdb->prefix}posts WHERE ID = $smack_field_value");
				$get_file_title = $wpdb->get_var("SELECT post_title FROM {$wpdb->prefix}posts WHERE ID = $smack_field_value");
				$get_file_name = basename($get_file_guid);
				$get_file_path = wp_get_original_image_path($smack_field_value);
				$get_file_size = filesize($get_file_path);
				$get_filesize_kb = round($get_file_size / 1024) . ' KB';
			
				?>
				<script>
					jQuery(document).ready(function($){
						var filePath = "<?php echo $get_file_path; ?>";
						var fileTitle = "<?php echo $get_file_title; ?>";
						var fileName = "<?php echo $get_file_name;?>";
						var fileSize = "<?php echo $get_filesize_kb; ?>";
						var fileId = "<?php echo $smack_field_value; ?>";
						$("#file_title").text(fileTitle);
						$("#file_link").attr("href", filePath).text(fileName);
						$("#file_size").text(fileSize);
						$('#upload_file_hidden').val(fileId);
						$(".file-wrap").show();
					});	
				</script>
				<?php
			}
			else{
				?>
				<script>
					jQuery(document).ready(function($){
						$(".file-wrap").hide();
					});					
				</script>
				<?php
			}

			?>
			<script>
				jQuery(document).ready(function($){
					var custom_uploader;
					var allowedFileType = "<?php echo $file_types; ?>";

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
							multiple: true,
							library: {
								type: allowedFileType
							},
						});
						custom_uploader.on('select', function() {
							console.log(custom_uploader.state().get('selection').toJSON());
							attachment = custom_uploader.state().get('selection').first().toJSON();
							
							$("#file_title").text(attachment.title);
							$("#file_link").attr("href", attachment.url).text(attachment.filename);
							$("#file_size").text(attachment.filesizeHumanReadable);
							$('#upload_file_hidden').val(attachment.id);

							$(".file-wrap").show();
						
						});

						//Open the uploader dialog
						custom_uploader.open();
					});

					$('#file-close-button').click(function(e) {
						$(".file-wrap").hide();
						$('#upload_file_hidden').val('');
					});

				});		
		
			</script>
			
			<?php if($page_type == "post"){?>
				<div>
					<label for="upload_file"><b><?php echo $smack_field_label ?></b></label><br>
					<input id="upload_file_button" class="button" type="button" value="Add File" />
				</div>
			<?php } ?>
			
			<?php if($page_type == "user" || $page_type == "taxonomy-edit"){?>
				<table class="form-table">
					<tr>
						<th>
							<label for="upload_file"><b><?php echo $smack_field_label ?></b></label>
						</th>
						<td>
							<input id="upload_file_button" class="button" type="button" value="Add File" />
						</td>
					</tr>
				</table>
			<?php } ?>
			
			<?php if($page_type == "taxonomy"){?>
				<div>
					<label for="upload_file"><b><?php echo $smack_field_label ?></b></label>
					<input id="upload_file_button" class="button" type="button" value="Add File" />
				</div>
			<?php } ?>
			
			<div class="file-wrap">
				<button type="button" class="file-close" aria-label="Close" id="file-close-button" >
					<span aria-hidden="true">&times;</span>
				</button>
				<div class="file-icon">
					<img data-name="icon" src="<?php echo $file_dummy_image; ?>" alt="" title="smackupwork1">
				</div>
				<div class="file-info">
					<p>
						<strong id="file_title">woocommerce-placeholder</strong>
					</p>
					<p>
						<strong>File name:</strong>
						<a id="file_link" href="" target="_blank">woocommerce-placeholder.png</a>
					</p>
					<p>
						<strong>File size:</strong>
						<span id="file_size">553 B</span>
					</p>
				</div>	
			</div>

			<input type="hidden" id="upload_file_hidden" name=<?php echo $smack_field_name?> />
			<?php
		}

		if($field['type'] == 'wysiwyg'){
			?>
				<!-- <label for="wysiwyg"><b><?php echo $smack_field_label ?></b></label> -->
			<?php

			if(!empty($smack_field_instructions)){
				?>
					<p style="color:gray;"><?php echo $smack_field_instructions ?></p>
				<?php
			}
			
			?>
				<?php if($page_type == "post"){?>
					<div>
						<label for="wysiwyg"><b><?php echo $smack_field_label ?></b></label>
						<?php wp_editor( $smack_field_value, $smack_field_name , $settings); ?>
					</div>
					<?php } 
				?>
				
				<?php if($page_type == "user" || $page_type == "taxonomy-edit"){?>
					<table class="form-table">
						<tr>
							<th>
								<label for="wysiwyg"><b><?php echo $smack_field_label ?></b></label>
							</th>
							<td>
								<?php wp_editor( $smack_field_value, $smack_field_name , $settings); ?>
							</td>
						</tr>
					</table>
					<?php } 
				?>
				
				<?php if($page_type == "taxonomy"){?>
					<div>
						<label for="wysiwyg"><b><?php echo $smack_field_label ?></b></label>
						<?php wp_editor( $smack_field_value, $smack_field_name , $settings); ?>
					</div>
					<?php } 
				?>
			<?php

			if($field['show_media_upload_buttons']){
				$show_media = true;
			}
			else{
				$show_media = false;
			}

			$settings = array(
				'editor_height' => 230, // In pixels, takes precedence and has no default value
				'textarea_rows' => 10,
				'media_buttons' => $show_media,
				//'quicktags' => false  // Has no visible effect if editor_height is set, default is 20
			);
			//wp_editor( $smack_field_value, $smack_field_name , $settings);
		}

		if($field['type']=='oEmbed'){
			$oembed_width = isset($field['embed_size'][0]['width']) ? $field['embed_size'][0]['width'] : 640;
			$oembed_height = isset($field['embed_size'][0]['height']) ? $field['embed_size'][0]['height'] : 320;
			//echo '<input type="url"  id="smack_oembed_field" name="smack_oembed_field" value="'.get_post_meta( get_the_ID(), 'smack_oembed_field', true ).'"/>';
			?>
				<label for="oembed"><b><?php echo $smack_field_label ?></b></label>
				
			<?php
				if(!empty($smack_field_instructions)){
				?>
					<p style="color:gray;"><?php echo $smack_field_instructions ?></p>
				<?php
				}
			?>

			<div class="form-group">
				<!-- <input type="hidden" id="oembed_hidden" name=<?php echo $smack_field_name?> value=<?php echo $smack_field_value?> />
				 -->
				
					<input class="form-control" type="text" id="oembed_input" placeholder="Enter Url.." name=<?php echo $smack_field_name?> value=<?php echo $smack_field_value?> />
					
					<!-- <button type="button" class="embed-button-close" id="embed-button-close-id" style="float:right; margin-bottom:100px" aria-label="Close">
						<span aria-hidden="true">&times;</span>
					</button> -->
			
				<?php 
		
				if( $smack_field_value ) {
					?>
						<script>
							jQuery(document).ready(function($){
								$("#testEmbed").hide();
							});					
						</script>
					<?php
			
					echo self::$instance->wp_oembed_get($smack_field_value, $oembed_width, $oembed_height);
				}else{ 
					?>
						<script>
							jQuery(document).ready(function($){
								$("#testEmbed").show();
							});					
						</script>
					<?php
				}
				?>
			</div>

			<div id="testEmbed" class="border" style="text-align:center; height:100px; line-height:120px;">
				<svg width="3em" height="3em" viewBox="0 0 16 16" class="bi bi-card-image" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
				<path fill-rule="evenodd" d="M14.5 3h-13a.5.5 0 0 0-.5.5v9c0 .013 0 .027.002.04V12l2.646-2.354a.5.5 0 0 1 .63-.062l2.66 1.773 3.71-3.71a.5.5 0 0 1 .577-.094L15 9.499V3.5a.5.5 0 0 0-.5-.5zm-13-1A1.5 1.5 0 0 0 0 3.5v9A1.5 1.5 0 0 0 1.5 14h13a1.5 1.5 0 0 0 1.5-1.5v-9A1.5 1.5 0 0 0 14.5 2h-13zm4.502 3.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z"/>
				</svg>
			</div>

			<div id="embedAppend"></div>

			<script>
				jQuery(document).ready(function($){
					$("#oembed_input").change(function(){
						var embedUrl = $("#oembed_input").val();
						var embedWidth = "<?php echo $oembed_width; ?>";
						var embedHeight = "<?php echo $oembed_height; ?>";

						$.ajax({
							type: "POST",
							url: ajaxurl,

							data: {"action":"smack_get_oembed_link",
								"embedUrl": embedUrl,
								"embedWidth": embedWidth,
								"embedHeight": embedHeight
							},
							
							success: function(data){
								console.log('data', data);
								var embedLink = JSON.parse(data);
								
								$("#testEmbed").hide();
								$("#embedAppend").append(embedLink.embedLink);
							}
						});
					});
				});
			</script>
			
			<?php
		}

		if($field['type'] == 'link'){
			$link_id = "wp-ultimate-custom-fields-link-" . $field['key'];
			if(empty($smack_field_value)){
				$smack_field_value = array(array('url' => ''),
									array('title' => ''),
									array('target' => '')
								);
			}

			$get_titles = self::$instance->get_all_post_titles('link');
			?><div 
					id="<?php echo $link_id ?>" 
					data-name="<?php echo $smack_field_name ?>" 
					data-label="<?php echo $smack_field_label ?>" 
					data-value="<?php echo htmlspecialchars(json_encode($smack_field_value), ENT_QUOTES, 'UTF-8'); ?>" 
					data-instructions="<?php echo $smack_field_instructions ?>"
					data-params="<?php echo htmlspecialchars(json_encode($get_titles), ENT_QUOTES, 'UTF-8'); ?>"
					data-page-type="<?php echo $page_type ?>">
				</div>
			<?php	
		}

		if($field['type'] == 'relationship'){
			$relational_id = "wp-ultimate-custom-fields-relational-" . $field['key'];
			$get_taxonomies = self::$instance->smack_get_taxonomies();
			$get_filer_array = self::$instance->get_all_post_titles('relationship', $field['filter_by_post_type'], $field['filter_by_taxonomy']);
		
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

			$smack_relationship_maximum_posts = 0;
			//$smack_relationship_minimum_posts = 0;
			if(!empty($field['maximum_posts'])){
				$smack_relationship_maximum_posts = $field['maximum_posts'];
			}
			// if(!empty($field['minimum_posts'])){
			// 	$smack_relationship_minimum_posts = $field['minimum_posts'];
			// }
	
			?><div 
					id="<?php echo $relational_id ?>" 
					data-name="<?php echo $smack_field_name ?>" 
					data-label="<?php echo $smack_field_label ?>" 
					data-value="<?php echo htmlspecialchars(json_encode($field_arr), ENT_QUOTES, 'UTF-8'); ?>" 
					data-params="<?php echo htmlspecialchars(json_encode($post_types), ENT_QUOTES, 'UTF-8'); ?>" 
					data-instructions="<?php echo $smack_field_instructions ?>"
					data-taxos="<?php echo htmlspecialchars(json_encode($get_taxonomies), ENT_QUOTES, 'UTF-8'); ?>"
					data-filters="<?php echo htmlspecialchars(json_encode($get_filer_array), ENT_QUOTES, 'UTF-8'); ?>"
					data-maximum="<?php echo $smack_relationship_maximum_posts ?>"
					data-page-type="<?php echo $page_type ?>" 
					>
				</div>
			<?php	
		}

		if($field['type'] == 'message'){
			$message_id = "wp-ultimate-custom-fields-message-" . $field['key'];
			$smack_field_message = $field['message'];

			if($field['escape_html']){
				$smack_field_escape_html = 'false';
			}
			else{
				$smack_field_escape_html = 'true';
			}

			?><div 
					id="<?php echo $message_id ?>"  
					data-label="<?php echo $smack_field_label ?>" 
					data-value="<?php echo $smack_field_message ?>"
					data-escapehtml="<?php echo $smack_field_escape_html ?>"
					data-page-type="<?php echo $page_type ?>">
				</div>
			<?php
		}

		echo "</$inner_element>" . "\n";
		echo "</$element>" . "\n";

	}

	public function smack_get_oembed_link(){
		$get_embed_url = $_POST['embedUrl'];
		$embed_width = $_POST['embedWidth'];
		$embed_height = $_POST['embedHeight'];
		$embed_link = self::$instance->wp_oembed_get($get_embed_url, $embed_width, $embed_height);
		$response['embedLink'] = $embed_link;

		echo wp_json_encode($response);
		wp_die();		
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

	public function smack_get_file_input( $attrs = array() ) {	
		return sprintf( '<input type="file" %s/>', self::$instance->escAttrs($attrs) );
	}

	public function get_all_users($filter_roles){
		global $wpdb;
		global $wp_roles;
        $all_roles = $wp_roles->role_names;
		$all_users_array = [];
		$temps = 0;

		//filter by roles
		if(!empty($filter_roles)){
			$filter_by_roles = array_column($filter_roles, 'value');
			$all_roles = array_intersect($all_roles, $filter_by_roles);
		}
	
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
	
	public function get_all_post_titles($type, $post_type_filter = null, $taxonomy_type_filter = null){
		global $wpdb;
        $all_post_titles = [];
        $final_array = [];
		$temps = 0;

		$other_taxo = array('nav_menu','action-group','product_type','product_visibility','product_shipping_class','wpsc-variation','wpsc_log_type','post_format','link_category', 'revision', 'nav_menu_item', 'custom_css', 'customize_changeset', 'oembed_cache', 'user_request', 'wp_block', 'smack-field', 'ultimate-field-group');
		$get_all_post_types = get_post_types();	

		if(!empty($taxonomy_type_filter)){
			$filter_taxo_result = self::$instance->filter_by_taxonomy($post_type_filter, $taxonomy_type_filter);
			return $filter_taxo_result;
		}

		if(!empty($post_type_filter) && empty($taxonomy_type_filter)){
			$get_all_post_types = array_column($post_type_filter, 'label');
		}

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

	public function filter_by_taxonomy($get_post_type, $get_taxo_types){
		global $wpdb;
	
		$get_taxo_types = array_column($get_taxo_types, 'value');
		foreach($get_taxo_types as $get_taxo_type){
			$get_taxoid[] = $wpdb->get_var("SELECT term_taxonomy_id FROM {$wpdb->prefix}term_taxonomy WHERE term_id = $get_taxo_type ");
		}
		$get_taxo_ids = implode(',', $get_taxoid);
	
		if(empty($get_post_type) || $get_post_type == 'undefined'){
			
			$get_taxo_posts = $wpdb->get_results("SELECT object_id FROM {$wpdb->prefix}term_relationships WHERE term_taxonomy_id IN ($get_taxo_ids) ", ARRAY_A);
		
			if(!empty($get_taxo_posts)){
				$get_taxo_post_ids = array_column($get_taxo_posts, 'object_id');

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

			return $response['taxo_fields'];
			
		}
		else{

			$get_taxo_posts = $wpdb->get_results("SELECT object_id FROM {$wpdb->prefix}term_relationships WHERE term_taxonomy_id IN ($get_taxo_ids) ", ARRAY_A);
			$get_taxo_posts_id = array_column($get_taxo_posts, 'object_id');
			$postTypes = array_column($get_post_type, 'value');
		
			$final_array = [];
			$temp = 0;
			foreach($postTypes as $postType){
				$get_all_posts = $wpdb->get_results("SELECT post_title, ID FROM {$wpdb->prefix}posts WHERE post_type = '$postType' AND post_status = 'publish' ", ARRAY_A);
			
				$get_all_post_title = array_column($get_all_posts, 'post_title');
				$get_all_post_ids = array_column($get_all_posts, 'ID');

				$get_all_post_title_ids = array_combine($get_all_post_ids, $get_all_post_title);
				
				$get_posts_taxos = array_intersect($get_taxo_posts_id, $get_all_post_ids);
			
				$all_post_taxos_label_value = [];
				$temps = 0;
				foreach($get_posts_taxos as $get_posts_taxos_ids){
					$all_post_taxos_label_value[$temps]['label'] = $get_all_post_title_ids[$get_posts_taxos_ids];
					$all_post_taxos_label_value[$temps]['value'] = $get_posts_taxos_ids;
					$temps++;
				}
				
				$final_array[$temp]['label'] = $postType;
				$final_array[$temp]['options'] = $all_post_taxos_label_value;
				$temp++;
			}

			return $final_array;
		}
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

		// if(self::$instance->checkRequiredFields($post_id, 'post')){
		// 	return;
		// }
		
		self::$instance->saveFieldsMeta($post_id, 'post');
	}

	public function checkRequiredFields(){
		$get_required_fields = get_option('wp_smack_required_fields');

		$smack_required_fields_missing = [];
		foreach($get_required_fields as $required_fields){
			if(empty($_POST[$required_fields])){
				array_push($smack_required_fields_missing, $required_fields);
				$has_error = 'true';
			}
		}
		update_option('wp_smack_required_fields_missing', $smack_required_fields_missing);
		if($has_error == 'true'){
			return true;
		}
		else{
			return false;
		}
	}

	public function saveFieldsMeta($post_id, $type){
		$get_array_keys = array_keys($_POST);
	
		foreach($get_array_keys as $all_post_values){
			if (strpos($all_post_values, 'wp-smack-') !== false) {

				if(!is_array($_POST[$all_post_values])){

					if ((strpos($_POST[$all_post_values], '[\"') !== false) || (strpos($_POST[$all_post_values], '[{\"url\":\"') !== false)) {
						$result_array =  str_replace("\\" , '' , $_POST[$all_post_values]);
						$result_array = json_decode($result_array, True);

						self::$instance->updateMetas($post_id, $all_post_values, $result_array, $type);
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
						
						self::$instance->updateMetas($post_id, $all_post_values, $get_ids, $type);
					}
					else{
						if($_POST[$all_post_values] != strip_tags($_POST[$all_post_values])){
							self::$instance->updateMetas($post_id, $all_post_values, $_POST[$all_post_values], $type);
						}
						else{
							//self::$instance->updateMetas($post_id, $all_post_values, sanitize_text_field( $_POST[$all_post_values] ), $type );
							self::$instance->updateMetas($post_id, $all_post_values, $_POST[$all_post_values] , $type );
						}
					}
				}
				else{ 
					self::$instance->updateMetas($post_id, $all_post_values, $_POST[$all_post_values], $type);
				}
			}
		}
	}

	public function updateMetas($post_id, $meta_key, $meta_value, $type){
		if($type == 'post'){
			update_post_meta($post_id, $meta_key, $meta_value);
		}
		elseif($type == 'user'){
			update_user_meta($post_id, $meta_key, $meta_value);
		}
		elseif($type == 'taxo'){
			update_term_meta($post_id, $meta_key, $meta_value);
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

	public static function smack_esc_html( $string = '' ) {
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
			$label = __('(no label)', 'smack');
		}
		
		if( $field['required'] ) {
			$label .= ' <span class="smack-required">*</span>';
		}
		$label = apply_filters( "smack/get_field_label", $label, $field, $context );
		
		// Return label.
		return $label;
	}

	public static function smack_merge_attributes( $array1, $array2 ) {
		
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
		
		$field['id'] =self::$instance-> smack_idify( $field['name'] );
		$field['_prepare'] = true;	
		$field = apply_filters( "smack/prepare_field", $field );
		
		// return
		return $field;
	}

    public static function smack_idify( $str = '' ) {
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

		$return = smack_update_metadata( $postId, $field['name'], $value );
		self::$instance->postUpdateMetadata( $postId, $field['name'], $field['key'], true );
		smack_flush_value_cache( $postId, $field['name'] );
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
			$autoload = (bool) smack_get_setting('autoload');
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