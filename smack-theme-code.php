<?php
/**
* Tools Engine plugin file. 
*
* Copyright (C) 2010-2020, Smackcoders Inc - info@smackcoders.com 
*/

namespace Smackcoders\TOOLSENGINE;

class SmackThemeCode {
    private static $instance = null;

    public static function getInstance() {
        if ( null == self::$instance ) {
            self::$instance = new self;
        }
        return self::$instance;
    }

    public function smack_theme_code($grp_id, $source = null){
        global $wpdb;
        $field_code = [];
        $rows = "";
        if($source == 'group'){
            $get_function_name = 'get_te_grp_field';
            $the_function_name =  'the_te_grp_field';
        }
        elseif($source == 'repeater'){
            $get_function_name = 'get_te_rep_field';
            $the_function_name =  'the_te_rep_field';
            $rows = ', $rows';
        }
        else{
            $get_function_name = 'get_te_field';
            $the_function_name =  'the_te_field';
        }

        $get_fields = $wpdb->get_results("SELECT * FROM {$wpdb->prefix}posts WHERE post_parent = $grp_id AND post_type = 'smack-field' ORDER BY menu_order ASC ", ARRAY_A);
      
        foreach($get_fields as $get_field){
            $get_content = $get_field['post_content'];
            $get_content_details = unserialize($get_content);

            if($get_content_details['type'] == 'textfield' || $get_content_details['type'] == 'textarea' || $get_content_details['type'] == 'number' || $get_content_details['type'] == 'email' || $get_content_details['type'] == 'url' || $get_content_details['type'] == 'range' 
                || $get_content_details['type'] == 'wysiwyg' || $get_content_details['type'] == 'oEmbed' || $get_content_details['type'] == 'radiobutton' || $get_content_details['type'] == 'buttongroup' || $get_content_details['type'] == 'datepicker' 
                || $get_content_details['type'] == 'datetimepicker' || $get_content_details['type'] == 'timepicker' || $get_content_details['type'] == 'colorpicker'){

                $field_code[$get_field['post_title']] = "<?php \Smackcoders\TOOLSENGINE\TEFunctions::".$the_function_name."( '" . $get_field['post_excerpt'] . "'".$rows."); ?>";
            }

            if($get_content_details['type'] == 'password'){
                $field_code[$get_field['post_title']] = "<?php $" . $get_field['post_excerpt'] . " = \Smackcoders\TOOLSENGINE\TEFunctions::".$get_function_name."( '" . $get_field['post_excerpt'] . "'".$rows." ); ?>";
            }

            if($get_content_details['type'] == 'image'){
                $image_code = '';
                if($get_content_details['return_format'][0]['imageArray']){
                    $image_code .= "<?php $" . $get_field['post_excerpt'] . " = \Smackcoders\TOOLSENGINE\TEFunctions::".$get_function_name."( '" . $get_field['post_excerpt'] . "'".$rows." ); ?>\n";
                    $image_code .= "<?php if ( $".$get_field['post_excerpt']." ) : ?>\n";
                    $image_code .= "    <img src=\"<?php echo esc_url($". $get_field['post_excerpt']. "['url']); ?>\" alt=\"<?php echo esc_attr($". $get_field['post_excerpt']."['alt']); ?>\" />\n";
                    $image_code .= "<?php endif; ?>";
                }
                elseif($get_content_details['return_format'][1]['imageUrl']){
                    $image_code .= "<?php if ( \Smackcoders\TOOLSENGINE\TEFunctions::".$get_function_name."( '".$get_field['post_excerpt']."'".$rows." )) : ?>\n";
                    $image_code .= "    <img src=\"<?php \Smackcoders\TOOLSENGINE\TEFunctions::". $the_function_name."( '". $get_field['post_excerpt'] ."'".$rows."); ?>\" />\n";
                    $image_code .= "<?php endif; ?>";
                }
                else{
                    $image_code .= "<?php $" . $get_field['post_excerpt'] . " = \Smackcoders\TOOLSENGINE\TEFunctions::".$get_function_name. "( '" . $get_field['post_excerpt'] . "'".$rows." ); ?>\n";
                    $image_code .= "<?php $"."size = 'full'; ?>\n";
                    $image_code .= "<?php if ( $".$get_field['post_excerpt']." ) : ?>\n";
                    $image_code .= "    <?php echo wp_get_attachment_image( $". $get_field['post_excerpt']. ", $" ."size ); ?>\n";
                    $image_code .= "<?php endif; ?>";
                }
                $field_code[$get_field['post_title']] = $image_code;
            }

            if($get_content_details['type'] == 'file'){
                $file_code = '';
                if($get_content_details['return_format'][0]['fileArray']){
                    $file_code .= "<?php $" . $get_field['post_excerpt'] . " = \Smackcoders\TOOLSENGINE\TEFunctions::".$get_function_name."( '" . $get_field['post_excerpt'] . "'".$rows." ); ?>\n";
                    $file_code .= "<?php if ( $".$get_field['post_excerpt']." ) : ?>\n";
                    $file_code .= "     <a href=\"<?php echo esc_url($". $get_field['post_excerpt']. "['url']); ?>\"><?php echo esc_html( $".$get_field['post_excerpt']."['filename']); ?></a>\n";
                    $file_code .= "<?php endif; ?>";
                }
                elseif($get_content_details['return_format'][1]['fileUrl']){
                    $file_code .= "<?php if ( \Smackcoders\TOOLSENGINE\TEFunctions::".$get_function_name."( '".$get_field['post_excerpt']."'".$rows." )) : ?>\n";
                    $file_code .= "     <a href=\"<?php \Smackcoders\TOOLSENGINE\TEFunctions::".$the_function_name."( '". $get_field['post_excerpt'] ."'".$rows."); ?>\">Download File</a>\n";
                    $file_code .= "<?php endif; ?>";
                }
                else{   
                    $file_code .= "<?php $" . $get_field['post_excerpt'] . " = \Smackcoders\TOOLSENGINE\TEFunctions::".$get_function_name. "( '" . $get_field['post_excerpt'] . "'".$rows." ); ?>\n";
                    $file_code .= "<?php if ( $".$get_field['post_excerpt']." ) : ?>\n";
                    $file_code .= "     <?php $"."url = wp_get_attachment_url( $". $get_field['post_excerpt']. " ); ?>\n";
                    $file_code .= "     <a href=\"<?php echo esc_url( $"."url ); ?>\">Download File</a>\n";
                    $file_code .= "<?php endif; ?>";
                }
                $field_code[$get_field['post_title']] = $file_code;
            }

            if($get_content_details['type'] == 'select' || $get_content_details['type'] == 'checkbox'){
                $choice_code = '';
                $choice_code .= "<?php $" . $get_field['post_excerpt'] . "_values = \Smackcoders\TOOLSENGINE\TEFunctions::".$get_function_name. "( '" . $get_field['post_excerpt'] . "'".$rows." ); ?>\n";
                $choice_code .= "<?php if ( $".$get_field['post_excerpt']."_values ) : ?>\n";
                $choice_code .= "   <?php foreach ( $".$get_field['post_excerpt']."_values as $". $get_field['post_excerpt']."_value ) : ?>\n";
                $choice_code .= "       <?php echo esc_html( $".$get_field['post_excerpt']."_value ); ?>\n";
                $choice_code .= "   <?php endforeach; ?>\n";
                $choice_code .= "<?php endif; ?>";

                $field_code[$get_field['post_title']] = $choice_code;
            }

            if($get_content_details['type'] == 'truefalse'){
                $truefalse_code = '';
                $truefalse_code .= "<?php if ( \Smackcoders\TOOLSENGINE\TEFunctions::".$get_function_name." ( '" . $get_field['post_excerpt'] . "'".$rows." ); == 1 ) : ?>\n";
                $truefalse_code .= "    <?php // echo 'true'; ?>\n";
                $truefalse_code .= "<?php else : ?>\n";
                $truefalse_code .= "    <?php // echo 'false'; ?>\n"; 
                $truefalse_code .= "<?php endif; ?>";

                $field_code[$get_field['post_title']] = $truefalse_code;
            }

            if($get_content_details['type'] == 'link'){
                $link_code = '';
                $link_code .= "<?php $" . $get_field['post_excerpt'] . " = \Smackcoders\TOOLSENGINE\TEFunctions::".$get_function_name."( '" . $get_field['post_excerpt'] . "'".$rows." ); ?>\n";
                $link_code .= "<?php if ( $".$get_field['post_excerpt']." ) : ?>\n";
                $link_code .= "     <a href=\"<?php echo esc_url($". $get_field['post_excerpt'] ."['url'] ); ?>\" target=\"<?php echo esc_attr( $". $get_field['post_excerpt'] ."['target'] ); ?>\"><?php echo esc_html( ". $get_field['post_excerpt'] ."['title'] ); ?></a>\n";
                $link_code .= "<?php endif; ?>";

                $field_code[$get_field['post_title']] = $link_code;
            }

            if($get_content_details['type'] == 'pagelink'){
                $pagelink_code = '';
                $pagelink_code .= "<?php $" . $get_field['post_excerpt'] . " = \Smackcoders\TOOLSENGINE\TEFunctions::".$get_function_name."( '" . $get_field['post_excerpt'] . "'".$rows." ); ?>\n";
                $pagelink_code .= "<?php if ( $".$get_field['post_excerpt']." ) : ?>\n";
                $pagelink_code .= "     <a href=\"<?php echo esc_url( $". $get_field['post_excerpt'] ."); ?>\"><?php echo esc_html( $". $get_field['post_excerpt'] ." ); ?></a>\n";
                $pagelink_code .= "<?php endif; ?>";

                $field_code[$get_field['post_title']] = $pagelink_code;
            }

            if($get_content_details['type'] == 'user'){
                $user_code = '';
                if($get_content_details['return_format'][0]['userarray']){
                    $user_code .= "<?php $" . $get_field['post_excerpt'] . " = \Smackcoders\TOOLSENGINE\TEFunctions::".$get_function_name."( '" . $get_field['post_excerpt'] . "'".$rows." ); ?>\n";
                    $user_code .= "<?php if ( $".$get_field['post_excerpt']." ) : ?>\n";
                    $user_code .= "     <?php foreach ( $".$get_field['post_excerpt']." as $". $get_field['post_excerpt']."_value ) : ?>\n";
                    $user_code .= "         <a href=\"<?php echo get_author_posts_url( $". $get_field['post_excerpt'] ."_value['ID'] ); ?>\"><?php echo esc_html( $". $get_field['post_excerpt'] ."_value['display_name'] ); ?></a>\n";
                    $user_code .= "     <?php endforeach; ?>\n";
                    $user_code .= "<?php endif; ?>";
                }
                elseif($get_content_details['return_format'][1]['userobject']){
                    $user_code .= "<?php $" . $get_field['post_excerpt'] . " = \Smackcoders\TOOLSENGINE\TEFunctions::".$get_function_name."( '" . $get_field['post_excerpt'] . "'".$rows." ); ?>\n";
                    $user_code .= "<?php if ( $".$get_field['post_excerpt']." ) : ?>\n";
                    $user_code .= "     <?php foreach ( $".$get_field['post_excerpt']." as $". $get_field['post_excerpt']."_value ) : ?>\n";
                    $user_code .= "         <a href=\"<?php echo get_author_posts_url( $". $get_field['post_excerpt'] ."_value->ID ); ?>\"><?php echo esc_html( $". $get_field['post_excerpt'] ."_value->display_name ); ?></a>\n";
                    $user_code .= "     <?php endforeach; ?>\n";
                    $user_code .= "<?php endif; ?>";
                }
                else{
                    $user_code .= "<?php $" . $get_field['post_excerpt'] . " = \Smackcoders\TOOLSENGINE\TEFunctions::".$get_function_name."( '" . $get_field['post_excerpt'] . "'".$rows." ); ?>\n";
                    $user_code .= "<?php if ( $".$get_field['post_excerpt']." ) : ?>\n";
                    $user_code .= "   <?php foreach ( $".$get_field['post_excerpt']." as $"."user_id ) : ?>\n";
                    $user_code .= "         <?php $". "user_data = get_userdata( $"."user_id ); ?>\n";
                    $user_code .= "         <?php if ( $". "user_data ) : ?>\n";
                    $user_code .= "             <a href=\"<?php echo get_author_posts_url( $"."user_id ); ?>\"><?php echo esc_html( $"."user_data->display_name ); ?></a>\n";
                    $user_code .= "         <?php endif; ?>";
                    $user_code .= "    <?php endforeach; ?>\n";
                    $user_code .= "<?php endif; ?>";
                }

                $field_code[$get_field['post_title']] = $user_code;
            }

            if($get_content_details['type'] == 'taxonomy'){
                $taxonomy_code = '';
                if(!empty($get_content_details['taxonomy']['value'])){
                    $taxonomy_type = $get_content_details['taxonomy']['value'];
                }
                else{
                    $taxonomy_type = 'category';
                }

                if($get_content_details['return_value'][0]['termobject']){
                    $taxonomy_code .= "<?php $" . $get_field['post_excerpt'] . " = \Smackcoders\TOOLSENGINE\TEFunctions::".$get_function_name."( '" . $get_field['post_excerpt'] . "'".$rows." ); ?>\n";
                    $taxonomy_code .= "<?php if ( $".$get_field['post_excerpt']." ) : ?>\n";
                    $taxonomy_code .= "   <?php foreach ( $".$get_field['post_excerpt']." as $"."term ) : ?>\n";
                    $taxonomy_code .= "        <a href=\"<?php echo esc_url( get_term_link( $"."term ) ); ?>\"><?php echo esc_html( $". "term->name ); ?></a>\n";
                    $taxonomy_code .= "   <?php endforeach; ?>\n";
                    $taxonomy_code .= "<?php endif; ?>";
                }
                else{
                    $taxonomy_code .= "<?php $" . $get_field['post_excerpt'] . " = \Smackcoders\TOOLSENGINE\TEFunctions::".$get_function_name."( '" . $get_field['post_excerpt'] . "'".$rows." ); ?>\n";
                    $taxonomy_code .= "<?php if ( $".$get_field['post_excerpt']." ) : ?>\n";
                    $taxonomy_code .= "     <?php $"."get_terms_args = array(\n";
                    $taxonomy_code .= "         'taxonomy' => '".$taxonomy_type."',\n";
                    $taxonomy_code .= "         'hide_empty' => 0,\n";
                    $taxonomy_code .= "         'include' => $" . $get_field['post_excerpt'] . ",\n";
                    $taxonomy_code .= "     ); ?>\n";
                    $taxonomy_code .= "     <?php $". "terms = get_terms( $"."get_terms_args ); ?>\n";
                    $taxonomy_code .= "     <?php if ( $"."terms ) : ?>\n";
                    $taxonomy_code .= "         <?php foreach ( $"."terms as $". "term ) : ?>\n";
                    $taxonomy_code .= "             <a href=\"<?php echo esc_url( get_term_link( $"."term ) ); ?>\"><?php echo esc_html( $". "term->name ); ?></a>\n";
                    $taxonomy_code .= "         <?php endforeach; ?>\n";
                    $taxonomy_code .= "     <?php endif; ?>";
                    $taxonomy_code .= "<?php endif; ?>";
                }
                $field_code[$get_field['post_title']] = $taxonomy_code;
            }

            if($get_content_details['type'] == 'gallery'){
                $gallery_code = '';
                if($get_content_details['return_format'][0]['galleryArray']){
                    $gallery_code .= "<?php $" . $get_field['post_excerpt'] . "_images = \Smackcoders\TOOLSENGINE\TEFunctions::".$get_function_name."( '" . $get_field['post_excerpt'] . "'".$rows." ); ?>\n";
                    $gallery_code .= "<?php if ( $".$get_field['post_excerpt']."_images ) : ?>\n";
                    $gallery_code .= "      <?php foreach ( $".$get_field['post_excerpt']."_images as $". $get_field['post_excerpt']."_image ) : ?>\n";
                    $gallery_code .= "          <a href=\"<?php echo esc_url($". $get_field['post_excerpt']. "_image['url']); ?>\">\n";
                    $gallery_code .= "              <img src=\"<?php echo esc_url($". $get_field['post_excerpt']. "_image['url']); ?>\" alt=\"<?php echo esc_attr($". $get_field['post_excerpt']."_image['alt']); ?>\" />\n";
                    $gallery_code .= "          </a>\n";
                    $gallery_code .= "          <p><?php echo esc_html( $".$get_field['post_excerpt']."_image['caption'] ); ?></p>\n";
                    $gallery_code .= "      <?php endforeach; ?>\n";
                    $gallery_code .= "<?php endif; ?>";
                }
                elseif($get_content_details['return_format'][1]['galleryUrl']){
                    $gallery_code .= "<?php $" . $get_field['post_excerpt'] . "_urls = \Smackcoders\TOOLSENGINE\TEFunctions::".$get_function_name."( '" . $get_field['post_excerpt'] . "'".$rows." ); ?>\n";
                    $gallery_code .= "<?php if ( $".$get_field['post_excerpt']."_urls ) : ?>\n";
                    $gallery_code .= "      <?php foreach ( $".$get_field['post_excerpt']."_urls as $". $get_field['post_excerpt']."_url ) : ?>\n";
                    $gallery_code .= "          <img src=\"<?php echo esc_url($". $get_field['post_excerpt']. "_url); ?>\" />\n";
                    $gallery_code .= "      <?php endforeach; ?>\n";
                    $gallery_code .= "<?php endif; ?>";
                }
                else{
                    $gallery_code .= "<?php $" . $get_field['post_excerpt'] . "_ids = \Smackcoders\TOOLSENGINE\TEFunctions::".$get_function_name."( '" . $get_field['post_excerpt'] . "'".$rows." ); ?>\n";
                    $gallery_code .= "<?php $"."size = 'thumbnail'; ?>\n";
                    $gallery_code .= "<?php if ( $".$get_field['post_excerpt']."_ids ) : ?>\n";
                    $gallery_code .= "      <?php foreach ( $".$get_field['post_excerpt']."_ids as $". $get_field['post_excerpt']."_id ) : ?>\n";
                    $gallery_code .= "          <?php echo wp_get_attachment_image( $". $get_field['post_excerpt']. "_id, $" ."size ); ?>\n";
                    $gallery_code .= "      <?php endforeach; ?>\n";
                    $gallery_code .= "<?php endif; ?>";
                }
                $field_code[$get_field['post_title']] = $gallery_code;
            }

            if($get_content_details['type'] == 'postobject' || $get_content_details['type'] == 'relationship'){
                $postobject_code = '';
                if($get_content_details['return_format'][0]['postobject']){
                    $postobject_code .= "<?php $" . $get_field['post_excerpt'] . " = \Smackcoders\TOOLSENGINE\TEFunctions::".$get_function_name."( '" . $get_field['post_excerpt'] . "'".$rows." ); ?>\n";
                    $postobject_code .= "<?php if ( $".$get_field['post_excerpt']." ) : ?>\n";
                    $postobject_code .= "   <?php foreach ( $".$get_field['post_excerpt']." as $"."post ) : ?>\n";
                    $postobject_code .= "       <?php setup_postdata ( $". "post ); ?>\n";
                    $postobject_code .= "       <a href=\"<?php the_permalink(); ?>\"><?php the_title(); ?></a>\n";
                    $postobject_code .= "   <?php endforeach; ?>\n";
                    $postobject_code .= "   <?php wp_reset_postdata(); ?>";
                    $postobject_code .= "<?php endif; ?>";
                }
                else{
                    $postobject_code .= "<?php $" . $get_field['post_excerpt'] . " = \Smackcoders\TOOLSENGINE\TEFunctions::".$get_function_name."( '" . $get_field['post_excerpt'] . "'".$rows." ); ?>\n";
                    $postobject_code .= "<?php if ( $".$get_field['post_excerpt']." ) : ?>\n";
                    $postobject_code .= "   <?php foreach ( $".$get_field['post_excerpt']." as $"."post_ids ) : ?>\n";
                    $postobject_code .= "       <a href=\"<?php echo get_permalink($"."post_ids); ?>\"><?php get_the_title($"."post_ids); ?></a>\n";
                    $postobject_code .= "   <?php endforeach; ?>\n";
                    $postobject_code .= "<?php endif; ?>";
                }
                $field_code[$get_field['post_title']] = $postobject_code;
            }

            if($get_content_details['type'] == 'group'){
                $group_code = '';
                $group_code .= "<?php if ( \Smackcoders\TOOLSENGINE\TEFunctions::check_rows('".$get_field['post_name']."') ) : ?>\n";

                $final_result = self::$instance->smack_theme_code($get_field['ID'], 'group');
                foreach($final_result as $final_value){
                    $group_code .=  "  ".$final_value."\n";
                }
            
                $group_code .= "<?php else : ?>\n";
                $group_code .= "<?php // no rows found ?>\n";
                $group_code .= "<?php endif; ?>";
                $field_code[$get_field['post_title']] = $group_code;
            }

            if($get_content_details['type'] == 'repeater'){
                $repeater_code = '';
                $repeater_code .= "<?php if ( \Smackcoders\TOOLSENGINE\TEFunctions::check_rows('".$get_field['post_name']."') ) : ?>\n";
                $repeater_code .= "     <?php $"."rows = 0 ?>\n";
                $repeater_code .= "     <?php while ($"."rows < \Smackcoders\TOOLSENGINE\TEFunctions::get_rep_rows('".$get_field['post_name']."')){ ?>\n";
                
                $final_result = self::$instance->smack_theme_code($get_field['ID'], 'repeater', 0);
                foreach($final_result as $final_value){
                    $repeater_code .=  "      ".$final_value."\n";
                }

                $repeater_code .= "     <?php $"."rows++ ?>\n";
                $repeater_code .= "     <?php } ?>\n";
                $repeater_code .= "<?php else : ?>\n";
                $repeater_code .= "     <?php // no rows found ?>\n";
                $repeater_code .= "<?php endif; ?>";
                $field_code[$get_field['post_title']] = $repeater_code;
            }
        }
        return $field_code;
    }
}