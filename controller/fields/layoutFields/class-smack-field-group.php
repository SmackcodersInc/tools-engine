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
		if($page_type == "post"){
			?>
				<div class="mb-3">
					<label><b><?php echo $smack_field_label ?></b></label><br>
					<div class="border col-md-12">
						<?php
							self::$instance->sub_group_fields_function($sub_fields,  $extract_group_name, $screen, $current_screen, $postID, $page_type);
						?>
					</div>
				</div>
			<?php 
		} 	

		if($page_type == "user" || $page_type == "taxonomy-edit"){
			?>
				<table class="form-table">
					<tr>
						<th>
							<label><b><?php echo $smack_field_label ?></b></label>
						</th>
						<td>	
							<div class="border col-md-12">
								<?php
									self::$instance->sub_group_fields_function($sub_fields,  $extract_group_name, $screen, $current_screen, $postID, 'post');
								?>
							</div>
						</td>
					</tr>
				</table>
			<?php 
		}

		if($page_type == "taxonomy"){
			?>
				<div class="mb-3">
					<label><b><?php echo $smack_field_label ?></b></label>
					<div class="border col-md-12">
						<?php
							self::$instance->sub_group_fields_function($sub_fields,  $extract_group_name, $screen, $current_screen, $postID, $page_type);
						?>
					</div>
				</div>
			<?php
		}
	}

	public function sub_group_fields_function($sub_fields,  $extract_group_name, $screen, $current_screen, $postID, $page_type){
		$temp = 0;
		foreach($sub_fields as $sub_field){
			$field_name = "wp-smack-groupField--". $extract_group_name[1] ."--". $sub_field['name'];
			$field_meta_key =  "wp-smack-". $extract_group_name[1]  . "_" .  $sub_field['name'];
			if($screen == 'user'){
				global $user_id;
				$field_value = get_user_meta( $user_id, $field_meta_key, true );
			}
			elseif($screen == 'taxonomy'){
				$get_term_id = explode('term_', $postID);
				$field_value = get_term_meta( $get_term_id[1], $field_meta_key, true );
			}
			else{
				$field_value = get_post_meta( get_the_ID(), $field_meta_key, true );
			}	
		
			self::$smackHelperInst->render_sub_fields($screen, $current_screen, $field_name, $sub_field['label'], $field_value, $postID, $sub_field, $page_type, 'via_post');
			$temp++;
		}
	}
}