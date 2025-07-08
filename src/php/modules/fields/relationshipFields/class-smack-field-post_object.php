<?php

/**
 * Tools Engine plugin file. 
 *
 * Copyright (C) 2010-2020, Smackcoders Inc - info@smackcoders.com 
 */

namespace Smackcoders\TOOLSENGINE;
// If this file is called directly, abort.
if (! defined('ABSPATH')) {
	die;
}

class SmackFieldPostObject  implements FieldRendererInterface
{
	protected static $instance = null;
	protected static $helperInst = null;

	public static function getInstance()
	{
		if (null == self::$instance) {
			self::$instance = new self;
			self::$helperInst = SmackFieldHelper::getInstance();
		}
		return self::$instance;
	}
	public function render($field, $smack_field_name, $smack_field_label, $smack_field_value, $page_type, $source, $field_array)
	{
		$smack_field_instructions = $field['instructions'] ?? '';
		$postobject_id = "tools-engine-" . $field['field_index'];

		$get_titles = self::$helperInst->get_all_post_titles(
			'postobject',
			$field['filterbyposttype'] ?? [],
			$field['filterbytaxonomy'] ?? []
		);

		$select_multiple = !empty($field['selectmultiplevalue']);

		if (($field['allownull'] === '' || empty($field['allownull'])) && empty($field_array)) {
			if (!is_array($smack_field_value)) {
				if (!empty($get_titles[0]['options'][0])) {
					$field_array[0] = $get_titles[0]['options'][0];
				}
			}
			if (strstr($smack_field_name, 'wp-smack-repeaterField')) {
				if (!empty($get_titles[0]['options'][0])) {
					$field_array[0][0] = $get_titles[0]['options'][0];
				}
			}
		}

		$required_message = ($field['required'] === true && empty($smack_field_value));

		$postobject_field_array = array(
			'field_name' => $smack_field_name,
			'field_label' => $smack_field_label,
			'field_value' => $field_array,
			'field_required' => $field['required'],
			'field_required_alert' => $required_message,
			'field_instructions' => $smack_field_instructions,
			'field_multiple' => $select_multiple,
			'field_null' => $field['allownull'],
			'field_params' => $get_titles,
			'field_pagetype' => $page_type
		);

		if ($source === 'via_group' || $source === 'via_flexible') {
			return $postobject_field_array;
		}
	?>
		<div id="<?php echo esc_attr($postobject_id); ?>"
			data-params="<?php echo htmlspecialchars(json_encode($postobject_field_array), ENT_QUOTES, 'UTF-8'); ?>">
		</div>
<?php
	}
}
