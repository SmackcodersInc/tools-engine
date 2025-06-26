<?php

namespace Smackcoders\TOOLSENGINE;

use Elementor\Controls_Manager;
use ElementorPro\Modules\DynamicTags\Tags\Base\Data_Tag;
use Elementor\Plugin as ElementorPlugin;
use ElementorPro\Modules\DynamicTags\ACF\Module;

class Tools_Engine_Dynamic_Tag_Date_Time extends Data_Tag
{

    public function get_name()
    {
        return 'tools-engine-datetime';
    }

    public function get_title()
    {
        return esc_html__('Tools Engine DateTime', 'tools-engine');
    }

    public function get_group()
    {
        return 'toolsengine';
    }

    public function get_categories()
    {
        return [
            Module::DATETIME_CATEGORY
        ];
    }

    public function get_supported_fields()
    {
        return [
            'datetimepicker',
            'time_picker',
        ];
    }

    protected function register_controls()
    {
        $post_id       = $this->get_current_post_id();
        $fieldInst     = UltimateFields::getInstance();
        $groupInst     = FieldGroup::getInstance();
        $field_groups  = $groupInst->getFieldGroupsView(['post_id' => $post_id]);

        $grouped_fields = [];

        if (! empty($field_groups)) {
            foreach ($field_groups as $group) {
                $group_title = $group['title'];
                $all_fields  = $fieldInst->getFields($group);

                if (! empty($all_fields)) {
                    $options = [];

                    foreach ($all_fields as $field) {
                        if (! in_array($field['type'], $this->get_supported_fields(), true)) {
                            continue;
                        }
                        $key            = $field['name'];
                        $label          = ! empty($field['label']) ? $field['label'] : $key;
                        $options[$key] = $label;
                    }

                    if (! empty($options)) {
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
                'label'              => esc_html__('Select Date/Time Field', 'tools-engine'),
                'type'               => Controls_Manager::SELECT,
                'groups'             => $grouped_fields,
                'label_block'        => true,
                'frontend_available' => true,
            ]
        );

        $this->add_control(
            'fallback',
            [
                'type' => Controls_Manager::DATE_TIME,
                'label' => esc_html__('Fallback', 'tools-engine'),
            ]
        );
    }

    public function get_value(array $options = [])
    {
        $field_key = $this->get_settings('tools_engine_field_key');
        $post_id   = $this->get_current_post_id();

        if (! $field_key) {
            return '';
        }

        $fieldInst = UltimateFields::getInstance();
        $field     = $fieldInst->getFieldByKey($field_key, $post_id);

        $value = '';
        if ($field && !empty($field['value'])) {
            $value = $field['value'];
        } else {
            // Fallback to raw post meta in case UltimateFields doesn't store the value in field object
            $value = get_post_meta($post_id, 'wp-smack-' . $field_key, true);
        }
        // Normalize datetime format (e.g., Y-m-d H:i:s)
        if (!empty($value)) {
            $timestamp = strtotime($value);
            if ($timestamp) {
                // Format exactly as "Y-m-d H:i"
                $value = date('Y-m-d H:i', $timestamp);
            }
        }


        if (empty($value) && $this->get_settings('fallback')) {
            $value = $this->get_settings('fallback');
        }
        //$value = '2025-07-18 00:00';  //expected format  after 24hr set
        return wp_kses_post($value);
    }


    private function get_current_post_id()
    {
        if (ElementorPlugin::$instance->preview->is_preview_mode()) {
            return ElementorPlugin::$instance->preview->get_preview_id();
        }
        return get_the_ID();
    }
}
