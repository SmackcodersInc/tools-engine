<?php

namespace Smackcoders\TOOLSENGINE;

use Elementor\Core\DynamicTags\Tag;
use Elementor\Controls_Manager;
use Elementor\Plugin as ElementorPlugin;

class Tools_Engine_Dynamic_Tag extends Tag
{
    public function get_name()
    {
        return 'toolsengine_field';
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
        return ['text'];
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
                'type'  => \Elementor\Controls_Manager::SELECT,
                'groups' => $grouped_fields,
                'label_block' => true,
                'frontend_available' => true,
            ]
        );
    }




    public function render()
    {
        $field_key = $this->get_settings('field_key');
        $post_id   = $this->get_current_post_id();
        $meta_key  = 'wp-smack-' . $field_key;

        $field_type = 'text';
        $fieldInst  = UltimateFields::getInstance();
        $groupInst  = FieldGroup::getInstance();
        $field_groups = $groupInst->getFieldGroupsView(['post_id' => $post_id]);

        foreach ($field_groups as $group) {
            $all_fields = $fieldInst->getFields($group);
            foreach ($all_fields as $field) {
                if ($field['name'] === $field_key) {
                    $field_type = $field['type'];
                    break 2;
                }
            }
        }

        $value = get_post_meta($post_id, $meta_key, true);

        if ($field_type === 'image' && is_numeric($value)) {
            $url = wp_get_attachment_url($value);
            if ($url) {
                echo '<img src="' . esc_url($url) . '" style="max-width:100%;" />';
                return;
            }
        }

        if ($field_type === 'gallery' && is_array($value)) {
            foreach ($value as $image_id) {
                $url = wp_get_attachment_url($image_id);
                if ($url) {
                    echo '<img src="' . esc_url($url) . '" style="max-width:100px;margin:5px;" />';
                }
            }
            return;
        }

        if ($field_type === 'repeater' && is_array($value)) {
            echo '<ul>';
            foreach ($value as $row) {
                echo '<li>' . esc_html(json_encode($row)) . '</li>'; // Customize as needed
            }
            echo '</ul>';
            return;
        }

        // Default fallback
        echo esc_html($value);
    }

    private function get_current_post_id()
    {
        if (ElementorPlugin::$instance->preview->is_preview_mode()) {
            return ElementorPlugin::$instance->preview->get_preview_id();
        }
        return get_the_ID();
    }
}
