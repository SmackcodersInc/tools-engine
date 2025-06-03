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

	public function render_postobject_field($field, $smack_field_name, $smack_field_label, $smack_field_value, $smack_field_instructions, $field_array, $page_type, $source)
	{
		$postobject_id = "tools-engine-" . $field['field_index'];
		$get_titles = self::$helperInst->get_all_post_titles('postobject', $field['filter_by_post_type'], $field['filter_by_taxonomy']);
		$select_multiple = $field['select_multiple_values'] ? true : false;
		if ($field['allow_null'] == '' && empty($field_array)) {
			if (!is_array($smack_field_value)) {
				if (isset($get_titles[0]['options'])) {
					$first_level = $get_titles[0]['options'];
					if (isset($first_level[0])) {
						$field_array[0] = $first_level[0];
					}
				}
			}
			//For repeater
			if (strstr($smack_field_name, 'wp-smack-repeaterField')) {
				if (isset($get_titles[0]['options'])) {
					$first_level = $get_titles[0]['options'];
					if (isset($first_level[0])) {
						$field_array[0][0] = $first_level[0];
					}
				}
			}
		}

		if ($field['required'] === true && empty($smack_field_value)) {
			$required_message = true;
		} else {
			$required_message = false;
		}

		$postobject_field_array = array(
			'field_name' => $smack_field_name,
			'field_label' => $smack_field_label,
			'field_value' => $field_array,
			'field_required' => $field['required'],
			'field_required_alert' => $required_message,
			'field_instructions' => $smack_field_instructions,
			'field_multiple' => $select_multiple,
			'field_null' => $field['allow_null'],
			'field_params' => $get_titles,
			'field_pagetype' => $page_type
		);
		if ($source == 'via_group' || $source === 'via_flexible') {
			return $postobject_field_array;
		}

?><div
			id="<?php echo esc_attr($postobject_id) ?>"
			data-params="<?php echo htmlspecialchars(json_encode($postobject_field_array), ENT_QUOTES, 'UTF-8'); ?>">
		</div>
	<?php
	}
	public function render($field, $smack_field_name, $smack_field_label, $smack_field_value, $page_type, $source, $field_array)
	{
		// Get field instructions for frontend display
		$smack_field_instructions = $field['instructions'];

		// Unique ID for the frontend container element
		$postobject_id = "tools-engine-" . $field['field_index'];

		// Get the list of posts or terms based on filters
		$get_titles = self::$helperInst->get_all_post_titles(
			'postobject',
			$field['filter_by_post_type'],
			$field['filter_by_taxonomy']
		);

		// Check if multiple selections are allowed
		$select_multiple = !empty($field['select_multiple_values']);

		// If no value is set and null is not allowed, fall back to the first available option
		if ($field['allow_null'] === '' && empty($field_array)) {
			if (!is_array($smack_field_value)) {
				// Fallback for non-repeater fields
				if (!empty($get_titles[0]['options'][0])) {
					$field_array[0] = $get_titles[0]['options'][0];
				}
			}

			// Special handling for repeater fields
			if (strstr($smack_field_name, 'wp-smack-repeaterField')) {
				if (!empty($get_titles[0]['options'][0])) {
					$field_array[0][0] = $get_titles[0]['options'][0];
				}
			}
		}

		// Determine if required validation message should be shown
		$required_message = ($field['required'] === true && empty($smack_field_value));

		// Prepare the full field config array to pass to frontend
		$postobject_field_array = array(
			'field_name' => $smack_field_name,
			'field_label' => $smack_field_label,
			'field_value' => $field_array,
			'field_required' => $field['required'],
			'field_required_alert' => $required_message,
			'field_instructions' => $smack_field_instructions,
			'field_multiple' => $select_multiple,
			'field_null' => $field['allow_null'],
			'field_params' => $get_titles,
			'field_pagetype' => $page_type
		);

		// If rendering via group field (e.g. ACF Group Field), return array instead of outputting HTML
		if ($source === 'via_group' || $source === 'via_flexible') {
			return $postobject_field_array;
		}

		// Output the data as a frontend container div for JS rendering
	?>
		<div
			id="<?php echo esc_attr($postobject_id); ?>"
			data-params="<?php echo htmlspecialchars(json_encode($postobject_field_array), ENT_QUOTES, 'UTF-8'); ?>">
		</div>
<?php
	}
}
