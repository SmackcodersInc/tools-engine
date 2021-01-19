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

class SmackFieldFile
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

	public function render_file_field($field, $smack_field_name, $smack_field_label, $smack_field_value, $smack_field_instructions, $page_type){
		// $file_wrap_css = '.file-wrap' . $field['key'];
		// $file_wrap_id = 'file-wrap' . $field['key'];
		// $add_file_id = 'add_file_button' . $field['key'];
		// $upload_file_hidden_id = 'upload_file_hidden' . $field['key'];
		// $file_title_id = 'file_title' . $field['key'];
		// $file_link_id = 'file_link' . $field['key'];
		// $file_size_id = 'file_size' . $field['key'];
		// $file_close_id = 'file_close' . $field['key'];

		$file_wrap_css = '.file-wrap' . $field['field_index'];
		$file_wrap_id = 'file-wrap' . $field['field_index'];
		$add_file_id = 'add_file_button' . $field['field_index'];
		$upload_file_hidden_id = 'upload_file_hidden' . $field['field_index'];
		$file_title_id = 'file_title' . $field['field_index'];
		$file_link_id = 'file_link' . $field['field_index'];
		$file_size_id = 'file_size' . $field['field_index'];
		$file_close_id = 'file_close' . $field['field_index'];

		?>

		<head>
			<style>
				.file-info {
					padding: 10px;
					margin-left: 69px;
				}
				.file-icon {
					position: absolute;
					top: 0;
					left: 0;
					bottom: 0;
					padding: 10px;
					background: #F1F1F1;
					border-right: #d5d9dd solid 1px;
				}
				.file-info p {
					margin: 0 0 2px;
					font-size: 13px;
					line-height: 1.4em;
					word-break: break-all;
				}
				<?php echo $file_wrap_css;?> {
					position: relative;
					margin: 0;
					padding: 15px 12px;
					border-top: #EEEEEE solid 1px;
				}
				.file-close {
					float: right;
				}
			</style>
		</head>

		<?php

		$file_types = '';
		if(!empty($field['allowed_file_types'])){
			$file_types = array_column($field['allowed_file_types'], 'value');
			$file_types = implode(',', $file_types); 
		}

		if(!empty($smack_field_instructions)){
			?>
				<p style="color:gray;"><?php echo $smack_field_instructions ?></p>
			<?php
		}

		add_action('admin_enqueue_scripts', array(self::$helperInst,'my_admin_scripts'));
		
		$file_dummy_image = WP_PLUGIN_URL . '/tools-engine/assets/images/text.png';	
		
		if(!empty($smack_field_value)){
			global $wpdb;
			$get_file_guid = $wpdb->get_var("SELECT guid FROM {$wpdb->prefix}posts WHERE ID = $smack_field_value");
			$get_file_title = $wpdb->get_var("SELECT post_title FROM {$wpdb->prefix}posts WHERE ID = $smack_field_value");
			$get_file_name = basename($get_file_guid);
			$get_file_path = wp_get_original_image_path($smack_field_value);
			$get_file_size = filesize($get_file_path);
			$get_filesize_kb = round($get_file_size / 1024) . ' KB';
		
			?>
			<script>
				jQuery(document).ready(function($){
					var filePath = "<?php echo $get_file_path; ?>";
					var fileTitle = "<?php echo $get_file_title; ?>";
					var fileName = "<?php echo $get_file_name;?>";
					var fileSize = "<?php echo $get_filesize_kb; ?>";
					var fileId = "<?php echo $smack_field_value; ?>";
					var fileWrapId = "<?php echo $file_wrap_id; ?>";
					var uploadFileHiddenId = "<?php echo $upload_file_hidden_id; ?>";
					var fileTitleId = "<?php echo $file_title_id; ?>";
					var fileLinkId = "<?php echo $file_link_id; ?>";
					var fileSizeId = "<?php echo $file_size_id; ?>";
					var addFileId = "<?php echo $add_file_id; ?>";
	
					$('#'+fileTitleId+' ').text(fileTitle);
					$('#'+fileLinkId+' ').attr("href", filePath).text(fileName);
					$('#'+fileSizeId+' ').text(fileSize);

					$('#'+uploadFileHiddenId+' ').val(fileId);
					$('#'+addFileId+' ').hide();
					$('.'+fileWrapId+' ').show();

				});	
			</script>
			<?php
		}
		else{
			?>
			<script>
				jQuery(document).ready(function($){
					var fileWrapId = "<?php echo $file_wrap_id; ?>";
					var addFileId = "<?php echo $add_file_id; ?>";
					$('.'+fileWrapId+' ').hide();
					$('#'+addFileId+' ').show();
				});					
			</script>
			<?php
		}

		?>
		<script>
			jQuery(document).ready(function($){
				var custom_uploader;
				var allowedFileType = "<?php echo $file_types; ?>";
				var addFileId = "<?php echo $add_file_id; ?>";
				var fileWrapId = "<?php echo $file_wrap_id; ?>";
				var uploadFileHiddenId = "<?php echo $upload_file_hidden_id; ?>";
				var fileTitleId = "<?php echo $file_title_id; ?>";
				var fileLinkId = "<?php echo $file_link_id; ?>";
				var fileSizeId = "<?php echo $file_size_id; ?>";
				var fileCloseId = "<?php echo $file_close_id; ?>";

				$('#'+addFileId+' ').click(function(e) {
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
						console.log(custom_uploader.state().get('selection').toJSON());
						attachment = custom_uploader.state().get('selection').first().toJSON();
						
						$('#'+fileTitleId+' ').text(attachment.title);
						$('#'+fileLinkId+' ').attr("href", attachment.url).text(attachment.filename);
						$('#'+fileSizeId+' ').text(attachment.filesizeHumanReadable);

						$('#'+uploadFileHiddenId+' ').val(attachment.id);
						$('#'+addFileId+' ').hide();
						$('.'+fileWrapId+' ').show();

					});

					//Open the uploader dialog
					custom_uploader.open();
				});

				$('#'+fileCloseId+' ').click(function(e) {
					$('.'+fileWrapId+' ').hide();
					$('#'+addFileId+' ').show();
					$('#'+uploadFileHiddenId+' ').val('');
				});
			});		
	
		</script>
		
		<?php if($page_type == "post"){?>
			<div class="mb-3">
				<label for="upload_file"><b><?php echo $smack_field_label ?></b></label><br>
				<input id="<?php echo $add_file_id ?>" class="button" type="button" value="Add File" />
			</div>
		<?php } ?>
		
		<?php if($page_type == "user" || $page_type == "taxonomy-edit"){?>
			<table class="form-table">
				<tr>
					<th>
						<label for="upload_file"><b><?php echo $smack_field_label ?></b></label>
					</th>
					<td>
						<input id="<?php echo $add_file_id ?>" class="button" type="button" value="Add File" />
					</td>
				</tr>
			</table>
		<?php } ?>
		
		<?php if($page_type == "taxonomy"){?>
			<div class="mb-3">
				<label for="upload_file"><b><?php echo $smack_field_label ?></b></label>
				<input id="<?php echo $add_file_id ?>" class="button" type="button" value="Add File" />
			</div>
		<?php } ?>
		
		<div class="<?php echo $file_wrap_id ?>">
			<button type="button" class="file-close" aria-label="Close" id="<?php echo $file_close_id ?>" >
				<span aria-hidden="true">&times;</span>
			</button>
			<div class="file-icon">
				<img data-name="icon" src="<?php echo $file_dummy_image; ?>" alt="" title="smackupwork1">
			</div>
			<div class="file-info">
				<p><strong id="<?php echo $file_title_id ?>">woocommerce-placeholder</strong></p>
				<p><strong>File name:</strong>
					<a id="<?php echo $file_link_id ?>" href="" target="_blank">woocommerce-placeholder.png</a>
				</p>
				<p><strong>File size:</strong>
					<span id="<?php echo $file_size_id ?>">553 B</span>
				</p>
			</div>	
		</div>

		<input type="hidden" id="<?php echo $upload_file_hidden_id ?>" name=<?php echo $smack_field_name?> />
		<?php
	}
}