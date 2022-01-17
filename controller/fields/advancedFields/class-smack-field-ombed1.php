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

class SmackFieldEmbed1
{
	protected static $instance = null;

	public function __construct()
	{
		add_action('wp_ajax_smack_get_oembed_link',array($this,'smack_get_oembed_link'));	
	}

	public static function getInstance() {
		if ( null == self::$instance ) {
			self::$instance = new self;
		}
		return self::$instance;
	}

	public function render_embed_field($field, $smack_field_name, $smack_field_label, $smack_field_value, $smack_field_instructions, $page_type){
	
		$oembed_width = isset($field['embed_size'][0]['width']) ? $field['embed_size'][0]['width'] : 640;
		$oembed_height = isset($field['embed_size'][0]['height']) ? $field['embed_size'][0]['height'] : 320;
		//echo '<input type="url"  id="smack_oembed_field" name="smack_oembed_field" value="'.get_post_meta( get_the_ID(), 'smack_oembed_field', true ).'"/>';
		
		$oembed_append_id = 'embedAppend' . $field['field_index'];
		$embed_div_id = 'embedDiv' . $field['field_index'];
		
		?>
			<label for="oembed"><?php echo esc_html($smack_field_label) ?></label>
			
		<?php
			if(!empty($smack_field_instructions)){
			?>
				<p style="color:gray;"><?php echo esc_html($smack_field_instructions) ?></p>
			<?php
			}
		?>

		<div class="form-group mb-3">
			<input class="form-control" type="text" id="oembed_input" placeholder="Enter Url.." name="<?php echo esc_attr($smack_field_name)?>" value="<?php echo esc_attr($smack_field_value)?>"/>
				
			<div id="<?php echo esc_attr($embed_div_id) ?>" class="border" style="text-align:center; height:100px; line-height:120px;">
				<svg width="3em" height="3em" viewBox="0 0 16 16" class="bi bi-card-image" fill="currentColor" xmlns="https://www.w3.org/2000/svg">
				<path fill-rule="evenodd" d="M14.5 3h-13a.5.5 0 0 0-.5.5v9c0 .013 0 .027.002.04V12l2.646-2.354a.5.5 0 0 1 .63-.062l2.66 1.773 3.71-3.71a.5.5 0 0 1 .577-.094L15 9.499V3.5a.5.5 0 0 0-.5-.5zm-13-1A1.5 1.5 0 0 0 0 3.5v9A1.5 1.5 0 0 0 1.5 14h13a1.5 1.5 0 0 0 1.5-1.5v-9A1.5 1.5 0 0 0 14.5 2h-13zm4.502 3.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z"/>
				</svg>
			</div>

			<?php 
			if( $smack_field_value ) {
				?>
					<script>
						jQuery(document).ready(function($){
							var embedDiv = "<?php echo esc_attr($embed_div_id); ?>";
							$('#'+embedDiv+' ').hide();
						});					
					</script>
				<?php
		
				echo self::$instance->wp_oembed_get($smack_field_value, $oembed_width, $oembed_height);
			}else{ 
				?>
					<script>
						jQuery(document).ready(function($){
							var embedDiv = "<?php echo esc_attr($embed_div_id); ?>";
							$('#'+embedDiv+' ').show();
						});					
					</script>
				<?php
			}
			?>
		</div>

		<div id="<?php echo esc_attr($oembed_append_id) ?>"></div>

		<script>
			jQuery(document).ready(function($){
				$("#oembed_input").change(function(){
					var embedUrl = $("#oembed_input").val();
					var embedWidth = "<?php echo $oembed_width; ?>";
					var embedHeight = "<?php echo $oembed_height; ?>";
					var embedAppend = "<?php echo $oembed_append_id; ?>";
					var embedDiv = "<?php echo $embed_div_id; ?>";

					$.ajax({
						type: "POST",
						url: ajaxurl,

						data: {"action":"smack_get_oembed_link",
							"embedUrl": embedUrl,
							"embedWidth": embedWidth,
							"embedHeight": embedHeight
						},
						
						success: function(data){
							var embedLink = JSON.parse(data);

							if(embedLink.embedLink){
								$('#'+embedDiv+' ').hide();
								$('#'+embedAppend+' ').append(embedLink.embedLink);
							}
							else{
								$('#'+embedAppend+' ').hide();
								$('#'+embedDiv+' ').show();
							}	
						}
					});
				});
			});
		</script>
		
		<?php
	}

	public static function wp_oembed_get( $url = '', $width = 0, $height = 0 ) {	
		$embed = '';
		$res = array(
			'width'		=> $width,
			'height'	=> $height
		);
		
		// get emebed
		$embed = @wp_oembed_get( $url, $res );
		
		// try shortcode
		if( !$embed ) {
			global $wp_embed;
			$embed = $wp_embed->shortcode($res, $url);
		}
		
		return $embed;
	}

	public function smack_get_oembed_link(){
		check_ajax_referer('smack-tools-engine-key', 'securekey');
		$get_embed_url = esc_url($_POST['embedUrl']);
		$embed_width = intval($_POST['embedWidth']);
		$embed_height = intval($_POST['embedHeight']);
		$embed_link = self::$instance->wp_oembed_get($get_embed_url, $embed_width, $embed_height);
		$response['embedLink'] = $embed_link;

		echo wp_json_encode($response);
		wp_die();		
	}
}