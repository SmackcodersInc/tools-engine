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
class SmackFieldClone implements FieldRendererInterface
{
    protected static $instance = null;
    protected static $smackCloneInst = null, $smackTextInst, $smackHelperInst;
    public function __construct()
    {
        add_action('wp_ajax_smack_clone_field', array($this, 'smack_clone_field'));
    }
    public static function getInstance()
    {
        if (null == self::$instance) {
            self::$instance = new self;
            self::$smackCloneInst = SmackFieldClone::getInstance();
            self::$smackTextInst = SmackFieldText::getInstance();
            self::$smackHelperInst = SmackFieldHelper::getInstance();
        }
        return self::$instance;
    }

    public function smack_clone_field()
    {
        check_ajax_referer('smack-tools-engine-key', 'securekey');
        global $wpdb;

        $result = [];
        $groups = $wpdb->get_results("SELECT post_title, ID, post_status FROM {$wpdb->prefix}posts WHERE post_type = 'tools-engine'", ARRAY_A);

        foreach ($groups as $group) {
            if ($group['post_title'] === 'Auto Draft' || $group['post_status'] === 'trash') {
                continue;
            }

            $group_title = $group['post_title'];
            $options = [];

            // Add the "All fields from ..." entry
            $options[] = [
                'label' => 'All fields from ' . $group_title . ' field group',
                'value' => 'All fields from ' . $group_title . ' field group'
            ];

            $fields = $wpdb->get_results($wpdb->prepare(
                "SELECT post_title, post_content FROM {$wpdb->prefix}posts WHERE post_parent = %d",
                $group['ID']
            ), ARRAY_A);

            foreach ($fields as $field) {
                $content = unserialize($field['post_content']);
                $type = isset($content['type']) ? $content['type'] : 'unknown';

                $options[] = [
                    'label' => $field['post_title'] . ' (' . $type . ')',
                    'value' => $field['post_title'] . ' (' . $type . ')'
                ];
            }

            $result[] = [
                'label' => $group_title,
                'options' => $options
            ];
        }

        echo wp_json_encode($result);
        wp_die();
    }


    public function smackclonefieldgroupdetails($field_group)
    {
        global $wpdb;
        $group_id = $wpdb->get_var($wpdb->prepare(
            "SELECT ID FROM {$wpdb->prefix}posts WHERE post_title = %s AND post_status = 'publish'",
            $field_group
        ));

        if (!$group_id) return [];

        return $wpdb->get_col($wpdb->prepare(
            "SELECT post_title FROM {$wpdb->prefix}posts WHERE post_parent = %d AND post_status = 'publish'",
            $group_id
        ));
    }

    public function smack_clone_fielddetails($labels)
    {
        global $wpdb;
        $field_titles = [];

        foreach ($labels as $val) {
            if (strpos($val, '(') !== false) {
                $field_titles[] = trim(substr($val, 0, strpos($val, '(')));
            } else {
                $group = trim(substr($val, 16, -12));
                $field_titles = array_merge($field_titles, $this->smackclonefieldgroupdetails($group));
            }
        }

        $field_details = [];
        foreach ($field_titles as $title) {
            $fields = $wpdb->get_results($wpdb->prepare(
                "SELECT ID, post_content, post_name, post_title, post_type FROM {$wpdb->prefix}posts WHERE post_title = %s AND post_status = 'publish'",
                $title
            ), ARRAY_A);

            foreach ($fields as $field) {
                $content = unserialize($field['post_content']);
                $meta = [
                    'ID' => $field['ID'],
                    'key' => $field['post_name'],
                    'label' => $field['post_title'],
                    'name' => "smack-field[{$field['post_name']}]",
                    'prefix' => $field['post_type'],
                    'type' => $content['type'],
                    'value' => '',
                    'menu_order' => 0,
                    'parent' => 0,
                    '_name' => $field['post_name'],
                    '_valid' => 1,
                    'id' => "smack-field-{$field['post_name']}",
                    '_prepare' => 1,
                    '0' => ''
                ];
                $field_details[] = array_merge($meta, $content);
            }
        }

        return $field_details;
    }

    // public function render_clone_field($field, $smack_field_name, $smack_field_label, $smack_field_value, $smack_field_instruction, $smack_field_prepend, $smack_field_append, $page_type, $screen, $current_screen, $postID)
    // {
    //     $labels = array_column($field['fields'], 'label');
    //     $fields_array = $this->smack_clone_fielddetails($labels);
    //     $extract_name = explode('wp-smack-', $smack_field_name);
    //     $sub_field_array = [];
    //     $index = 0;

    //     foreach ($fields_array as $sub_field) {
    //         $base_name = substr(end(explode('[', $sub_field['name'])), 0, -1);
    //         $field_name = "wp-smack-cloneField--{$extract_name[1]}--$base_name";
    //         $field_meta_key = "wp-smack-{$extract_name[1]}_{$base_name}";

    //         if ($field['display']['label'] === 'Seamless(replace this fields with selected fields)') {
    //             $sub_field['label'] = $field['label'] . $sub_field['label'];
    //         }

    //         $field_value = $this->get_field_value($sub_field, $screen, $postID, $extract_name[1], $base_name, $index);

    //         $sub_field_array[++$index] = [
    //             'id' => "tools-engine-innerclone-{$sub_field['type']}",
    //             'data_params' => self::$smackHelperInst->render_sub_fields(
    //                 $screen,
    //                 $current_screen,
    //                 $field_name,
    //                 $sub_field['label'],
    //                 $field_value,
    //                 $postID,
    //                 $sub_field,
    //                 $page_type,
    //                 'via_group'
    //             )
    //         ];
    //     }
    //     $clone_id = "tools-engine-{$field['field_index']}";
    //     echo "<div id=\"{$clone_id}\" data-label=\"{$smack_field_label}\" data-display=\"{$field['display']['label']}\" data-name=\"{$smack_field_name}\" data-page-type=\"{$page_type}\" data-instructions=\"{$smack_field_instruction}\" data-subfields='" . htmlspecialchars(json_encode($sub_field_array), ENT_QUOTES, 'UTF-8') . "'></div>";
    // }

    // Get the value for a specific sub-field, depending on its type and location.
    private function get_field_value($sub_field, $screen, $postID, $group, $name, &$index)
    {
        // Construct the base meta key using group and field name
        $meta_key = "wp-smack-{$group}_{$name}";

        // If the field is not a 'relationship' type, fetch and return the meta directly
        if ($sub_field['type'] !== 'relationship') {
            return $this->get_meta_by_screen($screen, $postID, $meta_key);
        }

        // For 'relationship' fields, gather related metadata:
        // - postType (e.g., related post type)
        // - taxonomy (e.g., related taxonomy)
        // - the actual relationship value (without suffix)
        $meta = [];
        foreach (['_postType', '_taxonomy', ''] as $suffix) {
            $key = $meta_key . $suffix;
            $meta[] = $this->get_meta_by_screen($screen, $postID, $key, false);
        }

        // Increment the index for handling multiple relationship fields
        $index++;

        // Return the full relationship-related meta array
        return $meta;
    }

    // Helper function to fetch metadata based on screen type (post, user, or taxonomy term)
    private function get_meta_by_screen($screen, $postID, $key, $single = true)
    {
        switch ($screen) {
            case 'user':
                // For user screen: get user meta using global user_id
                global $user_id;
                return get_user_meta($user_id, $key, $single);

            case 'taxonomy':
                // For taxonomy screen: extract numeric term ID and get term meta
                $term_id = (int) str_replace('term_', '', $postID);
                return get_term_meta($term_id, $key, $single);

            default:
                // For post screen (default): get post meta using the current post ID
                return get_post_meta(get_the_ID(), $key, $single);
        }
    }


    public function render($field, $smack_field_name, $smack_field_label, $smack_field_value, $page_type, $source, $options)
    {
        //error_log(print_r(['field' => $field], true), 3, '/var/www/html/antony.log');
        global $wpdb;
        $smack_field_prepend = $options['prepend'] ?? '';
        $smack_field_append = $options['append'] ?? '';
        $smack_field_instruction = $field['instructions'] ?? '';
        $screen = $options['screen'] ?? '';
        $current_screen = $options['current_screen']  ?? '';
        $postID    = $options['postID'] ?? '';
        $labels = array_column($field['fields'], 'label');
        $fields_array = $this->smack_clone_fielddetails($labels);
        $extract_name = explode('wp-smack-', $smack_field_name);
        $sub_field_array = [];
        $index = 0;

        foreach ($fields_array as $sub_field) {
            $base_name = substr(end(explode('[', $sub_field['name'])), 0, -1);
            $field_name = "wp-smack-cloneField--{$extract_name[1]}--$base_name";
            $field_meta_key = "wp-smack-{$extract_name[1]}_{$base_name}";

            if ($field['display']['label'] === 'Seamless(replace this fields with selected fields)') {
                $sub_field['label'] = $field['label'] . $sub_field['label'];
            }

            $field_value = $this->get_field_value($sub_field, $screen, $postID, $extract_name[1], $base_name, $index);

            $sub_field_array[++$index] = [
                'id' => "tools-engine-innerclone-{$sub_field['type']}",
                'data_params' => self::$smackHelperInst->render_sub_fields(
                    $screen,
                    $current_screen,
                    $field_name,
                    $sub_field['label'],
                    $field_value,
                    $postID,
                    $sub_field,
                    $page_type,
                    'via_group'
                )
            ];
        }

        $clone_id = "tools-engine-{$field['field_index']}";
        echo "<div id=\"{$clone_id}\" data-label=\"{$smack_field_label}\" data-display=\"{$field['display']['label']}\" data-name=\"{$smack_field_name}\" data-page-type=\"{$page_type}\" data-instructions=\"{$smack_field_instruction}\" data-subfields='" . htmlspecialchars(json_encode($sub_field_array), ENT_QUOTES, 'UTF-8') . "'></div>";
    }
}
