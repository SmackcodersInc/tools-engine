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

class SmackFieldText  implements FieldRendererInterface
{
	protected static $instance = null;

	public static function getInstance()
	{
		if (null == self::$instance) {
			self::$instance = new self;
		}
		return self::$instance;
	}

	/**
	 * Render a text field with optional configurations.
	 *
	 * @param array  $field                  Field configuration array.
	 * @param string $smack_field_name       The name attribute for the input.
	 * @param string $smack_field_label      The label text for the field.
	 * @param string $smack_field_value      The current value of the field.
	 * @param string $smack_field_instructions Optional instructions for the field.
	 * @param bool   $is_required            Whether the field is required.
	 * @param string $required_message       Message to show if the field is required and empty.
	 * @param string $smack_field_placeholder Placeholder text for the input.
	 * @param string $smack_field_prepend    Optional text to prepend before the input.
	 * @param string $smack_field_append     Optional text to append after the input.
	 * @param string $page_type              Page context (e.g., 'post', 'user', etc.).
	 * @param string $source                 Source identifier (e.g., 'via_group' or 'via_post').
	 *
	 * @return mixed                         Returns array if $source is 'via_group', otherwise renders HTML.
	 */
	public function render_text_field($field, $smack_field_name, $smack_field_label, $smack_field_value, $smack_field_instructions, $is_required, $required_message, $smack_field_placeholder, $smack_field_prepend, $smack_field_append, $page_type, $source)
	{
		// Generate a unique ID for the field
		$text_id = 'tools-engine-' . $field['field_index'];

		// Set character limit if provided
		$character_limit = $field['maxlength'] ?? '';

		// Set default value if provided
		$default_value = !empty($field['default_value']) ? $field['default_value'] : '';

		// Determine if required alert should be shown
		$required_message = ($is_required === true && empty($smack_field_value));

		// Collect all field parameters into an array
		$text_field_array = [
			'field_name'            => $smack_field_name,
			'field_label'           => $smack_field_label,
			'field_value'           => $smack_field_value,
			'default_value'         => $default_value,
			'field_instructions'    => $smack_field_instructions,
			'field_required'        => $is_required,
			'field_required_alert'  => $required_message,
			'field_placeholder'     => $smack_field_placeholder,
			'field_prepend'         => $smack_field_prepend,
			'field_append'          => $smack_field_append,
			'field_pagetype'        => $page_type,
			'field_limit'           => $character_limit,
		];
		// 🔸 If used inside a group, return the array instead of rendering HTML
		if ($source === 'via_group') {
			return $text_field_array;
		}
		// 🔸 Render the field placeholder container with data attributes
?>
		<div
			id="<?php echo esc_attr($text_id); ?>"
			data-params="<?php echo htmlspecialchars(json_encode($text_field_array), ENT_QUOTES, 'UTF-8'); ?>">
		</div>
	<?php
	}


	public function render($field, $smack_field_name, $smack_field_label, $smack_field_value, $page_type, $source, $options)
	{
		$smack_field_placeholder = $options['placeholder'] ?? '';
		$smack_field_prepend = $options['prepend'] ?? '';
		$smack_field_append = $options['append'] ?? '';
		$is_required = $field['required'];
		$smack_field_instructions = $field['instructions'];


		// Generate a unique ID for the field
		$text_id = 'tools-engine-' . $field['field_index'];

		// Set character limit if provided
		$character_limit = $field['maxlength'] ?? '';

		// Set default value if provided
		$default_value = !empty($field['default_value']) ? $field['default_value'] : '';

		// Determine if required alert should be shown
		$required_message = ($is_required === true && empty($smack_field_value));

		// Collect all field parameters into an array
		$text_field_array = [
			'field_name'            => $smack_field_name,
			'field_label'           => $smack_field_label,
			'field_value'           => $smack_field_value,
			'default_value'         => $default_value,
			'field_instructions'    => $smack_field_instructions,
			'field_required'        => $is_required,
			'field_required_alert'  => $required_message,
			'field_placeholder'     => $smack_field_placeholder,
			'field_prepend'         => $smack_field_prepend,
			'field_append'          => $smack_field_append,
			'field_pagetype'        => $page_type,
			'field_limit'           => $character_limit,
		];
		// 🔸 If used inside a group, return the array instead of rendering HTML
		if ($source === 'via_group') {
			return $text_field_array;
		}
		// 🔸 Render the field placeholder container with data attributes
	?>
		<div
			id="<?php echo esc_attr($text_id); ?>"
			data-params="<?php echo htmlspecialchars(json_encode($text_field_array), ENT_QUOTES, 'UTF-8'); ?>">
		</div>
<?php

	}
}
