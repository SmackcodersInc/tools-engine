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

	public function render_image_field($field, $smack_field_name, $smack_field_label, $smack_field_value, $smack_field_instructions, $page_type, $source)
	{
		global $wpdb;

		// Define default allowed image types
		$default_allowed_file_type = [
			["label" => 'jpg|jpeg|jpe', "value" => 'image/jpeg'],
			["label" => 'png', "value" => 'image/png'],
			["label" => 'gif', "value" => 'image/gif'],
		];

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
		switch ($field['preview_size']['value'] ?? '') {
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

			// Convert allowed file types to associative array for option update
			$allowed_types = [];
			foreach ($allowed_file_types as $type) {
				$allowed_types[$type['label']] = $type['value'];
			}
			update_option('wp_smack_restricted_file_types', $allowed_types);

			$image_file_types = implode(',', array_column($field['allowed_file_types'], 'value'));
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
		if ($source === 'via_group') {
			return $image_field_array;
		}

		// Output image field markup
?>
		<div
			id="<?php echo esc_attr($image_id); ?>"
			data-params="<?php echo htmlspecialchars(json_encode($image_field_array), ENT_QUOTES, 'UTF-8'); ?>">
		</div>
	<?php
	}

	public function render($field, $smack_field_name, $smack_field_label, $smack_field_value, $page_type, $source, $options)
	{
		//error_log(print_r(['field' => $field], true), 3, '/var/www/html/antony.log');
		global $wpdb;

		$smack_field_instructions = $field['instructions'];

		// Define default allowed image types
		$default_allowed_file_type = [
			["label" => 'jpg|jpeg|jpe', "value" => 'image/jpeg'],
			["label" => 'png', "value" => 'image/png'],
			["label" => 'gif', "value" => 'image/gif'],
		];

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
		switch ($field['preview_size']['value'] ?? '') {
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

			// Convert allowed file types to associative array for option update
			$allowed_types = [];
			foreach ($allowed_file_types as $type) {
				$allowed_types[$type['label']] = $type['value'];
			}
			update_option('wp_smack_restricted_file_types', $allowed_types);

			$image_file_types = implode(',', array_column($field['allowed_file_types'], 'value'));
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
		if ($source === 'via_group') {
			return $image_field_array;
		}

		// Output image field markup
		error_log(print_r(['image_id' => $image_id], true), 3, '/var/www/html/antony.log');
		error_log(print_r(['smack_field_name' => $smack_field_name], true), 3, '/var/www/html/antony.log');
		error_log(print_r(['image_field_array' => $image_field_array], true), 3, '/var/www/html/antony.log');
	?>
		<div
			id="<?php echo esc_attr($image_id); ?>"
			class="<?php echo esc_attr($smack_field_name); ?>"
			data-params="<?php echo htmlspecialchars(json_encode($image_field_array), ENT_QUOTES, 'UTF-8'); ?>">
		</div>
<?php
	}
}
