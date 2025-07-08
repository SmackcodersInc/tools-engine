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

class SmackFieldCheckbox implements FieldRendererInterface
{
	protected static $instance = null;

	public static function getInstance()
	{
		if (null == self::$instance) {
			self::$instance = new self;
		}
		return self::$instance;
	}

	public function render_checkbox_field($field, $smack_field_name, $smack_field_label, $smack_field_value, $smack_field_instructions, $page_type, $source)
	{
		$checkbox_id = "tools-engine-" . $field['field_index'];
		$current_screen = get_current_screen();

		if (empty($smack_field_value)) {
			$smack_field_value = [];
		}

		if (!empty($field['default_value'])) {
			$default_value = explode("\n", $field['default_value']);
		} else {
			$default_value = [];
		}

		if (!is_array($smack_field_value)) {
			$smack_field_value = str_replace(array('[', '"', ']'), '', $smack_field_value);
			$smack_field_value = explode(",", $smack_field_value);
		}

		if (!empty($field['default_value']) && empty($smack_field_value)) {
			$smack_field_value = explode("\n", $field['default_value']);
		}

		if ($field['layout'][1]['horizontal']) {
			$smack_field_layout = "true";
		} else {
			$smack_field_layout = "false";
		}

		if (strpos($field['choices'], '<br />') !== false) {
			$get_choices = explode("<br />", $field['choices']);
		} else {
			$get_choices = explode("\n", $field['choices']);
		}
		// $get_choices = explode("\n", $field['choices']);
		if ($field['toggle']) {
			array_unshift($get_choices, 'Toggle all');
			$smack_field_toggle = "Yes";
		} else {
			$smack_field_toggle = "No";
		}

		if ($field['required'] === true && empty($smack_field_value)) {
			$required_message = true;
		} else {
			$required_message = false;
		}

		$checkbox_field_array = array(
			'field_name' => $smack_field_name,
			'field_label' => $smack_field_label,
			'field_value' => $smack_field_value,
			'default_value' => $default_value,
			'field_required' => $field['required'],
			'field_required_alert' => $required_message,
			'field_instructions' => $smack_field_instructions,
			'field_layout' => $smack_field_layout,
			'field_params' => $get_choices,
			'create_options' => $field['createdynamicoption'],
			'field_pagetype' => $page_type
		);

		if ($source == 'via_group' || $source === 'via_flexible') {
			return $checkbox_field_array;
		}

?><div
			id="<?php echo esc_attr($checkbox_id) ?>"
			data-params="<?php echo htmlspecialchars(json_encode($checkbox_field_array), ENT_QUOTES, 'UTF-8'); ?>">
		</div>
	<?php
	}

	public function render($field, $smack_field_name, $smack_field_label, $smack_field_value, $page_type, $source, $options)
	{
		$smack_field_instructions = $field['instructions'] ?? '';
		$checkbox_id = "tools-engine-" . ($field['field_index'] ?? uniqid());

		// Ensure value is an array
		if (empty($smack_field_value)) {
			$smack_field_value = [];
		} elseif (!is_array($smack_field_value)) {
			$smack_field_value = str_replace(['[', '"', ']'], '', $smack_field_value);
			$smack_field_value = array_map('trim', explode(',', $smack_field_value));
		}

		// Set default value as array
		$default_value = !empty($field['default_value'])
			? array_map('trim', explode("\n", $field['default_value']))
			: [];

		// If value is still empty, use default
		if (empty($smack_field_value) && !empty($default_value)) {
			$smack_field_value = $default_value;
		}

		// Layout style
		$smack_field_layout = !empty($field['layout'][1]['horizontal']) ? 'true' : 'false';

		// Parse choices by either <br /> or \n
		$get_choices = strpos($field['choices'], '<br />') !== false
			? explode('<br />', $field['choices'])
			: explode("\n", $field['choices']);

		// Add "Toggle all" option if enabled
		$smack_field_toggle = !empty($field['toggle']) ? 'Yes' : 'No';
		if ($smack_field_toggle === 'Yes') {
			array_unshift($get_choices, 'Toggle all');
		}

		// Check if required and value is missing
		$required_message = (!empty($field['required']) && empty($smack_field_value));

		// Final checkbox field config
		$checkbox_field_array = [
			'field_name'           => $smack_field_name,
			'field_label'          => $smack_field_label,
			'field_value'          => $smack_field_value,
			'default_value'        => $default_value,
			'field_required'       => $field['required'] ?? false,
			'field_required_alert' => $required_message,
			'field_instructions'   => $smack_field_instructions,
			'field_layout'         => $smack_field_layout,
			'field_params'         => $get_choices,
			'create_options'       => $field['createdynamicoption'] ?? false,
			'field_pagetype'       => $page_type,
		];

		// If used in a grouped field context, return config
		if ($source === 'via_group' || $source === 'via_flexible') {
			return $checkbox_field_array;
		}

		// Output HTML wrapper with field config in data attribute
	?>
		<div
			id="<?php echo esc_attr($checkbox_id); ?>"
			class="<?php echo esc_attr($smack_field_name); ?>"
			data-params="<?php echo htmlspecialchars(json_encode($checkbox_field_array), ENT_QUOTES, 'UTF-8'); ?>">
		</div>
<?php
	}
}
