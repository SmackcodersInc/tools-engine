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

class SmackFieldSiwyg1
{
	protected static $instance = null;

	public static function getInstance() {
		if ( null == self::$instance ) {
			self::$instance = new self;
		}
		return self::$instance;
	}

	public function render_siwyg_field($field, $smack_field_name, $smack_field_label, $smack_field_value, $smack_field_instructions, $page_type, $source){
	
		$siwyg_id = "tools-engine-" . $field['field_index'];

		$siwyg_field_array = array(
			'field_name' => $smack_field_name,
			'field_label' => $smack_field_label,
			'field_pagetype' => $page_type,
		);
		
		if($source == 'via_group'){
			return $siwyg_field_array;
		}

		?><div 
				id="<?php echo $siwyg_id ?>" 
				data-params="<?php echo htmlspecialchars(json_encode($siwyg_field_array), ENT_QUOTES, 'UTF-8'); ?>" >
			</div>
		<?php

		
		// if($field['show_media_upload_buttons']){
		// 	$show_media = true;
		// }
		// else{
		// 	$show_media = false;
		// }

		// $settings = array(
		// 	'editor_height' => 230, // In pixels, takes precedence and has no default value
		// 	'textarea_rows' => 10,
		// 	'media_buttons' => $show_media,
		// 	//'quicktags' => false  // Has no visible effect if editor_height is set, default is 20
		// );
		
		if(!empty($smack_field_instructions)){
			?>
				<p style="color:gray;"><?php echo $smack_field_instructions ?></p>
			<?php
		}
		
		?>
			<?php if($page_type == "post"){?>
				<div class="mb-3">
					<label for="wysiwyg"><b><?php echo $smack_field_label ?></b></label>
					<?php wp_editor( $smack_field_value, $smack_field_name , $settings); ?>
				</div>
				<?php } 
			?>
			
			<?php if($page_type == "user" || $page_type == "taxonomy-edit"){?>
				<table class="form-table">
					<tr>
						<th>
							<label for="wysiwyg"><b><?php echo $smack_field_label ?></b></label>
						</th>
						<td>
							<?php wp_editor( $smack_field_value, $smack_field_name , $settings); ?>
						</td>
					</tr>
				</table>
				<?php } 
			?>
			
			<?php if($page_type == "taxonomy"){?>
				<div class="mb-3">
					<label for="wysiwyg"><b><?php echo $smack_field_label ?></b></label>
					<?php wp_editor( $smack_field_value, $smack_field_name , $settings); ?>
				</div>
				<?php } 
			?>
		<?php

		//wp_editor( $smack_field_value, $smack_field_name , $settings);
	}
}