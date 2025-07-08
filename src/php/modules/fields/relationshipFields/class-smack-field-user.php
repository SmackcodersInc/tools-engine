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

	public function render_user_field($field, $smack_field_name, $smack_field_label, $smack_field_value, $smack_field_instructions, $field_array, $page_type, $source)
	{
		$users_id = "tools-engine-" . $field['field_index'];
		$get_users = self::$instance->get_all_users($field['filter_by_role']);
		$select_multiple = $field['selectmulitplevalues'] ? true : false;
		if ($field['allow_null'] == '' && empty($field_array)) {
			if (!is_array($smack_field_value)) {
				if (isset($get_users[0]['options'])) {
					$first_level = $get_users[0]['options'];
					if (isset($first_level[0])) {
						$field_array[0] = $first_level[0];
					}
				}
			}
			//For repeater
			if (strstr($smack_field_name, 'wp-smack-repeaterField')) {
				if (isset($get_users[0]['options'])) {
					$first_level = $get_users[0]['options'];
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

		$user_field_array = array(
			'field_name' => $smack_field_name,
			'field_label' => $smack_field_label,
			'field_value' => $field_array,
			'field_required' => $field['required'],
			'field_required_alert' => $required_message,
			'field_instructions' => $smack_field_instructions,
			'field_multiple' => $select_multiple,
			'field_null' => $field['allow_null'],
			'field_params' => $get_users,
			'field_pagetype' => $page_type,
		);

		if ($source == 'via_group' || $source === 'via_flexible') {
			return $user_field_array;
		}

?><div
			id="<?php echo esc_attr($users_id) ?>"
			data-params="<?php echo htmlspecialchars(json_encode($user_field_array), ENT_QUOTES, 'UTF-8'); ?>">
		</div>
	<?php
	}

	// Method to fetch all users based on specified roles
	public function get_all_users($filter_roles)
	{
		global $wpdb, $wp_roles;

		$all_roles = $wp_roles->role_names;
		$all_users_array = [];
		$role_index = 0;

		// Filter roles if any roles are specified in the filter
		if (!empty($filter_roles)) {
			$filtered_roles = array_column($filter_roles, 'value');
			$all_roles = array_intersect($all_roles, $filtered_roles);
		}

		// Loop through each role and fetch users
		foreach ($all_roles as $role_key => $role_label) {
			$args = [
				'role'    => $role_key,
				'orderby' => 'ID',
				'order'   => 'ASC',
			];
			$users = get_users($args);

			$user_options = [];
			$user_index = 0;

			// Prepare label-value pairs for each user
			foreach ($users as $user) {
				$user_name = $user->data->user_login . '(' . $user->data->display_name . ')';
				$user_id = $user->data->ID;

				$user_options[$user_index]['label'] = $user_name;
				$user_options[$user_index]['value'] = $user_id;
				$user_index++;
			}

			// Group users by role label
			$all_users_array[$role_index]['label'] = $role_label;
			$all_users_array[$role_index]['options'] = $user_options;
			$role_index++;
		}

		return $all_users_array;
	}

	// Render user field on the UI or return data based on context
	public function render($field, $smack_field_name, $smack_field_label, $smack_field_value, $page_type, $source, $field_array)
	{
		$instructions = $field['instructions'];
		$users_id = "tools-engine-" . $field['field_index'];
		$get_users = self::$instance->get_all_users($field['filter_by_role']);

		$select_multiple = !empty($field['selectmulitplevalues']) ? true : false;

		// Set default value if field is required and value is not set
		if ($field['allow_null'] == '' && empty($field_array)) {
			if (!is_array($smack_field_value)) {
				if (isset($get_users[0]['options'][0])) {
					$field_array[0] = $get_users[0]['options'][0];
				}
			}

			// Handle default value for repeater field
			if (strstr($smack_field_name, 'wp-smack-repeaterField')) {
				if (isset($get_users[0]['options'][0])) {
					$field_array[0][0] = $get_users[0]['options'][0];
				}
			}
		}

		// Set required validation message
		$required_message = ($field['required'] === true && empty($smack_field_value));

		// Prepare field configuration array
		$user_field_array = [
			'field_name'           => $smack_field_name,
			'field_label'          => $smack_field_label,
			'field_value'          => $field_array,
			'field_required'       => $field['required'],
			'field_required_alert' => $required_message,
			'field_instructions'   => $instructions,
			'field_multiple'       => $select_multiple,
			'field_null'           => $field['allow_null'],
			'field_params'         => $get_users,
			'field_pagetype'       => $page_type,
		];

		// Return array if rendering via group logic
		if ($source == 'via_group' || $source === 'via_flexible') {
			return $user_field_array;
		}

		// Output HTML container with encoded user field data
	?>
		<div
			id="<?php echo esc_attr($users_id); ?>"
			class="<?php echo esc_attr($smack_field_name); ?>"
			data-params="<?php echo htmlspecialchars(json_encode($user_field_array), ENT_QUOTES, 'UTF-8'); ?>">
		</div>
<?php
	}
}
