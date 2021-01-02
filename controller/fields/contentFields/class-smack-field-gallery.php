<?php

namespace Smackcoders\ULTIMATECF;
// If this file is called directly, abort.
if ( ! defined( 'ABSPATH' ) ) {
	die;
}

class SmackFieldGallery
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

	public function render_gallery_field($field, $smack_field_name, $smack_field_label, $smack_field_value, $smack_field_instructions, $page_type){
		?>
		<head>
			<style>
				.galleryAppend {
					/* position: absolute;
					top: 0; */
					/* right: 0;
					bottom: 48px; */
					/* left: 0;
					padding: 5px; */
					/* overflow: auto;
					overflow-x: hidden; */
					height: 300px;
					border: #EEEEEE solid 1px;
				}

				.show-image {
					position: relative;
					float:left;
					margin:5px;
				}
				.show-image:hover{
					opacity:0.8;
					/* transform: translateY(-10px); */
				}
				.show-image:hover .delete{
					display: block;
				}
				.delete {
					color: white;
					cursor: pointer;
					font-size: 30px;
					position:absolute;
					display:none;
					top:0;
					right:0;
					margin: 10px;
				}
				
			</style>
		</head>
		<?php
		global $wpdb;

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

		if(!empty($smack_field_value)){
			$smack_field_values = explode(',', $smack_field_value);
		
			?>
				<script>
					jQuery(document).ready(function($){
						var attachmentIds = <?php echo json_encode($smack_field_values); ?>;	
					});
				</script>
			<?php
			foreach($smack_field_values as $field_value){
				$get_image_url = $wpdb->get_var("SELECT guid FROM {$wpdb->prefix}posts WHERE ID = $field_value");
	
				?>
				<script>
					jQuery(document).ready(function($){
						
						var imageUrl = "<?php echo $get_image_url; ?>";
						var imageId = "<?php echo $field_value; ?>";
						var imageHeight = "<?php echo $image_height; ?>";
						var imageWidth = "<?php echo $image_width; ?>";

						var elem = document.createElement("img");
						elem.setAttribute("src", imageUrl);
						elem.setAttribute("id", 'img'+ imageId);
						elem.style.paddingLeft = "10px";
						elem.style.height = imageHeight;
						elem.style.width = imageWidth;

						var imgdiv = document.createElement("div");
						imgdiv.setAttribute('class','show-image');
						imgdiv.append(elem);

						$("#galleryId").append(imgdiv);

						var imgspan = document.createElement("span");
						imgspan.setAttribute('class','delete');
						imgspan.setAttribute('id', imageId);
						imgspan.innerHTML = "×";
						imgdiv.append(imgspan);
	
					});	
				</script>
				<?php
			}

			?>
			<script>
				jQuery(document).ready(function($){
					var attachmentIds = <?php echo json_encode($smack_field_values); ?>;
						console.log('whatttt', attachmentIds );
					$("#upload_image_hidden").val(attachmentIds);
						
						$('.delete').click(function() {
							attachmentIds = jQuery.grep(attachmentIds, function(value) {
								return value != event.srcElement.id;
							});
							$("#upload_image_hidden").val(attachmentIds);
							console.log('attachmenst afternoww', attachmentIds);
							document.getElementById('img'+event.srcElement.id).style.display = "none";
						});
						
				});					
			</script>
		<?php
			

		}else{
			$get_image_url = '';
		
			?>
				<script>
					jQuery(document).ready(function($){
						$("#upload_image_button").show();
					});					
				</script>
			<?php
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

				$('#upload_image_button').click(function(e) {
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
	
						var attachments = custom_uploader.state().get('selection').map( 

						);

						var attachmentIds = [];
						for (i = 0; i < attachments.length; ++i) {
				
							var imageHeight = "<?php echo $image_height; ?>";
							var imageWidth = "<?php echo $image_width; ?>";

							var elem = document.createElement("img");
							elem.setAttribute("src", attachments[i].attributes.url);
							elem.setAttribute('id','img'+ attachments[i].attributes.id);
							elem.style.paddingLeft = "10px";
							//elem.style.height = "150px";
							//elem.style.width = "150px";
							// elem.setAttribute("alt", "Flower");

							elem.style.height = imageHeight;
							elem.style.width = imageWidth;

							var imgdiv = document.createElement("div");
							imgdiv.setAttribute('class','show-image');
							imgdiv.append(elem);
							
							$("#galleryId").append(imgdiv);

							var imgspan = document.createElement("span");
							imgspan.setAttribute('class','delete');
							imgspan.setAttribute('id', attachments[i].attributes.id);
							imgspan.innerHTML = "×";
							imgdiv.append(imgspan);

							attachmentIds.push(attachments[i].attributes.id);
							
							// if(attachmentIds.indexOf(attachments[i].attributes.id) === -1) {
                			// 	attachmentIds.push(attachments[i].attributes.id);
							// }
			

							// $("#upload_image_hidden").val(attachments[i].attributes.id);
						}
						// attachmentIds = jQuery.grep(attachmentIds, function(value, i) {
						// 	return attachmentIds.indexOf(value) == i;
						// });

						$("#upload_image_hidden").val(attachmentIds);
						console.log('attachmenst', attachmentIds);
						
						$('.delete').click(function() {
							attachmentIds = jQuery.grep(attachmentIds, function(value) {
								return value != event.srcElement.id;
							});
							$("#upload_image_hidden").val(attachmentIds);
							console.log('attachmenst after', attachmentIds);
							document.getElementById('img'+event.srcElement.id).style.display = "none";
						});
					});
					custom_uploader.open();
				});
			});

		</script>
		
		<?php if($page_type == "post"){
			?>
			<div>
				<label for="upload_image"><b><?php echo $smack_field_label ?></b></label><br>
				<div class="galleryAppend" id="galleryId"></div>
				<input id="upload_image_button" class="button" type="button" value="Add Gallery" />
			</div>
		<?php } ?>

		<?php if($page_type == "user" || $page_type == "taxonomy-edit"){?>
			<table class="form-table">
				<tr>
					<th>
						<label for="upload_image"><b><?php echo $smack_field_label ?></b></label>
					</th>
					<td>	
					<div class="galleryAppend" id="galleryId"></div>
						<input id="upload_image_button" class="button" type="button" value="Add Gallery" />
					</td>
				</tr>
			</table>
		<?php } ?>

		<?php if($page_type == "taxonomy"){?>
			<div>
				<label for="upload_image"><b><?php echo $smack_field_label ?></b></label>
				<div class="galleryAppend" id="galleryId"></div>
				<input id="upload_image_button" class="button" type="button" value="Add Gallery" />
			</div>
		<?php } ?>
	
		<input type="hidden" id="upload_image_hidden" name="<?php echo $smack_field_name?>" />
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