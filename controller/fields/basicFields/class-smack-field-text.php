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

class SmackFieldText
{
	protected static $instance = null;

	public static function getInstance() {
		if ( null == self::$instance ) {
			self::$instance = new self;
		}
		return self::$instance;
	}

	public function render_text_field($field, $smack_field_name, $smack_field_label, $smack_field_value, $smack_field_instructions, $is_required, $required_message, $smack_field_prepend, $smack_field_append, $page_type ){
		// $text_id = "tools-engine-text-" . $field['key'];
		$text_id = "tools-engine-" . $field['field_index'];
		$character_limit = $field['maxlength'];
		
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
				data-page-type="<?php echo $page_type ?>"
				data-limit="<?php echo $character_limit ?>">
			</div>
		<?php
	}
}