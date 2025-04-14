<?php

/**
 * Tools Engine plugin file. 
 *
 * Copyright (C) 2010-2020, Smackcoders Inc - info@smackcoders.com 
 */

namespace Smackcoders\TOOLSENGINE;

if (! defined('ABSPATH')) {
    die;
}

/**
 * Class ValidateFields
 * @package Smackcoders\TOOLSENGINE
 */
class ValidateFields
{
    protected static $instance = null, $plugin, $helperInst, $groupInst, $formTaxInst;

    /**
     * ValidateFields constructor.
     */
    public function __construct() {}

    /**
     * ValidateFields Instances
     */
    public static function getInstance()
    {
        if (null == self::$instance) {
            self::$instance = new self;
            self::$plugin = Plugin::getInstance();
            self::$groupInst = FieldGroup::getInstance();
            self::$helperInst = UltimateHelper::getInstance();
            self::$formTaxInst = Taxonomy::getInstance();
        }
        return self::$instance;
    }

    public static function validateFieldGroup($field_group = array())
    {
        if (is_array($field_group) && !empty($field_group['_valid'])) {
            return $field_group;
        }
        //Fills in missing values
        $field_group = wp_parse_args($field_group, array(
            'ID'                    => 0,
            'key'                => '',
            'title'                    => '',
            'fields'                => array(),
            'location'                => array(),
            'menu_order'            => 0,
            'position'                => 'normal',
            'style'                    => 'default',
            'label_placement'        => 'top',
            'instruction_placement'    => 'label',
            'hide_on_screen'        => array(),
            'active'                => true,
            'description'            => '',
            'type_rule'             => 'basic',
        ));

        $field_group['ID'] = (int) $field_group['ID'];
        $field_group['menu_order'] = (int) $field_group['menu_order'];
        $field_group['_valid'] = 1;
        return $field_group;
    }

    public static function validateField($field = array())
    {
        if (is_array($field) && !empty($field['_valid'])) {
            return $field;
        }
        //merges two arrays
        $field = wp_parse_args($field, array(
            'ID'                => 0,
            'key'                => isset($_POST['key']) ? sanitize_text_field($_POST['key']) : '',
            'label'                => '',
            'name'                => '',
            'prefix'            => '',
            'type'                => 'text',
            'value'                => null,
            'menu_order'        => 0,
            'instructions'        => '',
            'required'            => false,
            'conditional_logic'    => false,
            'parent'            => 0,
        ));

        $field['ID'] = (int) $field['ID'];
        $field['menu_order'] = (int) $field['menu_order'];

        $field['_name'] = $field['name'];
        $field['_valid'] = 1;
        return $field;
    }

    public static function parseType($v)
	{
		//Checks if a value is a numeric string and converts it to an integer — otherwise, it returns the value unchanged
		if (is_string($v)) {
			$v = trim($v);
			if (is_numeric($v) && strval(intval($v)) === $v) {
				$v = intval($v);  // convert clean numeric string to integer
			}
		}
		return $v;
	}
}
