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

class SmackFieldDateTime
{
	protected static $instance = null;

	public static function getInstance() {
		if ( null == self::$instance ) {
			self::$instance = new self;
		}
		return self::$instance;
	}

	public function render_datetime_field($field, $smack_field_name, $smack_field_label, $smack_field_value, $smack_field_instructions, $page_type){
		
		if($field['display_type'][0]['date']){
			$display_type = 'date';
		}
		elseif($field['display_type'][1]['time']){
			$display_type = 'time';
		}
		elseif($field['display_type'][2]['both']){
			$display_type = 'datetime';
		}
		else{
			$display_type = 'datetime';	
		}

		if($display_type == 'datetime'){
			//$datetimepicker_id = "tools-engine-datetimepicker-" . $field['key'];
			$datetimepicker_id = "tools-engine-" . $field['field_index'];

			if(empty($smack_field_value)){
				$currentDate = date("Y-m-d");
				$currentTime = date("H:i:s");
				$smack_field_value =  date("Y-m-d H:i:s", strtotime($currentDate . $currentTime));
			}

			if(!empty($field['display_format']) && !empty($smack_field_value)){ 
				$date_timestamp = strtotime($smack_field_value);
				$smack_field_value = date($field['display_format'], $date_timestamp);
			}
		
			if(!empty($field['display_format'])){
				if($field['display_format'] == 'd/m/y g:i a'){
					$datetimepicker_display_date = 'DD/MM/YY';
					$datetimepicker_display_time = 'h:mm a';
				}
				elseif($field['display_format'] == 'm/d/y g:i a'){
					$datetimepicker_display_date = 'MM/DD/YY';
					$datetimepicker_display_time = 'h:mm a';
				}
				elseif($field['display_format'] == 'F j, Y g:i a'){
					$datetimepicker_display_date = 'MMMM DD, yyyy';
					$datetimepicker_display_time = 'h:mm a';
				}
				elseif($field['display_format'] == 'Y-m-d H:i s'){
					$datetimepicker_display_date = 'yyyy-MM-DD';
					$datetimepicker_display_time = 'H:mm:ss';
				} 
			}else{
				$datetimepicker_display_date = 'MM/DD/yyyy';
				$datetimepicker_display_time = 'h:mm a';
			}

			?><div 
					id="<?php echo $datetimepicker_id ?>" 
					data-name="<?php echo $smack_field_name ?>" 
					data-label="<?php echo $smack_field_label ?>" 
					data-value="<?php echo $smack_field_value ?>" 
					data-instructions="<?php echo $smack_field_instructions ?>"
					data-display-format-date="<?php echo $datetimepicker_display_date ?>" 
					data-display-format-time="<?php echo $datetimepicker_display_time ?>"
					data-page-type="<?php echo $page_type ?>"
					data-display-type="<?php echo $display_type ?>">
				</div>
			<?php
		}

		elseif($display_type == 'date'){
			//$datepicker_id = "tools-engine-datepicker-" . $field['key'];
			$datepicker_id = "tools-engine-" . $field['field_index'];

			if(!empty($field['display_format']) && !empty($smack_field_value)){ 
				$date_timestamp = strtotime($smack_field_value);
				$smack_field_value = date($field['display_format'], $date_timestamp);
			}
	
			if(!empty($field['display_format'])){
				if($field['display_format'] == 'd/m/y'){
					$datepicker_display_format = 'dd/MM/yyyy';
				}
				elseif($field['display_format'] == 'm/d/y'){
					$datepicker_display_format = 'MM/dd/yyyy';
				}
				elseif($field['display_format'] == 'F j, Y'){
					$datepicker_display_format = 'MMMM d, yyyy';
				}
					
			}else{
				$datepicker_display_format = 'MM/dd/yyyy';
			}
	
			?><div 
					id="<?php echo $datepicker_id ?>" 
					data-name="<?php echo $smack_field_name ?>" 
					data-label="<?php echo $smack_field_label ?>" 
					data-value="<?php echo $smack_field_value ?>" 
					data-instructions="<?php echo $smack_field_instructions ?>"
					data-display-format="<?php echo $datepicker_display_format ?>"
					data-page-type="<?php echo $page_type ?>">
				</div>
			<?php
		}

		elseif($display_type == 'time'){
			//$timepicker_id = "tools-engine-timepicker-" . $field['key'];
			$timepicker_id = "tools-engine-" . $field['field_index'];

			if(empty($smack_field_value)){
				$smack_field_value = '12:00 am';
			}
	
			if(!empty($field['display_format']) && !empty($smack_field_value)){ 
				$smack_field_value = date($field['display_format'], strtotime($smack_field_value));
			}
	
			if(!empty($field['display_format'])){
				if($field['display_format'] == 'g:i a'){
					$timepicker_display_format = 'h:mm a';
				}
				elseif($field['display_format'] == 'H:i:s'){
					$timepicker_display_format = 'H:mm:ss';
				}
				
			}else{
				$timepicker_display_format = 'h:mm a';
			}
	
			?><div 
					id="<?php echo $timepicker_id ?>" 
					data-name="<?php echo $smack_field_name ?>" 
					data-label="<?php echo $smack_field_label ?>" 
					data-value="<?php echo $smack_field_value ?>" 
					data-instructions="<?php echo $smack_field_instructions ?>" 
					data-display-format="<?php echo $timepicker_display_format ?>"
					data-page-type="<?php echo $page_type ?>">
				</div>
			<?php
		}
	}
}