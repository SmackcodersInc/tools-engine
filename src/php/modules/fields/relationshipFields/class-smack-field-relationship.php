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

class SmackFieldRelationship implements FieldRendererInterface
{
	protected static $instance = null;
	protected static $helperInst = null;

	public static function getInstance()
	{
		if (null == self::$instance) {
			self::$instance = new self;
			self::$helperInst = SmackFieldHelper::getInstance();
		}
		return self::$instance;
	}

	public function render($field, $smack_field_name, $smack_field_label, $smack_field_value, $page_type, $source, $options)
	{
		// Extract instructions from field configuration
		$smack_field_instructions = $field['instructions'];
		$relational_id = "tools-engine-" . $field['field_index'];

		// Get available taxonomies and filter post titles
		$get_taxonomies = self::$helperInst->smack_get_taxonomies();
		$get_filer_array = self::$helperInst->get_all_post_titles('relationship', $field['filterbyposttype'], $field['filterbytaxonomy']);
		// Filter out system/internal post types
		$excluded_post_types = [
			'nav_menu',
			'action-group',
			'product_type',
			'product_visibility',
			'product_shipping_class',
			'wpsc-variation',
			'wpsc_log_type',
			'post_format',
			'link_category',
			'revision',
			'nav_menu_item',
			'custom_css',
			'customize_changeset',
			'oembed_cache',
			'user_request',
			'wp_block',
			'smack-field',
			'tools-engine'
		];
		$post_types = [];
		foreach (get_post_types() as $post_type) {
			if (!in_array($post_type, $excluded_post_types)) {
				$post_types[] = ['label' => $post_type, 'value' => $post_type];
			}
		}

		// Extract selected post values
		$post_value = [];
		if (is_array($smack_field_value)) {
			foreach ($smack_field_value as $index => $post_values) {
				if (!empty($post_values[0][0])) {
					$post_value[$index] = $post_values[0][0];
				}
			}
		}

		// Extract selected taxonomy values
		$taxo_value = [];
		if (is_array($smack_field_value)) {
			foreach ($smack_field_value as $index => $taxo_values) {
				if (!empty($taxo_values[1][0])) {
					$taxo_value[$index] = $taxo_values[1][0];
				}
			}
		}

		// Extract and map filter values with post titles
		global $wpdb;
		$sorted_filter = [];
		if (is_array($smack_field_value)) {
			foreach ($smack_field_value as $i => $fields_value) {
				if (!empty($fields_value[2]) && is_array($fields_value[2])) {
					$filter_set = [];
					foreach ($fields_value[2] as $group) {
						foreach ($group as $val) {
							$title = $wpdb->get_var($wpdb->prepare("SELECT post_title FROM {$wpdb->prefix}posts WHERE ID = %d", $val));
							if ($title) {
								$filter_set[] = ['label' => $title, 'value' => $val];
							}
						}
					}
					if (!empty($filter_set)) {
						$sorted_filter[] = $filter_set;
					}
				}
			}
		}

		// Set max/min post limits
		$smack_relationship_maximum_posts = $field['maximum_posts'] ?? 0;
		$smack_relationship_minimum_posts = $field['minimum_posts'] ?? '';

		// Determine if field is required and missing values
		$required_message = ($field['required'] === true && empty($smack_field_value));

		// Final array for internal use if rendering via group
		$relational_field_array = [
			'field_name' => $smack_field_name,
			'field_label' => $smack_field_label,
			'post_value' => json_encode($post_value),
			'taxo_value' => json_encode($taxo_value),
			'filter_values' => json_encode($sorted_filter),
			'field_required' => $field['required'],
			'field_required_alert' => $required_message,
			'field_instructions' => $smack_field_instructions,
			'field_taxos' => json_encode($get_taxonomies),
			'field_filters' => json_encode($get_filer_array),
			'field_maximum_posts' => $smack_relationship_maximum_posts,
			'field_minimum_posts' => $smack_relationship_minimum_posts,
			'field_page_type' => $page_type,
			'field_options' => json_encode($post_types),
		];

		// Return data array if used internally
		if ($source === 'via_group' || $source === 'via_flexible') {
			return $relational_field_array;
		}

		// Render frontend HTML block for relationship field
?>
		<div
			id="<?php echo esc_attr($relational_id); ?>"
			data-params="<?php echo htmlspecialchars(json_encode($post_types), ENT_QUOTES, 'UTF-8'); ?>"
			data-name="<?php echo esc_attr($smack_field_name); ?>"
			data-label="<?php echo esc_attr($smack_field_label); ?>"
			post-value="<?php echo htmlspecialchars(json_encode($post_value), ENT_QUOTES, 'UTF-8'); ?>"
			taxo-value="<?php echo htmlspecialchars(json_encode($taxo_value), ENT_QUOTES, 'UTF-8'); ?>"
			filter-values="<?php echo htmlspecialchars(json_encode($sorted_filter), ENT_QUOTES, 'UTF-8'); ?>"
			data-instructions="<?php echo esc_attr($smack_field_instructions); ?>"
			data-taxos="<?php echo htmlspecialchars(json_encode($get_taxonomies), ENT_QUOTES, 'UTF-8'); ?>"
			data-filters="<?php echo htmlspecialchars(json_encode($get_filer_array), ENT_QUOTES, 'UTF-8'); ?>"
			data-maximum="<?php echo esc_attr($smack_relationship_maximum_posts); ?>"
			data-minimum="<?php echo esc_attr($smack_relationship_minimum_posts); ?>"
			data-page-type="<?php echo esc_attr($page_type); ?>">
		</div>
<?php
	}
}
