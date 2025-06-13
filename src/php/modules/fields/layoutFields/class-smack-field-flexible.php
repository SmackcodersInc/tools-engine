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
        $smack_field_instructions = $field['instructions'] ?? '';
        $screen = $options['screen'] ?? '';
        $current_screen = $options['current_screen'] ?? '';
        $postID = $options['postID'] ?? '';
        $is_required = $field['required'] === true ? true : false;
        $type = $field['type'] ?? '';
        $is_flexible = $type === 'flexible_content';
        ob_start();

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

    public function sub_flexible_fields_function($field, $smack_field_name, $smack_field_label, $smack_field_value, $smack_field_instructions, $screen, $current_screen, $postID, $page_type)
    {
        $sub_field_array = [];
        $group_name = str_replace('wp-smack-', '', $smack_field_name); // Extract just group name
        $group_id = "tools-engine-flexible-" . $field['field_index'];
        $is_required = $field['required'] === true;
        $required_message = $is_required && empty($smack_field_value);

        foreach ($field['layouts'] as $layout_name => $layout) {
            $layout_label = $layout['label'] ?? ucfirst($layout_name);
            $layout_display = $layout['display'] ?? 'block';
            $layout_min = isset($layout['min']) ? (int)$layout['min'] : 0;
            $layout_max = isset($layout['max']) ? (int)$layout['max'] : 0;
            $layout_fields = $sub_data = $sub_field_array = [];
            foreach ($layout['sub_fields'] as $sub_field) {
                if (empty($sub_field['name'])) continue;

                $sub_name = $sub_field['name'];
                $field_name = "wp-smack-flexibleField--{$group_name}--{$layout_name}--{$sub_name}";

                switch ($screen) {
                    case 'user':
                        global $user_id;
                        $field_value = $this->get_meta_value('user', $user_id, $field_name, $sub_field);
                        break;
                    case 'taxonomy':
                        $term_id = str_replace('term_', '', $postID);
                        $field_value = $this->get_meta_value('term', $term_id, $field_name, $sub_field);
                        break;
                    default:
                        $field_value = $this->get_meta_value('post', $postID, $field_name, $sub_field);
                        break;
                }
                $sub_data = [
                    'id' => "tools-engine-innerflexible-" . $sub_field['key'],
                ];
                $sub_data['data_params'] = self::$smackHelperInst->render_sub_fields(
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
                $sub_field_array[] =  $sub_data;
            }
            $layout_array[] = [
                'layout_label' => $layout_label,
                'layout_name' => $layout_name,
                'display' => $layout_display, // ✅ Correctly included
                'min' => $layout_min,
                'max' => $layout_max,
                'fields' => $sub_field_array,
            ];
        }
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
        if (empty($sub_field['name'])) {
            return '';
        }

        // Extract group, layout, and sub field from smack_field_name
        // Expected format: wp-smack-flexibleField--{group}--{layout}--{sub}
        $parts = explode('--', str_replace('wp-smack-flexibleField--', '', $smack_field_name));

        if (count($parts) !== 3) {
            return '';
        }

        list($group, $layout, $sub) = $parts;

        $meta_key = "wp_smack_flexibleField_{$group}_{$layout}_{$sub}";

        switch ($context) {
            case 'user':
                return get_user_meta($object_id, $meta_key, true);
            case 'term':
                return get_term_meta($object_id, $meta_key, true);
            case 'post':
            default:
                return get_post_meta($object_id, $meta_key, true);
        }
    }
}
