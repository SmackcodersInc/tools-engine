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

class SmackFieldTaxonomy implements FieldRendererInterface
{
	protected static $instance = null;

	public static function getInstance()
	{
		if (null == self::$instance) {
			self::$instance = new self;
		}
		return self::$instance;
	}

	public function render($field, $smack_field_name, $smack_field_label, $smack_field_value, $page_type, $source, $field_array)
	{
		$instructions = $field['instructions'] ?? '';
		$tax_id = 'tools-engine-' . $field['field_index'];
		$taxonomy_slug = $field['taxonomy'] ?? 'category';
		$appearance = strtolower($field['appearance'] ?? 'checkbox');
		$create_terms = $field['createterms'] ?? false; 

		// Fetch terms
		$choices = self::$instance->get_all_terms($taxonomy_slug);

		// Convert stored value(s) into label-value array for display
		$display_value = [];

		if (!empty($smack_field_value)) {
			if (is_array($smack_field_value)) {
				foreach ($smack_field_value as $key => $value) {
					if (is_array($value)) {
						// Repeater style
						foreach ($value as $i => $term_id) {
							$term = get_term($term_id);
							if (!is_wp_error($term)) {
								$display_value[$key][$i] = [
									'label' => $term->name,
									'value' => $term->term_id,
								];
							}
						}
					} else {
						// Simple array (select/multiselect/checkbox)
						$term = get_term($value);
						if (!is_wp_error($term)) {
							$display_value[] = [
								'label' => $term->name,
								'value' => $term->term_id,
							];
							if ($appearance === 'select') {
								break; // only one
							}
						}
					}
				}
			} elseif (is_string($smack_field_value)) {
				if (str_starts_with($smack_field_value, '{')) {
					// JSON encoded format
					$json_val = json_decode($smack_field_value, true);
					if (isset($json_val['label']) && isset($json_val['value'])) {
						$display_value[] = $json_val;
					}
				} else {
					// May be raw term ID or label
					$term = get_term_by('name', $smack_field_value, $taxonomy_slug);
					if (!$term) {
						$term = get_term($smack_field_value);
					}
					if ($term && !is_wp_error($term)) {
						$display_value[] = [
							'label' => $term->name,
							'value' => $term->term_id,
						];
					}
				}
			}
		}

		// Required field alert
		$required_alert = ($field['required'] === true && empty($smack_field_value));

		$field_config = [
			'field_name'           => $smack_field_name,
			'field_label'          => $smack_field_label,
			'field_value'          => $display_value,
			'field_required'       => $field['required'],
			'field_required_alert' => $required_alert,
			'field_instructions'   => $instructions,
			'field_params'         => $choices,
			'field_pagetype'       => $page_type,
			'create_terms'         => $create_terms,
			'taxonomy_type'        => $taxonomy_slug,
			'appearance'           => $appearance,
		];
		// Return for group/flexible
		if ($source === 'via_group' || $source === 'via_flexible') {
			return $field_config;
		}

		// Render field in DOM
?>
		<div
			id="<?php echo esc_attr($tax_id); ?>"
			class="<?php echo esc_attr($smack_field_name); ?>"
			data-params="<?php echo htmlspecialchars(json_encode($field_config), ENT_QUOTES, 'UTF-8'); ?>">
		</div>
<?php
	}

	public function get_all_terms($taxonomy_slug)
	{
		$terms = get_terms([
			'taxonomy'   => $taxonomy_slug,
			'hide_empty' => false,
		]);

		$formatted_terms = [];

		foreach ($terms as $term) {
			$formatted_terms[] = [
				'label' => $term->name,
				'value' => $term->term_id,
			];
		}

		return $formatted_terms;
	}
}
