<?php

/**
 * Tools Engine plugin file. 
 *
 * Copyright (C) 2010-2020, Smackcoders Inc - info@smackcoders.com 
 */

namespace Smackcoders\TOOLSENGINE;

if (! defined('ABSPATH')) {
	die;
}

/**
 * Class LocationRule
 * @package Smackcoders\TOOLSENGINE
 */
class FieldGroup
{
	protected static $instance = null, $plugin, $helperInst, $fieldInst, $postinst, $themeCodeInst;

	/**
	 * FieldGroup constructor.
	 */
	public function __construct() {}

	/**
	 * FieldGroup Instances
	 */
	public static function getInstance()
	{
		if (null == self::$instance) {
			self::$instance = new self;
			self::$plugin = Plugin::getInstance();
			self::$helperInst = UltimateHelper::getInstance();
			self::$fieldInst =  UltimateFields::getInstance();
			self::$postinst = PostView::getInstance();
			self::$themeCodeInst = SmackThemeCode::getInstance();
			self::$instance->doHooks();
		}
		return self::$instance;
	}

	public function postToolsParamsRule()
	{
		global $wpdb;

		$field_id = explode(",", sanitize_text_field($_POST['exportField']));
		sort($field_id);

		foreach ($field_id as $selected_id) {
			$response_field_group = $wpdb->get_results("SELECT * FROM {$wpdb->prefix}posts WHERE ID = $selected_id");

			$response_sub_group = $wpdb->get_results("SELECT * FROM {$wpdb->prefix}posts WHERE post_parent = $selected_id");

			unset($json_sub_group);

			foreach ($response_sub_group as $sub_group) {
				$sub_group->post_content = unserialize($sub_group->post_content);

				if ($sub_group->post_content['type'] == 'group') {
					$parent_group_id = $sub_group->ID;

					$child_group = $wpdb->get_results("SELECT * FROM {$wpdb->prefix}posts WHERE post_parent = $parent_group_id");
					$child_group_fields = [];

					foreach ($child_group as $child) {
						$child->post_content = unserialize($child->post_content);
						$child_group_fields[] = (object)array(
							'key' => $child->post_name,
							'title' => $child->post_title,
							'content' => $child->post_content,
							'menu_order' => $child->menu_order,
						);
					}

					$json_sub_group[] = (object)array(
						'key' => $sub_group->post_name,
						'title' => $sub_group->post_title,
						'content' => $sub_group->post_content,
						'group_sub_fields' => $child_group_fields,
						'menu_order' => $sub_group->menu_order,
					);
				} elseif ($sub_group->post_content['type'] == 'repeater') {
					$parent_repeater_id = $sub_group->ID;
					$child_repeater_fields = [];

					$child_repeater = $wpdb->get_results("SELECT * FROM {$wpdb->prefix}posts WHERE post_parent = $parent_repeater_id");

					foreach ($child_repeater as $child) {
						$child->post_content = unserialize($child->post_content);
						$child_repeater_fields[] = (object)array(
							'key' => $child->post_name,
							'title' => $child->post_title,
							'content' => $child->post_content,
							'menu_order' => $child->menu_order,
						);
					}

					$json_sub_group[] = (object)array(
						'key' => $sub_group->post_name,
						'title' => $sub_group->post_title,
						'content' => $sub_group->post_content,
						'repeater_sub_fields' => $child_repeater_fields,
						'menu_order' => $sub_group->menu_order,
					);
				} else {
					$json_sub_group[] = (object)array(
						'key' => $sub_group->post_name,
						'title' => $sub_group->post_title,
						'content' => $sub_group->post_content,
						'menu_order' => $sub_group->menu_order,
					);
				}
			}

			foreach ($response_field_group as $field_group) {
				$field_group->post_content = unserialize($field_group->post_content);
				$json_field_group[] = (object)array(
					'key' => $field_group->post_name,
					'title' => $field_group->post_title,
					'fields' => $json_sub_group,
					'content' => $field_group->post_content,
					'menu_order' => $field_group->menu_order,
				);
			}
		}

		echo wp_json_encode($json_field_group);
		wp_die();
	}

	public function importToolsParams()
	{
		global $wpdb;

		$import_field_group = json_decode(stripslashes($_POST['importedValue']));

		foreach ($import_field_group as $field_group) {

			$wpdb->insert("{$wpdb->prefix}posts", array(
				'post_name' => $field_group->key,
				'post_title' => $field_group->title,
				'post_excerpt' => strtolower($field_group->title),
				'post_content' => serialize(json_decode(json_encode($field_group->content), true)),
				'post_type' => 'tools-engine',
				'menu_order' => $field_group->menu_order,
				'post_date' => date("y-m-d h:i:s"),
				'post_date_gmt' => date("y-m-d h:i:s"),
				'post_modified' => date("y-m-d h:i:s"),
				'post_modified_gmt' => date("y-m-d h:i:s"),
			));

			$last_id = $wpdb->insert_id;

			foreach ($field_group->fields as $sub_group) {
				$wpdb->insert("{$wpdb->prefix}posts", array(
					'post_name' => $sub_group->key,
					'post_title' => $sub_group->title,
					'post_excerpt' => strtolower($sub_group->title),
					'post_content' => serialize(json_decode(json_encode($sub_group->content), true)),
					'post_parent' => $last_id,
					'post_type' => 'smack-field',
					'menu_order' => $sub_group->menu_order,
					'post_date' => date("y-m-d h:i:s"),
					'post_date_gmt' => date("y-m-d h:i:s"),
					'post_modified' => date("y-m-d h:i:s"),
					'post_modified_gmt' => date("y-m-d h:i:s"),
				));

				if ($sub_group->content->type == 'group') {
					$parent_group_id = $wpdb->insert_id;

					foreach ($sub_group->group_sub_fields as $group_child) {
						$wpdb->insert("{$wpdb->prefix}posts", array(
							'post_name' => $group_child->key,
							'post_title' => $group_child->title,
							'post_excerpt' => strtolower($group_child->title),
							'post_content' => serialize(json_decode(json_encode($group_child->content), true)),
							'post_parent' => $parent_group_id,
							'post_type' => 'smack-field',
							'menu_order' => $group_child->menu_order,
							'post_date' => date("y-m-d h:i:s"),
							'post_date_gmt' => date("y-m-d h:i:s"),
							'post_modified' => date("y-m-d h:i:s"),
							'post_modified_gmt' => date("y-m-d h:i:s"),
						));
					}
				}

				if ($sub_group->content->type == 'repeater') {
					$parent_repeater_id = $wpdb->insert_id;

					foreach ($sub_group->repeater_sub_fields as $repeater_child) {
						$wpdb->insert("{$wpdb->prefix}posts", array(
							'post_name' => $repeater_child->key,
							'post_title' => $repeater_child->title,
							'post_excerpt' => strtolower($repeater_child->title),
							'post_content' => serialize(json_decode(json_encode($repeater_child->content), true)),
							'post_parent' => $parent_repeater_id,
							'post_type' => 'smack-field',
							'menu_order' => $repeater_child->menu_order,
							'post_date' => date("y-m-d h:i:s"),
							'post_date_gmt' => date("y-m-d h:i:s"),
							'post_modified' => date("y-m-d h:i:s"),
							'post_modified_gmt' => date("y-m-d h:i:s"),
						));
					}
				}
			}
		}
		// echo wp_json_encode("Imported Successfully");
		wp_die();
	}

	public static function doHooks()
	{
		add_action('wp_ajax_saveFields', array(self::$instance, 'postSave'), 10, 2);
		add_action('wp_ajax_sendIdAction', array(self::$instance, 'editAction'), 10, 2);
		add_action('wp_ajax_smack_group_add_fields', array(self::$instance, 'smack_group_add_fields'));
		add_action('wp_ajax_smack_add_groups', array(self::$instance, 'smack_add_groups'));
		add_action('wp_ajax_smack_delete_field', array(self::$instance, 'smack_delete_field'));
		add_action('wp_ajax_ultimate_group_field', array(self::$instance, 'ultimate_group_field'));
		add_action('wp_ajax_createCustomTaxonomy', array(self::$instance, 'createTerms'));
		add_action('wp_ajax_UpdatePostContent', array(self::$instance, 'UpdatePostContent'));
		add_action('wp_ajax_smack_delete_sub_field', array(self::$instance, 'smack_delete_subfield'));

		// ajax for import and export Tools
		add_action('wp_ajax_postToolsParamsRule', array(self::$instance, 'postToolsParamsRule'));
		add_action('wp_ajax_importToolsParams', array(self::$instance, 'importToolsParams'));
	}

	/**
	 * Remove duplicate choices from a <br /> separated string
	 *
	 * @param string $choices A string of choices separated by <br /> (e.g., "male<br />female<br />male")
	 * @return string Cleaned-up string with unique choices (e.g., "male<br />female")
	 */
	public static function remove_duplicateChoice($choices)
	{
		// Split choices by <br /> into an array
		$choiceArray = explode('<br />', $choices);

		// Remove duplicate entries and reindex the array
		$uniqueChoices = array_values(array_unique($choiceArray));

		// Combine the unique choices back into a string
		return implode('<br />', $uniqueChoices);
	}

	public static function postSave($post_id)
	{
		check_ajax_referer('smack-tools-engine-key', 'securekey');
		global $wpdb;

		// Handle deletion of a field group
		if (sanitize_text_field($_POST['active']) === 'Delete') {
			$group_name = sanitize_text_field($_POST['field_group_name']);

			// Get the group ID
			$get_group_id = $wpdb->get_var(
				$wpdb->prepare(
					"SELECT ID FROM {$wpdb->prefix}posts WHERE post_type = %s AND post_title = %s",
					'tools-engine',
					$group_name
				)
			);

			// Trash all fields under the group
			$check_for_fields = $wpdb->get_results(
				$wpdb->prepare(
					"SELECT * FROM {$wpdb->prefix}posts WHERE post_parent = %d AND post_type = %s",
					$get_group_id,
					'smack-field'
				),
				ARRAY_A
			);
			if (!empty($check_for_fields)) {
				foreach ($check_for_fields as $fields) {
					wp_trash_post($fields['ID']);
				}
			}

			// Trash the group itself
			wp_trash_post($get_group_id);

			// Return response
			$response['success'] = false;
			$response['url'] = admin_url() . 'edit.php?post_type=tools-engine';
			echo wp_json_encode($response);
			wp_die();
		}

		// Parse field group settings
		$location = json_decode(stripslashes(sanitize_text_field($_POST['ultimate_field_group'])), true);
		$position = json_decode(wp_unslash(sanitize_text_field($_POST['position'])), true);
		$style = json_decode(wp_unslash(sanitize_text_field($_POST['style'])), true);
		$type_rule = sanitize_text_field($_POST['type_rule']);

		if ($type_rule === 'advanced') {
			foreach ($location as $values) {
				if (is_array($values)) {
					$locations = $values[0];
					$posttypes = $values[0]['group_0'][0]['rule_0'][0]['param'];
					$posttype = $values[0]['group_0'][0]['rule_0'][2]['value'];
				}
			}
		} else {
			$locations = $location;
		}

		$labelins = json_decode(wp_unslash(sanitize_text_field($_POST['label_placement'])), true);
		$inst = json_decode(wp_unslash(sanitize_text_field($_POST['instruction_placement'])), true);
		$hide = json_decode(wp_unslash(sanitize_text_field($_POST['hide_on_screen'])), true);

		// Skip if this is an autosave or revision.
		if (wp_is_post_revision($post_id)) {
			return $post_id;
		}

		// Validate presence of custom fields
		if (!empty(wp_kses_post($_POST['ultimate_smack_fields']))) {
			$fields = json_decode(stripslashes(wp_kses_post($_POST['ultimate_smack_fields'])), true);
			$check_fdlabel = self::$instance->CheckFieldLabelisempty($fields);
			if ($check_fdlabel !== 'Not Empty') {
				echo wp_json_encode([
					'success' => false,
					'message' => $check_fdlabel
				]);
				wp_die();
			}

			if (empty($_POST['field_group_name'])) {
				echo wp_json_encode([
					'success' => false,
					'message' => 'Group name is mandatory'
				]);
				wp_die();
			}
		}

		// Prepare the field group array
		$fieldGroup = [
			'ID' => 0,
			'key' => sanitize_text_field($_POST['key']),
			'title' => sanitize_text_field($_POST['field_group_name']),
			'location' => $locations,
			'menu_order' => 0,
			'position' => $position['value'],
			'style' => $style['value'],
			'label_placement' => $labelins['value'],
			'instruction_placement' => $inst['value'],
			'hide_on_screen' => [],
			'active' => sanitize_text_field($_POST['active']),
			'description' => sanitize_text_field($_POST['description']),
			'type_rule' => $type_rule,
		];

		// Parse URL for group ID and action
		$url = esc_url_raw($_POST['url']);
		$parse = parse_url($url, PHP_URL_QUERY);
		parse_str($parse, $parsed_query);

		$id = isset($parsed_query['post']) ? $parsed_query['post'] : 0;
		$action = isset($parsed_query['action']) ? $parsed_query['action'] : 'new';

		$required_fields = [];

		// Handle fields
		if (!empty(wp_kses_post($_POST['ultimate_smack_fields']))) {
			$field = json_decode(stripslashes(wp_kses_post($_POST['ultimate_smack_fields'])), true);
			// $field = [
			// 	[
			// 		'uJaHS' => [
			// 			['ID' => 0],
			// 			['field_index' => 'number-oKMZt'],
			// 			['flagclone' => ''],
			// 			['cloneIndex' => 0],
			// 			['field_name' => 'pin_number'],
			// 			['label' => 'pin_number'],
			// 			['name' => 'pin_number'],
			// 			['type' => 'number'],
			// 			['instructions' => ''],
			// 			['required' => ''],
			// 			['default_value' => ''],
			// 			['placeholder' => ''],
			// 			['prepend' => ''],
			// 			['append' => ''],
			// 			['minimum_value' => ''],
			// 			['maximum_value' => ''],
			// 			['step_size' => ''],
			// 		]
			// 	],
			// 	[
			// 		'uJaHS' => [
			// 			['ID' => 0],
			// 			['field_index' => 'number-oJMZt'],
			// 			['flagclone' => ''],
			// 			['cloneIndex' => 0],
			// 			['field_name' => 'code'],
			// 			['label' => 'code'],
			// 			['name' => 'code'],
			// 			['type' => 'number'],
			// 			['instructions' => ''],
			// 			['required' => ''],
			// 			['default_value' => ''],
			// 			['placeholder' => ''],
			// 			['prepend' => ''],
			// 			['append' => ''],
			// 			['minimum_value' => ''],
			// 			['maximum_value' => ''],
			// 			['step_size' => ''],
			// 		]
			// 	],
			// 	[
			// 		'x4hTf' => [
			// 			['ID' => 1],
			// 			['field_index' => 'textfield-QqTof'],
			// 			['flagclone' => ''],
			// 			['cloneIndex' => 0],
			// 			['field_name' => 'textfield'],
			// 			['label' => 'first name'],
			// 			['name' => 'first_name'],
			// 			['type' => 'textfield'],
			// 			['instructions' => ''],
			// 			['required' => ''],
			// 			['default_value' => ''],
			// 			['placeholder' => ''],
			// 			['prepend' => ''],
			// 			['append' => ''],
			// 			['maxlength' => ''],
			// 			['conditional_logic' => [
			// 				'status' => 1,
			// 				'rules' => [
			// 					['field' => 'pin_number', 'operator' => '>', 'value' => '10']
			// 				],
			// 				'logic_type' => 'and'
			// 			]]
			// 		]
			// 	],
			// 	[
			// 		'x4hTf' => [
			// 			['ID' => 1],
			// 			['field_index' => 'textfield-QqTif'],
			// 			['flagclone' => ''],
			// 			['cloneIndex' => 0],
			// 			['field_name' => 'textfield'],
			// 			['label' => 'last_name'],
			// 			['name' => 'last_name'],
			// 			['type' => 'textfield'],
			// 			['instructions' => ''],
			// 			['required' => ''],
			// 			['default_value' => ''],
			// 			['placeholder' => ''],
			// 			['prepend' => ''],
			// 			['append' => ''],
			// 			['maxlength' => ''],
			// 			['conditional_logic' => [
			// 				'status' => 1,
			// 				'rules' => [
			// 					['field' => 'code', 'operator' => '>', 'value' => '10']
			// 				],
			// 				'logic_type' => 'and'
			// 			]]
			// 		]
			// 	]
			// ];
			// $field = [
			// 	[
			// 		'N4bXt' => [
			// 			['ID' => 736],
			// 			['field_index' => 'textfield-QqTof'],
			// 			['flagclone' => ''],
			// 			['cloneIndex' => 0],
			// 			['field_name' => 'textfield'],
			// 			['label' => 'first name'],
			// 			['name' => 'first_name'],
			// 			['type' => 'textfield'],
			// 			['instructions' => ''],
			// 			['required' => ''],
			// 			['default_value' => ''],
			// 			['placeholder' => ''],
			// 			['prepend' => ''],
			// 			['append' => ''],
			// 			['maxlength' => ''],
						// ['conditional_logic' => [
						// 	'status' => 1,
						// 	'rules' => [
						// 		['field' => 'tax', 'operator' => '>', 'value' => 2]
						// 	],
						// 	'logic_type' => 'and'
						// ]]
			// 		]
			// 	],
			// 	[
			// 		'EJj2a' => [
			// 			['ID' => 1],
			// 			['field_index' => 'taxonomy-erShM'],
			// 			['flagclone' => ''],
			// 			['cloneIndex' => 0],
			// 			['field_name' => 'taxonomy'],
			// 			['label' => 'tax'],
			// 			['name' => 'tax'],
			// 			['type' => 'taxonomy'],
			// 			['instructions' => ''],
			// 			['required' => ''],
			// 			['taxonomy' => [
			// 				'label' => 'category',
			// 				'value' => 'category'
			// 			]],
			// 			['appearance' => [
			// 				'label' => 'Checkbox',
			// 				'value' => 'Checkbox'
			// 			]],
			// 			['create_terms' => ''],
			// 			['return_value' => [
			// 				['termobject' => 1],
			// 				['termid' => '']
			// 			]]
			// 		]
			// 	]
			// ];
			$field = self::$instance->inject_conditional_logic_types($field);

			if (!empty($field)) {
				$grp = self::$instance->updateFieldGroup($fieldGroup, $url, $id);
				$Id = $grp['ID'];
			} else {
				echo wp_json_encode([
					'success' => false,
					'message' => 'custom fields not found'
				]);
				wp_die();
			}
			$key = json_decode(stripslashes(sanitize_text_field($_POST['key'])), true);
			foreach ($field as $index => $fieldGroup) {
				foreach ($fieldGroup as $fieldKey => $fieldEntries) {

					$newField = array();

					// Flatten the field entries into one array [] instead of [[]]
					foreach ($fieldEntries as $entry) {
						foreach ($entry as $key => $value) {
							$newField[$key] = $value;
						}
					}

					// Default value for specific fields
					$specific = false;

					//Returns the value of 'save' from $newField and removes it; if not found, returns 'meta'
					$save = self::$helperInst->formattedVar($newField, 'save');

					if ($save === 'meta') {
						$specific = ['menu_order', 'post_parent'];
					}

					// Set default parent if not already defined
					if (!isset($newField['parent'])) {
						$newField['parent'] = $Id;
					}

					// Clean up choices if field type requires unique options
					if (in_array($newField['type'], ['checkbox', 'radiobutton', 'select', 'buttongroup'])) {
						$newField['choices'] = self::$instance->remove_duplicateChoice($newField['choices']);
					}
					if (in_array($newField['type'], ['clone'])) {
						foreach ($newField['fields'] as $i => $grp_field) {
							if (isset($grp_field['label']) && strpos($grp_field['label'], 'All fields from') !== false) {
								$group_name = self::$instance->extractGroupName($grp_field['label']);
								if ($group_name) {
									$group_fields = self::$instance->getFieldsFromGroup($group_name, $field, $key);
									// Insert group fields after current field
									array_splice($newField['fields'], $i + 1, 0, $group_fields);
									// Remove the "All fields from..." item itself
									unset($newField['fields'][$i]);
									$newField['fields'] = array_values($newField['fields']); // reindex array keys properly
								}
							}
						}
					}
					// Update the field using field instance logic
					$updatedField = self::$fieldInst->updateField($newField, $specific, $action, $index);

					// Track required fields for validation/UI
					if (!empty($updatedField['required'])) {
						$required_fields[] = 'wp-smack-' . $updatedField['_name'];
					}
				}
			}
		}

		// Save required field list to options
		update_option('wp_smack_required_fields', $required_fields);

		// Prepare field group response
		$field_grp_array['title'] = $grp['title'];
		$fields = self::$fieldInst->getFields($grp['ID']);

		$result = [
			'success' => !empty($fields),
			'field_group_name' => $grp['title'],
			'fields' => $fields,
			'url' => admin_url('post.php?post=' . $grp['ID'] . '&action=edit'),
			'location' => $grp['location'],
			'code' => self::$themeCodeInst->smack_theme_code($grp['ID'])
		];

		// For advanced type rules, replace term ID with term name
		if ($type_rule === 'advanced') {
			foreach ($grp['location']['group_0'][0] as $fieldGroupKeys => $fieldGroupValues) {
				$posttypes = $fieldGroupValues[0]['param'];
				$operator = $fieldGroupValues[1]['operator'];
				$posttype = $fieldGroupValues[2]['value'];

				if ($posttypes === 'Post Taxonomy' && $operator === 'is equal to') {
					$term = get_term($posttype);
					if ($term && !is_wp_error($term)) {
						$grp['location']['group_0'][0][$fieldGroupKeys][2]['value'] = $term->name;
					}
				}

				if ($posttypes === 'Post Category' && $operator === 'is equal to') {
					$term_name = $wpdb->get_var(
						$wpdb->prepare(
							"SELECT name FROM {$wpdb->prefix}terms WHERE slug = %s",
							$posttype
						)
					);
					$fieldGroup['location']['group_0'][0][$fieldGroupKeys][2]['value'] = $term_name;
				}
			}
		}

		// Return response
		echo wp_json_encode($result);
		wp_die();
	}
	public static function getFieldsFromGroup($group_name, $field, $key)
	{
		global $wpdb;
		$Id = $wpdb->get_var($wpdb->prepare("SELECT ID FROM {$wpdb->prefix}posts WHERE post_title = %s AND post_status != %s AND post_type = %s", $group_name, 'trash', 'tools-engine'));
		if (!empty($Id)) {
			$fieldGroup = self::$instance->getFieldGroup($Id);
			$fields = self::$fieldInst->getFields($fieldGroup);
			$output = [];
			if (!empty($fields) && is_array($fields)) {
				foreach ($fields as $field) {
					$name = isset($field['name']) ? $field['name'] : '';
					$type = isset($field['type']) ? $field['type'] : '';
					if ($name && $type) {
						$label_value = $name . ' (' . $type . ')';
						$output[] = [
							'label' => $label_value,
							'value' => $label_value,
						];
					}
				}
			}
		}
		return $output;
	}
	// Extract group name from label
	public static function extractGroupName($label)
	{
		preg_match('/All fields from (.+?) field group/', $label, $matches);
		return $matches[1] ?? null;
	}
	public static function inject_conditional_logic_types($fields)
	{
		// Step 1: Create a map of field names to their types
		$field_type_map = [];

		foreach ($fields as $group) {
			foreach ($group as $field_key => $field_items) {
				$flattened = [];
				foreach ($field_items as $item) {
					$flattened = array_merge($flattened, $item);
				}

				if (!empty($flattened['name']) && !empty($flattened['type'])) {
					$field_type_map[$flattened['name']] = $flattened['type'];
				}
			}
		}

		// Step 2: Inject `type` into each conditional_logic rule
		foreach ($fields as &$group) {
			foreach ($group as &$field_items) {
				foreach ($field_items as &$item) {
					if (!empty($item['conditional_logic']['rules'])) {
						foreach ($item['conditional_logic']['rules'] as &$rule) {
							$target_field = $rule['field'] ?? '';
							if (isset($field_type_map[$target_field])) {
								$rule['type'] = $field_type_map[$target_field];
							}
						}
					}
				}
			}
		}

		return $fields;
	}


	public static function updateFieldGroup($field_group, $url, $id)
	{

		$field_group = self::$instance->validateFieldGroup($field_group);

		$field_group = wp_unslash($field_group);
		$field_group = self::$instance->parseType($field_group);
		$_field_group = $field_group;

		self::$instance->extractVars($_field_group, array('ID', 'key', 'title', 'menu_order', 'fields', 'active', '_valid'));

		if (is_numeric($id)) {
			$save = array(
				'ID'			=> $id,
				//'post_status'	=> $field_group['active'] == 'true' ? 'publish' : 'smack-disabled',
				'post_status'	=> $field_group['active'] == 'Publish' ? 'publish' : 'smack-disabled',
				'post_type'		=> 'tools-engine',
				'post_title'	=> $field_group['title'],
				'post_name'		=> $field_group['key'],
				'post_excerpt'	=> sanitize_title($field_group['title']),
				'post_content'	=> maybe_serialize($_field_group),
				'menu_order'	=> $field_group['menu_order'],
				'comment_status' => 'closed',
				'ping_status'	=> 'closed',
			);
		} else {
			$save = array(
				'ID'			=> $field_group['ID'],
				// 'post_status'	=> $field_group['active'] ? 'publish' : 'smack-disabled',
				'post_status'	=> $field_group['active'] == 'Publish' ? 'publish' : 'smack-disabled',
				'post_type'		=> 'tools-engine',
				'post_title'	=> $field_group['title'],
				'post_name'		=> $field_group['key'],
				'post_excerpt'	=> sanitize_title($field_group['title']),
				'post_content'	=> maybe_serialize($_field_group),
				'menu_order'	=> $field_group['menu_order'],
				'comment_status' => 'closed',
				'ping_status'	=> 'closed',
			);
		}
		$save = wp_slash($save);

		if ($field_group['ID'] != 0) {
			//	$field_group['ID'] = wp_insert_post( $save );
			wp_update_post($save);
		} else {
			$field_group['ID'] = wp_insert_post($save);
		}
		return $field_group;
	}

	public static function editAction()
	{
		check_ajax_referer('smack-tools-engine-key', 'securekey');
		$id = intval($_POST['post_id']);
		$action = sanitize_text_field($_POST['action_type']);
		global $wpdb;
		if ($action == 'edit') {
			$result['success'] = true;
		}
		$fieldgrp_details['post_title'] = $wpdb->get_results("SELECT post_title from {$wpdb->prefix}posts where ID=$id");
		$fieldgrp_details['post_name'] = $wpdb->get_results("SELECT post_name from {$wpdb->prefix}posts where ID=$id");

		$fieldGroup = self::$instance->getFieldGroup($id);
		$fields = self::$fieldInst->getFields($fieldGroup);
		if ($fieldGroup['type_rule'] == 'advanced') {
			// added code to change term id to term name
			foreach ($fieldGroup['location']['group_0'][0] as $fieldGroupKeys => $fieldGroupValues) {
				$posttypes = $fieldGroupValues[0]['param'];
				$operator = $fieldGroupValues[1]['operator'];
				$posttype = $fieldGroupValues[2]['value'];

				if ($posttypes == 'Post Taxonomy' && $operator == 'is equal to') {
					$term_name = get_term($posttype)->name;
					$fieldGroup['location']['group_0'][0][$fieldGroupKeys][2]['value'] = $term_name;
				}

				if ($posttypes == 'Post Category' && $operator == 'is equal to') {
					$term_name = $wpdb->get_var("SELECT name FROM {$wpdb->prefix}terms WHERE slug = '$posttype'");
					$fieldGroup['location']['group_0'][0][$fieldGroupKeys][2]['value'] = $term_name;
				}
			}
		}

		$get_group_status = $wpdb->get_var("SELECT post_status FROM {$wpdb->prefix}posts WHERE ID = $id ");

		if ($get_group_status == 'publish') {
			$active_status = 'Publish';
		} elseif ($get_group_status == 'smack-disabled') {
			$active_status = 'Draft';
		}

		$result['post_title'] = $fieldgrp_details;
		$result['fields'] = $fields;
		$result['location'] = $fieldGroup['location'];
		// $result['active']=$fieldGroup['active'];
		$result['active'] = $active_status;
		$result['style'] = $fieldGroup['style'];
		$result['position'] = $fieldGroup['position'];
		$result['label_placement'] = $fieldGroup['label_placement'];
		$result['instruction_placement'] = $fieldGroup['instruction_placement'];
		$result['menu_order'] = $fieldGroup['menu_order'];
		$result['description'] = $fieldGroup['description'];
		$result['type_rule'] = $fieldGroup['type_rule'];
		$result['hide_on_screen'] = $fieldGroup['hide_on_screen'];
		$result['key'] = $fieldGroup['key'];
		//$result['url']=$url;
		$result['code'] = self::$themeCodeInst->smack_theme_code($id);

		echo wp_json_encode($result);
		wp_die();
	}

	public static function validateFieldGroup($field_group = array())
	{

		if (is_array($field_group) && !empty($field_group['_valid'])) {
			return $field_group;
		}
		//Fills in missing values
		$field_group = wp_parse_args($field_group, array(
			'ID'		    		=> 0,
			'key'                => '',
			'title'					=> '',
			'fields'				=> array(),
			'location'				=> array(),
			'menu_order'			=> 0,
			'position'				=> 'normal',
			'style'					=> 'default',
			'label_placement'		=> 'top',
			'instruction_placement'	=> 'label',
			'hide_on_screen'		=> array(),
			'active'				=> true,
			'description'			=> '',
			'type_rule'             => 'basic',
		));

		$field_group['ID'] = (int) $field_group['ID'];
		$field_group['menu_order'] = (int) $field_group['menu_order'];
		$field_group['_valid'] = 1;
		return $field_group;
	}

	public static function extractVars(&$array, $keys)
	{
		$r = array();
		foreach ($keys as $key) {
			$r[$key] = self::$instance->extractVar($array, $key);
		}
		return $r;
	}

	public static function extractVar(&$array, $key, $default = null)
	{
		if (is_array($array) && array_key_exists($key, $array)) {
			$v = $array[$key];
			unset($array[$key]);
			return $v;
		}
		return $default;
	}
	public static function parseType($v)
	{
		//Checks if a value is a numeric string and converts it to an integer — otherwise, it returns the value unchanged
		if (is_string($v)) {
			$v = trim($v);
			if (is_numeric($v) && strval(intval($v)) === $v) {
				$v = intval($v);  // convert clean numeric string to integer
			}
		}
		return $v;
	}

	public function getFieldGroupsView($filter = array())
	{
		$fieldGroups = array();
		$rawFieldGroups = self::$instance->getRawFieldGroups();

		if ($rawFieldGroups) {
			foreach ($rawFieldGroups as $rawFieldGroup) {
				$fieldGroups[] = self::$instance->getFieldGroup($rawFieldGroup['ID']);
			}
		}

		return $fieldGroups;
	}

	public function getRawFieldGroups()
	{

		$posts = get_posts(array(
			'posts_per_page'			=> -1,
			'post_type'					=> 'tools-engine',
			'orderby'					=> 'menu_order title',
			'order'						=> 'ASC',
			'suppress_filters'			=> false,
			'cache_results'				=> true,
			'update_post_meta_cache'	=> false,
			'update_post_term_cache'	=> false,
			'post_status'				=> array('publish', 'smack-disabled'),
		));
		$postIds = array();
		foreach ($posts as $post) {
			$postIds[] = $post->ID;
		}
		$fieldGroups = array();

		foreach ($postIds as $postId) {
			$fieldGroups[] = self::$instance->getRawFieldGroup($postId);
		}
		return $fieldGroups;
	}

	public function getFieldGroup($id = 0)
	{

		if (is_object($id)) {
			$id = $id->ID;
		}

		$fieldGroup = self::$instance->getRawFieldGroup($id);

		if (!$fieldGroup) {
			return false;
		}
		$fieldGroup = self::$instance->validateFieldGroup($fieldGroup);

		return $fieldGroup;
	}

	public function getRawFieldGroup($id = 0)
	{
		$post = self::$instance->getFieldGroupPost($id);

		if (!$post) {
			return false;
		}
		if ($post->post_type !== 'tools-engine') {
			return false;
		}
		$fieldGroup = (array) maybe_unserialize($post->post_content);
		$fieldGroup['ID'] = $post->ID;
		$fieldGroup['title'] = $post->post_title;
		$fieldGroup['key'] = $post->post_name;
		$fieldGroup['menu_order'] = $post->menu_order;
		$fieldGroup['active'] = in_array($post->post_status, array('publish', 'auto-draft'));
		return $fieldGroup;
	}

	public function getFieldGroupPost($id = 0)
	{
		if (is_numeric($id)) {
			return get_post($id);
		} elseif (is_string($id)) {
			$posts = get_posts(array(
				'posts_per_page'			=> 1,
				'post_type'					=> 'tools-engine',
				'post_status'				=> array('publish', 'smack-disabled', 'trash'),
				'orderby' 					=> 'menu_order title',
				'order'						=> 'ASC',
				'suppress_filters'			=> false,
				'cache_results'				=> true,
				'update_post_meta_cache'	=> false,
				'update_post_term_cache'	=> false,
				'ultimate_smack_group_key'	=> $id
			));
			$post_id = $posts ? $posts[0]->ID : 0;
		}
		if ($post_id) {
			return get_post($post_id);
		}
		return false;
	}

	public function smack_group_add_fields()
	{
		check_ajax_referer('smack-tools-engine-key', 'securekey');
		$group_id = intval($_POST['group_id']);

		$fieldGroup = self::$instance->getFieldGroup($group_id);
		$fields = self::$fieldInst->getFields($fieldGroup);

		$result['success'] = true;
		$result['fields'] = $fields;

		echo wp_json_encode($result);
		wp_die();
	}

	public function ultimate_group_field()
	{
		check_ajax_referer('smack-tools-engine-key', 'securekey');
		global $wpdb;

		$response = ['success' => false];

		$group_name = isset($_POST['field_group_name']) ? sanitize_text_field(wp_unslash($_POST['field_group_name'])) : '';
		if (empty($group_name)) {
			$response['message'] = __('Field group name is missing.', 'text-domain');
			wp_send_json($response);
		}

		$Id = $wpdb->get_var($wpdb->prepare("SELECT ID FROM {$wpdb->prefix}posts WHERE post_title = %s AND post_status != %s AND post_type = %s", $group_name, 'trash', 'tools-engine'));

		$fields = json_decode(stripslashes(wp_kses_post($_POST['ultimate_smack_fields'])), true);

		if (empty($fields) || ! is_array($fields)) {
			$response['message'] = __('Invalid fields data.', 'text-domain');
			wp_send_json($response);
		}

		$check_fdlabel = self::$instance->CheckFieldLabelisempty($fields);



		if ('Not Empty' !== $check_fdlabel) {
			$response['message'] = $check_fdlabel;
			wp_send_json($response);
		}

		$keys = isset($_POST['key']) ? wp_unslash($_POST['key']) : '';
		$keys = ! empty($keys) ? json_decode(sanitize_text_field($keys), true) : [];

		foreach ($fields as $i => $field_items) {
			if (empty($field_items) || ! is_array($field_items)) {
				continue;
			}

			foreach ($field_items as $fieldkey1) {
				$newArray = [];

				foreach ((array) $fieldkey1 as $value) {
					foreach ((array) $value as $key2 => $value2) {
						$newArray[$key2] = $value2;
					}
				}

				$specific = false;
				$save     = self::$helperInst->formattedVar($newArray, 'save');

				if ('meta' === $save) {
					$specific = ['menu_order', 'post_parent'];
				}

				if (! isset($newArray['parent'])) {
					$newArray['parent'] = $Id;
				}
				self::$fieldInst->updateField($newArray, $specific, 'edit', i: $i);
			}
		}

		wp_send_json_success();
	}


	public function smack_add_groups()
	{
		check_ajax_referer('smack-tools-engine-key', 'securekey');
		$result['success'] = true;
		$result['url'] = admin_url() . 'post-new.php?post_type=tools-engine';
		echo wp_json_encode($result);
		wp_die();
	}

	public function smack_delete_field()
	{
		check_ajax_referer('smack-tools-engine-key', 'securekey');
		global $wpdb;
		$group_name = sanitize_text_field($_POST['group_name']);
		$field_name = sanitize_text_field($_POST['field_name']);
		$get_group_id = $wpdb->get_var("SELECT ID FROM {$wpdb->prefix}posts WHERE post_type = 'tools-engine' AND post_name = '$group_name' ");
		if (array_key_exists('type', $_POST) && $_POST == 'message') {
			$get_field_id = $wpdb->get_var("SELECT ID FROM {$wpdb->prefix}posts WHERE post_type = 'smack-field' AND post_parent = $get_group_id AND post_title = '$field_name' ");
		} else {
			$get_field_id = $wpdb->get_var("SELECT ID FROM {$wpdb->prefix}posts WHERE post_type = 'smack-field' AND post_parent = $get_group_id AND post_name = '$field_name' ");
			$meta_key = 'wp-smack-' . $field_name;
			$metaid = $wpdb->get_results("SELECT meta_id FROM {$wpdb->prefix}postmeta WHERE meta_key = '$meta_key'", ARRAY_A);
		}
		if (isset($_POST['field_type'])) {
			if (sanitize_text_field($_POST['field_type']) == 'repeater') {
				$sub_field_id = $wpdb->get_results("SELECT ID FROM {$wpdb->prefix}posts WHERE post_type = 'smack-field' AND post_parent = $get_field_id ");
				if (!empty($sub_field_id)) {
					foreach ($sub_field_id as $sub_field => $id) {
						$id = 	json_decode(json_encode($id), true);
						$id = intval($id['ID']);
						$val = $wpdb->get_var("SELECT post_name FROM {$wpdb->prefix}posts WHERE id = $id");
						$meta_key = 'wp-smack-' . $field_name;
						$metavalue = $wpdb->get_results("SELECT meta_value FROM {$wpdb->prefix}postmeta WHERE meta_key = '$meta_key'", ARRAY_A);
						foreach ($metavalue as $meta_val) {
							$repeat = $meta_val['meta_value'];
							for ($i = 0; $i < $repeat; $i++) {
								$meta_key = 'wp-smack-' . $field_name . '_' . $i . '_' . $val;
								$meta_id = $wpdb->get_results("SELECT meta_id FROM {$wpdb->prefix}postmeta WHERE meta_key = '$meta_key'", ARRAY_A);
								foreach ($meta_id as $meta) {
									$meta_id = $meta['meta_id'];
									$wpdb->get_results("DELETE FROM {$wpdb->prefix}postmeta where meta_id ='$meta_id'");
								}
							}
						}
						wp_delete_post($id);
					}
				}
			}
			if (sanitize_text_field($_POST['field_type']) == 'group') {
				$sub_field_id = $wpdb->get_results("SELECT ID FROM {$wpdb->prefix}posts WHERE post_type = 'smack-field' AND post_parent = $get_field_id ");
				if (!empty($sub_field_id)) {
					foreach ($sub_field_id as $sub_field => $id) {
						$id = 	json_decode(json_encode($id), true);
						$id = intval($id['ID']);
						$val = $wpdb->get_var("SELECT post_name FROM {$wpdb->prefix}posts WHERE id = $id");
						$meta_key = 'wp-smack-' . $field_name . '_' . $val;
						$metaid = $wpdb->get_results("SELECT meta_id FROM {$wpdb->prefix}postmeta WHERE meta_key = '$meta_key'", ARRAY_A);
						foreach ($metaid as $meta) {
							$meta_id = $meta['meta_id'];
							$wpdb->get_results("DELETE FROM {$wpdb->prefix}postmeta where meta_id ='$meta_id'");
						}
						wp_delete_post($id);
					}
				}
			}
		}
		wp_delete_post($get_field_id);
		foreach ($metaid as $meta) {
			$meta_id = $meta['meta_id'];
			$wpdb->get_results("DELETE FROM {$wpdb->prefix}postmeta where meta_id ='$meta_id'");
		}
		$result['success'] = true;
		echo wp_json_encode($result);
		wp_die();
	}

	public function smack_delete_subfield()
	{
		check_ajax_referer('smack-tools-engine-key', 'securekey');
		global $wpdb;
		$parent_group_name = sanitize_text_field($_POST['parent_group_name']);
		$group_name = sanitize_text_field($_POST['group_name']);
		$field_name = sanitize_text_field($_POST['field_name']);
		$get_group_id = $wpdb->get_var("SELECT ID FROM {$wpdb->prefix}posts WHERE post_type = 'tools-engine' AND post_title = '$parent_group_name' ");
		$get_rep_id = $wpdb->get_var("SELECT ID FROM {$wpdb->prefix}posts WHERE post_type = 'smack-field' AND post_name = '$group_name' AND post_parent = $get_group_id ");
		$get_field_id = $wpdb->get_var("SELECT ID FROM {$wpdb->prefix}posts WHERE post_type = 'smack-field' AND post_name = '$field_name' AND post_parent = $get_rep_id ");
		wp_delete_post($get_field_id);
		$result['success'] = true;
		echo wp_json_encode($result);
		wp_die();
	}

	public function createTerms()
	{
		check_ajax_referer('smack-tools-engine-key', 'securekey');
		global $wpdb;
		$term_name = sanitize_text_field($_POST['term_name']);
		$type = sanitize_text_field($_POST['taxonomy_type']);
		$new_term = wp_insert_term($term_name, $type);
		if (is_wp_error($new_term)) {
			$result['message'] = $new_term->get_error_message();
		} else {
			$result['message'] = 'Added';
			$result['term_data'] = $new_term;
		}
		echo wp_json_encode($result);
		wp_die();
	}

	public function UpdatePostContent()
	{
		check_ajax_referer('smack-tools-engine-key', 'securekey');
		global $wpdb;
		$name = sanitize_text_field($_POST['name']);
		$newvalue = sanitize_text_field($_POST['new_option']);
		if (strstr($name, 'groupField') || strstr($name, 'repeaterField') || strstr($name, 'cloneField')) {
			$getname = explode('--', $name);
			$name = $getname[2];
			if (strstr($name, '__')) {
				$getname = explode('__', $name);
				$name = $getname[0];
			}
		} else {
			if (strstr($name, 'wp-smack-'))
				$name = str_replace('wp-smack-', '', $name);
		}
		$post_content = $wpdb->get_var("SELECT POST_CONTENT FROM {$wpdb->prefix}posts WHERE post_type = 'smack-field' AND post_excerpt = '$name'");
		$post_content = unserialize($post_content);
		$choices = $post_content['choices'];
		$post_content['choices'] = $choices . '<br />' . $newvalue;
		$post_content = serialize($post_content);
		$updatedata = $wpdb->query($wpdb->prepare("UPDATE {$wpdb->prefix}posts SET post_content = '$post_content' WHERE post_type = 'smack-field' AND post_excerpt = '$name'"));
		if (is_wp_error($updatedata)) {
			$result['message'] = $updatedata->get_error_message();
		} else {
			$result['message'] = 'Added';
		}
		echo wp_json_encode($result);
		wp_die();
	}

	public static function CheckFieldLabelisempty($fields)
	{
		$missingLabels = [];

		// Step 1: Loop through all field groups
		foreach ($fields as $fieldGroup) {
			// Skip empty field groups
			if (empty($fieldGroup)) {
				continue;
			}

			// Step 2: Loop through each field item inside this group
			foreach ($fieldGroup as $fieldKey => $fieldParts) {
				// Step 3: Get the label value safely (either from index 5 or 3)
				$label = $fieldParts[5]['label'] ?? ($fieldParts[3]['label'] ?? '');

				// Step 4: If label is missing, capture the type (e.g., textfield, checkbox, etc.)
				if (empty($label)) {
					// Try to get the field type from index 7 or 5
					$type = $fieldParts[7]['type'] ?? ($fieldParts[5]['type'] ?? 'unknown');
					$missingLabels[] = $type;
				}

				// Step 5: Check if the field is of type "repeater" or "group" to check sub-fields
				$mainType = $fieldParts[5]['type'] ?? '';
				if (in_array($mainType, ['repeater', 'group'])) {
					// Set the index for sub-fields based on the field type
					$subFieldsIndex = ($mainType === 'repeater') ? 8 : 7;

					// Proceed if sub-fields exist
					if (!empty($fieldParts[$subFieldsIndex]['sub_fields'])) {
						// Loop through each sub-field group
						foreach ($fieldParts[$subFieldsIndex]['sub_fields'] as $subFieldGroup) {
							foreach ($subFieldGroup as $subField) {
								// Determine label and type indexes based on mainType (repeater or group)
								$subLabel = ($mainType === 'repeater') ? $subField[3]['label'] ?? '' : $subField[5]['label'] ?? '';
								$subType = ($mainType === 'repeater') ? $subField[5]['type'] ?? 'unknown' : $subField[7]['type'] ?? 'unknown';

								// If the sub-field label is missing, add to missingLabels with appropriate prefix
								if (empty($subLabel)) {
									$prefix = ($mainType === 'repeater') ? 'rep_' : 'gp_';
									$missingLabels[] = $prefix . $subType;
								}
							}
						}
					}
				}
			}
		}
		// Step 6: If missing labels are found, return an error message
		if (!empty($missingLabels)) {
			// Remove duplicates from the missing labels list
			$uniqueMissing = array_unique($missingLabels);
			// Return the error message with a list of missing field types
			return "Field Label is mandatory for " . implode(', ', $uniqueMissing) . " field";
		}
		// If no missing labels, return 'Not Empty'
		return 'Not Empty';
	}
}
