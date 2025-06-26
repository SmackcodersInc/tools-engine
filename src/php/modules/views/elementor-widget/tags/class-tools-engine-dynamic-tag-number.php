<?php

namespace Smackcoders\TOOLSENGINE;

use Elementor\Core\DynamicTags\Tag;
use Elementor\Controls_Manager;
use Elementor\Plugin as ElementorPlugin;
use ElementorPro\Modules\DynamicTags\ACF\Module;

class Tools_Engine_Dynamic_Tag_Number extends Tag
{

    public function get_name() {
        return 'tools-engine-number';
    }

    public function get_title() {
        return esc_html__('Tools Engine Number', 'tools-engine');
    }

    public function get_group() {
        return 'toolsengine';
    }

    public function get_categories() {
        return [
            Module::NUMBER_CATEGORY,
            Module::POST_META_CATEGORY
        ];
    }
    public function get_supported_fields() {
        return [
            'number'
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
                'label' => esc_html__('Select Number Field', 'tools-engine'),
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

        if (!$field_key) {
            return;
        }

        $value = get_post_meta($post_id, $meta_key, true);

        if (is_array($value)) {
            echo esc_html(implode(', ', $value));
        } else {
            echo esc_html($value);
        }
    }

    private function get_current_post_id()
    {
        if (ElementorPlugin::$instance->preview->is_preview_mode()) {
            return ElementorPlugin::$instance->preview->get_preview_id();
        }
        return get_the_ID();
    }
}
