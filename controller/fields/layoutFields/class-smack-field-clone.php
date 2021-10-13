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
class SmackFieldClone
{
	protected static $instance = null;
	protected static $smackHelperInst = null;

    public function __construct()
	{
		add_action('wp_ajax_smack_clone_field',array($this,'smack_clone_field'));	
	}
	public static function getInstance() {
		if ( null == self::$instance ) {
			self::$instance = new self;
			self::$smackHelperInst = SmackFieldHelper::getInstance();
		}
		return self::$instance;
	}

    public function smack_clone_field(){
        global $wpdb;
        
        $i =0;
        $field_array =array();
        $result = array();
        $check_for_group = $wpdb->get_results("SELECT post_title,id FROM {$wpdb->prefix}posts WHERE post_type = 'tools-engine'", ARRAY_A);
        foreach($check_for_group  as $field){
            
            $field_group = $field['post_title'];
            $id = $field['id'];
            if($field_group != 'Auto Draft')
            {
                $value = array();
                $value[] = $field_group;
                $value[] ='All fields from '.$field_group.' field group';
                $check_for_field = $wpdb->get_results("SELECT post_title,post_content, id FROM {$wpdb->prefix}posts WHERE post_parent = $id", ARRAY_A);
                foreach($check_for_field as $fields){
                    $post_content = unserialize($fields['post_content']);
                    $value[] = $fields['post_title'].' '.'('.$post_content['type'].')';
                }
            }
            $i++;
            $field_array[] =$value;
           
        }
        foreach($field_array as $field_value){
            foreach($field_value as $val){
                if($val != ''){
                    $values['label']= $val;
                    $values['value']= $val;
                    $result[] = $values;
                }
                
            }  
        }
		echo wp_json_encode($result);
		wp_die();		
	}

    public static function render_clone_field($field, $smack_field_name, $smack_field_label, $smack_field_value, $smack_field_instruction, $smack_field_prepend, $smack_field_append, $page_type, $source){
        
    }
}