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

class SmackFieldGroup implements FieldRendererInterface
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
		$screen = $options['screen'] ?? '';
		$current_screen = $options['current_screen'] ?? '';
		$postID = $options['postID'] ?? '';

		$group_id = 'tools-engine-' . $field['field_index'];
		$group_name = str_replace('wp-smack-', '', $smack_field_name);
		$sub_fields = $field['subfields'] ?? [];

		$is_required = $field['required'] === true;
		$required_message = $is_required && empty($smack_field_value);
		$smack_field_instructions = $field['instructions'] ?? '';

		// 👇 Generate subfield array
		$sub_field_array = $this->generate_sub_fields_array($sub_fields, $group_name, $screen, $current_screen, $postID, $page_type, $smack_field_name);

		// ✅ Group field params
		$group_data_array = [
			'field_label'           => $smack_field_label,
			'field_name'            => $smack_field_name,
			'field_instructions'    => $smack_field_instructions,
			'field_required'        => $is_required,
			'field_required_alert'  => $required_message,
			'field_page_type'       => $page_type,
			'sub_fields'            => $sub_field_array,
		];

		// 🔸 If used inside a group or flexible, return array (for nesting)
		if ($source === 'via_group' || $source === 'via_flexible') {
			return $group_data_array;
		}

		// ✅ Match your working format
		error_log(print_r($group_data_array, true), 3, '/var/www/html/antony.log');
?>
		<div
			id="<?php echo esc_attr($group_id); ?>"
			class="<?php echo esc_attr($smack_field_name); ?>"
			data-params="<?php echo htmlspecialchars(json_encode($group_data_array), ENT_QUOTES, 'UTF-8'); ?>">
		</div>
<?php
	}


	private function generate_sub_fields_array($sub_fields, $group_name, $screen, $current_screen, $postID, $page_type, $parent_field_name)
	{
		$result = [];

		foreach ($sub_fields as $sub_field) {
			if (empty($sub_field['name'])) continue;

			$sub_name = $sub_field['name'];
			$field_name = "wp-smack-groupField--{$group_name}--{$sub_name}";

			switch ($screen) {
				case 'user':
					global $user_id;
					$field_value = $this->get_meta_value('user', $user_id, $parent_field_name, $sub_field);
					break;
				case 'taxonomy':
					$term_id = str_replace('term_', '', $postID);
					$field_value = $this->get_meta_value('term', $term_id, $parent_field_name, $sub_field);
					break;
				default:
					$field_value = $this->get_meta_value('post', $postID, $parent_field_name, $sub_field);
					break;
			}

			$field_id = "tools-engine-innergroup-" . $sub_field['field_index'];

			if ($sub_field['type'] === 'group' && !empty($sub_field['subfields'])) {
				$nested_group_name = "{$group_name}--{$sub_name}";
				$nested_sub_fields = $this->generate_sub_fields_array(
					$sub_field['subfields'],
					$nested_group_name,
					$screen,
					$current_screen,
					$postID,
					$page_type,
					$parent_field_name
				);

				$result[] = [
					'id' => $field_id,
					'data_params' => [
						'field_required' => $sub_field['required'] ?? false,
						'field_required_alert' => false,
						'field_label' => $sub_field['label'] ?? '',
						'field_instructions' => $sub_field['instructions'] ?? '',
						'field_page_type' => $page_type,
						'sub_fields' => $nested_sub_fields
					]
				];
			} else {
				$result[] = [
					'id' => $field_id,
					'data_params' => self::$smackHelperInst->render_sub_fields(
						$screen,
						$current_screen,
						$field_name,
						$sub_field['label'],
						$field_value,
						$postID,
						$sub_field,
						$page_type,
						'via_group'
					)
				];
			}
		}

		return $result;
	}

	private function get_meta_value($type, $id, $base_key, $sub_field)
	{
		if (strpos($base_key, 'wp-smack-groupField--') !== false) {
			// Handle nested groups dynamically
			$get_group_names = explode('--', $base_key); // e.g. [wp-smack-groupField, parent_grp, child_grp, first_name]

			// Remove prefix
			array_shift($get_group_names); // removes 'wp-smack-groupField'

			// Remove field name (last part)
			$field_name = array_pop($get_group_names); // e.g. 'first_name'

			// Remaining elements are group hierarchy (e.g. [parent_grp, child_grp])
			$group_key = implode('_', $get_group_names); // e.g. 'parent_grp_child_grp'

			$meta_key = "wp-smack-" . $group_key . "_" . $field_name;
		} else {
			// For non-group fields or normal groups
			$meta_key = $base_key . '_' . $sub_field['name'];
		}
		// Relationship fields store additional keys
		if ($sub_field['type'] === 'relationship') {
			switch ($type) {
				case 'user':
					return [
						get_user_meta($id, "{$meta_key}_postType", false),
						get_user_meta($id, "{$meta_key}_taxonomy", false),
						get_user_meta($id, $meta_key, false)
					];
				case 'term':
					return [
						get_term_meta($id, "{$meta_key}_postType", false),
						get_term_meta($id, "{$meta_key}_taxonomy", false),
						get_term_meta($id, $meta_key, false)
					];
				case 'post':
				default:
					return [
						get_post_meta($id, "{$meta_key}_postType", false),
						get_post_meta($id, "{$meta_key}_taxonomy", false),
						get_post_meta($id, $meta_key, false)
					];
			}
		}

		// Standard field types
		switch ($type) {
			case 'user':
				return get_user_meta($id, $meta_key, true);
			case 'term':
				return get_term_meta($id, $meta_key, true);
			case 'post':
			default:
				return get_post_meta($id, $meta_key, true);
		}
	}
}
