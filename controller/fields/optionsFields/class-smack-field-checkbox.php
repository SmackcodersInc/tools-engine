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

class SmackFieldCheckbox
{
	protected static $instance = null;

	public static function getInstance() {
		if ( null == self::$instance ) {
			self::$instance = new self;
		}
		return self::$instance;
	}

	public function render_checkbox_field($field, $smack_field_name, $smack_field_label, $smack_field_value, $smack_field_instructions, $page_type){
		//$checkbox_id = "tools-engine-checkbox-" . $field['key'];
		$checkbox_id = "tools-engine-" . $field['field_index'];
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
}