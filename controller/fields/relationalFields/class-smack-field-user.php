<?php

namespace Smackcoders\ULTIMATECF;
// If this file is called directly, abort.
if ( ! defined( 'ABSPATH' ) ) {
	die;
}

class SmackFieldUser
{
	protected static $instance = null;

	public static function getInstance() {
		if ( null == self::$instance ) {
			self::$instance = new self;
		}
		return self::$instance;
	}

	public function render_user_field($field, $smack_field_name, $smack_field_label, $smack_field_value, $smack_field_instructions, $field_array, $page_type){
		$users_id = "wp-ultimate-custom-fields-user-" . $field['key'];
		$get_users = self::$instance->get_all_users($field['filter_by_role']);
		?><div 
				id="<?php echo $users_id ?>" 
				data-name="<?php echo $smack_field_name ?>" 
				data-label="<?php echo $smack_field_label ?>" 
				data-value="<?php echo htmlspecialchars(json_encode($field_array), ENT_QUOTES, 'UTF-8'); ?>" 
				data-instructions="<?php echo $smack_field_instructions ?>"
				data-params="<?php echo htmlspecialchars(json_encode($get_users), ENT_QUOTES, 'UTF-8'); ?>"
				data-page-type="<?php echo $page_type ?>">
			</div>
		<?php
	}
}