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
		$message = $field['message'] ?? '';
		$escape_html = empty($field['escape_html']) ? 'true' : 'false';
		$is_required = $field['required'] === true;
		$required_message = $is_required && empty($smack_field_value);

		// Handle newline formatting options
		if (!empty($field['new_lines']['label'])) {
			switch ($field['new_lines']['label']) {
				case 'Automatically add <br>':
					$message = str_replace(['<p>', '</p>'], '', wpautop($message));
					break;
				case 'Automatically add paragraphs':
					$message = wpautop($message);
					break;
			}
		}

		// Prepare data for rendering
		$message_data = [
			'field_label'      => $smack_field_label,
			'field_value'      => $message,
			'field_escapehtml' => $escape_html,
			'field_pagetype'   => $page_type,
		];

		// If rendering inside a group field, return array instead of HTML
		if ($source === 'via_group' || $source === 'via_flexible') {
			return $message_data;
		}

		// Output the container div with data attributes
?>
		<div
			id="<?php echo esc_attr($message_id); ?>"
			field_required="<?php echo esc_attr($is_required); ?>"
			field_required_alert="<?php echo esc_attr($required_message); ?>"
			class="<?php echo esc_attr($smack_field_name); ?>"
			data-params="<?php echo esc_attr(json_encode($message_data)); ?>">
		</div>
<?php
	}
}
