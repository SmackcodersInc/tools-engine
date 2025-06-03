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

class SmackFieldEmail implements FieldRendererInterface
{
	protected static $instance = null;

	public static function getInstance()
	{
		if (null == self::$instance) {
			self::$instance = new self;
		}
		return self::$instance;
	}
	public function render_email_field(
		$field,
		$smack_field_name,
		$smack_field_label,
		$smack_field_value,
		$smack_field_instructions,
		$smack_field_placeholder,
		$smack_field_prepend,
		$smack_field_append,
		$smack_field_condition_field,
		$smack_field_condition_condition,
		$smack_field_condition_text,
		$smack_field_condition_logic,
		$page_type,
		$source
	) {
		global $default_value_number;

		// Determine if the field should be rendered and assign email ID
		if ($smack_field_condition_condition == 'equal_to') {
			if ($smack_field_condition_field == $smack_field_condition_text) {
				$email_id = "tools-engine-" . $field['field_index'];
			}
		}

		if ($smack_field_condition_condition == 'has_any_value') {
			if ($smack_field_condition_field !== '') {
				$email_id = "tools-engine-" . $field['field_index'];
			}
		}

		if ($smack_field_condition_condition == 'has_no_value') {
			if ($smack_field_condition_field == '') {
				$email_id = "tools-engine-" . $field['field_index'];
			}
		}

		if ($smack_field_condition_condition == 'not_equal_to') {
			if ($smack_field_condition_field != $smack_field_condition_text) {
				$email_id = "tools-engine-" . $field['field_index'];
			}
		}

		if ($smack_field_condition_condition == 'value_matches_pattern') {
			if (preg_match("/$smack_field_condition_text/", $smack_field_condition_field)) {
				$email_id = "tools-engine-" . $field['field_index'];
			}
		}

		if ($smack_field_condition_condition == 'value_contains') {
			if (preg_match("/$smack_field_condition_text/", $smack_field_condition_field)) {
				$email_id = "tools-engine-" . $field['field_index'];
			}
		}
		// Fallback if no conditions matched or condition type is unknown
		else {
			$email_id = "tools-engine-" . $field['field_index'];
		}

		// Default value handling
		$default_value = !empty($field['default_value']) ? $field['default_value'] : "";

		// Required field validation
		$required_message = ($field['required'] === true && empty($smack_field_value)) ? true : false;

		// Prepare field data array
		$email_field_array = array(
			'field_name' => $smack_field_name,
			'field_label' => $smack_field_label,
			'field_value' => $smack_field_value,
			'default_value' => $default_value,
			'field_required' => $field['required'],
			'field_required_alert' => $required_message,
			'field_instructions' => $smack_field_instructions,
			'field_placeholder' => $smack_field_placeholder,
			'field_prepend' => $smack_field_prepend,
			'field_append' => $smack_field_append,
			'field_condition_field' => $smack_field_condition_field,
			'field_condition_condition' => $smack_field_condition_condition,
			'field_condition_text' => $smack_field_condition_text,
			'field_pagetype' => $page_type,
		);

		// Return early if used in group logic
		if ($source == 'via_group' || $source === 'via_flexible') {
			return $email_field_array;
		}
		// Output HTML wrapper for frontend rendering
?>
		<div
			id="<?php echo esc_attr($email_id); ?>"
			data-params="<?php echo htmlspecialchars(json_encode($email_field_array), ENT_QUOTES, 'UTF-8'); ?>">
		</div>
	<?php
	}
	public function render($field, $smack_field_name, $smack_field_label, $smack_field_value, $page_type, $source, $options)
	{
		global $default_value_number;
		$smack_field_prepend = $options['prepend'] ?? '';
		$smack_field_append = $options['append'] ?? '';
		$smack_field_placeholder = $options['placeholder'] ?? '';
		$smack_field_instructions = $field['instructions'] ?? '';
		$smack_field_condition_condition = $options['condition_condition'] ?? '';
		$smack_field_condition_text = $options['condition_text']  ?? '';
		$smack_field_condition_field    = $options['condition_field'] ?? '';


		// Determine if the field should be rendered and assign email ID
		if ($smack_field_condition_condition == 'equal_to') {
			if ($smack_field_condition_field == $smack_field_condition_text) {
				$email_id = "tools-engine-" . $field['field_index'];
			}
		}

		if ($smack_field_condition_condition == 'has_any_value') {
			if ($smack_field_condition_field !== '') {
				$email_id = "tools-engine-" . $field['field_index'];
			}
		}

		if ($smack_field_condition_condition == 'has_no_value') {
			if ($smack_field_condition_field == '') {
				$email_id = "tools-engine-" . $field['field_index'];
			}
		}

		if ($smack_field_condition_condition == 'not_equal_to') {
			if ($smack_field_condition_field != $smack_field_condition_text) {
				$email_id = "tools-engine-" . $field['field_index'];
			}
		}

		if ($smack_field_condition_condition == 'value_matches_pattern') {
			if (preg_match("/$smack_field_condition_text/", $smack_field_condition_field)) {
				$email_id = "tools-engine-" . $field['field_index'];
			}
		}

		if ($smack_field_condition_condition == 'value_contains') {
			if (preg_match("/$smack_field_condition_text/", $smack_field_condition_field)) {
				$email_id = "tools-engine-" . $field['field_index'];
			}
		}
		// Fallback if no conditions matched or condition type is unknown
		else {
			$email_id = "tools-engine-" . $field['field_index'];
		}

		// Default value handling
		$default_value = !empty($field['default_value']) ? $field['default_value'] : "";

		// Required field validation
		$required_message = ($field['required'] === true && empty($smack_field_value)) ? true : false;

		// Prepare field data array
		$email_field_array = array(
			'field_name' => $smack_field_name,
			'field_label' => $smack_field_label,
			'field_value' => $smack_field_value,
			'default_value' => $default_value,
			'field_required' => $field['required'],
			'field_required_alert' => $required_message,
			'field_instructions' => $smack_field_instructions,
			'field_placeholder' => $smack_field_placeholder,
			'field_prepend' => $smack_field_prepend,
			'field_append' => $smack_field_append,
			'field_condition_field' => $smack_field_condition_field,
			'field_condition_condition' => $smack_field_condition_condition,
			'field_condition_text' => $smack_field_condition_text,
			'field_pagetype' => $page_type,
		);

		// Return early if used in group logic
		if ($source == 'via_group' || $source === 'via_flexible') {
			return $email_field_array;
		}
		// Output HTML wrapper for frontend rendering
	?>
		<div
			id="<?php echo esc_attr($email_id); ?>"
			class="<?php echo esc_attr($smack_field_name); ?>"
			data-params="<?php echo htmlspecialchars(json_encode($email_field_array), ENT_QUOTES, 'UTF-8'); ?>">
		</div>
<?php
	}
}
