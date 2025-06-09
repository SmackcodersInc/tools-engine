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

class SmackFieldDate implements FieldRendererInterface
{
	protected static $instance = null;

	public static function getInstance()
	{
		if (null == self::$instance) {
			self::$instance = new self;
		}
		return self::$instance;
	}

	public function render_date_field($field, $smack_field_name, $smack_field_label, $smack_field_value, $smack_field_instructions, $page_type)
	{
		//$datepicker_id = "tools-engine-datepicker-" . $field['key'];
		$datepicker_id = "tools-engine-" . $field['field_index'];

		if (!empty($field['display_format']) && !empty($smack_field_value)) {
			$date_timestamp = strtotime($smack_field_value);
			$smack_field_value = date($field['display_format'], $date_timestamp);
		}

		if (!empty($field['display_format'])) {
			if ($field['display_format'] == 'd/m/y') {
				$datepicker_display_format = 'dd/MM/yyyy';
			} elseif ($field['display_format'] == 'm/d/y') {
				$datepicker_display_format = 'MM/dd/yyyy';
			} elseif ($field['display_format'] == 'F j, Y') {
				$datepicker_display_format = 'MMMM d, yyyy';
			}
		} else {
			$datepicker_display_format = 'MM/dd/yyyy';
		}

?><div
			id="<?php echo esc_attr($datepicker_id) ?>"
			data-name="<?php echo esc_attr($smack_field_name) ?>"
			data-label="<?php echo esc_attr($smack_field_label) ?>"
			data-value="<?php echo esc_attr($smack_field_value) ?>"
			data-instructions="<?php echo esc_attr($smack_field_instructions) ?>"
			data-display-format="<?php echo esc_attr($datepicker_display_format) ?>"
			data-page-type="<?php echo esc_attr($page_type) ?>">
		</div>
	<?php
	}

	public function render($field, $smack_field_name, $smack_field_label, $smack_field_value, $page_type, $source, $options)
	{
		$smack_field_instructions = $field['instructions'] ?? '';
		$datepicker_id = 'tools-engine-' . ($field['field_index'] ?? uniqid());

		// Format the date value if a format is defined and value exists
		if (!empty($field['display_format']) && !empty($smack_field_value)) {
			$date_timestamp = strtotime($smack_field_value);
			if ($date_timestamp !== false) {
				$smack_field_value = date($field['display_format'], $date_timestamp);
			}
		}

		// Map PHP date formats to front-end display formats
		$format_map = [
			'd/m/y'    => 'dd/MM/yyyy',
			'm/d/y'    => 'MM/dd/yyyy',
			'F j, Y'   => 'MMMM d, yyyy',
		];
		$required_message = ($field['required'] === true && empty($smack_field_value));
		$time_field_array = array(
			'field_name'           => $smack_field_name,
			'field_label'          => $smack_field_label,
			'field_value'          => $smack_field_value,
			'field_instructions'   => $smack_field_instructions,
			'field_required'       => $field['required'],
			'field_required_alert' => $required_message,
			'field_pagetype'       => $page_type,
		);
		$datepicker_display_format = $format_map[$field['display_format']] ?? 'MM/dd/yyyy';

		// Output the datepicker container with necessary field data
	?>
		<div
			id="<?php echo esc_attr($datepicker_id); ?>"
			class="<?php echo esc_attr($smack_field_name); ?>"
			data-name="<?php echo esc_attr($smack_field_name); ?>"
			data-label="<?php echo esc_attr($smack_field_label); ?>"
			data-value="<?php echo esc_attr($smack_field_value); ?>"
			data-instructions="<?php echo esc_attr($smack_field_instructions); ?>"
			data-display-format="<?php echo esc_attr($datepicker_display_format); ?>"
			data-page-type="<?php echo esc_attr($page_type); ?>"
			data-params="<?php echo htmlspecialchars(json_encode($time_field_array), ENT_QUOTES, 'UTF-8'); ?>">
		</div>

<?php
	}
}
