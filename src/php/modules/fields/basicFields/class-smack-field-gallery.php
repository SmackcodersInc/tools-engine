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

class SmackFieldGallery implements FieldRendererInterface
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

	public function render_gallery_field($field, $smack_field_name, $smack_field_label, $smack_field_value, $smack_field_instructions, $page_type, $source)
	{
		global $wpdb;

		// Default supported image types
		$default_allowed_file_type = [
			['label' => 'jpg|jpeg|jpe', 'value' => 'image/jpeg'],
			['label' => 'png', 'value' => 'image/png'],
			['label' => 'gif', 'value' => 'image/gif']
		];

		// Validation message if required field is empty
		$required_message = ($field['required'] === true && empty($smack_field_value));

		// Set default preview sizes using switch-case
		$gallery_width = '150px';
		$gallery_height = '150px';
		if (!empty($field['preview_size']['value'])) {
			switch ($field['preview_size']['value']) {
				case 'medium':
					$gallery_width = $gallery_height = '300px';
					break;
				case 'large':
					$gallery_width = $gallery_height = '1024px';
					break;
				case 'medium_large':
					$gallery_width = '768px';
					$gallery_height = 'none';
					break;
				case 'post_thumbnail':
					$gallery_width = '1200px';
					$gallery_height = '9999px';
					break;
				case 'full_size':
					$gallery_width = $gallery_height = 'none';
					break;
				case 'thumbnail':
				default:
					$gallery_width = $gallery_height = '150px';
			}
		}

		// Process allowed file types if any specified in field settings
		$gallery_file_types = '';
		if (!empty($field['allowed_file_types'])) {
			$allowed_file_types = [];
			foreach ($default_allowed_file_type as $default_type) {
				foreach ($field['allowed_file_types'] as $user_type) {
					if ($default_type['value'] === $user_type['value']) {
						$allowed_file_types[] = $default_type;
						break;
					}
				}
			}
			$allowed_types = [];
			foreach ($allowed_file_types as $type) {
				$allowed_types[$type['label']] = $type['value'];
			}
			update_option('wp_smack_restricted_file_types', $allowed_types);
			$gallery_file_types = implode(',', array_column($allowed_file_types, 'value'));
		}

		// Prepare gallery URLs and image IDs
		$get_gallery_url = [];
		$smack_field_values = [];

		if (!empty($smack_field_value)) {
			// For repeater fields (multiple sets)
			if (is_array($smack_field_value)) {
				$smackrep_field_values = [];
				foreach ($smack_field_value as $repkey => $value) {
					$field_values = explode(',', $value);
					foreach ($field_values as $field_value) {
						$field_value = intval($field_value);
						$smackrep_field_values[$repkey][] = $field_value;
						if ($field_value) {
							$get_gallery_url[$repkey][] = $wpdb->get_var($wpdb->prepare(
								"SELECT guid FROM {$wpdb->prefix}posts WHERE ID = %d",
								$field_value
							));
						}
					}
				}
				$smack_field_values = $smackrep_field_values;
			}
			// For single gallery field
			else {
				$field_values = explode(',', $smack_field_value);
				foreach ($field_values as $field_value) {
					$field_value = intval($field_value);
					$smack_field_values[] = $field_value;
					if ($field_value) {
						$get_gallery_url[] = $wpdb->get_var($wpdb->prepare(
							"SELECT guid FROM {$wpdb->prefix}posts WHERE ID = %d",
							$field_value
						));
					}
				}
			}
		}

		// Prepare field identifiers and options
		$gallery_id        = "tools-engine-" . $field['field_index'];
		$gallery_upload_id = 'gallery-upload' . $field['field_index'];
		$gallery_hidden_id = 'gallery-hidden' . $field['field_index'];

		// Build final field array
		$gallery_field_array = [
			'field_upload_id'       => $gallery_upload_id,
			'field_hidden_id'       => $gallery_hidden_id,
			'field_name'            => $smack_field_name,
			'field_label'           => $smack_field_label,
			'field_value'           => $smack_field_values,
			'field_required'        => $field['required'],
			'field_required_alert'  => $required_message,
			'image_source'          => $get_gallery_url,
			'field_instructions'    => $smack_field_instructions,
			'field_width'           => $gallery_width,
			'field_height'          => $gallery_height,
			'field_pagetype'        => $page_type,
			'file_types'            => $gallery_file_types,
		];

		// Return as array if rendering inside a group
		if ($source === 'via_group' || $source === 'via_flexible') {
			return $gallery_field_array;
		}
		// Render field container with parameters in HTML
?>
		<div
			id="<?php echo esc_attr($gallery_id); ?>"
			data-params="<?php echo htmlspecialchars(json_encode($gallery_field_array), ENT_QUOTES, 'UTF-8'); ?>">
		</div>
	<?php
	}

	public function render($field, $smack_field_name, $smack_field_label, $smack_field_value, $page_type, $source, $options)
	{
		global $wpdb;
		$smack_field_instructions = $field['instructions'];
		// Default supported image types
		$default_allowed_file_type = [
			['label' => 'jpg|jpeg|jpe', 'value' => 'image/jpeg'],
			['label' => 'png', 'value' => 'image/png'],
			['label' => 'gif', 'value' => 'image/gif']
		];

		// Validation message if required field is empty
		$required_message = ($field['required'] === true && empty($smack_field_value));

		// Set default preview sizes using switch-case
		$gallery_width = '150px';
		$gallery_height = '150px';
		if (!empty($field['preview_size']['value'])) {
			switch ($field['preview_size']['value']) {
				case 'medium':
					$gallery_width = $gallery_height = '300px';
					break;
				case 'large':
					$gallery_width = $gallery_height = '1024px';
					break;
				case 'medium_large':
					$gallery_width = '768px';
					$gallery_height = 'none';
					break;
				case 'post_thumbnail':
					$gallery_width = '1200px';
					$gallery_height = '9999px';
					break;
				case 'full_size':
					$gallery_width = $gallery_height = 'none';
					break;
				case 'thumbnail':
				default:
					$gallery_width = $gallery_height = '150px';
			}
		}

		// Process allowed file types if any specified in field settings
		$gallery_file_types = '';
		if (!empty($field['allowed_file_types'])) {
			$allowed_file_types = [];
			foreach ($default_allowed_file_type as $default_type) {
				foreach ($field['allowed_file_types'] as $user_type) {
					if ($default_type['value'] === $user_type['value']) {
						$allowed_file_types[] = $default_type;
						break;
					}
				}
			}
			$allowed_types = [];
			foreach ($allowed_file_types as $type) {
				$allowed_types[$type['label']] = $type['value'];
			}
			update_option('wp_smack_restricted_file_types', $allowed_types);
			$gallery_file_types = implode(',', array_column($allowed_file_types, 'value'));
		}

		// Prepare gallery URLs and image IDs
		$get_gallery_url = [];
		$smack_field_values = [];

		if (!empty($smack_field_value)) {
			// For repeater fields (multiple sets)
			if (is_array($smack_field_value)) {
				$smackrep_field_values = [];
				foreach ($smack_field_value as $repkey => $value) {
					$field_values = explode(',', $value);
					foreach ($field_values as $field_value) {
						$field_value = intval($field_value);
						$smackrep_field_values[$repkey][] = $field_value;
						if ($field_value) {
							$get_gallery_url[$repkey][] = $wpdb->get_var($wpdb->prepare(
								"SELECT guid FROM {$wpdb->prefix}posts WHERE ID = %d",
								$field_value
							));
						}
					}
				}
				$smack_field_values = $smackrep_field_values;
			}
			// For single gallery field
			else {
				$field_values = explode(',', $smack_field_value);
				foreach ($field_values as $field_value) {
					$field_value = intval($field_value);
					$smack_field_values[] = $field_value;
					if ($field_value) {
						$get_gallery_url[] = $wpdb->get_var($wpdb->prepare(
							"SELECT guid FROM {$wpdb->prefix}posts WHERE ID = %d",
							$field_value
						));
					}
				}
			}
		}

		// Prepare field identifiers and options
		$gallery_id        = "tools-engine-" . $field['field_index'];
		$gallery_upload_id = 'gallery-upload' . $field['field_index'];
		$gallery_hidden_id = 'gallery-hidden' . $field['field_index'];

		// Build final field array
		$gallery_field_array = [
			'field_upload_id'       => $gallery_upload_id,
			'field_hidden_id'       => $gallery_hidden_id,
			'field_name'            => $smack_field_name,
			'field_label'           => $smack_field_label,
			'field_value'           => $smack_field_values,
			'field_required'        => $field['required'],
			'field_required_alert'  => $required_message,
			'image_source'          => $get_gallery_url,
			'field_instructions'    => $smack_field_instructions,
			'field_width'           => $gallery_width,
			'field_height'          => $gallery_height,
			'field_pagetype'        => $page_type,
			'file_types'            => $gallery_file_types,
		];

		// Return as array if rendering inside a group
		if ($source === 'via_group' || $source === 'via_flexible') {
			return $gallery_field_array;
		}
		// Render field container with parameters in HTML
	?>
		<div
			id="<?php echo esc_attr($gallery_id); ?>"
			class="<?php echo esc_attr($smack_field_name); ?>"
			data-params="<?php echo htmlspecialchars(json_encode($gallery_field_array), ENT_QUOTES, 'UTF-8'); ?>">
		</div>
<?php
	}
}
