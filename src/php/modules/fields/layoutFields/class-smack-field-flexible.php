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

class SmackFieldFlexible implements FieldRendererInterface
{
    protected static $instance = null;
    protected static $smackHelperInst = null;

    public static function getInstance()
    {
        if (null == self::$instance) {
            self::$instance = new self;
            self::$smackHelperInst = SmackFieldHelper::getInstance();
        }
        return self::$instance;
    }
    public function render($field, $smack_field_name, $smack_field_label, $smack_field_value, $page_type, $source, $options)
    {
        // Extract instructions and other parameters
        $smack_field_instructions = $field['instructions'] ?? '';
        $screen = $options['screen'] ?? '';
        $current_screen = $options['current_screen'] ?? '';
        $postID = $options['postID'] ?? '';
        $is_required = $field['required'] === true ? true : false;
        $type = $field['type'] ?? '';
        $is_flexible = $type === 'flexible_content';
        ob_start();

        // Render flexible fields based on the page type
        switch ($page_type) {
            case 'post':
            case 'taxonomy':
                echo '<div class="mb-3">';
                if ($is_flexible) {
                    self::$instance->sub_flexible_fields_function(
                        $field,
                        $smack_field_name,
                        $smack_field_label,
                        $smack_field_value,
                        $smack_field_instructions,
                        $screen,
                        $current_screen,
                        $postID,
                        $page_type
                    );
                }
                echo '</div>';
                break;

            case 'user':
            case 'taxonomy-edit':
?>
                <table class="form-table">
                    <tr>
                        <th><label><?php echo esc_html($smack_field_label); ?></label></th>
                        <td>
                            <div class="mb-3">
                                <?php
                                if ($is_flexible) {
                                    self::$instance->sub_flexible_fields_function(
                                        $field,
                                        $smack_field_name,
                                        $smack_field_label,
                                        $smack_field_value,
                                        $smack_field_instructions,
                                        $screen,
                                        $current_screen,
                                        $postID,
                                        $page_type
                                    );
                                }
                                ?>
                            </div>
                        </td>
                    </tr>
                </table>
        <?php
                break;
        }

        ob_end_flush();
    }

    // Render flexible fields inside each layout
    public function sub_flexible_fields_function($field, $smack_field_name, $smack_field_label, $smack_field_value, $smack_field_instructions, $screen, $current_screen, $postID, $page_type)
    {
        $group_name = str_replace('wp-smack-', '', $smack_field_name);
        $group_id = "tools-engine-flexible-" . $field['field_index'];
        $is_required = $field['required'] === true;
        $required_message = $is_required && empty($smack_field_value);

        $layout_array = [];

        // Iterate through each layout and render fields
        foreach ($field['layouts'] as $layout) {
            $layout_name = $layout['name'];
            $layout_label = $layout['label'] ?? ucfirst($layout_name);
            $layout_display = $layout['display'] ?? 'block';
            $layout_min = isset($layout['min']) ? (int)$layout['min'] : 0;
            $layout_max = isset($layout['max']) ? (int)$layout['max'] : 0;
            $sub_field_array = [];

            // Iterate through sub fields in layout
            foreach ($layout['subfields'] as $sub_field) {
                if (empty($sub_field['name'])) continue;

                $sub_name = $sub_field['name'];
                $field_name = "wp-smack-flexibleField--{$group_name}--{$layout_name}--{$sub_name}";
                $field_value = $this->get_meta_value($screen, $postID, $field_name, $sub_field);

                $sub_data = self::$smackHelperInst->render_sub_fields(
                    $screen,
                    $current_screen,
                    $field_name,
                    $sub_field['label'],
                    $field_value,
                    $postID,
                    $sub_field,
                    $page_type,
                    'via_flexible'
                );

                $sub_field_array[] = [
                    'id' => "tools-engine-innerflexible-" . ($sub_field['field_index'] ?? $sub_name),
                    'data_params' => $sub_data,
                ];
            }

            $layout_array[] = [
                'layout_label' => $layout_label,
                'layout_name' => $layout_name,
                'display' => $layout_display,
                'min' => $layout_min,
                'max' => $layout_max,
                'fields' => $sub_field_array,
            ];
        }

        $flexible_data_array = [
            'type' => 'flexible',
            'field_label' => $smack_field_label,
            'field_name' => $smack_field_name,
            'field_required' => $is_required,
            'field_required_alert' => $required_message,
            'field_instructions' => $smack_field_instructions,
            'field_pagetype' => $page_type,
            'button_label' => $field['button_label'] ?? 'Add Row',
            'layouts' => $layout_array,
        ];
        ?>
        <div
            id="<?php echo esc_attr($group_id); ?>"
            class="<?php echo esc_attr($smack_field_name); ?>"
            data-params="<?php echo htmlspecialchars(json_encode($flexible_data_array), ENT_QUOTES, 'UTF-8'); ?>">
        </div>
<?php
    }



    public function get_meta_value($context, $object_id, $smack_field_name, $sub_field)
    {
        if (empty($sub_field['name']) || empty($smack_field_name)) {
            return '';
        }

        // Expected format: wp-smack-flexibleField--{group}--{layout}--{sub}
        $prefix = 'wp-smack-flexibleField--';
        if (strpos($smack_field_name, $prefix) !== 0) {
            return '';
        }

        $parts = explode('--', substr($smack_field_name, strlen($prefix)));

        if (count($parts) !== 3) {
            return '';
        }

        list($group, $layout, $sub) = $parts;

        // Build meta key for retrieval
        $meta_key = "wp_smack_flexibleField_{$group}_{$layout}_{$sub}";
        $meta_key = str_replace('flexibleField-', '', $meta_key);
        switch ($context) {
            case 'user':
                return get_user_meta((int)$object_id, $meta_key, true);
            case 'term':
                return get_term_meta((int)$object_id, $meta_key, true);
            case 'post':
            default:
                return get_post_meta((int)$object_id, $meta_key, true);
        }
    }
}
