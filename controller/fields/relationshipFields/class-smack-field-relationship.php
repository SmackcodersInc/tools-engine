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

class SmackFieldRelationship
{
	protected static $instance = null;
	protected static $helperInst = null;

	public static function getInstance() {
		if ( null == self::$instance ) {
			self::$instance = new self;
			self::$helperInst = SmackFieldHelper::getInstance();
		}
		return self::$instance;
	}
	
	public function render_relationship_field($field, $smack_field_name, $smack_field_label, $smack_field_value, $smack_field_instructions, $page_type, $source){
		
		$relational_id = "tools-engine-" . $field['field_index'];
		$get_taxonomies = self::$helperInst->smack_get_taxonomies();
		$get_filer_array = self::$helperInst->get_all_post_titles('relationship', $field['filter_by_post_type'], $field['filter_by_taxonomy']);
	
		$get_post_types = get_post_types();
		$other_taxo = array('nav_menu','action-group','product_type','product_visibility','product_shipping_class','wpsc-variation','wpsc_log_type','post_format','link_category', 'revision', 'nav_menu_item', 'custom_css', 'customize_changeset', 'oembed_cache', 'user_request', 'wp_block', 'smack-field', 'tools-engine');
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
		$field_arr = [];

		$inc = 0;
		$filters[$inc] = [];
		foreach($smack_field_value as $key_1 => $filter_vals){
			global $wpdb;
			foreach($filter_vals[2] as $key_2 => $valus){
				$filter_Count = count($valus);
				foreach($valus as $key_3 => $filter_val){
					if(is_numeric($filter_val)){
						$get_filter_title = $wpdb->get_var("SELECT post_title FROM {$wpdb->prefix}posts WHERE ID = $filter_val");
						if ($filter_Count === $inc){
							$filters = [];
						}
						$filters[$inc]['label'] = $get_filter_title;
						$filters[$inc]['value'] = $filter_val;
						$smack_field_value[$key_1][2][$key_2][$key_3] = $filters;
						$inc++;
					}
				}
			}
		}

		$smack_relationship_maximum_posts = 0;
		//$smack_relationship_minimum_posts = 0;
		if(!empty($field['maximum_posts'])){
			$smack_relationship_maximum_posts = $field['maximum_posts'];
		}
		// if(!empty($field['minimum_posts'])){
		// 	$smack_relationship_minimum_posts = $field['minimum_posts'];
		// }

		if ($field['required'] === true && empty($smack_field_value)){
			$required_message = true;
		}
		else{
			$required_message = false;
		}

		$relational_field_array = array (
			'field_name' => $smack_field_name,
			'field_label' => $smack_field_label,
			'field_value' => json_encode($smack_field_value),
			'field_required' => $field['required'],
			'field_required_alert' => $required_message,
			'field_instructions' => $smack_field_instructions,
			'field_taxos' => json_encode($get_taxonomies),
			'field_filters' => json_encode($get_filer_array),
			'field_maximum_posts' => $smack_relationship_maximum_posts,
			'field_page_type' => $page_type,
			'field_options' => json_encode($post_types),
		);

		if($source == 'via_group'){
			return $relational_field_array;
		}

		?><div 
				id="<?php echo $relational_id ?>" 
				data-params="<?php echo htmlspecialchars(json_encode($post_types), ENT_QUOTES, 'UTF-8'); ?>" 
				data-name="<?php echo $smack_field_name ?>" 
				data-label="<?php echo $smack_field_label ?>" 
				data-value="<?php echo htmlspecialchars(json_encode($smack_field_value), ENT_QUOTES, 'UTF-8'); ?>" 
				data-instructions="<?php echo $smack_field_instructions ?>"
				data-taxos="<?php echo htmlspecialchars(json_encode($get_taxonomies), ENT_QUOTES, 'UTF-8'); ?>"
				data-filters="<?php echo htmlspecialchars(json_encode($get_filer_array), ENT_QUOTES, 'UTF-8'); ?>"
				data-maximum="<?php echo $smack_relationship_maximum_posts ?>"
				data-page-type="<?php echo $page_type ?>" 
				>
			</div>
		<?php	
	}
}