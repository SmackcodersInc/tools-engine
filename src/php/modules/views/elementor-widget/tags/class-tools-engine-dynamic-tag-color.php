<?php

namespace Smackcoders\TOOLSENGINE;

use Elementor\Controls_Manager;
use ElementorPro\Modules\DynamicTags\Module;
use ElementorPro\Modules\DynamicTags\Tags\Base\Data_Tag;
use Elementor\Plugin as ElementorPlugin;

class Tools_Engine_Dynamic_Tag_Color extends Data_Tag
{

    public function get_name()
    {
        return 'tools-engine-color';
    }

    public function get_title()
    {
        return esc_html__('Tools Engine Color', 'tools-engine');
    }

    public function get_group()
    {
        return 'toolsengine';
    }

    public function get_categories()
    {
        return [
            Module::COLOR_CATEGORY
        ];
    }


    public function get_supported_fields()
    {
        return [
            'colorpicker'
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
                        if ($field['type'] !== 'colorpicker') {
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
                'label' => esc_html__('Select Color Field', 'tools-engine'),
                'type'  => Controls_Manager::SELECT,
                'groups' => $grouped_fields,
                'label_block' => true,
                'frontend_available' => true,
            ]
        );
    }

    public function get_value(array $options = [])
    {
        $field_key = $this->get_settings('tools_engine_field_key');
        $post_id   = $this->get_current_post_id();
        $value = '';

        if ($field_key && $post_id) {
            $meta_key = 'wp-smack-' . $field_key;
            $value = get_post_meta($post_id, $meta_key, true);
        }

        if (empty($value)) {
            $value = $this->get_settings('fallback');
        }

        return $value;
    }

    private function get_current_post_id()
    {
        if (ElementorPlugin::$instance->preview->is_preview_mode()) {
            return ElementorPlugin::$instance->preview->get_preview_id();
        }
        return get_the_ID();
    }
}
