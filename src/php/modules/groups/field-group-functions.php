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

		$field_ids = explode(",", sanitize_text_field($_POST['exportField']));
		sort($field_ids);

		$json_field_group = [];

		foreach ($field_ids as $selected_id) {
			$field_group = $wpdb->get_row("SELECT * FROM {$wpdb->prefix}posts WHERE ID = $selected_id");
			if (!$field_group) continue;

			$field_group->post_content = unserialize($field_group->post_content);
			$fields = $this->getSubFieldsRecursive($field_group->ID);

			$json_field_group[] = (object)[
				'key' => $field_group->post_name,
				'title' => $field_group->post_title,
				'fields' => $fields,
				'content' => $field_group->post_content,
				'menu_order' => $field_group->menu_order,
			];
		}
		echo wp_json_encode($json_field_group);
		wp_die();
	}

	private function getSubFieldsRecursive($parent_id)
	{
		global $wpdb;
		$fields = [];

		$sub_fields = $wpdb->get_results("SELECT * FROM {$wpdb->prefix}posts WHERE post_parent = $parent_id ORDER BY menu_order ASC");

		foreach ($sub_fields as $field) {
			$field->post_content = unserialize($field->post_content);
			$type = $field->post_content['type'] ?? '';

			$entry = (object)[
				'key' => $field->post_name,
				'title' => $field->post_title,
				'content' => $field->post_content,
				'menu_order' => $field->menu_order,
			];

			if ($type === 'group') {
				$entry->group_sub_fields = $this->getSubFieldsRecursive($field->ID);
			} elseif ($type === 'repeater') {
				$entry->repeater_sub_fields = $this->getSubFieldsRecursive($field->ID);
			} elseif ($type === 'flexible_content') {
				$entry->fields = [];

				// Extract and flatten sub_fields from layouts
				foreach ($entry->content['layouts'] ?? [] as &$layout) {
					foreach ($layout['subfields'] ?? [] as $sub_field) {
						$entry->fields[] = (object)[
							'key' => $sub_field['field_index'] ?? uniqid('fld_'),
							'title' => $sub_field['label'] ?? $sub_field['name'] ?? 'Untitled',
							'content' => $sub_field,
							'menu_order' => 0,
						];
					}

					// 💥 Remove sub_fields from layout to avoid duplication
					unset($layout['subfields']);
				}
			}

			$fields[] = $entry;
		}

		return $fields;
	}

	public function importToolsParams()
	{
		global $wpdb;
		$current_user_id = get_current_user_id();
		$import_field_group = json_decode(stripslashes($_POST['importedValue']));
		$response = ['success' => true, 'message' => 'Import successful', 'skipped' => []];

		foreach ($import_field_group as $field_group) {
			// Check if already exists and not trashed
			$exists = $wpdb->get_var($wpdb->prepare(
				"SELECT ID FROM {$wpdb->prefix}posts WHERE post_title = %s AND post_type = 'tools-engine' AND post_status != 'trash'",
				$field_group->title
			));

			if ($exists) {
				$response['skipped'][] = "Skipped: '{$field_group->title}' already exists.";
				$response['success'] = false;
				continue;
			}

			$content = json_decode(json_encode($field_group->content), true);

			// Clean flexible layout sub_fields
			if (isset($content['layouts'])) {
				foreach ($content['layouts'] as &$layout) {
					unset($layout['subfields']);
				}
			}

			$wpdb->insert("{$wpdb->prefix}posts", [
				'post_name'           => $field_group->key,
				'post_title'          => $field_group->title,
				'post_excerpt'        => strtolower($field_group->title),
				'post_content'        => serialize($content),
				'post_type'           => 'tools-engine',
				'post_author'         => $current_user_id,
				'menu_order'          => $field_group->menu_order,
				'post_date'           => current_time('mysql'),
				'post_date_gmt'       => current_time('mysql', 1),
				'post_modified'       => current_time('mysql'),
				'post_modified_gmt'   => current_time('mysql', 1),
			]);

			$parent_id = $wpdb->insert_id;

			foreach ($field_group->fields ?? [] as $sub_field) {
				$this->insertFieldRecursive($sub_field, $parent_id, $current_user_id, $response);
			}
		}
		wp_send_json($response);
	}
	private function insertFieldRecursive($field_obj, $parent_id, $current_user_id, &$response)
	{
		global $wpdb;

		$type = $field_obj->content->type ?? '';
		$field_data = json_decode(json_encode($field_obj->content), true);

		// Clean nested subfields
		if ($type === 'flexible_content' && isset($field_data['layouts'])) {
			foreach ($field_data['layouts'] as &$layout) {
				unset($layout['subfields']);
			}
		}
		unset($field_data['group_sub_fields'], $field_data['repeater_sub_fields'], $field_data['fields']);

		// Check duplicate
		$exists = $wpdb->get_var($wpdb->prepare(
			"SELECT ID FROM {$wpdb->prefix}posts WHERE post_title = %s AND post_type = 'smack-field' AND post_status != 'trash'",
			$field_obj->title
		));

		if ($exists) {
			$response['skipped'][] = "Skipped subfield: '{$field_obj->title}' already exists.";
			$response['success'] = false;
			return;
		}

		$wpdb->insert("{$wpdb->prefix}posts", [
			'post_name'           => $field_obj->key,
			'post_title'          => $field_obj->title,
			'post_excerpt'        => strtolower($field_obj->title),
			'post_content'        => serialize($field_data),
			'post_type'           => 'smack-field',
			'post_author'         => $current_user_id,
			'post_parent'         => $parent_id,
			'menu_order'          => $field_obj->menu_order,
			'post_date'           => current_time('mysql'),
			'post_date_gmt'       => current_time('mysql', 1),
			'post_modified'       => current_time('mysql'),
			'post_modified_gmt'   => current_time('mysql', 1),
		]);

		$new_parent_id = $wpdb->insert_id;

		foreach (($field_obj->group_sub_fields ?? []) as $child) {
			$this->insertFieldRecursive($child, $new_parent_id, $current_user_id, $response);
		}

		foreach (($field_obj->repeater_sub_fields ?? []) as $child) {
			$this->insertFieldRecursive($child, $new_parent_id, $current_user_id, $response);
		}

		if ($type === 'flexible_content' && !empty($field_obj->fields)) {
			foreach ($field_obj->fields as $child) {
				$this->insertFieldRecursive($child, $new_parent_id, $current_user_id, $response);
			}
		}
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

		add_action('wp_ajax_saveCPT', array(self::$instance, 'save_custom_post_type_payload'));
		add_action('wp_ajax_nopriv_saveCPT', array(self::$instance, 'save_custom_post_type_payload'));

		add_action('wp_ajax_saveTaxonomy', array(self::$instance, 'save_custom_taxonomy_payload'));
		add_action('wp_ajax_nopriv_saveTaxonomy', array(self::$instance, 'save_custom_taxonomy_payload'));

		add_action('wp_ajax_sendCPTIdAction', array(self::$instance, 'editCPTAction'));
		add_action('wp_ajax_nopriv_sendCPTIdAction', array(self::$instance, 'editCPTAction'));

		add_action('wp_ajax_sendTAXIdAction', array(self::$instance, 'editTAXAction'));
		add_action('wp_ajax_nopriv_sendTAXIdAction', array(self::$instance, 'editTAXAction'));

		add_action('wp_ajax_deleteFieldIdAction', array(self::$instance, 'deleteFieldIdAction'));
		add_action('wp_ajax_nopriv_deleteFieldIdAction', array(self::$instance, 'deleteFieldIdAction'));
	}
	public static function deleteFieldIdAction()
	{
		check_ajax_referer('smack-tools-engine-key', 'securekey');
		global $wpdb;

		$field_id = isset($_POST['field_id']) ? intval($_POST['field_id']) : 0;
		if (!$field_id) {
			wp_send_json_error(['message' => 'Invalid field ID']);
			wp_die();
		}

		// Check if the field exists
		$field = $wpdb->get_row($wpdb->prepare(
			"SELECT * FROM {$wpdb->prefix}posts WHERE ID = %d AND post_type = 'smack-field'",
			$field_id
		));

		if (!$field) {
			wp_send_json_error(['message' => 'Field not found']);
			wp_die();
		}

		// Delete the field
		$deleted = $wpdb->delete(
			$wpdb->prefix . 'posts',
			['ID' => $field_id],
			['%d']
		);

		if ($deleted === false) {
			wp_send_json_error(['message' => 'Failed to delete field']);
			wp_die();
		}

		wp_send_json_success(['message' => 'Field deleted successfully']);
		wp_die();
	}

	public static function save_custom_taxonomy_payload()
	{
		$post_id         = isset($_POST['post_ID']) ? intval($_POST['post_ID']) : 0;
		$taxonomy_key    = isset($_POST['taxonomy_key']) ? sanitize_text_field(wp_unslash($_POST['taxonomy_key'])) : '';
		$singular_label  = isset($_POST['singular_label']) ? sanitize_text_field(wp_unslash($_POST['singular_label'])) : '';
		$plural_label    = isset($_POST['plural_label']) ? sanitize_text_field(wp_unslash($_POST['plural_label'])) : '';
		$description     = isset($_POST['description']) ? sanitize_textarea_field(wp_unslash($_POST['description'])) : '';

		// Decode structured fields
		$post_types   = isset($_POST['post_types']) ? json_decode(wp_unslash($_POST['post_types']), true) : [];
		$labels       = isset($_POST['labels']) ? json_decode(wp_unslash($_POST['labels']), true) : [];
		$rewrite      = isset($_POST['rewrite']) ? json_decode(wp_unslash($_POST['rewrite']), true) : [];
		$capabilities = isset($_POST['capabilities']) ? json_decode(wp_unslash($_POST['capabilities']), true) : [];
		$default_term = isset($_POST['default_term']) ? json_decode(wp_unslash($_POST['default_term']), true) : [];

		// Boolean fields
		$public               = isset($_POST['public']) ? filter_var(wp_unslash($_POST['public']), FILTER_VALIDATE_BOOLEAN) : false;
		$hierarchical         = isset($_POST['hierarchical']) ? filter_var(wp_unslash($_POST['hierarchical']), FILTER_VALIDATE_BOOLEAN) : false;
		$show_ui              = isset($_POST['show_ui']) ? filter_var(wp_unslash($_POST['show_ui']), FILTER_VALIDATE_BOOLEAN) : false;
		$show_in_admin_menu   = isset($_POST['show_in_admin_menu']) ? filter_var(wp_unslash($_POST['show_in_admin_menu']), FILTER_VALIDATE_BOOLEAN) : false;
		$meta_box_cb          = isset($_POST['meta_box_cb']) ? filter_var(wp_unslash($_POST['meta_box_cb']), FILTER_VALIDATE_BOOLEAN) : false;
		$show_in_nav_menus    = isset($_POST['show_in_nav_menus']) ? filter_var(wp_unslash($_POST['show_in_nav_menus']), FILTER_VALIDATE_BOOLEAN) : false;
		$show_tagcloud        = isset($_POST['show_tagcloud']) ? filter_var(wp_unslash($_POST['show_tagcloud']), FILTER_VALIDATE_BOOLEAN) : false;
		$show_in_quick_edit   = isset($_POST['show_in_quick_edit']) ? filter_var(wp_unslash($_POST['show_in_quick_edit']), FILTER_VALIDATE_BOOLEAN) : false;
		$show_admin_column    = isset($_POST['show_admin_column']) ? filter_var(wp_unslash($_POST['show_admin_column']), FILTER_VALIDATE_BOOLEAN) : false;
		$sort                 = isset($_POST['sort']) ? filter_var(wp_unslash($_POST['sort']), FILTER_VALIDATE_BOOLEAN) : false;
		$publicly_queryable   = isset($_POST['publicly_queryable']) ? filter_var(wp_unslash($_POST['publicly_queryable']), FILTER_VALIDATE_BOOLEAN) : false;
		$query_var            = isset($_POST['query_var']) ? filter_var(wp_unslash($_POST['query_var']), FILTER_VALIDATE_BOOLEAN) : false;
		$active               = isset($_POST['active']) ? filter_var(wp_unslash($_POST['active']), FILTER_VALIDATE_BOOLEAN) : false;
		$advanced_configuration = isset($_POST['advanced_configuration']) ? filter_var(wp_unslash($_POST['advanced_configuration']), FILTER_VALIDATE_BOOLEAN) : false;

		$post_types_json = json_decode(wp_unslash($_POST['post_types']), true);
		$post_types = array();
		foreach ($post_types_json as $post_type) {
			$post_types[] = $post_type['value'];
		}
		$payload = [
			'taxonomy_key'         => $taxonomy_key,
			'singular_label'       => $singular_label,
			'plural_label'         => $plural_label,
			'description'          => $description,
			'post_types'           => $post_types,
			'labels'               => $labels,
			'rewrite'              => $rewrite,
			'capabilities'         => $capabilities,
			'default_term'         => $default_term,
			'public'               => $public,
			'hierarchical'         => $hierarchical,
			'show_ui'              => $show_ui,
			'show_in_admin_menu'   => $show_in_admin_menu,
			'meta_box_cb'          => $meta_box_cb,
			'show_in_nav_menus'    => $show_in_nav_menus,
			'show_tagcloud'        => $show_tagcloud,
			'show_in_quick_edit'   => $show_in_quick_edit,
			'show_admin_column'    => $show_admin_column,
			'sort'                 => $sort,
			'publicly_queryable'   => $publicly_queryable,
			'query_var'            => $query_var,
			'active'               => $active,
			'advanced_configuration'  => $advanced_configuration,
		];

		$post_data = [
			'post_title'   => $taxonomy_key,
			'post_type'    => 'tools-engine-tax',
			'post_status'  => 'publish',
			'post_content' => serialize($payload),
		];
		if ($post_id) {
			$post_data['ID'] = $post_id;
			$result = wp_update_post($post_data, true);
		} else {
			$result = wp_insert_post($post_data, true);
			$post_id = $result;
		}

		if (is_wp_error($result)) {
			wp_send_json_error([
				'message' => 'Failed to save taxonomy.',
				'error'   => $result->get_error_message(),
			]);
		} else {
			wp_send_json_success(['post_id' => $post_id]);
		}
	}

	public static function save_custom_post_type_payload()
	{
		$post_id     = isset($_POST['post_ID']) ? intval($_POST['post_ID']) : 0;
		$post_type   = isset($_POST['post_type']) ? sanitize_text_field(wp_unslash($_POST['post_type'])) : '';
		$description = isset($_POST['description']) ? sanitize_textarea_field(wp_unslash($_POST['description'])) : '';

		// Decode structured fields
		$labels     = isset($_POST['labels']) ? json_decode(wp_unslash($_POST['labels']), true) : [];
		$rewrite    = isset($_POST['rewrite']) ? json_decode(wp_unslash($_POST['rewrite']), true) : [];
		$supports   = isset($_POST['supports']) ? json_decode(wp_unslash($_POST['supports']), true) : [];
		$taxonomies_raw = isset($_POST['taxonomies']) ? json_decode(wp_unslash($_POST['taxonomies']), true) : [];
		$taxonomies = [];
		if (is_array($taxonomies_raw)) {
			foreach ($taxonomies_raw as $tax) {
				if (is_array($tax) && isset($tax['value'])) {
					$taxonomies[] = $tax['value'];
				} elseif (is_string($tax)) {
					$taxonomies[] = $tax;
				}
			}
		}
		$capability_type = isset($_POST['capability_type']) ? json_decode(wp_unslash($_POST['capability_type']), true) : ['post', 'posts'];
		if (!is_array($capability_type) || count($capability_type) !== 2) {
			$capability_type = ['post', 'posts'];
		} else {
			$capability_type = array_map('sanitize_text_field', $capability_type);
		}

		// Boolean fields
		$public               = isset($_POST['public']) ? filter_var(wp_unslash($_POST['public']), FILTER_VALIDATE_BOOLEAN) : false;
		$hierarchical         = isset($_POST['hierarchical']) ? filter_var(wp_unslash($_POST['hierarchical']), FILTER_VALIDATE_BOOLEAN) : false;
		$show_ui              = isset($_POST['show_ui']) ? filter_var(wp_unslash($_POST['show_ui']), FILTER_VALIDATE_BOOLEAN) : false;
		$show_in_menu         = isset($_POST['show_in_menu']) ? filter_var(wp_unslash($_POST['show_in_menu']), FILTER_VALIDATE_BOOLEAN) : false;
		$show_in_admin_bar    = isset($_POST['show_in_admin_bar']) ? filter_var(wp_unslash($_POST['show_in_admin_bar']), FILTER_VALIDATE_BOOLEAN) : false;
		$show_in_nav_menus    = isset($_POST['show_in_nav_menus']) ? filter_var(wp_unslash($_POST['show_in_nav_menus']), FILTER_VALIDATE_BOOLEAN) : false;
		$exclude_from_search  = isset($_POST['exclude_from_search']) ? filter_var(wp_unslash($_POST['exclude_from_search']), FILTER_VALIDATE_BOOLEAN) : false;
		$has_archive          = isset($_POST['has_archive']) ? filter_var(wp_unslash($_POST['has_archive']), FILTER_VALIDATE_BOOLEAN) : false;
		$publicly_queryable   = isset($_POST['publicly_queryable']) ? filter_var(wp_unslash($_POST['publicly_queryable']), FILTER_VALIDATE_BOOLEAN) : false;
		$can_export           = isset($_POST['can_export']) ? filter_var(wp_unslash($_POST['can_export']), FILTER_VALIDATE_BOOLEAN) : false;
		$delete_with_user     = isset($_POST['delete_with_user']) ? filter_var(wp_unslash($_POST['delete_with_user']), FILTER_VALIDATE_BOOLEAN) : false;
		$show_in_rest         = isset($_POST['show_in_rest']) ? filter_var(wp_unslash($_POST['show_in_rest']), FILTER_VALIDATE_BOOLEAN) : false;
		$rename_capabilities  = isset($_POST['rename_capabilities']) ? filter_var(wp_unslash($_POST['rename_capabilities']), FILTER_VALIDATE_BOOLEAN) : false;
		$map_meta_cap         = isset($rename_capabilities) ? filter_var(wp_unslash($rename_capabilities), FILTER_VALIDATE_BOOLEAN) : false;
		$active               = isset($_POST['active']) ? filter_var(wp_unslash($_POST['active']), FILTER_VALIDATE_BOOLEAN) : false;
		$advanced_configuration = isset($_POST['advanced_configuration']) ? filter_var(wp_unslash($_POST['advanced_configuration']), FILTER_VALIDATE_BOOLEAN) : false;

		// Optional string fields
		$query_var              = !empty($_POST['query_var']) ? sanitize_text_field(wp_unslash($_POST['query_var'])) : null;
		$menu_position          = isset($_POST['menu_position']) ? intval(wp_unslash($_POST['menu_position'])) : null;
		$menu_icon              = !empty($_POST['menu_icon']) ? sanitize_text_field(wp_unslash($_POST['menu_icon'])) : null;
		$rest_base              = !empty($_POST['rest_base']) ? sanitize_text_field(wp_unslash($_POST['rest_base'])) : null;
		$rest_namespace         = !empty($_POST['rest_namespace']) ? sanitize_text_field(wp_unslash($_POST['rest_namespace'])) : null;
		$rest_controller_class  = !empty($_POST['rest_controller_class']) ? sanitize_text_field(wp_unslash($_POST['rest_controller_class'])) : null;
		$enter_title_here       = !empty($_POST['enter_title_here']) ? sanitize_text_field(wp_unslash($_POST['enter_title_here'])) : '';
		$admin_menu_parent      = !empty($_POST['admin_menu_parent']) ? sanitize_text_field(wp_unslash($_POST['admin_menu_parent'])) : '';
		$register_meta_box_cb   = !empty($_POST['register_meta_box_cb']) ? sanitize_text_field(wp_unslash($_POST['register_meta_box_cb'])) : '';
		$import_source          = !empty($_POST['import_source']) ? sanitize_text_field(wp_unslash($_POST['import_source'])) : '';
		$import_date            = !empty($_POST['import_date']) ? sanitize_text_field(wp_unslash($_POST['import_date'])) : '';
		$key                    = !empty($_POST['key']) ? sanitize_text_field(wp_unslash($_POST['key'])) : '';
		$plural_label           = isset($_POST['pluralLabel']) ? sanitize_text_field(wp_unslash($_POST['pluralLabel'])) : '';
		$singular_label         = isset($_POST['singularLabel']) ? sanitize_text_field(wp_unslash($_POST['singularLabel'])) : '';

		$payload = [
			'pluralLabel'             => $plural_label,
			'singularLabel'           => $singular_label,
			'post_type'               => $post_type,
			'key'                     => $key,
			'description'             => $description,
			'labels'                  => $labels,
			'supports'                => $supports,
			'taxonomies'              => $taxonomies,
			'public'                  => $public,
			'hierarchical'            => $hierarchical,
			'show_ui'                 => $show_ui,
			'show_in_menu'            => $show_in_menu,
			'menu_position'           => $menu_position,
			'menu_icon'               => $menu_icon,
			'show_in_admin_bar'       => $show_in_admin_bar,
			'show_in_nav_menus'       => $show_in_nav_menus,
			'exclude_from_search'     => $exclude_from_search,
			'has_archive'             => $has_archive,
			'publicly_queryable'      => $publicly_queryable,
			'query_var'               => $query_var,
			'can_export'              => $can_export,
			'delete_with_user'        => $delete_with_user,
			'show_in_rest'            => $show_in_rest,
			'rewrite'                 => $rewrite,
			'rename_capabilities'     => $rename_capabilities,
			'capability_type'       => $capability_type,
			'map_meta_cap'          => $map_meta_cap,
			'active'                  => $active,
			'advanced_configuration'  => $advanced_configuration,
		];
		$post_data = [
			'post_title'   => $post_type,
			'post_type'    => 'tools-engine-cpt',
			'post_status'  => 'publish',
			'post_content' => serialize($payload),
		];
		// Insert or update post
		if ($post_id) {
			$post_data['ID'] = $post_id;
			$result = wp_update_post($post_data, true);
		} else {
			$result = wp_insert_post($post_data, true);
			$post_id = $result;
		}

		if (is_wp_error($result)) {
			wp_send_json_error([
				'message' => 'Failed to save custom post type.',
				'error'   => $result->get_error_message(),
			]);
		} else {
			wp_send_json_success(['post_id' => $post_id]);
		}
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
		$choiceArray = explode(',', $choices);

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
			$locations = [];
			// $location = array(
			// 	array(
			// 		"group_0" => array(
			// 			array(
			// 				"field" => "Post Type",
			// 				"operator" => "is equal to",
			// 				"value" => "Post"
			// 			),
			// 			// 	array(
			// 			// 		"field" => "Post Type",
			// 			// 		"operator" => "is equal to",
			// 			// 		"value" => "Page"
			// 			// 	)
			// 			// )
			// 		),
			// 		// array(
			// 		// 	"group_1" => array(
			// 		// 		array(
			// 		// 			"field" => "Post Type",
			// 		// 			"operator" => "is equal to",
			// 		// 			"value" => "Template"
			// 		// 		)
			// 		// 	)
			// 	)
			// );
			foreach ($location as $groupItem) {
				foreach ($groupItem as $groupKey => $rules) {
					foreach ($rules as $index => $rule) {
						$locations[$groupKey][0]["rule_{$index}"] = [
							['param' => $rule['field']],
							['operator' => $rule['operator']],
							['value' => $rule['value']],
						];
					}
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
			// $fields = [
			// 	[
			// 		'id' => 0,
			// 		'field_index' => 'group-main',
			// 		'field_name' => 'group',
			// 		'label' => 'main_group',
			// 		'name' => 'main_group',
			// 		'type' => 'group',
			// 		'required' => false,
			// 		'subfields' => [
			// 			[
			// 				'id' => 0,
			// 				'field_index' => 'group-sub',
			// 				'field_name' => 'group',
			// 				'label' => 'sub_group',
			// 				'name' => 'sub_group',
			// 				'type' => 'group',
			// 				'required' => false,
			// 				'subfields' => [
			// 					[
			// 						'id' => 0,
			// 						'field_index' => 'textfield-nested1',
			// 						'flagclone' => false,
			// 						'cloneIndex' => 0,
			// 						'field_name' => 'textfield',
			// 						'label' => 'nested_first_name',
			// 						'name' => 'nested_first_name',
			// 						'type' => 'textfield',
			// 						'instructions' => '',
			// 						'required' => false,
			// 						'default_value' => '',
			// 						'placeholder' => '',
			// 						'prepend' => '',
			// 						'append' => '',
			// 						'maxlength' => ''
			// 					],
			// 					[
			// 						'id' => 0,
			// 						'field_index' => 'textarea-nested2',
			// 						'flagclone' => false,
			// 						'cloneIndex' => 0,
			// 						'field_name' => 'textarea',
			// 						'label' => 'nested_first_name',
			// 						'name' => 'nested_first_name',
			// 						'type' => 'textarea',
			// 						'instructions' => '',
			// 						'required' => false,
			// 						'default_value' => '',
			// 						'placeholder' => '',
			// 						'character_limit' => '',
			// 						'rows' => '',
			// 						'textAreaNewLines' => ''
			// 					]
			// 				]
			// 			]
			// 		]
			// 	]
			// ];
			// $fields = array(
			// 	array(
			// 		'ID' => 0,
			// 		'field_index' => 'textfield-ihas2',
			// 		'field_name' => 'textfield',
			// 		'label' => 'first_name',
			// 		'name' => 'first_name',
			// 		'type' => 'textfield',
			// 	)
			// );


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
			$field = self::inject_conditional_logic_types($fields);
			// $field = array(
			// 	array(
			// 		'ID' => 0,
			// 		'field_index' => 'textfield-ihas2',
			// 		'field_name' => 'textfield',
			// 		'label' => 'first_name',
			// 		'name' => 'first_name',
			// 		'type' => 'textfield',
			// 	)
			// );
			/************************Condition Logic ***************/
			// $field = [
			// 	[
			// 		'yyp08' => [ 
			// 			['ID' => 1118],
			// 			['field_index' => 'textfield-ZfMKk'],
			// 			['flagclone' => false],
			// 			['cloneIndex' => 0],
			// 			['field_name' => 'textfield'],
			// 			['label' => 'first_name'],
			// 			['name' => 'first_name'],
			// 			['type' => 'textfield'],
			// 			['instructions' => ''],
			// 			['required' => ''],
			// 			['default_value' => ''],
			// 			['placeholder' => ''],
			// 			['prepend' => ''],
			// 			['append' => ''],
			// 			['maxlength' => ''],
			// 		]
			// 	],
			// 	[

			// 		'Q0Foj' => [
			// 			['ID' => 1119],
			// 			['field_index' => 'number-6jfIM'],
			// 			['flagclone' => false],
			// 			['cloneIndex' => 0],
			// 			['field_name' => 'number'],
			// 			['label' => 'number'],
			// 			['name' => 'number'],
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
			// 			['conditional_logic' => [
			// 				'status' => 1,
			// 				'rules' => [
			// 					['field' => 'first_name', 'operator' => '>', 'value' => '100']
			// 				],
			// 				'logic_type' => 'and'
			// 			]]

			// 		]
			// 	]
			// ];


			/************************Normal group ***************/
			// $field = [
			// 	[
			// 		'BAmc0' => [
			// 			[
			// 				'ID' => 0
			// 			],
			// 			[
			// 				'field_index' => 'group-RlHZH'
			// 			],
			// 			[
			// 				'field_name' => 'group'
			// 			],
			// 			[
			// 				'label' => 'parent_grp'
			// 			],
			// 			[
			// 				'name' => 'parent_grp'
			// 			],
			// 			[
			// 				'type' => 'group'
			// 			],
			// 			[
			// 				'required' => ''
			// 			],
			// 			[
			// 				'subfields' => [
			// 					[
			// 						'AbCd1' => [
			// 							[
			// 								'ID' => 0
			// 							],
			// 							[
			// 								'field_index' => 'textfield-AbCd1'
			// 							],
			// 							[
			// 								'flagclone' => ''
			// 							],
			// 							[
			// 								'cloneIndex' => 0
			// 							],
			// 							[
			// 								'field_name' => 'textfield'
			// 							],
			// 							[
			// 								'label' => 'first_name'
			// 							],
			// 							[
			// 								'name' => 'first_name'
			// 							],
			// 							[
			// 								'type' => 'textfield'
			// 							],
			// 							[
			// 								'instructions' => ''
			// 							],
			// 							[
			// 								'required' => ''
			// 							],
			// 							[
			// 								'default_value' => ''
			// 							],
			// 							[
			// 								'placeholder' => ''
			// 							],
			// 							[
			// 								'prepend' => ''
			// 							],
			// 							[
			// 								'append' => ''
			// 							],
			// 							[
			// 								'maxlength' => ''
			// 							],
			// 						]
			// 					],
			// 					[
			// 						'TxAr2' => [
			// 							[
			// 								'ID' => 0
			// 							],
			// 							[
			// 								'field_index' => 'textarea-TxAr2'
			// 							],
			// 							[
			// 								'flagclone' => ''
			// 							],
			// 							[
			// 								'cloneIndex' => 0
			// 							],
			// 							[
			// 								'field_name' => 'textarea'
			// 							],
			// 							[
			// 								'label' => 'bio'
			// 							],
			// 							[
			// 								'name' => 'bio'
			// 							],
			// 							[
			// 								'type' => 'textarea'
			// 							],
			// 							[
			// 								'instructions' => 'Add a short biography'
			// 							],
			// 							[
			// 								'required' => ''
			// 							],
			// 							[
			// 								'default_value' => ''
			// 							],
			// 							[
			// 								'placeholder' => ''
			// 							],
			// 							[
			// 								'prepend' => ''
			// 							],
			// 							[
			// 								'append' => ''
			// 							],
			// 							[
			// 								'maxlength' => ''
			// 							],
			// 						]
			// 					]
			// 				]
			// 			]
			// 		]
			// 	]
			// ];


			/************************Inside group ***************/
			// $field = [
			// 	[
			// 		"ID" => 0,
			// 		"field_index" => "group-RlHZH",
			// 		"field_name" => "group",
			// 		"label" => "parent_grp",
			// 		"name" => "parent_grp",
			// 		"type" => "group",
			// 		"required" => "",
			// 		"sub_fields" => [
			// 			[
			// 				"ID" => 0,
			// 				"field_index" => "group-Xyz12",
			// 				"field_name" => "group",
			// 				"label" => "child_grp",
			// 				"name" => "child_grp",
			// 				"type" => "group",
			// 				"required" => "",
			// 				"sub_fields" => [
			// 					[
			// 						"ID" => 0,
			// 						"field_index" => "textfield-AbCd1",
			// 						"flagclone" => "",
			// 						"cloneIndex" => 0,
			// 						"field_name" => "textfield",
			// 						"label" => "first_name",
			// 						"name" => "first_name",
			// 						"type" => "textfield",
			// 						"instructions" => "",
			// 						"required" => "",
			// 						"default_value" => "",
			// 						"placeholder" => "",
			// 						"prepend" => "",
			// 						"append" => "",
			// 						"maxlength" => ""
			// 					],
			// 					[
			// 						"ID" => 0,
			// 						"field_index" => "textarea-TxAr2",
			// 						"flagclone" => "",
			// 						"cloneIndex" => 0,
			// 						"field_name" => "textarea",
			// 						"label" => "bio",
			// 						"name" => "bio",
			// 						"type" => "textarea",
			// 						"instructions" => "Add a short biography",
			// 						"required" => "",
			// 						"default_value" => "",
			// 						"placeholder" => "",
			// 						"prepend" => "",
			// 						"append" => "",
			// 						"maxlength" => ""
			// 					]
			// 				]
			// 			]
			// 		]
			// 	]
			// ];


			/********************************** Repeater Format  ************************/

			// $field = [
			// 	[
			// 		'ID' => 0,
			// 		'field_index' => 'repeater-zzyG0',
			// 		'field_name' => 'repeater',
			// 		'label' => 'parent_rep',
			// 		'name' => 'parent_rep',
			// 		'type' => 'repeater',
			// 		'instructions' => '',
			// 		'required' => '',
			// 		'subfields' => [
			// 			[
			// 				'ID' => 0,
			// 				'field_index' => 'repeater-cH1Ld',
			// 				'field_name' => 'repeater',
			// 				'label' => 'child_rep',
			// 				'name' => 'child_rep',
			// 				'type' => 'repeater',
			// 				'instructions' => '',
			// 				'required' => '',
			// 				'subfields' => [
			// 					[
			// 						'ID' => 0,
			// 						'field_index' => 'textfield-TXfd1',
			// 						'field_name' => 'textfield',
			// 						'label' => 'first_name',
			// 						'name' => 'first_name',
			// 						'type' => 'textfield',
			// 						'instructions' => '',
			// 						'required' => '',
			// 						'default_value' => '',
			// 						'placeholder' => '',
			// 						'prepend' => '',
			// 						'append' => '',
			// 						'maxlength' => ''
			// 					]
			// 					//,
			// 					// [
			// 					// 	'ID' => 0,
			// 					// 	'field_index' => 'relationship-fqZih',
			// 					// 	'field_name' => 'relationship',
			// 					// 	'label' => 'rel',
			// 					// 	'name' => 'rel',
			// 					// 	'type' => 'relationship',
			// 					// 	'instructions' => '',
			// 					// 	'required' => '',
			// 					// 	'filterbyposttype' => [
			// 					// 		[
			// 					// 			'label' => 'Post',
			// 					// 			'value' => 'Post'
			// 					// 		]
			// 					// 	],
			// 					// 	'filterbytaxonomy' => '',
			// 					// 	'minimum_posts' => '',
			// 					// 	'maximum_posts' => '',
			// 					// 	'return_format' => [
			// 					// 		[
			// 					// 			'postobject' => 1
			// 					// 		],
			// 					// 		[
			// 					// 			'postid' => ''
			// 					// 		]
			// 					// 	]
			// 					// ]
			// 				]
			// 			]
			// 		]
			// 	]
			// ];

			/********************************** Flexible Content  ************************/

			// $field = [
			// 	[
			// 		"ID" => 0,
			// 		"field_index" => "flexible-zzyG0",
			// 		"field_name" => "flexible",
			// 		"label" => "parent_flexible",
			// 		"name" => "parent_flexible",
			// 		"type" => "flexible_content",
			// 		"instructions" => "",
			// 		"required" => true,
			// 		"layouts" => [
			// 			[
			// 				"label" => "cricket",
			// 				"name" => "cricket",
			// 				"display" => "block",
			// 				"min" => 1,
			// 				"max" => 3,
			// 				"sub_fields" => [
			// 					[
			// 						"ID" => 0,
			// 						"field_index" => "textfield-TXfd1",
			// 						"field_name" => "textfield",
			// 						"label" => "cricket_player",
			// 						"name" => "cricket_player",
			// 						"type" => "textfield",
			// 						"instructions" => "",
			// 						"required" => true,
			// 						"default_value" => "",
			// 						"placeholder" => "",
			// 						"prepend" => "",
			// 						"append" => "",
			// 						"maxlength" => ""
			// 					]
			// 				]
			// 			],
			// 			[
			// 				"label" => "football",
			// 				"name" => "football",
			// 				"display" => "block",
			// 				"min" => 1,
			// 				"max" => 3,
			// 				"sub_fields" => [
			// 					[
			// 						"ID" => 0,
			// 						"field_index" => "textfield-TXfd2",
			// 						"field_name" => "textfield",
			// 						"label" => "football_player",
			// 						"name" => "football_player",
			// 						"type" => "textfield",
			// 						"instructions" => "",
			// 						"required" => false,
			// 						"default_value" => "",
			// 						"placeholder" => "",
			// 						"prepend" => "",
			// 						"append" => "",
			// 						"maxlength" => ""
			// 					]
			// 				]
			// 			]
			// 		]
			// 	]
			// ];

			//error_log(print_r(['field' => $field], true), 3, '/var/www/html/antony.log');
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

			/****new format */

			foreach ($field as $index => $newField) {
				// Default value for specific fields
				$specific = false;

				// Returns the value of 'save' from $newField and removes it; if not found, returns 'meta'
				$save = self::$helperInst->formattedVar($newField, 'save');

				if ($save === 'meta') {
					$specific = ['menu_order', 'post_parent'];
				}

				// Set default parent if not already defined
				if (!isset($newField['parent'])) {
					$newField['parent'] = $Id;
				}

				// Clean up choices if field type requires unique options
				if (in_array($newField['type'], ['checkbox', 'radio', 'select', 'buttongroup'])) {
					$newField['choices'] = self::$instance->remove_duplicateChoice($newField['choices']);
				}

				// Handle clone fields with group injection logic
				if (in_array($newField['type'], ['clone']) && isset($newField['fields'])) {
					foreach ($newField['fields'] as $i => $grp_field) {
						if (isset($grp_field['label']) && strpos($grp_field['label'], 'All fields from') !== false) {
							$group_name = self::$instance->extractGroupName($grp_field['label']);
							if ($group_name) {
								$group_fields = self::$instance->getFieldsFromGroup($group_name, $field, $key);
								array_splice($newField['fields'], $i + 1, 0, $group_fields);
								unset($newField['fields'][$i]);
								$newField['fields'] = array_values($newField['fields']);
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
		// Step 1: Build a field name-to-type map
		$field_type_map = [];

		foreach ($fields as $item) {
			if (!empty($item['name']) && !empty($item['type'])) {
				$field_type_map[$item['name']] = $item['type'];
			}
		}

		// Step 2: Inject 'type' into each rule in 'conditionGroups'
		foreach ($fields as &$item) {
			if (!empty($item['conditionGroups']) && is_array($item['conditionGroups'])) {
				foreach ($item['conditionGroups'] as &$rule) {
					$target_field = $rule['d1'] ?? '';
					if (isset($field_type_map[$target_field])) {
						$rule['type'] = $field_type_map[$target_field];
					}
				}
			}
		}

		return $fields;
	}

	public static function updateFieldGroup($field_group, $url, $id)
	{
		// Validate and normalize the field group
		$field_group = self::$instance->validateFieldGroup($field_group);
		$field_group = wp_unslash($field_group);

		// Fix stringified numeric values
		foreach ($field_group as $key => $val) {
			$field_group[$key] = self::$instance->parseType($val);
		}

		// Extract core post values
		$_field_group = $field_group;
		self::$instance->extractVars($_field_group, [
			'ID',
			'key',
			'title',
			'menu_order',
			'fields',
			'active',
			'_valid'
		]);

		// Prepare post content (serialize the full structure)
		$serialized_group = maybe_serialize($_field_group);

		// Handle ID condition (update vs insert)
		$save = [
			'ID'             => is_numeric($id) ? $id : $field_group['ID'],
			'post_status'    => ($field_group['active'] === 'Publish') ? 'publish' : 'smack-disabled',
			'post_type'      => 'tools-engine',
			'post_title'     => $field_group['title'],
			'post_name'      => $field_group['key'],
			'post_excerpt'   => sanitize_title($field_group['title']),
			'post_content'   => $serialized_group,
			'menu_order'     => $field_group['menu_order'],
			'comment_status' => 'closed',
			'ping_status'    => 'closed',
		];

		$save = wp_slash($save);

		// Insert or update post
		if ((int)$field_group['ID'] !== 0) {
			wp_update_post($save);
		} else {
			$field_group['ID'] = wp_insert_post($save);
		}

		return $field_group;
	}

	public static function editCPTAction()
	{
		// check_ajax_referer('smack-tools-engine-key', 'securekey');

		$id     = intval($_POST['post_id']);
		$action = sanitize_text_field($_POST['action_type']);

		global $wpdb;
		$result = ['success' => false];

		if ($action === 'edit' && $id > 0) {
			$post_content = $wpdb->get_var($wpdb->prepare(
				"SELECT post_content FROM {$wpdb->prefix}posts WHERE ID = %d",
				$id
			));

			if ($post_content !== null) {
				$result['success'] = true;
				$result['data']    = maybe_unserialize($post_content);
			} else {
				$result['message'] = 'Post content not found.';
			}
		} else {
			$result['message'] = 'Invalid post ID.';
		}

		wp_send_json($result); // Sends JSON and dies automatically
	}

	public static function editTAXAction()
	{
		// check_ajax_referer('smack-tools-engine-key', 'securekey');

		$id     = intval($_POST['post_id']);
		$action = sanitize_text_field($_POST['action_type']);

		global $wpdb;
		$result = ['success' => false];

		if ($action === 'edit' && $id > 0) {
			$post_content = $wpdb->get_var($wpdb->prepare(
				"SELECT post_content FROM {$wpdb->prefix}posts WHERE ID = %d",
				$id
			));

			if ($post_content !== null) {
				$result['success'] = true;
				$result['data']    = maybe_unserialize($post_content);
			} else {
				$result['message'] = 'Post content not found.';
			}
		} else {
			$result['message'] = 'Invalid post ID.';
		}

		wp_send_json($result); // Sends JSON and dies automatically
	}

	public static function editAction()
	{
		check_ajax_referer('smack-tools-engine-key', 'securekey');
		$id = intval($_POST['post_id']);
		$action = sanitize_text_field($_POST['action_type']);
		$frontend_location = [];
		global $wpdb;
		if ($action == 'edit') {
			$result['success'] = true;
		}
		$fieldgrp_details['post_title'] = $wpdb->get_results("SELECT post_title from {$wpdb->prefix}posts where ID=$id and post_status != 'trash'");
		$fieldgrp_details['post_name'] = $wpdb->get_results("SELECT post_name from {$wpdb->prefix}posts where ID=$id and post_status != 'trash'");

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
		foreach ($fieldGroup['location'] as $groupKey => $groupItems) {
			$groupRules = [];

			foreach ($groupItems[0] as $ruleKey => $ruleParts) {
				$groupRules[] = [
					'field' => $ruleParts[0]['param'],
					'operator' => $ruleParts[1]['operator'],
					'value' => $ruleParts[2]['value'],
				];
			}

			$frontend_location[] = [
				$groupKey => $groupRules
			];
		}

		$result['post_title'] = $fieldgrp_details;
		$result['fields'] = $fields;
		$result['location'] = $frontend_location;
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
		$allNames = [];
		$duplicateName = null;

		$checkFields = function ($fieldGroup, $prefix = '') use (&$checkFields, &$missingLabels, &$allNames, &$duplicateName) {
			foreach ($fieldGroup as $field) {
				if (!is_array($field)) continue;

				$type  = $field['type'] ?? 'unknown';
				$label = $field['label'] ?? '';
				$name  = $field['name'] ?? '';

				if (empty($label)) {
					$missingLabels[] = $prefix . $type;
				}

				if (!empty($name)) {
					if (in_array($name, $allNames)) {
						$duplicateName = $name;
						return true; // stop at first duplicate
					}
					$allNames[] = $name;
				}

				// Recursively check sub_fields
				if (isset($field['subfields']) && is_array($field['subfields'])) {
					if ($checkFields($field['subfields'], $prefix . $type . '_')) {
						return true;
					}
				}
			}
			return false;
		};

		if ($checkFields($fields)) {
			return "Duplicate name found in '{$duplicateName}' field";
		}

		if (!empty($missingLabels)) {
			return "Field Label is mandatory for " . implode(', ', array_unique($missingLabels)) . " field";
		}

		return 'Not Empty';
	}
}