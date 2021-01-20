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

class SmackFieldMessage
{
	protected static $instance = null;

	public static function getInstance() {
		if ( null == self::$instance ) {
			self::$instance = new self;
		}
		return self::$instance;
	}

	public function render_message_field($field, $smack_field_label, $page_type){
		//$message_id = "tools-engine-message-" . $field['key'];
		$message_id = "tools-engine-" . $field['field_index'];
		$smack_field_message = $field['message'];

		if($field['escape_html']){
			$smack_field_escape_html = 'false';
		}
		else{
			$smack_field_escape_html = 'true';
		}

		?><div 
				id="<?php echo $message_id ?>"  
				data-label="<?php echo $smack_field_label ?>" 
				data-value="<?php echo $smack_field_message ?>"
				data-escapehtml="<?php echo $smack_field_escape_html ?>"
				data-page-type="<?php echo $page_type ?>">
			</div>
		<?php
	}
}