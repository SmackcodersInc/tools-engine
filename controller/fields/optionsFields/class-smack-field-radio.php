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

class SmackFieldRadioButton
{
	protected static $instance = null;

	public static function getInstance() {
		if ( null == self::$instance ) {
			self::$instance = new self;
		}
		return self::$instance;
	}

	public function render_radiobutton_field($field, $smack_field_name, $smack_field_label, $smack_field_value, $smack_field_instructions, $page_type){
		//$radiobutton_id = "tools-engine-radiobutton-" . $field['key'];
		$radiobutton_id = "tools-engine-" . $field['field_index'];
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
}