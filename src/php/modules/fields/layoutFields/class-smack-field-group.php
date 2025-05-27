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
		$smack_field_instructions = $field['instructions'] ?? '';
		$screen = $options['screen'] ?? '';
		$current_screen = $options['current_screen']  ?? '';
		$postID    = $options['postID'] ?? '';

		$sub_fields = $field['sub_fields'] ?? [];
		$group_name = str_replace('wp-smack-', '', $smack_field_name);

		ob_start();

		switch ($page_type) {
			case 'post':
			case 'taxonomy':
				echo '<div class="mb-3">';
				self::$instance->sub_group_fields_function($field, $smack_field_name, $smack_field_label, $smack_field_value, $smack_field_instructions, $sub_fields, $group_name, $screen, $current_screen, $postID, $page_type);
				echo '</div>';
				break;

			case 'user':
			case 'taxonomy-edit':
?>
				<table class="form-table">
					<tr>
						<th><label><?php echo esc_html($smack_field_label); ?></label></th>
						<td>
							<div class="mb-3">
								<?php
								self::$instance->sub_group_fields_function($field, $smack_field_name, $smack_field_label, $smack_field_value, $smack_field_instructions, $sub_fields, $group_name, $screen, $current_screen, $postID, $page_type);
								?>
							</div>
						</td>
					</tr>
				</table>
		<?php
				break;
		}

		ob_end_flush();
	}

	public function sub_group_fields_function($field, $smack_field_name, $smack_field_label, $smack_field_value, $smack_field_instructions, $sub_fields, $group_name, $screen, $current_screen, $postID, $page_type)
	{
		$sub_field_array = [];
		$group_id = "tools-engine-" . $field['field_index'];

		foreach ($sub_fields as $sub_field) {
			if (empty($sub_field['name'])) continue;

			$sub_name = $sub_field['name'];
			$field_name = "wp-smack-groupField--{$group_name}--{$sub_name}";

			// Determine field value
			switch ($screen) {
				case 'user':
					global $user_id;
					$field_value = $this->get_meta_value('user', $user_id, $smack_field_name, $sub_field);
					break;
				case 'taxonomy':
					$term_id = str_replace('term_', '', $postID);
					$field_value = $this->get_meta_value('term', $term_id, $smack_field_name, $sub_field);
					break;
				default: // post
					$postID = get_the_ID();
					$field_value = $this->get_meta_value('post', $postID, $smack_field_name, $sub_field);
					break;
			}

			$sub_data = [
				'id' => "tools-engine-innergroup-" . $sub_field['field_index'],
			];

			// 🔁 Recursive handling for nested group fields
			if ($sub_field['type'] === 'group' && !empty($sub_field['sub_fields'])) {
				$nested_group_name = "{$group_name}--{$sub_name}";

				// Recursively process nested sub fields
				$nested_sub_field_array = [];
				foreach ($sub_field['sub_fields'] as $nested_sub_field) {
					if (empty($nested_sub_field['name'])) continue;

					$nested_sub_name = $nested_sub_field['name'];
					$nested_field_name = "wp-smack-groupField--{$nested_group_name}--{$nested_sub_name}";
					$nested_field_value = $this->get_meta_value('post', $postID, $nested_field_name, $nested_sub_field);
					error_log(print_r(['nested_field_value' => $nested_field_value], true), 3, '/var/www/html/antony.log');
					// ✅ Nested group within group (recursive call if needed)
					if ($nested_sub_field['type'] === 'group' && !empty($nested_sub_field['sub_fields'])) {
						$nested_data = $this->sub_group_fields_function(
							$nested_sub_field,
							$smack_field_name,
							$nested_sub_field['label'],
							'',
							$nested_sub_field['instructions'] ?? '',
							$nested_sub_field['sub_fields'],
							$nested_group_name . '--' . $nested_sub_name,
							$screen,
							$current_screen,
							$postID,
							$page_type
						);
						$nested_sub_field_array[] = [
							'id' => "tools-engine-innergroup-" . $nested_sub_field['field_index'],
							'data_params' => json_decode(json_encode($nested_data), true),
						];
					} else {
						$nested_sub_field_array[] = [
							'id' => "tools-engine-innergroup-" . $nested_sub_field['field_index'],
							'data_params' => self::$smackHelperInst->render_sub_fields(
								$screen,
								$current_screen,
								$nested_field_name,
								$nested_sub_field['label'],
								$nested_field_value,
								$postID,
								$nested_sub_field,
								$page_type,
								'via_group'
							)
						];
					}
				}

				$sub_data['data_params'] = [
					'field_required' => $sub_field['required'] ?? false,
					'field_required_alert' => false,
					'field_label' => $sub_field['label'] ?? '',
					'field_instructions' => $sub_field['instructions'] ?? '',
					'field_page_type' => $page_type,
					'sub_fields' => $nested_sub_field_array
				];
			} else {
				// 🔤 Regular field
				$sub_data['data_params'] = self::$smackHelperInst->render_sub_fields(
					$screen,
					$current_screen,
					$field_name,
					$sub_field['label'],
					$field_value,
					$postID,
					$sub_field,
					$page_type,
					'via_group'
				);
			}

			$sub_field_array[] = $sub_data;
		}

		$is_required = $field['required'] === true;
		$required_message = $is_required && empty($smack_field_value);

		?>
		<div
			id="<?php echo esc_attr($group_id); ?>"
			field_required="<?php echo esc_attr($is_required); ?>"
			field_required_alert="<?php echo esc_attr($required_message); ?>"
			data-label="<?php echo esc_attr($smack_field_label); ?>"
			data-name="<?php echo esc_attr($smack_field_name); ?>"
			data-page-type="<?php echo esc_attr($page_type); ?>"
			data-instructions="<?php echo esc_attr($smack_field_instructions); ?>"
			data-subfields='<?php echo json_encode($sub_field_array); ?>'>
		</div>
	<?php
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
			//error_log(print_r(['else' => 'true'], true), 3, '/var/www/html/antony.log');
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
