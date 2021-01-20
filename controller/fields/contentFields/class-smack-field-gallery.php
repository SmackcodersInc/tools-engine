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
					height: 300px;
					border: #EEEEEE solid 1px;
				}

				.show-gallery {
					position: relative;
					float:left;
					margin:5px;
				}
				.show-gallery:hover{
					opacity:0.8;
					/* transform: translateY(-10px); */
				}
				.show-gallery:hover .delete{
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

				/* .galleryyy{
					box-shadow:0 0 0 3px #fff inset, 0 0 0 7px #0073aa inset !important;
					opacity:0.25 !important;
				} */
				
			</style>
		</head>
		<?php
		global $wpdb;

		// $add_gallery_id = 'upload_gallery_button' . $field['key'];
		// $upload_gallery_id = 'upload_gallery' . $field['key'];
		// $upload_gallery_hidden_id = 'upload_gallery_hidden' . $field['key'];

		$add_gallery_id = 'upload_gallery_button' . $field['field_index'];
		$upload_gallery_id = 'upload_gallery' . $field['field_index'];
		$upload_gallery_hidden_id = 'upload_gallery_hidden' . $field['field_index'];

		if(!empty($field['preview_size']['value'])){
			if($field['preview_size']['value'] == 'thumbnail'){
				$gallery_width = $gallery_height = '150px';
			}
			elseif($field['preview_size']['value'] == 'medium'){
				$gallery_width = $gallery_height = '300px';
			}
			elseif($field['preview_size']['value'] == 'large'){
				$gallery_width = $gallery_height = '1024px';
			}
			elseif($field['preview_size']['value'] == 'medium_large'){
				$gallery_width = '768px';
				$gallery_height = 'none';
			}
			elseif($field['preview_size']['value'] == 'post_thumbnail'){
				$gallery_width = '1200px';
				$gallery_height = '9999px';
			}
			elseif($field['preview_size']['value'] == 'full_size'){
				$gallery_width = $gallery_height = 'none';
			}
		}
		else{
			$gallery_width = $gallery_height = '150px';
		}

		$gallery_file_types = '';
		if(!empty($field['allowed_file_types'])){
			$gallery_file_types = array_column($field['allowed_file_types'], 'value');
			$gallery_file_types = implode(',', $gallery_file_types); 
		}

		if(!empty($smack_field_value)){
			$smack_field_values = explode(',', $smack_field_value);

			foreach($smack_field_values as $field_value){
				$get_gallery_url = $wpdb->get_var("SELECT guid FROM {$wpdb->prefix}posts WHERE ID = $field_value");
				
				?>
				<script>
					jQuery(document).ready(function($){
						
						var galleryUrl = "<?php echo $get_gallery_url; ?>";
						var galleryId = "<?php echo $field_value; ?>";
						var galleryHeight = "<?php echo $gallery_height; ?>";
						var galleryWidth = "<?php echo $gallery_width; ?>";
						var uploadGalleryId = "<?php echo $upload_gallery_id; ?>";

						var elem = document.createElement("img");
						elem.setAttribute("src", galleryUrl);
						elem.setAttribute("id", 'img'+ galleryId);
						elem.style.paddingLeft = "10px";
						elem.style.height = galleryHeight;
						elem.style.width = galleryWidth;

						var imgdiv = document.createElement("div");
						imgdiv.setAttribute('class','show-gallery');
						imgdiv.append(elem);

						$('#'+uploadGalleryId+' ').append(imgdiv);

						var imgspan = document.createElement("span");
						imgspan.setAttribute('class','delete');
						imgspan.setAttribute('id', galleryId);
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
					var attachmentUrl = <?php echo json_encode($smack_field_values); ?>;
					var galleryHiddenId = "<?php echo $upload_gallery_hidden_id; ?>";
					
					$('#'+galleryHiddenId+' ').val(attachmentIds);
						$('.delete').click(function() {
							attachmentIds = jQuery.grep(attachmentIds, function(value) {
								return value != event.srcElement.id;
							});

							attachmentUrl = jQuery.grep(attachmentUrl, function(value) {
								return value != event.srcElement.id;
							});
							
							$('#'+galleryHiddenId+' ').val(attachmentIds);
							document.getElementById('img'+event.srcElement.id).style.display = "none";
						});
						
				});					
			</script>
		<?php
		
		}else{
			$get_gallery_url = '';
			$smack_field_valuess = [];
			?>
				<script>
					jQuery(document).ready(function($){
						var addGalleryId = "<?php echo $add_gallery_id; ?>";
						$('#'+addGalleryId+' ').show();
					});					
				</script>
			<?php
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

				var attachmentUrl = <?php echo json_encode($smack_field_values); ?>;
				if (attachmentUrl == null){
					var attachmentUrl = [];
				}
				var attachmentIds = <?php echo json_encode($smack_field_values); ?>;
				if (attachmentIds == null){
					var attachmentIds = [];
				}
	
				var allowedFileType = "<?php echo $gallery_file_types; ?>";
				var addGalleryId = "<?php echo $add_gallery_id; ?>";
				var galleryHiddenId = "<?php echo $upload_gallery_hidden_id; ?>";
				var uploadGalleryId = "<?php echo $upload_gallery_id; ?>";
				
				$('#'+addGalleryId+' ').click(function(e) {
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
							type: allowedFileType , post__not_in : attachmentUrl
						},
					});

					custom_uploader.on('select', function() {
					
						var attachments = custom_uploader.state().get('selection').map( 
							function( attachment ) {	
								attachment.toJSON();
								attachmentUrl.push(attachment.attributes.id);
								return attachment;
							}
						);
					
						if(attachmentUrl.length > 0){
							var arr = document.querySelectorAll('li');
							arr.forEach((a) => {
								for(i=0;i<attachmentUrl.length;i++){
									if(a.getAttribute('data-id') == attachmentUrl[i]){
										a.style.display = "none";
									}
								}
							})
						}
				
						for (i = 0; i < attachments.length; ++i) {
				
							var galleryHeight = "<?php echo $gallery_height; ?>";
							var galleryWidth = "<?php echo $gallery_width; ?>";

							var elem = document.createElement("img");
							elem.setAttribute("src", attachments[i].attributes.url);
							elem.setAttribute('id','img'+ attachments[i].attributes.id);
							elem.setAttribute('class','smackImg');
							elem.style.paddingLeft = "10px";

							elem.style.height = galleryHeight;
							elem.style.width = galleryWidth;

							var imgdiv = document.createElement("div");
							imgdiv.setAttribute('class','show-gallery');
							imgdiv.append(elem);
							
							$('#'+uploadGalleryId+' ').append(imgdiv);

							var imgspan = document.createElement("span");
							imgspan.setAttribute('class','delete');
							imgspan.setAttribute('id', attachments[i].attributes.id);
							imgspan.innerHTML = "×";
							imgdiv.append(imgspan);

							attachmentIds.push(attachments[i].attributes.id);
						}
					
						$('#'+galleryHiddenId+' ').val(attachmentIds);
						
						$('.delete').click(function() {
							attachmentIds = jQuery.grep(attachmentIds, function(value) {
								return value != event.srcElement.id;
							});

							attachmentUrl = jQuery.grep(attachmentUrl, function(value) {
								return value != event.srcElement.id;
							});
						
							var arr = document.querySelectorAll('li');
							arr.forEach((a) => {
								if(a.getAttribute('data-id') == event.srcElement.id){
									a.style.display = "block";
								}
							})
				
							$('#'+galleryHiddenId+' ').val(attachmentIds);
							document.getElementById('img'+event.srcElement.id).style.display = "none";
						});
					});
					custom_uploader.open();
				});
			});

		</script>

		<?php if($page_type == "post"){
			?>
			<div class="mb-3">
				<label><b><?php echo $smack_field_label ?></b></label><br>
				<div class="galleryAppend" id="<?php echo $upload_gallery_id ?>"></div>
				<input id="<?php echo $add_gallery_id ?>" class="button" type="button" value="Add Gallery" />
			</div>
		<?php } ?>

		<?php if($page_type == "user" || $page_type == "taxonomy-edit"){?>
			<table class="form-table">
				<tr>
					<th>
						<label><b><?php echo $smack_field_label ?></b></label>
					</th>
					<td>	
					<div class="galleryAppend" id="<?php echo $upload_gallery_id ?>"></div>
						<input id="<?php echo $add_gallery_id ?>" class="button" type="button" value="Add Gallery" />
					</td>
				</tr>
			</table>
		<?php } ?>

		<?php if($page_type == "taxonomy"){?>
			<div class="mb-3">
				<label><b><?php echo $smack_field_label ?></b></label>
				<div class="galleryAppend" id="<?php echo $upload_gallery_id ?>"></div>
				<input id="<?php echo $add_gallery_id ?>" class="button" type="button" value="Add Gallery" />
			</div>
		<?php } ?>
	
		<input type="hidden" id="<?php echo $upload_gallery_hidden_id ?>" name="<?php echo $smack_field_name?>" />
		<?php
		//add_filter( 'wp_get_attachment_gallery_src', array(self::$instance,'my_get_attachment_gallery_src'), 10, 4);
	}

	public static function my_get_attachment_gallery_src($gallery, $attachment_id, $size, $icon){
		if (empty($attachment_id)) return $gallery;
		if (
			(string) intval($attachment_id) != (string) $attachment_id && 
			$attachment_id != ''
		) {
			$gallery[0]= $attachment_id;
		}
		return $gallery;
	}
}