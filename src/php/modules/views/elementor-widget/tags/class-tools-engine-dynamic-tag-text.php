<?php

namespace Smackcoders\TOOLSENGINE;

use Elementor\Core\DynamicTags\Tag;
use Elementor\Controls_Manager;
use Elementor\Plugin as ElementorPlugin;
use ElementorPro\Modules\DynamicTags\ACF\Module;

class Tools_Engine_Dynamic_Tag_Text extends Tag
{
	public function get_name()
	{
		return 'tools-engine-field';
	}

	public function get_title()
	{
		return __('Tools Engine Field', 'tools-engine');
	}

	public function get_group()
	{
		return 'toolsengine';
	}

	public function get_categories()
	{
		return [
			Module::TEXT_CATEGORY,
			Module::URL_CATEGORY,
			Module::POST_META_CATEGORY
		];
	}

	public function get_supported_fields()
	{
		return [
			'textfield',
			'textarea',
			'number',
			'email',
			'password',
			'wysiwyg',

			'select',
			'checkbox',
			'radiobutton',
			'truefalse',
			'oEmbed',
			'googlemap',
			'datetimepicker',
			'colorpicker',
			//'message'
		];
	}

	protected function register_controls()
	{
		$post_id     = $this->get_current_post_id();
		$fieldInst   = UltimateFields::getInstance();
		$groupInst   = FieldGroup::getInstance();
		$field_groups = $groupInst->getFieldGroupsView(['post_id' => $post_id]);

		$grouped_fields = [];

		if (!empty($field_groups)) {
			foreach ($field_groups as $group) {
				$group_title = $group['title'];
				$all_fields = $fieldInst->getFields($group);

				if (!empty($all_fields)) {
					$options = [];

					foreach ($all_fields as $field) {
						if (!in_array($field['type'], $this->get_supported_fields(), true)) {
							continue;
						}
						$key = $field['name'];
						$label = !empty($field['label']) ? $field['label'] : $key;
						$options[$key] = $label;
					}

					if (!empty($options)) {
						$grouped_fields[] = [
							'label'   => $group_title,
							'options' => $options,
						];
					}
				}
			}
		}
		$this->add_control(
			'tools_engine_field_key',
			[
				'label' => esc_html__('Select Field', 'tools-engine'),
				'type'  => Controls_Manager::SELECT,
				'groups' => $grouped_fields,
				'label_block' => true,
				'frontend_available' => true,
			]
		);
	}


	public function render()
	{
		$field_key = $this->get_settings('tools_engine_field_key');
		$post_id   = $this->get_current_post_id();
		$meta_key  = 'wp-smack-' . $field_key;

		$fieldInst = UltimateFields::getInstance();
		$field     = $fieldInst->getFieldByKey($field_key, $post_id);

		if ($field && !empty($field['type'])) {
			$value = get_post_meta($post_id, $meta_key, true);
			$type  = $field['type'];
			switch ($field['type']) {
				case 'email':
					$value = sanitize_email($value);
					break;

				case 'url':
					$value = esc_url($value);
					break;

				case 'radio':
					if (isset($field['choices'][$value])) {
						$value = $field['choices'][$value];
					}
					break;

				case 'checkbox':
					$value = (array) $value;
					$values = [];
					foreach ($value as $item) {
						$values[] = $field['choices'][$item] ?? $item;
					}
					$value = implode(', ', $values);
					break;

				case 'select':
					$values = (array) $value;
					foreach ($values as $key => $item) {
						if (isset($field['choices'][$item])) {
							$values[$key] = $field['choices'][$item];
						}
					}
					$value = implode(', ', $values);
					break;

				case 'date':
				case 'datetimepicker':
				case 'time_picker':
					$timestamp = strtotime($value);
					$value = $timestamp ? date('Y-m-d H:i', $timestamp) : $value;
					break;

				case 'textarea':
				case 'textfield':
				default:
					$value = is_array($value) ? implode(', ', $value) : (string) $value;
					break;
			}
		} else {
			// Field settings missing: fallback to meta value
			$value = get_post_meta($post_id, $meta_key, true);
		}

		if (!is_string($value)) {
			$value = is_array($value) ? implode(',', $value) : (string) $value;
		}
		echo wp_kses_post($value);
	}


	private function get_current_post_id()
	{
		if (ElementorPlugin::$instance->preview->is_preview_mode()) {
			return ElementorPlugin::$instance->preview->get_preview_id();
		}
		return get_the_ID();
	}
}
