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

class SmackFieldSelect
{
	protected static $instance = null;

	public static function getInstance() {
		if ( null == self::$instance ) {
			self::$instance = new self;
		}
		return self::$instance;
	}

	public function render_select_field($field, $smack_field_name, $smack_field_label, $smack_field_value, $smack_field_instructions, $page_type){
		//$select_id = "tools-engine-select-" . $field['key'];
		$select_id = "tools-engine-" . $field['field_index'];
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
}