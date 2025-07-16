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

class SmackFieldMessage implements FieldRendererInterface
{
	protected static $instance = null;

	public static function getInstance()
	{
		if (null == self::$instance) {
			self::$instance = new self;
		}
		return self::$instance;
	}

	public function render($field, $smack_field_name, $smack_field_label, $smack_field_value, $page_type, $source, $options)
	{
		$message_id = 'tools-engine-' . $field['field_index'];
		$message = !empty($field['message']) ? $field['message'] : '';  // Fallback to default message
		$escape_html = !empty($field['escapehtml']) ? 'true' : 'false';  // Handle escape HTML flag
		$is_required = !empty($field['required']) ? true : false;  // Handle required field
		$required_message = $is_required && empty($smack_field_value);  // Flag if required message is missing


		// Handle newline formatting options (newlines.label)
		if (!empty($field['newlines']) && $field['newlines'] === 'automatically_add_br') {
			$message = str_replace(['<p>', '</p>'], '', wpautop($message));  // Add <br> instead of <p> tags
		} elseif (!empty($field['newlines']) && $field['newlines'] === 'automatically_add_paragraphs') {
			$message = wpautop($message);  // Automatically add paragraphs
		}

		// Prepare data for rendering
		$message_data = [
			'field_label'      => $smack_field_label,
			'field_value'      => $message,
			'field_escapehtml' => $escape_html,
			'field_pagetype'   => $page_type,
			'field_required'   => $is_required,
			'field_required_alert' => $required_message
		];

		// If rendering inside a group field, return array instead of HTML
		if ($source === 'via_group' || $source === 'via_flexible') {
			return $message_data;
		}

		// Output the container div with data attributes
?>
		<div
			id="<?php echo esc_attr($message_id); ?>"
			class="<?php echo esc_attr($smack_field_name); ?>"
			data-params="<?php echo esc_attr(json_encode($message_data)); ?>"
			field_required="<?php echo esc_attr($is_required); ?>"
			field_required_alert="<?php echo esc_attr($required_message); ?>">
		</div>
<?php
	}
}
