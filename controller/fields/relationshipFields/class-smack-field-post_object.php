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

class SmackFieldPostObject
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

	public function render_postobject_field($field, $smack_field_name, $smack_field_label, $smack_field_value, $smack_field_instructions, $field_array, $page_type, $source){
		$postobject_id = "tools-engine-" . $field['field_index'];
		$get_titles = self::$helperInst->get_all_post_titles('postobject', $field['filter_by_post_type'], $field['filter_by_taxonomy']);

		// $postobject_field_array = array(
		// 	'field_name' => $smack_field_name,
		// 	'field_label' => $smack_field_label,
		// 	'field_value' => $field_array,
		// 	'field_instructions' => $smack_field_instructions,
		// 	'field_params' => $get_titles,
		// 	'field_pagetype' => $page_type
		// );

		// if($source == 'via_group'){
		// 	return $postobject_field_array;
		// }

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
}