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

class SmackFieldTaxonomy
{
	protected static $instance = null;

	public static function getInstance() {
		if ( null == self::$instance ) {
			self::$instance = new self;
		}
		return self::$instance;
	}

	public function render_taxonomy_field($field, $smack_field_name, $smack_field_label, $smack_field_value, $smack_field_instructions, $page_type){
		//$taxonomys_id = "tools-engine-taxonomy-" . $field['key'];
		$taxonomys_id = "tools-engine-" . $field['field_index'];
		$smack_field_array = [];
		if(!empty($smack_field_value)){
			$temp = 0;
			foreach($smack_field_value as $smack_ids){
				$smack_field_array[$temp]['label'] = get_term( $smack_ids )->name;
				$smack_field_array[$temp]['id'] = $smack_ids;
				$temp++;
			}
		}
		
		if(!empty($field['taxonomy']['value'])){
			$filter_taxonomy = $field['taxonomy']['value'];
		}
		else{
			$filter_taxonomy = 'category';
		}

		$get_choices = self::$instance->get_all_terms($filter_taxonomy);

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

	public function get_all_terms($filter_taxonomy){
		global $wpdb;
		$terms_arg = array('taxonomy' => $filter_taxonomy,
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
}