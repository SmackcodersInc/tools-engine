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

class SmackFieldRepeater implements FieldRendererInterface
{
	protected static $instance = null;
	protected static $smackHelperInst = null;

	public static function getInstance()
	{
		if (null == self::$instance) {
			self::$instance = new self;
			self::$smackHelperInst = SmackFieldHelper::getInstance();
		}
		return self::$instance;
	}

	public function render($field, $smack_field_name, $smack_field_label, $smack_field_value, $page_type, $source, $options)
	{
		$instructions = $field['instructions'] ?? '';
		$screen = $options['screen'] ?? '';
		$current_screen = $options['current_screen'] ?? '';
		$postID = $options['postID'] ?? '';
		$sub_fields = $field['sub_fields'] ?? [];

		$repeater_key = explode('wp-smack-', $smack_field_name)[1] ?? '';

		// Determine entity ID and fetch repeater row count
		$entity_id = 0;
		$repeater_rows = 0;

		if ($screen === 'user') {
			global $user_id;
			$entity_id = $user_id;
			$repeater_rows = get_user_meta($user_id, $smack_field_name, true);
		} elseif ($screen === 'taxonomy') {
			$term_id_parts = explode('term_', $postID);
			$entity_id = intval($term_id_parts[1] ?? 0);
			$repeater_rows = get_term_meta($entity_id, $smack_field_name, true);
		} else {
			$entity_id = get_the_ID();
			$repeater_rows = get_post_meta($entity_id, $smack_field_name, true);
		}

		$repeater_rows = intval($repeater_rows);
		$repeater_row_array = array_fill(0, $repeater_rows, 0);

		// Get sub repeater data
		$sub_field_array = $this->sub_repeater_fields(
			$sub_fields,
			$repeater_key,
			$repeater_rows,
			$screen,
			$current_screen,
			$entity_id,
			$postID,
			$page_type
		);

		$repeater_id = "tools-engine-" . $field['field_index'];
?>
		<div
			id="<?php echo esc_attr($repeater_id); ?>"
			field-required="<?php echo esc_attr($field['required']); ?>"
			repeatFieldRequiredAlert="<?php echo esc_attr($field['required']); ?>"
			data-label="<?php echo esc_attr($smack_field_label); ?>"
			data-name="<?php echo esc_attr($smack_field_name); ?>"
			data-page-type="<?php echo esc_attr($page_type); ?>"
			data-instructions="<?php echo esc_attr($instructions); ?>"
			data-subfields="<?php echo htmlspecialchars(json_encode($sub_field_array), ENT_QUOTES, 'UTF-8'); ?>"
			data-rowArray="<?php echo htmlspecialchars(json_encode($repeater_row_array), ENT_QUOTES, 'UTF-8'); ?>">
		</div>
<?php
	}

	private function sub_repeater_fields($sub_fields, $repeater_key, $repeater_rows, $screen, $current_screen, $entity_id, $postID, $page_type)
	{
		$sub_field_array = [];
		$sub_field_array[] = []; // Start with single empty array

		foreach ($sub_fields as $sub_field) {
			$sub_field_name = $sub_field['name'];
			$field_name = "wp-smack-repeaterField--{$repeater_key}--{$sub_field_name}";
			if ($sub_field['type'] === 'repeater') {
				// Handle nested repeater
				$nested_repeater_rows = $this->get_meta_value($screen, $entity_id, "wp-smack-{$repeater_key}_{$sub_field_name}",$sub_field);
				$nested_repeater_rows = intval($nested_repeater_rows);

				$nested_sub_fields = $sub_field['sub_fields'] ?? [];
				$nested_repeater_key = "{$repeater_key}--{$sub_field_name}";

				$nested_sub_field_data = $this->sub_repeater_fields(
					$nested_sub_fields,
					$nested_repeater_key,
					$nested_repeater_rows,
					$screen,
					$current_screen,
					$entity_id,
					$postID,
					$page_type
				);

				$sub_field_array[] = [
					'id' => "tools-engine-innerrepeater-" . $sub_field['field_index'],
					'data_params' => [
						'field_required' => $sub_field['required'] ?? '',
						'field_required_alert' => $sub_field['required'] ?? '',
						'field_label' => $sub_field['label'] ?? '',
						'field_instructions' => $sub_field['instructions'] ?? '',
						'field_page_type' => $page_type,
						'sub_fields' => $nested_sub_field_data
					]
				];
			} else {
				// Handle regular fields
				$field_values = [];
				for ($i = 0; $i < $repeater_rows; $i++) {
					$base_key = "wp-smack-{$repeater_key}_{$i}_{$sub_field_name}";
					$value = $this->get_meta_value($screen, $entity_id, $base_key,$sub_field);
					if (!empty($value)) {
						$field_values[] = $value;
					} else {
						$field_values[] = ''; // Keep empty values to maintain row count
					}
				}

				$sub_field_array[] = [
					'id' => "tools-engine-innerrepeater-" . $sub_field['field_index'],
					'data_params' => [
						'field_name' => $field_name,
						'field_label' => $sub_field['label'],
						'field_value' => $field_values,
						'default_value' => $sub_field['default_value'] ?? '',
						'field_instructions' => $sub_field['instructions'] ?? '',
						'field_required' => $sub_field['required'] ?? '',
						'field_required_alert' => $sub_field['required'] ?? '',
						'field_placeholder' => $sub_field['placeholder'] ?? '',
						'field_prepend' => $sub_field['prepend'] ?? '',
						'field_append' => $sub_field['append'] ?? '',
						'field_pagetype' => $page_type,
						'field_limit' => $sub_field['maxlength'] ?? ''
					]
				];
			}
		}

		$sub_field_array[] = []; // End with single empty array
		return $sub_field_array;
	}


	private function get_meta_value($screen, $id, $key,$sub_field)
	{
		if (strpos($key, 'wp-smack-groupField--') !== false) {
			// Handle nested groups dynamically
			$get_group_names = explode('--', $key); // e.g. [wp-smack-groupField, parent_grp, child_grp, first_name]

			// Remove prefix
			array_shift($get_group_names); // removes 'wp-smack-groupField'

			// Remove field name (last part)
			$field_name = array_pop($get_group_names); // e.g. 'first_name'

			// Remaining elements are group hierarchy (e.g. [parent_grp, child_grp])
			$group_key = implode('_', $get_group_names); // e.g. 'parent_grp_child_grp'

			$meta_key = "wp-smack-" . $group_key . "_" . $field_name;
		} else {
			// For non-group fields or normal groups
			$meta_key = $key . '_' . $sub_field['name'];
		}
		if ($screen === 'user') {
			return get_user_meta($id, $meta_key, true);
		} elseif ($screen === 'taxonomy') {
			return get_term_meta($id, $meta_key, true);
		}
		return get_post_meta($id, $meta_key, true);
	}
}
