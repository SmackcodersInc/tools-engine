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
            foreach ($layout['sub_fields'] as $sub_field) {
                if (empty($sub_field['name'])) continue;

                $sub_name = $sub_field['name'];
                $field_name = "wp-smack-flexibleField--{$group_name}--{$layout_name}--{$sub_name}";
                $field_value = $this->get_meta_value($screen, $postID, $field_name, $sub_field);

                $sub_data = [
                    'id' => "tools-engine-innerflexible-" . ($sub_field['field_index'] ?? $sub_name),
                    'data_params' => self::$smackHelperInst->render_sub_fields(
                        $screen,
                        $current_screen,
                        $field_name,
                        $sub_field['label'],
                        $field_value,
                        $postID,
                        $sub_field,
                        $page_type,
                        'via_flexible'
                    )
                ];

                // Adding input fields dynamically
                $sub_data['input_field'] = '<input type="text" name="' . esc_attr($field_name) . '" value="' . esc_attr($field_value) . '" class="regular-text" />';

                $sub_field_array[] = $sub_data;
            }

            // Collect layout details
            $layout_array[] = [
                'layout_label' => $layout_label,
                'layout_name' => $layout_name,
                'display' => $layout_display,
                'min' => $layout_min,
                'max' => $layout_max,
                'fields' => $sub_field_array
            ];
        }
        // Output for the flexible content field with the input field
        ?>
        <div
            id="<?php echo esc_attr($group_id); ?>"
            field_required="<?php echo esc_attr($is_required); ?>"
            field_required_alert="<?php echo esc_attr($required_message); ?>"
            data-type="flexible"
            data-label="<?php echo esc_attr($smack_field_label); ?>"
            data-name="<?php echo esc_attr($smack_field_name); ?>"
            data-required="<?php echo esc_attr($field['required'] ? 1 : 0); ?>"
            data-instructions="<?php echo esc_attr($smack_field_instructions); ?>"
            data-page-type="<?php echo esc_attr($page_type); ?>"
            data-button-label="<?php echo esc_attr($field['button_label'] ?? 'Add Row'); ?>"
            data-layouts='<?php echo json_encode($layout_array); ?>'>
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
