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

	public static function getInstance() {
		if ( null == self::$instance ) {
			self::$instance = new self;
		}
		return self::$instance;
	}

	public function render_group_field($field, $smack_field_name, $smack_field_label, $smack_field_value, $smack_field_instructions, $page_type){
        global $wpdb;
		//$sub_fields = $field['sub_fields'];
		$sub_fields = array(
			0 => array(
					'id' => 'tools-engine-innergroup-number-ijkol',
					'field_name' => 'number',
					'field_label' => 'Number',
					'field_value' => '',
					'field_placeholder' => '',
					'field_instructions' => '',
					'field_prepend' => '',
					'field_append' => '',
					'field_page_type' => 'post'
				),
			1 => array(
				'id' => 'tools-engine-innergroup-text-ijkol',
				'field_name' => 'text',
				'field_label' => 'Text',
				'field_value' => '',
				'field_placeholder' => '',
				'field_instructions' => '',
				'field_prepend' => '',
				'field_append' => '',
				'field_page_type' => 'post',
				'field_limit' => ''
			),
		);
	   
        $group_id = "tools-engine-" . $field['field_index'];
        $number_id = "tools-engine-number-";
		$smack_field_message = $field['message'];
      
		?><div 
				id="<?php echo $group_id ?>"  
				data-label="<?php echo $smack_field_label ?>" 
				data-page-type="<?php echo $page_type ?>"
                data-instructions="<?php echo $smack_field_instructions ?>"
				data-subfields="<?php echo htmlspecialchars(json_encode($sub_fields), ENT_QUOTES, 'UTF-8'); ?>">
			</div>

            
		<?php
	}
}