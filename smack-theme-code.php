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
        $get_fields = $wpdb->get_results("SELECT * FROM {$wpdb->prefix}posts WHERE post_parent = $grp_id ", ARRAY_A);
      
        foreach($get_fields as $get_field){
            $get_content = $get_field['post_content'];
            $get_content_details = unserialize($get_content);

            if($get_content_details['type'] == 'textfield' || $get_content_details['type'] == 'textarea' || $get_content_details['type'] == 'number' || $get_content_details['type'] == 'email' || $get_content_details['type'] == 'url' || $get_content_details['type'] == 'range'){
                $field_code[$get_field['post_title']] = "<?php \Smackcoders\ULTIMATECF\SmackThemeFunctions::the_ucf_field" . "( '" . $get_field['post_excerpt'] . "' ); ?>";
            }

            if($get_content_details['type'] == 'password'){
                $field_code[$get_field['post_title']] = "<?php $" . $get_field['post_excerpt'] . " = \Smackcoders\ULTIMATECF\SmackThemeFunctions::get_ucf_field" . "( '" . $get_field['post_excerpt'] . "' ); ?>";
            }
        }
        return $field_code;
    }
}