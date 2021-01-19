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

class SmackFieldTextarea
{
	protected static $instance = null;

	public static function getInstance() {
		if ( null == self::$instance ) {
			self::$instance = new self;
		}
		return self::$instance;
	}

	public function render_textarea_field($field, $smack_field_name, $smack_field_label, $smack_field_value, $smack_field_instructions, $page_type ){
		//$textarea_id = "tools-engine-textarea-" . $field['key'];
		$textarea_id = "tools-engine-" . $field['field_index'];
		$character_limit = $field['character_limit'];
		$rows = $field['rows'];

		?><div 
				id="<?php echo $textarea_id ?>" 
				data-name="<?php echo $smack_field_name ?>" 
				data-label="<?php echo $smack_field_label ?>" 
				data-value="<?php echo $smack_field_value ?>"
				data-instructions="<?php echo $smack_field_instructions ?>"
				data-page-type="<?php echo $page_type ?>"
				data-limit="<?php echo $character_limit ?>"
				data-rows="<?php echo $rows ?>">
			</div>
		<?php
	}
}