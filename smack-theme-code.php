<?php

namespace Smackcoders\ULTIMATECF;

class SmackThemeCode {
    private static $instance = null;

    public static function getInstance() {
        if ( null == self::$instance ) {
            self::$instance = new self;
        }
        return self::$instance;
    }

    public function smack_theme_code($grp_id){
        global $wpdb;
        $field_code = [];
        $get_fields = $wpdb->get_results("SELECT * FROM {$wpdb->prefix}posts WHERE post_parent = $grp_id AND post_type = 'smack-field' ORDER BY menu_order ASC ", ARRAY_A);
      
        foreach($get_fields as $get_field){
            $get_content = $get_field['post_content'];
            $get_content_details = unserialize($get_content);

            if($get_content_details['type'] == 'textfield' || $get_content_details['type'] == 'textarea' || $get_content_details['type'] == 'number' || $get_content_details['type'] == 'email' || $get_content_details['type'] == 'url' || $get_content_details['type'] == 'range'){
                $field_code[$get_field['post_title']] = "<?php \Smackcoders\ULTIMATECF\SmackThemeFunctions::the_ucf_field" . "( '" . $get_field['post_excerpt'] . "' ); ?>";
            }

            if($get_content_details['type'] == 'password'){
                $field_code[$get_field['post_title']] = "<?php $" . $get_field['post_excerpt'] . " = \Smackcoders\ULTIMATECF\SmackThemeFunctions::get_ucf_field" . "( '" . $get_field['post_excerpt'] . "' ); ?>";
            }

            if($get_content_details['type'] == 'image'){
                if($get_content_details['return_format'][0]['imageId']){
                    $image_code .= "<?php $" . $get_field['post_excerpt'] . " = \Smackcoders\ULTIMATECF\SmackThemeFunctions::get_ucf_field" . "( '" . $get_field['post_excerpt'] . "' ); ?>\n";
                    $image_code .= "<?php $"."size = 'full'; ?>\n";
                    $image_code .= "<?php if ( $".$get_field['post_excerpt']." ) : ?>\n";
                    $image_code .= " <?php echo wp_get_attachment_image( $". $get_field['post_excerpt']. ", $" ."size ); ?>\n";
                    $image_code .= "<?php endif; ?>";
                }
                elseif($get_content_details['return_format'][1]['imageUrl']){
                    $image_code .= "<?php if ( \Smackcoders\ULTIMATECF\SmackThemeFunctions::get_ucf_field( '".$get_field['post_excerpt']."' )) : ?>\n";
                    $image_code .= " <img src=\"<?php \Smackcoders\ULTIMATECF\SmackThemeFunctions::the_ucf_field( '". $get_field['post_excerpt'] ."'); ?>\" />\n";
                    $image_code .= "<?php endif; ?>";
                }
                else{
                    $image_code .= "<?php $" . $get_field['post_excerpt'] . " = \Smackcoders\ULTIMATECF\SmackThemeFunctions::get_ucf_field" . "( '" . $get_field['post_excerpt'] . "' ); ?>\n";
                    $image_code .= "<?php if ( $".$get_field['post_excerpt']." ) : ?>\n";
                    $image_code .= " <img src=\"<?php echo esc_url(". $get_field['post_excerpt']. "['url']); ?>\" alt=\"<?php echo esc_attr(". $get_field['post_excerpt']."['alt']); ?>\" />\n";
                    $image_code .= "<?php endif; ?>";
                }
                $field_code[$get_field['post_title']] = $image_code;
            }

            if($get_content_details['type'] == 'file'){
                if($get_content_details['return_format'][0]['fileId']){
                    $file_code .= "<?php $" . $get_field['post_excerpt'] . " = \Smackcoders\ULTIMATECF\SmackThemeFunctions::get_ucf_field" . "( '" . $get_field['post_excerpt'] . "' ); ?>\n";
                    $file_code .= "<?php if ( $".$get_field['post_excerpt']." ) : ?>\n";
                    $file_code .= " <?php $"."url = wp_get_attachment_url( $". $get_field['post_excerpt']. " ); ?>\n";
                    $file_code .= " <a href=\"<?php echo esc_url( $"."url ); ?>\">Download File</a>\n";
                    $file_code .= "<?php endif; ?>";
                }
                elseif($get_content_details['return_format'][1]['fileUrl']){
                    $file_code .= "<?php if ( \Smackcoders\ULTIMATECF\SmackThemeFunctions::get_ucf_field( '".$get_field['post_excerpt']."' )) : ?>\n";
                    $file_code .= " <a href=\"<?php \Smackcoders\ULTIMATECF\SmackThemeFunctions::the_ucf_field( '". $get_field['post_excerpt'] ."'); ?>\">Download File</a>\n";
                    $file_code .= "<?php endif; ?>";
                }
                else{
                    $file_code .= "<?php $" . $get_field['post_excerpt'] . " = \Smackcoders\ULTIMATECF\SmackThemeFunctions::get_ucf_field" . "( '" . $get_field['post_excerpt'] . "' ); ?>\n";
                    $file_code .= "<?php if ( $".$get_field['post_excerpt']." ) : ?>\n";
                    $file_code .= " <a href=\"<?php echo esc_url(". $get_field['post_excerpt']. "['url']); ?>\"><?php echo esc_html( ".$get_field['post_excerpt']."['filename']); ?></a>\n";
                    $file_code .= "<?php endif; ?>";
                }
                $field_code[$get_field['post_title']] = $file_code;
            }
        }
        return $field_code;
    }
}