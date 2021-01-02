<?php

namespace Smackcoders\ULTIMATECF;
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
		$datetimepicker_id = "wp-ultimate-custom-fields-datetimepicker-" . $field['key'];
			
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
				data-page-type="<?php echo $page_type ?>">
			</div>
		<?php
	}
}