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

class SmackFieldGroup
{
	protected static $instance = null;
	protected static $smackHelperInst = null;

	public static function getInstance() {
		if ( null == self::$instance ) {
			self::$instance = new self;
			self::$smackHelperInst = SmackFieldHelper::getInstance();
		}
		return self::$instance;
	}

	public function render_group_field($field, $smack_field_name, $smack_field_label, $smack_field_value, $smack_field_instructions, $page_type, $screen, $current_screen, $postID){
        global $wpdb;
		$sub_fields = $field['sub_fields'];
		$extract_group_name = explode('wp-smack-', $smack_field_name);
		
		$temp = 0;
		$sub_field_array = [];
		foreach($sub_fields as $sub_field){
			$field_name = "wp-smack-groupField--". $extract_group_name[1] ."--". $sub_field['name'];

			$sub_field_array[$temp]['id'] = "tools-engine-innergroup-" . $sub_field['field_index'];
			$sub_field_array[$temp]['data_params'] = self::$smackHelperInst->render_sub_fields($screen, $current_screen, $field_name, $sub_field['label'], $postID, $sub_field, $page_type, 'via_group');
		
			$temp++;
		}

        $group_id = "tools-engine-" . $field['field_index'];
		
		?><div 
				id="<?php echo $group_id ?>"  
				data-label="<?php echo $smack_field_label ?>" 
				data-page-type="<?php echo $page_type ?>"
                data-instructions="<?php echo $smack_field_instructions ?>"
				data-subfields="<?php echo htmlspecialchars(json_encode($sub_field_array), ENT_QUOTES, 'UTF-8'); ?>">
			</div>
		<?php
	}
}