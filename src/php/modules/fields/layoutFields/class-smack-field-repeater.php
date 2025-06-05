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
		error_log(print_r(['field' => $field], true), 3, '/var/www/html/antony.log');

		$instructions = $field['instructions'] ?? '';
		$screen = $options['screen'] ?? '';
		$current_screen = $options['current_screen'] ?? '';
		$postID = $options['postID'] ?? '';
		$sub_fields = $field['sub_fields'] ?? [];

		// Extract top-level repeater key: 'wp-smack-parent_rep' => 'parent_rep'
		$repeater_key = explode('wp-smack-', $smack_field_name)[1] ?? '';

		// Get entity ID and repeater row count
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
		$repeater_rows = $repeater_rows > 0 ? $repeater_rows : 1;
		$repeater_row_array = array_fill(0, $repeater_rows, 0);


		// Updated: use new sub_repeater_fields() with nested index tracking
		$sub_field_array = $this->sub_repeater_fields(
			$sub_fields,
			$repeater_key,
			$repeater_rows,
			$screen,
			$current_screen,
			$entity_id,
			$postID,
			$page_type,
			[] // start with empty indices
		);

		error_log(print_r(['sub_field_array' => $sub_field_array], true), 3, '/var/www/html/antony.log');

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
	private function sub_repeater_fields($sub_fields, $repeater_key, $repeater_rows, $screen, $current_screen, $entity_id, $postID, $page_type, $nested_indices = [])
	{
		$sub_field_array = [];
		$sub_field_array[] = [];
		//error_log(print_r(['repeater_rows' => $repeater_rows], true), 3, '/var/www/html/antony.log');
		for ($row_index = 0; $row_index < $repeater_rows; $row_index++) {
			foreach ($sub_fields as $sub_field) {
				$sub_field_name = $sub_field['name'];
				$field_index = $sub_field['field_index'];
				$field_id = "tools-engine-innerrepeater-{$field_index}";

				// Build current path
				$current_indices = array_merge($nested_indices, [$repeater_key => $row_index]);
				error_log(print_r(['sub_field_type' => $sub_field['type']], true), 3, '/var/www/html/antony.log');
				if ($sub_field['type'] === 'repeater') {
					$nested_repeater_key = $sub_field_name;
					$meta_key_path = implode('_', array_keys($current_indices)) . "_{$sub_field_name}";
					$meta_key = "wp-smack-{$meta_key_path}";
					$nested_repeater_rows = intval($this->get_meta_value($screen, $entity_id, $meta_key, $sub_field));
					$nested_repeater_rows = $nested_repeater_rows > 0 ? $nested_repeater_rows : 1;

					$nested_sub_fields = $sub_field['sub_fields'] ?? [];

					$nested_sub_field_data = $this->sub_repeater_fields(
						$nested_sub_fields,
						$sub_field_name,
						$nested_repeater_rows,
						$screen,
						$current_screen,
						$entity_id,
						$postID,
						$page_type,
						$current_indices
					);
					//error_log(print_r(['nested_sub_field_data' => $nested_sub_field_data], true), 3, '/var/www/html/antony.log');
					$sub_field_array[] = [
						'id' => $field_id,
						'data_params' => $nested_sub_field_data
					];
				} else {
					// Build field_name like: parent_rep__0__child_rep__1__inner_rep__2__deep_rep__0__name
					$field_path = '';
					$field_values = [];
					foreach ($current_indices as $key => $index) {
						$field_path .= "{$key}__{$index}__";
					}
					$field_path .= $sub_field_name;

					$field_name = "wp-smack-repeaterField--{$field_path}";


					if ($sub_field['type'] === 'relationship') {
						$post_type_key = "wp-smack-{$repeater_key}_{$row_index}_postType_{$sub_field_name}";
						$taxonomy_key = "wp-smack-{$repeater_key}_{$row_index}_taxonomy_{$sub_field_name}";

						$field_values[$row_index] = [
							$this->get_meta_value($screen, $entity_id, $post_type_key, $sub_field),
							$this->get_meta_value($screen, $entity_id, $taxonomy_key, $sub_field),
							$this->get_meta_value($screen, $entity_id, $field_name, $sub_field),
						];
					} else {
						$field_values[] = $this->get_meta_value($screen, $entity_id, $field_name, $sub_field);
						$field_values  = !empty($field_values) ? $field_values : '';
					}

					$sub_field_array[] = [
						'id' => $field_id,
						'data_params' => self::$smackHelperInst->render_sub_fields(
							$screen,
							$current_screen,
							$field_name,
							$sub_field['label'],
							$field_values,
							$postID,
							$sub_field,
							$page_type,
							'via_group'
						)
					];
				}
			}
		}

		$sub_field_array[] = [];
		return $sub_field_array;
	}


	private function get_meta_value($screen, $id, $key, $sub_field)
	{
		error_log(print_r(['key' => $key], true), 3, '/var/www/html/antony.log');
		if (strpos($key, 'wp-smack-repeaterField--') !== false) {
			// Handle nested groups dynamically
			$stripped = str_replace('wp-smack-repeaterField--', 'wp-smack-', $key);

			// Split the rest by '__'
			$parts = explode('__', $stripped);

			// Join with underscores
			$meta_key = implode('_', $parts);
		} else {
			// For non-group fields or normal groups
			$meta_key = $key;
		}

		error_log(print_r(['meta_key' => $meta_key], true), 3, '/var/www/html/antony.log');
		if ($screen === 'user') {
			return get_user_meta($id, $meta_key, true);
		} elseif ($screen === 'taxonomy') {
			return get_term_meta($id, $meta_key, true);
		}
		return get_post_meta($id, $meta_key, true);
	}
}
