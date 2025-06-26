<?php

namespace Smackcoders\TOOLSENGINE;

use Elementor\Controls_Manager;
use ElementorPro\Modules\DynamicTags\Module;
use ElementorPro\Modules\DynamicTags\Tags\Base\Data_Tag;
use Elementor\Plugin as ElementorPlugin;

class Tools_Engine_Dynamic_Tag_URL extends Data_Tag
{

    public function get_name()
    {
        return 'tools-engine-url';
    }

    public function get_title()
    {
        return esc_html__('Tools Engine URL', 'tools-engine');
    }

    public function get_group()
    {
        return 'toolsengine';
    }

    public function get_categories()
    {
        return [
            Module::URL_CATEGORY
        ];
    }

    public function get_supported_fields()
    {
        return [
            'url',
            'email',
            'image',
            'file',
            'postobject',
            'relationship',
            'taxonomy',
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
                $all_fields  = $fieldInst->getFields($group);

                if (!empty($all_fields)) {
                    $options = [];

                    foreach ($all_fields as $field) {
                        if (!in_array($field['type'], $this->get_supported_fields(), true)) {
                            continue;
                        }

                        $key   = $field['name'];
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
                'label' => esc_html__('Select URL Field', 'tools-engine'),
                'type'  => Controls_Manager::SELECT,
                'groups' => $grouped_fields,
                'label_block' => true,
                'frontend_available' => true,
            ]
        );

        $this->add_control(
            'fallback',
            [
                'label' => esc_html__('Fallback URL', 'tools-engine'),
                'type'  => Controls_Manager::URL,
            ]
        );
    }

    public function get_value(array $options = [])
    {
        $field_key = $this->get_settings('tools_engine_field_key');
        $post_id   = $this->get_current_post_id();
        $meta_key  = 'wp-smack-' . $field_key;

        if (!$field_key) {
            return $this->get_fallback_url();
        }

        $fieldInst = UltimateFields::getInstance();
        $field     = $fieldInst->getFieldByKey($field_key, $post_id);
        if ($field && !empty($field['type'])) {
            $value         = get_post_meta($post_id, $meta_key, true);
            $field_type    = $field['type'];
            $return_format = $field['return_format'] ?? ($field['save_format'] ?? '');
            if (is_array($value) && isset($value[0])) {
                $value = $value[0];
            }

            if ($value) {
                switch ($field_type) {
                    case 'email':
                        $value = 'mailto:' . sanitize_email($value);
                        break;

                    case 'image':
                    case 'file':
                        // Normalize value to ID if it's not an array
                        if (!is_array($value)) {
                            $value = wp_get_attachment_url($value);
                        } elseif (isset($value['url'])) {
                            $value = $value['url'];
                        } elseif (isset($value['ID'])) {
                            $value = wp_get_attachment_url($value['ID']);
                        } else {
                            // Last fallback for array with ID
                            $id = is_numeric($value[0] ?? null) ? $value[0] : null;
                            if ($id) {
                                $value = wp_get_attachment_url($id);
                            }
                        }
                        break;

                    case 'postobject':
                    case 'relationship':
                        $value = get_permalink($value);
                        break;

                    case 'taxonomy':
                        $value = get_term_link($value, $field['taxonomy'] ?? '');
                        break;
                }
            }
        } else {
            $value = get_post_meta($post_id, $meta_key, true);
        }

        if (empty($value)) {
            $value = $this->get_fallback_url();
        }
        return wp_kses_post($value);
    }
    private function get_fallback_url()
    {
        $fallback = $this->get_settings('fallback');
        return is_array($fallback) && !empty($fallback['url']) ? esc_url($fallback['url']) : esc_url($fallback);
    }

    private function get_current_post_id()
    {
        if (ElementorPlugin::$instance->preview->is_preview_mode()) {
            return ElementorPlugin::$instance->preview->get_preview_id();
        }
        return get_the_ID();
    }
}
