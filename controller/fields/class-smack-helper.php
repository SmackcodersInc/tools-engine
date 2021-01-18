<?php
/**
* Tools Engine plugin file. 
*
* Copyright (C) 2010-2020, Smackcoders Inc - info@smackcoders.com 
*/

namespace Smackcoders\TOOLSENGINE;
// If this file is called directly, abort.
if ( ! defined( 'ABSPATH' ) ) {
	die;
}

class SmackFieldHelper
{
	protected static $instance = null;

	public static function getInstance() {
		if ( null == self::$instance ) {
			self::$instance = new self;
		}
		return self::$instance;
	}

	public function get_all_post_titles($type, $post_type_filter = null, $taxonomy_type_filter = null){
		global $wpdb;
        $all_post_titles = [];
        $final_array = [];
		$temps = 0;

		$other_taxo = array('nav_menu','action-group','product_type','product_visibility','product_shipping_class','wpsc-variation','wpsc_log_type','post_format','link_category', 'revision', 'nav_menu_item', 'custom_css', 'customize_changeset', 'oembed_cache', 'user_request', 'wp_block', 'smack-field', 'tools-engine');
		$get_all_post_types = get_post_types();	

		if(!empty($taxonomy_type_filter)){
			$filter_taxo_result = self::$instance->filter_by_taxonomy($post_type_filter, $taxonomy_type_filter);
			return $filter_taxo_result;
		}

		if(!empty($post_type_filter) && empty($taxonomy_type_filter)){
			$get_all_post_types = array_column($post_type_filter, 'label');
		}

		foreach($get_all_post_types as $post_types){
			$post_types = strtolower($post_types);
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
				$postType = strtolower($postType);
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

	public static function my_admin_scripts() {
		if (isset($_GET['page']) && $_GET['page'] == 'my_plugin_page') {
			wp_enqueue_media();
			wp_register_script('my-admin-js', WP_PLUGIN_URL.'/my-plugin/my-admin.js', array('jquery'));
			wp_enqueue_script('my-admin-js');
		}
	}	
}