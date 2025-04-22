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
		$smack_field_instructions = $field['instructions'] ?? '';
		$screen = $options['screen'] ?? '';
		$current_screen = $options['current_screen']  ?? '';
		$postID    = $options['postID'] ?? '';

		$sub_fields = $field['sub_fields'] ?? [];
		$extract_repeater_name = explode('wp-smack-', $smack_field_name);
		$repeater_key = $extract_repeater_name[1] ?? '';

		// Fetch row count based on screen
		$repeater_rows = 0;
		$entity_id = 0;

		if ($screen === 'user') {
			global $user_id;
			$entity_id = $user_id;
			$repeater_rows = get_user_meta($user_id, $smack_field_name, true);
		} elseif ($screen === 'taxonomy') {
			$term_id_parts = explode('term_', $postID);
			$entity_id = intval($term_id_parts[1]);
			$repeater_rows = get_term_meta($entity_id, $smack_field_name, true);
		} else {
			$entity_id = get_the_ID();
			$repeater_rows = get_post_meta($entity_id, $smack_field_name, true);
		}

		$repeater_rows = intval($repeater_rows);
		$repeater_row_array = array_fill(0, $repeater_rows, 0);
		$sub_field_array = [[]]; // Index 0 is usually reserved or unused in this logic
		$temp = 1;

		foreach ($sub_fields as $sub_field) {
			$sub_field_name = $sub_field['name'];
			$field_name = "wp-smack-repeaterField--{$repeater_key}--{$sub_field_name}";
			$field_values = [];

			for ($i = 0; $i < $repeater_rows; $i++) {
				$base_key = "wp-smack-{$repeater_key}_{$i}_{$sub_field_name}";

				if ($sub_field['type'] === 'relationship') {
					$post_type_key = "wp-smack-{$repeater_key}_{$i}_postType_{$sub_field_name}";
					$taxonomy_key = "wp-smack-{$repeater_key}_{$i}_taxonomy_{$sub_field_name}";

					$field_values[$i] = [
						$this->get_meta_value($screen, $entity_id, $post_type_key),
						$this->get_meta_value($screen, $entity_id, $taxonomy_key),
						$this->get_meta_value($screen, $entity_id, $base_key),
					];
				} else {
					$field_values[] = $this->get_meta_value($screen, $entity_id, $base_key);
				}
			}

			$sub_field_array[$temp]['id'] = "tools-engine-innerrepeater-" . $sub_field['field_index'];
			$sub_field_array[$temp]['data_params'] = self::$smackHelperInst->render_sub_fields(
				$screen,
				$current_screen,
				$field_name,
				$sub_field['label'],
				$field_values,
				$postID,
				$sub_field,
				$page_type,
				'via_group'
			);

			$temp++;
		}

		// Empty slot to ensure consistency
		$sub_field_array[$temp] = [];
		$repeater_id = "tools-engine-" . $field['field_index'];
?>
		<div
			id="<?php echo esc_attr($repeater_id); ?>"
			field-required="<?php echo esc_attr($field['required']); ?>"
			repeatFieldRequiredAlert="<?php echo esc_attr($field['required']); ?>"
			data-label="<?php echo esc_attr($smack_field_label); ?>"
			data-name="<?php echo esc_attr($smack_field_name); ?>"
			data-page-type="<?php echo esc_attr($page_type); ?>"
			data-instructions="<?php echo esc_attr($smack_field_instructions); ?>"
			data-subfields="<?php echo htmlspecialchars(json_encode($sub_field_array), ENT_QUOTES, 'UTF-8'); ?>"
			data-rowArray="<?php echo htmlspecialchars(json_encode($repeater_row_array), ENT_QUOTES, 'UTF-8'); ?>">
		</div>
<?php
	}

	private function get_meta_value($screen, $id, $key)
	{
		if ($screen === 'user') {
			return get_user_meta($id, $key, true);
		} elseif ($screen === 'taxonomy') {
			return get_term_meta($id, $key, true);
		}
		return get_post_meta($id, $key, true);
	}
}
