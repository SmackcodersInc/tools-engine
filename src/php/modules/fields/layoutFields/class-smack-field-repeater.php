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
		$sub_fields = $field['subfields'] ?? [];

		$repeater_key = explode('wp-smack-', $smack_field_name)[1] ?? '';
		$entity_id = 0;
		$repeater_rows = 0;

		// Get saved row count from meta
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

		// Default to 1 row if no saved data
		$repeater_rows = intval($repeater_rows);
		$repeater_rows = $repeater_rows > 0 ? $repeater_rows : 1;
		$repeater_row_array = array_fill(0, $repeater_rows, 0);

		// 🔁 Generate subfield structure for repeater rows
		$sub_field_array = $this->sub_repeater_fields(
			$sub_fields,
			$repeater_key,
			$repeater_rows,
			$screen,
			$current_screen,
			$entity_id,
			$postID,
			$page_type,
			[]
		);

		$repeater_id = "tools-engine-" . $field['field_index'];

		// ✅ Collect all repeater metadata in a single data array
		$group_data_array = [
			'field_label'             => $smack_field_label,
			'field_name'              => $smack_field_name,
			'field_page_type'         => $page_type,
			'field_instructions'      => $instructions,
			'field_required'          => $field['required'],
			'field_required_alert'    => $field['required'],
			'field_subfields'         => $sub_field_array,
			'field_row_array'         => $repeater_row_array,
		];

		// 🔲 Final output
	?>
		<div
			id="<?php echo esc_attr($repeater_id); ?>"
			class="<?php echo esc_attr($smack_field_name); ?>"
			data-params="<?php echo htmlspecialchars(json_encode($group_data_array), ENT_QUOTES, 'UTF-8'); ?>">
		</div>

<?php
	}


	private function sub_repeater_fields($sub_fields, $repeater_key, $repeater_rows, $screen, $current_screen, $entity_id, $postID, $page_type, $parent_indexes = [])
	{
		$sub_field_array = [];

		foreach ($sub_fields as $sub_field) {
			$sub_field_name = $sub_field['name'];
			$sub_field_key  = $sub_field['key'];
			$field_type     = $sub_field['type'];
			$field_index    = $sub_field['field_index'];
			$field_label    = $sub_field['label'];

			$field_values = [];
			$row_array    = [];

			for ($i = 0; $i < $repeater_rows; $i++) {
				// ✅ Accumulate index path (no field keys)
				$current_indexes = array_merge($parent_indexes, [$i]);

				// Meta key construction for value fetching
				$meta_key_path = implode('_', array_merge([$repeater_key], $current_indexes));

				if ($field_type === 'relationship') {
					$meta_key = "wp-smack-{$meta_key_path}_{$sub_field_name}";
					$field_values[$i] = $this->format_relationship_field($repeater_key, $sub_field_name, $i, $screen, $entity_id, $meta_key);
				}

				if ($field_type === 'repeater') {
					$nested_repeater_key = $repeater_key;
					$nested_rows = $this->get_meta_value($screen, $entity_id, "wp-smack-{$meta_key_path}");

					$nested_rows = is_numeric($nested_rows) ? intval($nested_rows) : 0;
					$nested_rows = $nested_rows > 0 ? $nested_rows : 1;
					$row_array = range(0, $nested_rows - 1);

					// 🔁 Recursive call
					$nested_fields = $this->sub_repeater_fields(
						$sub_field['subfields'],
						$nested_repeater_key,
						$nested_rows,
						$screen,
						$current_screen,
						$entity_id,
						$postID,
						$page_type,
						array_merge($current_indexes, [$sub_field_key]) // 👈 include sub_field_key here only for nesting
					);

					$sub_field_array[] = [
						'id'          => 'tools-engine-innerrepeater-' . $field_index,
						'type'        => 'repeater',
						'name'        => $this->format_repeater_field_name($repeater_key, $current_indexes, $sub_field_key),
						'rowArray'    => $row_array,
						'field_subfields' => $nested_fields,
					];
				} else {
					$meta_key = "wp-smack-{$meta_key_path}_{$sub_field_name}";
					$field_values[] = $this->get_meta_value($screen, $entity_id, $meta_key);
				}

				// for non-repeater field, push now
				if ($field_type !== 'repeater') {
					$field_name = $this->format_repeater_field_name($repeater_key, $current_indexes, $sub_field_name);

					$sub_field_array[] = [
						'id'          => 'tools-engine-innerrepeater-' . $field_index,
						'type'        => $field_type,
						'name'        => $field_name,
						'data_params' => self::$smackHelperInst->render_sub_fields(
							$screen,
							$current_screen,
							$field_name,
							$field_label,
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

		return $sub_field_array;
	}
	private function format_repeater_field_name($repeater_key, $indexes, $sub_field_name)
	{
		$parts = array_merge([$repeater_key], $indexes, [$sub_field_name]);
		$output = [];

		foreach ($parts as $part) {
			// Only wrap pure numbers with double underscores, leave others as-is
			if (is_numeric($part)) {
				$output[] = '__' . $part . '__';
			} else {
				$output[] = $part;
			}
		}

		// Now combine and replace: collapse any accidental triple underscores
		$name = 'wp-smack-repeaterField--' . implode('_', $output);

		// 🧼 Final clean-up: Replace any 3+ underscores with 2
		return preg_replace('/_{3,}/', '__', $name);
	}

	private function format_relationship_field($repeater_key, $sub_field_name, $index, $screen, $entity_id, $meta_key)
	{

		$post_type_key = "{$meta_key}_postType";
		$taxonomy_key  = "{$meta_key}_taxonomy";
		$base_key      = $meta_key;

		$post_type_val = $this->get_meta_value($screen, $entity_id, $post_type_key);
		$taxonomy_val  = $this->get_meta_value($screen, $entity_id, $taxonomy_key);
		$related_ids   = $this->get_meta_value($screen, $entity_id, $base_key);


		$post_type_array = [];
		if (is_array($post_type_val) && isset($post_type_val['label'], $post_type_val['value'])) {
			$post_type_array[] = [
				'label' => $post_type_val['label'],
				'value' => $post_type_val['value'],
			];
		}

		$taxonomy_array = [];
		if (is_array($taxonomy_val)) {
			foreach ($taxonomy_val as $item) {
				if (is_array($item)) {
					$taxonomy_array = array_merge($taxonomy_array, $item);
				} else {
					$taxonomy_array[] = $item;
				}
			}
		}

		$related_ids_array = [];
		if (is_array($related_ids)) {
			foreach ($related_ids as $item) {
				if (is_array($item)) {
					$related_ids_array = array_merge($related_ids_array, $item);
				} else {
					$related_ids_array[] = $item;
				}
			}
		}

		$final_array = [
			$post_type_array,     // e.g. [['label' => 'page', 'value' => 'page']]
			[$taxonomy_array],    // wrap in array to match expected structure: [ [ ... ] ]
			[$related_ids_array], // wrap in array to match expected structure: [ [ ... ] ]
		];

		return $final_array;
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

	// private function sub_repeater_fields($sub_fields, $repeater_key, $repeater_rows, $screen, $current_screen, $entity_id, $postID, $page_type, $parent_indexes = [])
	// {
	// 	$sub_field_array = [];

	// 	foreach ($sub_fields as $sub_field) {
	// 		$sub_field_name = $sub_field['name'];
	// 		$field_type     = $sub_field['type'];
	// 		$field_index    = $sub_field['field_index'];
	// 		$field_label    = $sub_field['label'];

	// 		$field_values = [];
	// 		$row_array    = [];

	// 		for ($i = 0; $i < $repeater_rows; $i++) {
	// 			$current_indexes = array_merge($parent_indexes, [$i]);

	// 			// DB meta key path (with underscores)
	// 			$meta_key_path = implode('_', array_merge([$repeater_key], $current_indexes));

	// 			// HTML field name path (with double dashes)
	// 			$html_name_path = implode('--', array_merge([$repeater_key], $current_indexes));
	// 			if ($field_type === 'relationship') {
	// 				$meta_key = "wp-smack-{$meta_key_path}_{$sub_field_name}";
	// 				$field_values[$i] = $this->format_relationship_field($repeater_key, $sub_field_name, $i, $screen, $entity_id, $meta_key);
	// 			}
	// 			if ($field_type === 'repeater') {
	// 				$nested_repeater_key = "wp-smack-{$repeater_key}_" . implode('_', $current_indexes) . "_{$sub_field_name}";
	// 				$nested_rows = $this->get_meta_value($screen, $entity_id, $nested_repeater_key);
	// 				$row_array   = range(0, $nested_rows - 1);

	// 				$nested_fields = $this->sub_repeater_fields(
	// 					$sub_field['subfields'],
	// 					"{$repeater_key}_{$i}_{$sub_field_name}", // safe for meta keys
	// 					$nested_rows,
	// 					$screen,
	// 					$current_screen,
	// 					$entity_id,
	// 					$postID,
	// 					$page_type,
	// 					[] // reset indexes here
	// 				);

	// 				$sub_field_array[] = [
	// 					'id'         => 'tools-engine-innerrepeater-' . $field_index,
	// 					'type'       => 'repeater',
	// 					'name'       => "wp-smack-repeaterField--{$repeater_key}--{$sub_field_name}",
	// 					'rowArray'   => $row_array,
	// 					'data_params' => $nested_fields,
	// 				];
	// 			} else {
	// 				// Correct meta key for DB
	// 				$meta_key = "wp-smack-{$meta_key_path}_{$sub_field_name}";
	// 				$field_values[] = $this->get_meta_value($screen, $entity_id, $meta_key);
	// 			}
	// 		}

	// 		if ($field_type !== 'repeater') {
	// 			// Fix HTML field name using -- format, excluding numeric indexes
	// 			$field_name = "wp-smack-repeaterField--" . implode('--', array_merge(
	// 				[$repeater_key],
	// 				$current_indexes,
	// 				[$sub_field_name]
	// 			));
	// 			$sub_field_array[] = [
	// 				'id'         => 'tools-engine-innerrepeater-' . $field_index,
	// 				'type'       => $field_type,
	// 				'name'       => $field_name,
	// 				'data_params' => self::$smackHelperInst->render_sub_fields(
	// 					$screen,
	// 					$current_screen,
	// 					$field_name,
	// 					$field_label,
	// 					$field_values,
	// 					$postID,
	// 					$sub_field,
	// 					$page_type,
	// 					'via_group'
	// 				)
	// 			];
	// 		}
	// 	}

	// 	return $sub_field_array;
	// }
}
