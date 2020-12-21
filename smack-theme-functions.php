<?php

namespace Smackcoders\ULTIMATECF;

class SmackThemeFunctions {
    private static $instance = null;

    public static function getInstance() {
        if ( null == self::$instance ) {
            self::$instance = new self;
        }
        return self::$instance;
    }

    public static function get_ucf_field($fieldname, $post_id = null){

        if(empty($post_id)){
            global $post;
            $post_id = $post->ID;
        }

        $result = self::$instance->returnFieldValues($post_id, $fieldname, 'array');
        return $result;
    }

    public static function the_ucf_field($fieldname, $post_id = null){

        if(empty($post_id)){
            global $post;
            $post_id = $post->ID;
        }

        $result = self::$instance->returnFieldValues($post_id, $fieldname, 'string');
        if(is_array($result)){
            $result = implode(', ', $result);
        }
        echo $result;
    }

    public static function get_ucf_fields($post_id = null){
        if(empty($post_id)){
            global $post;
            $post_id = $post->ID;
        }

        global $wpdb;
        $get_all_ucf_metakeys = $wpdb->get_results("SELECT meta_key, meta_value FROM {$wpdb->prefix}postmeta WHERE meta_key LIKE '%wp-smack-%' AND post_id = $post_id ", ARRAY_A);
       
        if(empty($get_all_ucf_metakeys)){
            return;
        }

        $get_all_values = [];
        foreach($get_all_ucf_metakeys as $all_ucf_values){
            $get_ucf_metakey = explode('wp-smack-', $all_ucf_values['meta_key']);
            $get_ucf_metavalue = self::$instance->returnFieldValues($post_id, $get_ucf_metakey[1], 'array');
            $get_all_values[$get_ucf_metakey[1]] = $get_ucf_metavalue;
        } 
        return $get_all_values;
    }

    public function returnFieldValues($post_id, $field, $return_type){
        global $wpdb;
        $get_value = get_post_meta($post_id, 'wp-smack-'.$field, true);

        if(empty($get_value)){
            return;
        }

        $get_postcontent = $wpdb->get_var("SELECT post_content FROM {$wpdb->prefix}posts WHERE post_type = 'smack-field' AND post_excerpt = '$field' ");
        $get_content = unserialize($get_postcontent);
        $get_type = $get_content['type'];

        if($get_type == 'image'){
            if(!empty($get_content['return_format'])){
                if($get_content['return_format'][0]['imageArray']){
                    $image_arr['url'] = $wpdb->get_var("SELECT guid FROM {$wpdb->prefix}posts WHERE ID = $get_value AND post_type = 'attachment' ");
                    $image_arr['alt'] = get_post_meta($get_value, '_wp_attachment_image_alt', true);
                    $image_arr['id'] = $get_value;
                    $get_value = $image_arr;
                }
                elseif($get_content['return_format'][1]['imageUrl']){
                    $get_value = $wpdb->get_var("SELECT guid FROM {$wpdb->prefix}posts WHERE ID = $get_value AND post_type = 'attachment' ");
                }
            }
        }
        elseif($get_type == 'file'){
            if(!empty($get_content['return_format'])){
                if($get_content['return_format'][0]['fileArray']){
                    $file_arr['url'] = $wpdb->get_var("SELECT guid FROM {$wpdb->prefix}posts WHERE ID = $get_value AND post_type = 'attachment' ");
                    $file_arr['filename'] = $wpdb->get_var("SELECT post_title FROM {$wpdb->prefix}posts WHERE ID = $get_value AND post_type = 'attachment' ");
                    $file_arr['id'] = $get_value;
                    $get_value = $file_arr;
                }
                elseif($get_content['return_format'][1]['fileUrl']){
                    $get_value = $wpdb->get_var("SELECT guid FROM {$wpdb->prefix}posts WHERE ID = $get_value AND post_type = 'attachment' ");
                }
            }
        }
        elseif($get_type == 'datepicker' || $get_type == 'datetimepicker' || $get_type == 'timepicker'){
            if(!empty($get_content['return_format'])){
                $date_timestamp = strtotime($get_value);
                $get_value = date($get_content['return_format'], $date_timestamp);
            }
        }
        elseif($get_type == 'user'){
            if(!empty($get_content['return_format'])){
                if($get_content['return_format'][0]['userarray']){
                    $temp = 0;
                    foreach($get_value as $user_id){
                        $user_details = $wpdb->get_results("SELECT * FROM {$wpdb->prefix}users WHERE ID = $user_id",ARRAY_A);
            
                        $user_arr[$temp]['user_login'] = $user_details[0]['user_login'];
                        $user_arr[$temp]['user_nicename'] = $user_details[0]['user_nicename'];
                        $user_arr[$temp]['user_email'] = $user_details[0]['user_email'];
                        $user_arr[$temp]['display_name'] = $user_details[0]['display_name'];
                        $user_arr[$temp]['id'] = $user_details[0]['ID'];
                        $temp++;
                    }
                    $get_value = $user_arr;
                }
                elseif($get_content['return_format'][2]['userid']){
                    if($return_type == 'string'){
                        $get_value = implode(', ', $get_value);
                    }
                }
            }
        }
        elseif($get_type == 'link'){
            if(!empty($get_content['return_value'])){
                if($get_content['return_value'][0]['linkarray']){
                    $link_arr['url'] = $get_value[0]['url'];
                    $link_arr['title'] = $get_value[1]['title'];
                    $link_arr['target'] = $get_value[2]['target'];
                    $get_value = $link_arr;
                }
                elseif($get_content['return_value'][1]['linkurl']){
                    $get_value = $get_value[0]['url'];
                }
            }
        }
        else{
            if(is_array($get_value)){
                if($return_type == 'string'){
                    $get_value = implode(', ', $get_value);
                }
            }
        }  
        return $get_value;
    }
}

SmackThemeFunctions::getInstance();