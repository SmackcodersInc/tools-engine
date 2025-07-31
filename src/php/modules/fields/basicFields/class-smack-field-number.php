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

class SmackFieldNumber implements FieldRendererInterface
{
	protected static $instance = null;

	public static function getInstance()
	{
		if (null == self::$instance) {
			self::$instance = new self;
		}
		return self::$instance;
	}

	public function render_number_field(
		$field,
		$smack_field_name,
		$smack_field_label,
		$smack_field_value,
		$smack_field_instructions,
		$smack_field_placeholder,
		$smack_field_prepend,
		$smack_field_append,
		$smack_field_min,
		$smack_field_max,
		$smack_field_stepsize,
		$page_type,
		$source
	) {

		// 🔹 Unique HTML ID for this number field
		$number_id = "tools-engine-" . $field['field_index'];

		// 🔹 Use default value if provided
		$default_value = !empty($field['default_value']) ? $field['default_value'] : "";

		// 🔹 Determine if required alert should be shown
		$required_message = ($field['required'] === true && empty($smack_field_value));

		// 🔹 Prepare field configuration as array
		$number_field_array = array(
			'field_name'           => $smack_field_name,
			'field_label'          => $smack_field_label,
			'field_value'          => $smack_field_value,
			'default_value'        => $default_value,
			'field_required'       => $field['required'],
			'field_required_alert' => $required_message,
			'field_instructions'   => $smack_field_instructions,
			'field_placeholder'    => $smack_field_placeholder,
			'field_prepend'        => $smack_field_prepend,
			'field_append'         => $smack_field_append,
			'field_min'            => $smack_field_min,
			'field_max'            => $smack_field_max,
			'field_stepsize'       => $smack_field_stepsize,
			'field_pagetype'       => $page_type,
		);

		// 🔹 If the source is from a group, return config array instead of rendering
		if ($source == 'via_group' || $source === 'via_flexible') {
			return $number_field_array;
		}

		// 🔹 Otherwise, render the div with data-params JSON
?>
		<div
			id="<?php echo esc_attr($number_id); ?>"
			data-params="<?php echo htmlspecialchars(json_encode($number_field_array), ENT_QUOTES, 'UTF-8'); ?>">
		</div>
	<?php
	}

	public function render($field, $smack_field_name, $smack_field_label, $smack_field_value, $page_type, $source, $options)
	{

		$smack_field_placeholder = $options['placeholder'] ?? '';
		$smack_field_prepend = $options['prepend'] ?? '';
		$smack_field_append = $options['append'] ?? '';
		$smack_field_instructions = $field['instructions'];
		$smack_field_min       = $options['minimum_value'] ?? '';
		$smack_field_max       = $options['maximum_value'] ?? '';
		$smack_field_stepsize = $options['step_size'] ?? '';

		// 🔹 Unique HTML ID for this number field
		$number_id = "tools-engine-" . $field['field_index'];

		// 🔹 Use default value if provided
		$default_value = !empty($field['default_value']) ? $field['default_value'] : "";

		// 🔹 Determine if required alert should be shown
		$required_message = ($field['required'] === true && empty($smack_field_value));
		error_log(print_r(['field' => $field, 'smack_field_value' => $smack_field_value], true), 3, '/var/www/html/antony.log');
		// 🔹 Prepare field configuration as array
		$number_field_array = array(
			'field_name'           => $smack_field_name,
			'field_label'          => $smack_field_label,
			'field_value'          => $smack_field_value,
			'default_value'        => $default_value,
			'field_required'       => $field['required'],
			'field_required_alert' => $required_message,
			'field_instructions'   => $smack_field_instructions,
			'field_placeholder'    => $smack_field_placeholder,
			'field_prepend'        => $smack_field_prepend,
			'field_append'         => $smack_field_append,
			'field_min'            => $smack_field_min,
			'field_max'            => $smack_field_max,
			'field_stepsize'       => $smack_field_stepsize,
			'field_pagetype'       => $page_type,
		);

		// 🔹 If the source is from a group, return config array instead of rendering
		if ($source == 'via_group' || $source === 'via_flexible') {
			return $number_field_array;
		}

		// 🔹 Otherwise, render the div with data-params JSON
	?>
		<div
			id="<?php echo esc_attr($number_id); ?>"
			class="<?php echo esc_attr($smack_field_name); ?>"
			data-params="<?php echo htmlspecialchars(json_encode($number_field_array), ENT_QUOTES, 'UTF-8'); ?>">
		</div>
<?php
	}
}
