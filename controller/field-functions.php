<?php

namespace Smackcoders\ULTIMATECF;

if ( ! defined( 'ABSPATH' ) ) {
	die;
}

/**
 * Class UltimateField
 * @package Smackcoders\ULTIMATECF
 */
class UltimateFields
{
	protected static $instance = null,$plugin,$helperInst,$groupInst;

	/**
	 * UltimateField constructor.
	 */
	public function __construct()
	{

	}

	/**
	 * UltimateField Instances
	 */
	public static function getInstance() {
		if ( null == self::$instance ) {
			self::$instance = new self;
			self::$plugin = Plugin::getInstance();
			self::$groupInst = FieldGroup::getInstance();
			self::$helperInst = UltimateHelper::getInstance();
		}
		return self::$instance;
	}

	public static function updateField( $field, $specific = array() ) {

		$field = self::$instance->validateField( $field );
		$field = wp_unslash( $field );        
		$field = self::$groupInst->parseType( $field );

		if( $field['conditional_logic'] ) {

			$field['conditional_logic'] = array_filter( $field['conditional_logic'] );
			$field['conditional_logic'] = array_values( $field['conditional_logic'] );
			$field['conditional_logic'] = array_map( 'array_filter', $field['conditional_logic'] );
			$field['conditional_logic'] = array_map( 'array_values', $field['conditional_logic'] );

		}

		if( $field['parent'] && !is_numeric($field['parent']) ) {
			$parent = self::$instance->getFieldPost( $field['parent'] );
			$field['parent'] = $parent ? $parent->ID : 0;
		}

		$_field = $field;
		self::$groupInst->extractVars( $_field, array( 'ID', 'key', 'label', 'name', 'prefix', 'value', 'menu_order', 'id', 'class', 'parent', '_name', '_prepare', '_valid' ) );

		$save = array(
			'ID'			=> $field['ID'],
			'post_status'	=> 'publish',
			'post_type'		=> 'ultimate-sm-field',
			'post_title'	=> $field['label'],
			'post_name'		=> $field['key'],
			'post_excerpt'	=> $field['name'],
			'post_content'	=> maybe_serialize( $_field ),
			'post_parent'	=> $field['parent'],
			'menu_order'	=> $field['menu_order'],
		);

		if( $specific ) {
			$specific[] = 'ID';
			$save = self::$helperInst->getSubArray( $save, $specific );
		}

		remove_filter( 'content_save_pre', 'wp_targeted_link_rel' );

		$save = wp_slash( $save );

		if( $field['ID'] ) {
			wp_update_post( $save );
		} else	{
			$field['ID'] = wp_insert_post( $save );
		}        

		return $field;
	}

	public static function validateField( $field = array() ) {

		if( is_array($field) && !empty($field['_valid']) ) {
			return $field;
		}

		$field = wp_parse_args($field, array(
			'ID'				=> 0,
			'key'				=> '',
			'label'				=> '',
			'name'				=> '',
			'prefix'			=> '',
			'type'				=> 'text',
			'value'				=> null,
			'menu_order'		=> 0,
			'instructions'		=> '',
			'required'			=> false,
			'id'				=> '',
			'class'				=> '',
			'conditional_logic'	=> false,
			'parent'			=> 0,
			'wrapper'			=> array()
		));

		$field['ID'] = (int) $field['ID'];
		$field['menu_order'] = (int) $field['menu_order'];
		$field['wrapper'] = wp_parse_args($field['wrapper'], array(
			'width'				=> '',
			'class'				=> '',
			'id'				=> ''
		));

		$field['_name'] = $field['name'];
		$field['_valid'] = 1;      

		return $field;
	}

	public static function getFieldPost( $id = 0 ) {

		if( is_numeric($id) ) {
			return get_post( $id );

		}

	}

	public static function isFieldKey( $id = '' ) {

		if( is_string($id) && substr($id, 0, 6) === 'field_' ) {
			return true;
		}

	}
}
