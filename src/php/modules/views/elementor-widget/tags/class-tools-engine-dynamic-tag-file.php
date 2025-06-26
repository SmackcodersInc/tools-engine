<?php

namespace Smackcoders\TOOLSENGINE;

use ElementorPro\Modules\DynamicTags\Module;
use ElementorPro\Modules\DynamicTags\Tags\Base\Data_Tag;
use Elementor\Controls_Manager;
use Elementor\Plugin as ElementorPlugin;

if (! defined('ABSPATH')) {
    exit; // Exit if accessed directly
}

class Tools_Engine_Dynamic_Tag_File extends Data_Tag
{

    public function get_name()
    {
        return 'tools-engine-file';
    }

    public function get_title()
    {
        return esc_html__('Tools Engine File', 'tools-engine');
    }

    public function get_group()
    {
        return 'toolsengine';
    }

    public function get_categories()
    {
        return [
            Module::MEDIA_CATEGORY
        ];
    }
    public function get_supported_fields()
    {
        return [
            'file',
        ];
    }

    protected function register_controls()
    {
        $post_id       = $this->get_current_post_id();
        $fieldInst     = UltimateFields::getInstance();
        $groupInst     = FieldGroup::getInstance();
        $field_groups  = $groupInst->getFieldGroupsView(['post_id' => $post_id]);
        $grouped_fields = [];

        if (!empty($field_groups)) {
            foreach ($field_groups as $group) {
                $group_title = $group['title'];
                $all_fields = $fieldInst->getFields($group);

                if (!empty($all_fields)) {
                    $options = [];

                    foreach ($all_fields as $field) {
                        if ($field['type'] !== 'file') {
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
                'label' => esc_html__('Select File Field', 'tools-engine'),
                'type'  => Controls_Manager::SELECT,
                'groups' => $grouped_fields,
                'label_block' => true,
                'frontend_available' => true,
            ]
        );

        $this->add_control(
            'fallback',
            [
                'label' => esc_html__('Fallback File', 'tools-engine'),
                'type'  => Controls_Manager::MEDIA,
            ]
        );
    }

    public function get_value(array $options = [])
    {
        $field_key = $this->get_settings('tools_engine_field_key');
        $post_id   = $this->get_current_post_id();

        $file_data = [
            'id'  => null,
            'url' => '',
        ];

        if (!$field_key) {
            return $file_data;
        }

        $file_id = get_post_meta($post_id, 'wp-smack-' . $field_key, true);

        if (is_numeric($file_id)) {
            $url = wp_get_attachment_url($file_id);
            if ($url) {
                $file_data['id'] = $file_id;
                $file_data['url'] = esc_url($url);
            }
        }

        if (empty($file_data['url']) && $this->get_settings('fallback')) {
            $fallback = $this->get_settings('fallback');
            if (is_array($fallback)) {
                $file_data = $fallback;
            }
        }

        return $file_data;
    }

    private function get_current_post_id()
    {
        if (ElementorPlugin::$instance->preview->is_preview_mode()) {
            return ElementorPlugin::$instance->preview->get_preview_id();
        }
        return get_the_ID();
    }
}
