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

class SmackFieldImage implements FieldRendererInterface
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
		global $wpdb;

		$smack_field_instructions = $field['instructions'];

		// Define default allowed image types
		$default_allowed_file_type = [
			'image/jpeg',
			'image/jpg',
			'image/png',
			'image/gif',
		];
		//$field['allowed_file_types'] = ['image/jpeg','image/png'];
		// Get image URLs if a value is present
		$get_image_url = '';
		if (!empty($smack_field_value)) {
			if (is_array($smack_field_value)) {
				$get_image_url = [];
				foreach ($smack_field_value as $repkey => $value) {
					$get_image_url[$repkey] = !empty($value)
						? $wpdb->get_var($wpdb->prepare("SELECT guid FROM {$wpdb->prefix}posts WHERE ID = %d", $value))
						: '';
				}
			} else {
				$get_image_url = $wpdb->get_var($wpdb->prepare("SELECT guid FROM {$wpdb->prefix}posts WHERE ID = %d", $smack_field_value));
			}
		}

		// Set image dimensions based on preview size
		switch ($field['preview_size'] ?? '') {
			case 'medium':
				$image_width = $image_height = '300px';
				break;
			case 'large':
				$image_width = $image_height = '1024px';
				break;
			case 'medium_large':
				$image_width = '768px';
				$image_height = 'none';
				break;
			case 'post_thumbnail':
				$image_width = '1200px';
				$image_height = '9999px';
				break;
			case 'full_size':
				$image_width = $image_height = 'none';
				break;
			case 'thumbnail':
			default:
				$image_width = $image_height = '150px';
				break;
		}

		// Filter allowed file types based on field settings
		$image_file_types = '';
		if (!empty($field['allowed_file_types']) && is_array($field['allowed_file_types'])) {
			// Define MIME type aliases
			$mime_aliases = [
				'image/jpg' => 'image/jpeg',
			];

			// Normalize and map user values
			$user_allowed_values = array_map(function ($type) use ($mime_aliases) {
				return $mime_aliases[$type] ?? $type;
			}, $field['allowed_file_types']);

			// Filter only valid MIME types from default list
			$allowed_file_types = array_values(array_intersect($default_allowed_file_type, $user_allowed_values));

			// Optional label mapping
			$mime_labels = [
				'image/jpg' => 'JPG',
				'image/jpeg' => 'JPEG',
				'image/png'  => 'PNG',
				'image/gif'  => 'GIF',
			];

			// Create label => value array
			$allowed_types = [];
			foreach ($allowed_file_types as $mime) {
				$allowed_types[$mime_labels[$mime] ?? $mime] = $mime;
			}

			// Save to option
			update_option('wp_smack_restricted_file_types', $allowed_types);

			// For frontend use
			$image_file_types = implode(',', $user_allowed_values);
		}
		// Determine media library filter setting
		$library_value = '';
		if (isset($field['library'])) {
			$library_uploaded = $field['library'][1]['uploadedToPost'] ?? 0;
			$library_value = ($library_uploaded == 1) ? 'UploadToPost' : 'All';
		}

		// Determine required field alert
		$required_message = ($field['required'] === true && empty($smack_field_value));

		// Generate field ID
		$image_id = "tools-engine-" . $field['field_index'];

		// Construct field data array
		$image_field_array = [
			'field_name' => $smack_field_name,
			'field_label' => $smack_field_label,
			'field_id' => $smack_field_value,
			'field_value' => $smack_field_value,
			'field_required' => $field['required'],
			'field_required_alert' => $required_message,
			'field_url' => $get_image_url,
			'field_instructions' => $smack_field_instructions,
			'field_width' => $image_width,
			'field_height' => $image_height,
			'file_types' => $image_file_types,
			'field_pagetype' => $page_type,
		];

		if (!empty($library_value)) {
			$image_field_array['field_library'] = $library_value;
		}
		// Return array for group rendering
		if ($source === 'via_group' || $source === 'via_flexible') {
			return $image_field_array;
		}
?>
		<div
			id="<?php echo esc_attr($image_id); ?>"
			class="<?php echo esc_attr($smack_field_name); ?>"
			data-params="<?php echo htmlspecialchars(json_encode($image_field_array), ENT_QUOTES, 'UTF-8'); ?>">
		</div>
<?php
	}
}
