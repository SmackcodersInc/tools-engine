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

class SmackFieldImage
{
	protected static $instance = null;
	protected static $helperInst = null;

	public static function getInstance() {
		if ( null == self::$instance ) {
			self::$instance = new self;
			self::$helperInst = SmackFieldHelper::getInstance();
		}
		return self::$instance;
	}

	public function render_image_field($field, $smack_field_name, $smack_field_label, $smack_field_value, $smack_field_instructions, $page_type){
	
		// $add_image_id = 'upload_image_button' . $field['key'];
		// $close_image_id = 'image_close_button' . $field['key'];
		// $upload_image_id = 'upload_image' . $field['key'];
		// $upload_image_hidden_id = 'upload_image_hidden' . $field['key'];

		$add_image_id = 'upload_image_button' . $field['field_index'];
		$close_image_id = 'image_close_button' . $field['field_index'];
		$upload_image_id = 'upload_image' . $field['field_index'];
		$upload_image_hidden_id = 'upload_image_hidden' . $field['field_index'];

		global $wpdb;
		if(!empty($smack_field_value)){
			$get_image_url = $wpdb->get_var("SELECT guid FROM {$wpdb->prefix}posts WHERE ID = $smack_field_value");
		
			?>
			<script>
				jQuery(document).ready(function($){
					var imageButtonId = "<?php echo $add_image_id; ?>";
					var closeButtonId = "<?php echo $close_image_id; ?>";
					$('#'+imageButtonId+' ').hide();
					$('#'+closeButtonId+' ').show();
				});					
			</script>
		<?php

		}else{
			$get_image_url = '';

			?>
				<script>
					jQuery(document).ready(function($){
						var imageButtonId = "<?php echo $add_image_id; ?>";
						var closeButtonId = "<?php echo $close_image_id; ?>";
						$('#'+imageButtonId+' ').show();
						$('#'+closeButtonId+' ').hide();
					});					
				</script>
			<?php
		}

		?>
			<script>
				var imageId = "<?php echo $smack_field_value; ?>";
				var imageHiddenId = "<?php echo $upload_image_hidden_id; ?>";
				jQuery(document).ready(function($){
					$('#'+imageHiddenId+' ').val(imageId);
				});					
			</script>
		<?php

		if(!empty($field['preview_size']['value'])){
			if($field['preview_size']['value'] == 'thumbnail'){
				$image_width = $image_height = '150px';
			}
			elseif($field['preview_size']['value'] == 'medium'){
				$image_width = $image_height = '300px';
			}
			elseif($field['preview_size']['value'] == 'large'){
				$image_width = $image_height = '1024px';
			}
			elseif($field['preview_size']['value'] == 'medium_large'){
				$image_width = '768px';
				$image_height = 'none';
			}
			elseif($field['preview_size']['value'] == 'post_thumbnail'){
				$image_width = '1200px';
				$image_height = '9999px';
			}
			elseif($field['preview_size']['value'] == 'full_size'){
				$image_width = $image_height = 'none';
			}
		}
		else{
			$image_width = $image_height = '150px';
		}
		
		$image_file_types = '';
		if(!empty($field['allowed_file_types'])){
			$image_file_types = array_column($field['allowed_file_types'], 'value');
			$image_file_types = implode(',', $image_file_types); 
		}
	
		if(!empty($smack_field_instructions)){
			?>
				<p style="color:gray;"><?php echo $smack_field_instructions ?></p>
			<?php
		}
		add_action('admin_enqueue_scripts', array(self::$helperInst,'my_admin_scripts'));
		
		?>

		<script>
			jQuery(document).ready(function($){
				var custom_uploader;
				var allowedFileType = "<?php echo $image_file_types; ?>";
				var imageWidth = "<?php echo $image_width; ?>";
				var imageHeight = "<?php echo $image_height; ?>";

				var imageButtonId = "<?php echo $add_image_id; ?>";
				var closeButtonId = "<?php echo $close_image_id; ?>";
				var updateImageId = "<?php echo $upload_image_id; ?>";
				var imageHiddenId = "<?php echo $upload_image_hidden_id; ?>";

				$('#'+imageButtonId+' ').click(function(e) {
					e.preventDefault();

					//If the uploader object has already been created, reopen the dialog
					if (custom_uploader) {
						custom_uploader.open();
						return;
					}
				
					//Extend the wp.media object
					custom_uploader = wp.media.frames.file_frame = wp.media({
						title: 'Select',
						button: {
							text: 'Select'
						},
						multiple: true,
						library: {
							type: allowedFileType
						},
					});
					custom_uploader.on('select', function() {
						console.log('custom uploader', custom_uploader.state().get('selection').toJSON());
						attachment = custom_uploader.state().get('selection').first().toJSON();
						
						$('#'+updateImageId+' ').show();
						// $("#upload_image").attr("src", attachment.url).val(attachment.url);
						$('#'+updateImageId+' ').attr("src", attachment.url);
						$('#'+updateImageId+' ').attr("width", imageWidth);
						$('#'+updateImageId+' ').attr("height", imageHeight);
						$('#'+imageHiddenId+' ').val(attachment.id);
						
						$('#'+imageButtonId+' ').hide();
						$('#'+closeButtonId+' ').show();
					});
					//Open the uploader dialog
					custom_uploader.open();
				});

				$('#'+closeButtonId+' ').click(function(e) {
					$('#'+updateImageId+' ').hide();
					$('#'+closeButtonId+' ').hide();
					$('#'+imageButtonId+' ').show();
					$('#'+imageHiddenId+' ').val('');
				});
			});

		</script>
		
		<?php if($page_type == "post"){?>
			<div class="mb-3">
				<label><b><?php echo $smack_field_label ?></b></label><br>
				<?php
					if(!empty($get_image_url)){
						echo '<img type="image" id="'.$upload_image_id.'" name="ad_image" src= "'.$get_image_url.'" width="'.$image_width.'" height="'.$image_height.'"/>';
					}
					else{
						echo '<img type="image" id="'.$upload_image_id.'" name="ad_image" src= "'.$get_image_url.'"/>';
					}
				?>
				<input id="<?php echo $add_image_id ?>" class="button" type="button" value="Add Image" />
				<input id="<?php echo $close_image_id ?>" class="button" type="button" value="Clear Image" />
			</div>
		<?php } ?>

		<?php if($page_type == "user" || $page_type == "taxonomy-edit"){?>
			<table class="form-table">
				<tr>
					<th>
						<label><b><?php echo $smack_field_label ?></b></label>
					</th>
					<td>
					<?php
						if(!empty($get_image_url)){
							echo '<img type="image" id="'.$upload_image_id.'" name="ad_image" src= "'.$get_image_url.'" width="'.$image_width.'" height="'.$image_height.'"/>';
						}
						else{
							echo '<img type="image" id="'.$upload_image_id.'" name="ad_image" src= "'.$get_image_url.'"/>';
						}
					?>
						<input id="<?php echo $add_image_id ?>" class="button" type="button" value="Add Image" />
						<input id="<?php echo $close_image_id ?>" class="button" type="button" value="Clear Image" />
					</td>
				</tr>
			</table>
		<?php } ?>

		<?php if($page_type == "taxonomy"){?>
			<div class="mb-3">
				<label><b><?php echo $smack_field_label ?></b></label>
				<?php
					if(!empty($get_image_url)){
						echo '<img type="image" id="'.$upload_image_id.'" name="ad_image" src= "'.$get_image_url.'" width="'.$image_width.'" height="'.$image_height.'"/>';
					}
					else{
						echo '<img type="image" id="'.$upload_image_id.'" name="ad_image" src= "'.$get_image_url.'"/>';
					}
				?>
				<input id="<?php echo $add_image_id ?>" class="button" type="button" value="Add Image" />
				<input id="<?php echo $close_image_id ?>" class="button" type="button" value="Clear Image" />
			</div>
		<?php } ?>
	
		<input type="hidden" id="<?php echo $upload_image_hidden_id ?>" name=<?php echo $smack_field_name?> />
		<?php
		//add_filter( 'wp_get_attachment_image_src', array(self::$instance,'my_get_attachment_image_src'), 10, 4);
	}

	public static function my_get_attachment_image_src($image, $attachment_id, $size, $icon){
		if (empty($attachment_id)) return $image;
		if (
			(string) intval($attachment_id) != (string) $attachment_id && 
			$attachment_id != ''
		) {
			$image[0]= $attachment_id;
		}
		return $image;
	}
}