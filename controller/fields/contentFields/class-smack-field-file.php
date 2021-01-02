<?php

namespace Smackcoders\ULTIMATECF;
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
				.file-wrap {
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

		<!-- <label for="upload_file"><b><?php echo $smack_field_label ?></b></label><br> -->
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

		// echo ' <input id="upload_file_button" class="button" type="button" value="Add File" />';
		// echo' <br />';
		// echo '</label>';
		
		add_action('admin_enqueue_scripts', array(self::$helperInst,'my_admin_scripts'));
		
		$file_dummy_image = WP_PLUGIN_URL . '/wp-ultimate-custom-fields/assets/images/text.png';	
		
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
					$("#file_title").text(fileTitle);
					$("#file_link").attr("href", filePath).text(fileName);
					$("#file_size").text(fileSize);
					$('#upload_file_hidden').val(fileId);
					$(".file-wrap").show();
				});	
			</script>
			<?php
		}
		else{
			?>
			<script>
				jQuery(document).ready(function($){
					$(".file-wrap").hide();
				});					
			</script>
			<?php
		}

		?>
		<script>
			jQuery(document).ready(function($){
				var custom_uploader;
				var allowedFileType = "<?php echo $file_types; ?>";

				$('#upload_file_button').click(function(e) {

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
						
						$("#file_title").text(attachment.title);
						$("#file_link").attr("href", attachment.url).text(attachment.filename);
						$("#file_size").text(attachment.filesizeHumanReadable);
						$('#upload_file_hidden').val(attachment.id);

						$(".file-wrap").show();
					
					});

					//Open the uploader dialog
					custom_uploader.open();
				});

				$('#file-close-button').click(function(e) {
					$(".file-wrap").hide();
					$('#upload_file_hidden').val('');
				});

			});		
	
		</script>
		
		<?php if($page_type == "post"){?>
			<div>
				<label for="upload_file"><b><?php echo $smack_field_label ?></b></label><br>
				<input id="upload_file_button" class="button" type="button" value="Add File" />
			</div>
		<?php } ?>
		
		<?php if($page_type == "user" || $page_type == "taxonomy-edit"){?>
			<table class="form-table">
				<tr>
					<th>
						<label for="upload_file"><b><?php echo $smack_field_label ?></b></label>
					</th>
					<td>
						<input id="upload_file_button" class="button" type="button" value="Add File" />
					</td>
				</tr>
			</table>
		<?php } ?>
		
		<?php if($page_type == "taxonomy"){?>
			<div>
				<label for="upload_file"><b><?php echo $smack_field_label ?></b></label>
				<input id="upload_file_button" class="button" type="button" value="Add File" />
			</div>
		<?php } ?>
		
		<div class="file-wrap">
			<button type="button" class="file-close" aria-label="Close" id="file-close-button" >
				<span aria-hidden="true">&times;</span>
			</button>
			<div class="file-icon">
				<img data-name="icon" src="<?php echo $file_dummy_image; ?>" alt="" title="smackupwork1">
			</div>
			<div class="file-info">
				<p>
					<strong id="file_title">woocommerce-placeholder</strong>
				</p>
				<p>
					<strong>File name:</strong>
					<a id="file_link" href="" target="_blank">woocommerce-placeholder.png</a>
				</p>
				<p>
					<strong>File size:</strong>
					<span id="file_size">553 B</span>
				</p>
			</div>	
		</div>

		<input type="hidden" id="upload_file_hidden" name=<?php echo $smack_field_name?> />
		<?php
	}
}