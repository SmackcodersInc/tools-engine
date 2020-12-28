<?php

namespace Smackcoders\ULTIMATECF;
// If this file is called directly, abort.
if ( ! defined( 'ABSPATH' ) ) {
	die;
}

class SmackFieldNumber
{
	protected static $instance = null;

	public static function getInstance() {
		if ( null == self::$instance ) {
			self::$instance = new self;
		}
		return self::$instance;
	}

	public function render_number_field($field, $smack_field_name, $smack_field_label, $smack_field_value, $smack_field_instructions, $smack_field_prepend, $smack_field_append, $page_type){
		$number_id = "wp-ultimate-custom-fields-number-" . $field['key'];
		?><div 
				id="<?php echo $number_id ?>" 
				data-name="<?php echo $smack_field_name ?>" 
				data-label="<?php echo $smack_field_label ?>" 
				data-value="<?php echo $smack_field_value ?>"
				data-instructions="<?php echo $smack_field_instructions ?>"
				data-prepend="<?php echo $smack_field_prepend ?>"
				data-append="<?php echo $smack_field_append ?>"
				data-page-type="<?php echo $page_type ?>">
			</div>
		<?php
	}
}