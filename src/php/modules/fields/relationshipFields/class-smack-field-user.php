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

class SmackFieldUser implements FieldRendererInterface
{
	protected static $instance = null;

	public static function getInstance()
	{
		if (null == self::$instance) {
			self::$instance = new self;
		}
		return self::$instance;
	}



	// Render user field on the UI or return data based on context
	public function render($field, $smack_field_name, $smack_field_label, $smack_field_value, $page_type, $source, $field_array)
	{
		$instructions = $field['instructions'] ?? '';
		$users_id = "tools-engine-" . $field['field_index'];
		$get_roles = $field['filterbyrole'] ?? [];
		$get_users = self::$instance->get_all_users($get_roles);
		$select_multiple = !empty($field['selectmultiplevalues']);

		// Set default if null not allowed and no field_array set
		if (($field['allownull'] === '' || empty($field['allownull'])) && empty($field_array)) {
			if (!is_array($smack_field_value)) {
				if (isset($get_users[0]['options'][0])) {
					$field_array[0] = $get_users[0]['options'][0];
				}
			}

			// For repeater field fallback
			if (strstr($smack_field_name, 'wp-smack-repeaterField')) {
				if (isset($get_users[0]['options'][0])) {
					$field_array[0][0] = $get_users[0]['options'][0];
				}
			}
		}

		$required_message = ($field['required'] === true && empty($smack_field_value));

		$user_field_array = [
			'field_name'           => $smack_field_name,
			'field_label'          => $smack_field_label,
			'field_value'          => $field_array,
			'field_required'       => $field['required'],
			'field_required_alert' => $required_message,
			'field_instructions'   => $instructions,
			'field_multiple'       => $select_multiple,
			'field_null'           => $field['allownull'],
			'field_params'         => $get_users,
			'field_pagetype'       => $page_type,
		];

		if ($source === 'via_group' || $source === 'via_flexible') {
			return $user_field_array;
		}
?>
		<div
			id="<?php echo esc_attr($users_id); ?>"
			class="<?php echo esc_attr($smack_field_name); ?>"
			data-params="<?php echo htmlspecialchars(json_encode($user_field_array), ENT_QUOTES, 'UTF-8'); ?>">
		</div>
<?php
	}

	// Method to fetch all users based on specified roles
	public function get_all_users($roles = [])
	{
		global $wpdb;
		$final_array = [];
		$temp = 0;

		// Fetch all roles if empty
		if (empty($roles)) {
			$roles = array_keys(wp_roles()->roles);
		}

		foreach ($roles as $role) {
			$role = sanitize_text_field($role);
			$users = get_users([
				'role'    => $role,
				'orderby' => 'display_name',
				'order'   => 'ASC',
				'fields'  => ['ID', 'display_name']
			]);

			if (!empty($users)) {
				$user_options = [];
				foreach ($users as $user) {
					$user_options[] = [
						'label' => $user->display_name,
						'value' => $user->ID
					];
				}

				$final_array[$temp]['label'] = $role;
				$final_array[$temp]['options'] = $user_options;
				$temp++;
			}
		}

		return $final_array;
	}
}
