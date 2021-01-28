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

class SmackFieldRepeater
{
	protected static $instance = null;

	public static function getInstance() {
		if ( null == self::$instance ) {
			self::$instance = new self;
		}
		return self::$instance;
	}

	public function render_repeater_field($field, $smack_field_name, $smack_field_label, $smack_field_value, $smack_field_instructions, $page_type, $screen, $postID){
        global $wpdb;
		//$sub_fields = $field['sub_fields'];
	
		$extract_repeater_name = explode('wp-smack-', $smack_field_name);
		
		$sub_fields = array(
			0 => array(
					'id' => 'tools-engine-innerrepeater-number-ijkol',
					'field_name' => "number",
					'field_label' => 'Number',
					'field_value' => '',
					'field_placeholder' => '',
					'field_instructions' => '',
					'field_prepend' => '',
					'field_append' => '',
					'field_page_type' => 'post',
					'field_index' => 'number-abcde',
				),
			1 => array(
				'id' => 'tools-engine-innerrepeater-text-ijkol',
				'field_name' => "text",
				'field_label' => 'Text',
				'field_value' => '',
				'field_placeholder' => '',
				'field_instructions' => '',
				'field_prepend' => '',
				'field_append' => '',
				'field_page_type' => 'post',
				'field_limit' => '',
				'field_index' => 'text-fghij',
			),
		);

		$get_repeater_rows = 0;
		if($screen == 'user'){
			global $user_id;
			$get_repeater_rows = get_user_meta( $user_id, $smack_field_name, true );
		}
		elseif($screen == 'taxonomy'){
			$get_term_id = explode('term_', $postID);
			$get_repeater_rows = get_term_meta( $get_term_id[1], $smack_field_name, true );
		}
		else{
			$get_repeater_rows = get_post_meta( get_the_ID(), $smack_field_name, true );
		}	

		$repeater_row_array = [];
		if($get_repeater_rows > 0){
			$repeater_row_array = array_fill(0, $get_repeater_rows ,0);
		}

		
		
		$sub_field_array = [];
		$sub_field_array[0] = [];
		$temp = 1;
	
		foreach($sub_fields as $sub_field){
		
			$field_value = [];
			for($i = 0; $i < $get_repeater_rows; $i++){
				$field_meta_key =  "wp-smack-". $extract_repeater_name[1]  . "_" . $i . "_" . $sub_field['field_name'];
				
				if($screen == 'user'){
					global $user_id;
					$field_value[] = get_user_meta( $user_id, $field_meta_key, true );
				}
				elseif($screen == 'taxonomy'){
					$get_term_id = explode('term_', $postID);
					$field_value[] = get_term_meta( $get_term_id[1], $field_meta_key, true );
				}
				else{
					$field_value[] = get_post_meta( get_the_ID(), $field_meta_key, true );
				}	
			}

			$sub_field_array[$temp]['id'] = "tools-engine-innerrepeater-" . $sub_field['field_index'];
			$sub_field_array[$temp]['field_name'] = "wp-smack-repeaterField--". $extract_repeater_name[1] ."--". $sub_field['field_name'];         
			$sub_field_array[$temp]['field_label'] = $sub_field['field_label'];
			$sub_field_array[$temp]['field_value'] = $field_value;
			$sub_field_array[$temp]['field_placeholder'] = $sub_field['field_placeholder'];
			$sub_field_array[$temp]['field_instructions'] = $sub_field['field_instructions'];
			$sub_field_array[$temp]['field_prepend'] = $sub_field['field_prepend'];
			$sub_field_array[$temp]['field_append'] = $sub_field['field_append'];
			$sub_field_array[$temp]['field_page_type'] = $sub_field['field_page_type'];
			$sub_field_array[$temp]['field_limit'] = '';
			
			$temp++;
		}

		$sub_field_array[$temp] = [];
        $repeater_id = "tools-engine-" . $field['field_index'];
		
		?><div 
				id="<?php echo $repeater_id ?>"  
				data-label="<?php echo $smack_field_label ?>" 
				data-name="<?php echo $smack_field_name ?>" 
				data-page-type="<?php echo $page_type ?>"
                data-instructions="<?php echo $smack_field_instructions ?>"
				data-subfields="<?php echo htmlspecialchars(json_encode($sub_field_array), ENT_QUOTES, 'UTF-8'); ?>"
				data-rowArray="<?php echo htmlspecialchars(json_encode($repeater_row_array), ENT_QUOTES, 'UTF-8'); ?>">
				
			</div>
		<?php
	}
}