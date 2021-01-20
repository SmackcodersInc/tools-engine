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

class SmackFieldTrueFalse
{
	protected static $instance = null;

	public static function getInstance() {
		if ( null == self::$instance ) {
			self::$instance = new self;
		}
		return self::$instance;
	}

	public function render_truefalse_field($field, $smack_field_name, $smack_field_label, $smack_field_value, $smack_field_instructions, $page_type){
		//$truefalse_id = "tools-engine-truefalse-" . $field['key'];
		$truefalse_id = "tools-engine-" . $field['field_index'];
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
}