<?php

/**
 * Tools Engine plugin file. 
 *
 * Copyright (C) 2010-2020, Smackcoders Inc - info@smackcoders.com 
 */

namespace Smackcoders\TOOLSENGINE;

use RecursiveArrayIterator;
use RecursiveIteratorIterator;

if (! defined('ABSPATH')) {
    die;
}

/**
 * Class UltimateField
 * @package Smackcoders\TOOLSENGINE
 */
class UltimateFields
{
    protected static $instance = null, $plugin, $helperInst, $groupInst, $formTaxInst, $validateField;

    /**
     * UltimateField constructor.
     */
    public function __construct() {}

    /**
     * UltimateField Instances
     */
    public static function getInstance()
    {
        if (null == self::$instance) {
            self::$instance = new self;
            self::$plugin = Plugin::getInstance();
            self::$groupInst = FieldGroup::getInstance();
            self::$helperInst = UltimateHelper::getInstance();
            self::$formTaxInst = Taxonomy::getInstance();
            self::$validateField = ValidateFields::getInstance();
        }
        return self::$instance;
    }
    public static function updateField($field, $specific = array(), $action = null, $i = null)
    {
        // Validate and prepare the field
        $field = self::$validateField->validateField($field);
        $field = wp_unslash($field);
        $field = self::$validateField->parseType($field);
        // Convert parent name to post ID if it's not numeric
        if (!empty($field['parent']) && !is_numeric($field['parent'])) {
            $parent = self::$instance->getFieldPost($field['parent']);
            $field['parent'] = $parent ? $parent->ID : 0;
        }

        // Clone the original field to filter out unnecessary keys later
        $_field = $field;

        // Remove unnecessary keys from field content before saving to post_content
        self::$groupInst->extractVars($_field, [
            'ID',
            'key',
            'label',
            'name',
            'prefix',
            'value',
            'menu_order',
            'id',
            'class',
            'parent',
            '_name',
            '_prepare',
            '_valid'
        ]);
        // Handle "copy" fields (cloned fields)
        if (preg_match('/copy(\d+)$/', $field['label'], $matches)) {
            // Only if label ends in 'copy' followed by a number
            $excerpt = $field['name'];
        } else {
            $excerpt = $field['name'];
        }
        // Build the array to save/update the field as a WordPress custom post
        $save = [
            'ID'            => $field['ID'],
            'post_status'   => 'publish',
            'post_type'     => 'smack-field',
            'post_title'    => $field['label'],
            'post_name'     => $field['name'],
            'post_excerpt'  => $excerpt,
            'post_content'  => maybe_serialize($_field),
            'post_parent'   => $field['parent'],
            'menu_order'    => $i,
        ];
        // If specific keys are given, keep only those
        if (!empty($specific)) {
            $specific[] = 'ID'; // Always include ID if specified
            $save = self::$helperInst->getSubArray($save, $specific);
        }
        // Sanitize for database
        $save = wp_slash($save);
        // Save or update the field post
        if ($action === 'edit') {
            if (!empty($field['ID'])) {
                $updated = wp_update_post($save);
                if ($updated === 0) {
                    unset($save['ID']);
                    $field['ID'] = wp_insert_post($save);
                }
            } else {
                unset($save['ID']);
                $field['ID'] = wp_insert_post($save);
            }
        } else {
            unset($save['ID']);
            $field['ID'] = wp_insert_post($save);
        }
        // Handle subfields if the field is a group or repeater or flexible content
        if (in_array($field['type'], ['group', 'repeater', 'flexible_content'])) {
            $hasNestedGroup = false;
            // Flexible Content: Process layouts
            if ($field['type'] === 'flexible_content' && !empty($field['layouts']) && is_array($field['layouts'])) {
                foreach ($field['layouts'] as $layoutKey => $layout) {
                    foreach ($layout as $layoutData) {
                        if (isset($layoutData['sub_fields']) && is_array($layoutData['sub_fields'])) {
                            foreach ($layoutData['sub_fields'] as $fieldGroup) {
                                foreach ($fieldGroup as $fieldKey => $subFieldParts) {
                                    $flatSubField = [];

                                    foreach ($subFieldParts as $part) {
                                        $flatSubField = array_merge($flatSubField, $part);
                                    }

                                    $flatSubField['parent'] = $field['ID'];

                                    if (in_array($flatSubField['type'], ['group', 'repeater', 'flexible_content'])) {
                                        self::$instance->updateField($flatSubField, [], $action);
                                        $hasNestedGroup = true;
                                    }
                                }
                            }
                        }
                    }
                }

                // Group or Repeater: Process sub_fields
            } elseif (!empty($field['sub_fields']) && is_array($field['sub_fields'])) {
                foreach ($field['sub_fields'] as $fieldGroup) {
                    foreach ($fieldGroup as $fieldKey => $subFieldParts) {
                        $flatSubField = [];

                        foreach ($subFieldParts as $part) {
                            $flatSubField = array_merge($flatSubField, $part);
                        }

                        $flatSubField['parent'] = $field['ID'];

                        if (in_array($flatSubField['type'], ['group', 'repeater', 'flexible_content'])) {
                            self::$instance->updateField($flatSubField, [], $action);
                            $hasNestedGroup = true;
                        }
                    }
                }
            }

            // Insert this group/flexible field only if it doesn't contain any nested flexible/group/repeater
            if (!$hasNestedGroup) {
                self::$instance->insertGroupFields($field, $action);
            }
        }
        // Return the updated field array
        return $field;
    }

    public static function insertGroupFields($field, $action)
    {
        global $wpdb;

        $group_name = $field['name'];
        $get_group_id = $wpdb->get_var(
            $wpdb->prepare(
                "SELECT ID FROM {$wpdb->prefix}posts WHERE post_name = %s AND post_status != 'trash' AND post_type = 'smack-field'",
                $group_name
            )
        );

        $temp = 0; // menu_order tracker

        // Flexible content fields
        if ($field['type'] === 'flexible_content' && !empty($field['layouts'])) {
            foreach ($field['layouts'] as $layout) {
                // Convert the indexed layout array into a single associative array
                $layout_data = [];
                foreach ($layout as $item) {
                    if (is_array($item)) {
                        $keys = array_keys($item);
                        if (!empty($keys)) {
                            $layout_data[$keys[0]] = $item[$keys[0]];
                        }
                    }
                }

                if (!empty($layout_data['sub_fields'])) {
                    foreach ($layout_data['sub_fields'] as $sub_field_group) {
                        self::$instance->processSubFields($sub_field_group, $get_group_id, $action, $temp);
                    }
                }
            }
        } else if (!empty($field['sub_fields'])) {
            foreach ($field['sub_fields'] as $sub_field_group) {
                self::$instance->processSubFields($sub_field_group, $get_group_id, $action, $temp);
            }
        }
    }

    /**
     * Process and save subfields
     */
    // private static function processSubFields($subfields, $parent_id, $action, &$temp)
    // {
    //     error_log(print_r(['subfields' => $subfields], true), 3, '/var/www/html/antony.log');
    //     foreach ($subfields as $sub_field) {

    //         $fields_array = [];

    //         // Flatten the nested sub_field array [] instead with [[]]
    //         foreach ($sub_field as $sub_field_value) {
    //             foreach ($sub_field_value as $key => $value) {
    //                 $fields_array[$key] = $value;
    //             }
    //         }

    //         // Validate, sanitize, and parse the field data
    //         $fields_array = self::$validateField->validateField($fields_array);
    //         $fields_array = wp_unslash($fields_array);
    //         $fields_array = self::$validateField->parseType($fields_array);

    //         // Set parent to the group ID found earlier
    //         $fields_array['parent'] = $parent_id;

    //         // Remove unnecessary keys from field content before saving to post_content
    //         $_field = $fields_array;
    //         self::$groupInst->extractVars($_field, [
    //             'ID',
    //             'key',
    //             'label',
    //             'name',
    //             'prefix',
    //             'value',
    //             'menu_order',
    //             'id',
    //             'class',
    //             'parent',
    //             '_name',
    //             '_prepare',
    //             '_valid'
    //         ]);
    //        // error_log(print_r(['fields_array' => $fields_array], true), 3, '/var/www/html/antony.log');
    //         // Build the excerpt for the field
    //         if (preg_match('/copy(\d+)$/', $fields_array['label'])) {
    //             // Label ends with 'copy' + number → it's a clone field, don't add 'copy' again
    //             $excerpt = $fields_array['name'];
    //         } else {
    //             $excerpt = $fields_array['name'];
    //         }
    //         // Build the field post data to insert/update
    //         $save_field = [
    //             'ID'            => $fields_array['ID'],
    //             'post_status'   => 'publish',
    //             'post_type'     => 'smack-field',
    //             'post_title'    => $fields_array['label'],
    //             'post_name'     => $fields_array['name'],
    //             'post_excerpt'  => $excerpt,
    //             'post_content'  => maybe_serialize($_field),
    //             'post_parent'   => $fields_array['parent'],
    //             'menu_order'    => $temp,
    //         ];
    //         // Insert or update logic based on action
    //         if ($action === 'edit') {
    //             if (!empty($fields_array['ID'])) {
    //                 // Try updating post
    //                 $update_result = wp_update_post($save_field);
    //                 if ($update_result === 0) {
    //                     // If update failed, insert as new
    //                     unset($save_field['ID']);
    //                     $fields_array['ID'] = wp_insert_post($save_field);
    //                 }
    //             } else {
    //                 unset($save_field['ID']);
    //                 $fields_array['ID'] = wp_insert_post($save_field);
    //             }
    //         } else {
    //             unset($save_field['ID']);
    //             $fields_array['ID'] = wp_insert_post($save_field);
    //         }
    //     }
    //     $temp++; // Increment menu order
    // }

    private static function processSubFields($subfields, $parent_id, $action, &$temp)
    {
        // Normalize: If it's a single field (associative array), wrap it into an array
        if (isset($subfields['name'])) {
            $subfields = [$subfields];
        }

        foreach ($subfields as $fields_array) {
            if (!is_array($fields_array)) continue;

            // Validate and sanitize
            $fields_array = self::$validateField->validateField($fields_array);
            $fields_array = wp_unslash($fields_array);
            $fields_array = self::$validateField->parseType($fields_array);

            $fields_array['parent'] = $parent_id;

            $_field = $fields_array;
            self::$groupInst->extractVars($_field, [
                'ID',
                'key',
                'label',
                'name',
                'prefix',
                'value',
                'menu_order',
                'id',
                'class',
                'parent',
                '_name',
                '_prepare',
                '_valid'
            ]);

            $excerpt = $fields_array['name'];

            $save_field = [
                'ID'            => $fields_array['ID'],
                'post_status'   => 'publish',
                'post_type'     => 'smack-field',
                'post_title'    => $fields_array['label'],
                'post_name'     => $fields_array['name'],
                'post_excerpt'  => $excerpt,
                'post_content'  => maybe_serialize($_field),
                'post_parent'   => $fields_array['parent'],
                'menu_order'    => $temp,
            ];

            if ($action === 'edit') {
                if (!empty($fields_array['ID'])) {
                    $update_result = wp_update_post($save_field);
                    if ($update_result === 0) {
                        unset($save_field['ID']);
                        $fields_array['ID'] = wp_insert_post($save_field);
                    }
                } else {
                    unset($save_field['ID']);
                    $fields_array['ID'] = wp_insert_post($save_field);
                }
            } else {
                unset($save_field['ID']);
                $fields_array['ID'] = wp_insert_post($save_field);
            }

            $temp++;
        }
    }

    /**
     * Get the field post object by ID, key, or name.
     *
     * @param int|string $id Field post ID or field key (e.g., 'field_abc123') or field name (e.g., 'first_name').
     * @return WP_Post|false Returns post object if found, false otherwise.
     */
    public static function getFieldPost($id = 0)
    {
        // Case 1: If ID is numeric, fetch the post directly by ID.
        if (is_numeric($id)) {
            return get_post((int) $id);
        }

        // Case 2: If ID is a string, treat it as a field key or name.
        if (is_string($id)) {
            // Determine if it's a key like 'field_abc123' or a name like 'first_name'.
            $type = self::$instance->isFieldKey($id) ? 'key' : 'name';
            // Generate cache key for this lookup.
            $cache_key = self::$instance->cacheKey("getFieldPost:$type:$id");
            // Try to fetch from cache.
            $post_id = wp_cache_get($cache_key, 'smack-field');
            // If not cached, query the database.
            if ($post_id === false) {
                $posts = get_posts([
                    'posts_per_page'         => 1,
                    'post_type'              => 'smack-field',
                    'orderby'                => 'menu_order title',
                    'order'                  => 'ASC',
                    'suppress_filters'       => false,
                    'cache_results'          => true,
                    'update_post_meta_cache' => false,
                    'update_post_term_cache' => false,
                    "smack_field_$type"      => $id, // This becomes either smack_field_key or smack_field_name.
                ]);

                // Use the found post ID or fallback to 0.
                $post_id = $posts ? $posts[0]->ID : 0;
            }
            // If a valid post ID is found, return the post.
            if ($post_id) {
                return get_post($post_id);
            }
        }

        // If neither numeric nor valid string, return false.
        return false;
    }

    /**
     * Generate a filtered cache key.
     *
     * @param string $key Raw cache key.
     * @return string Filtered cache key.
     */
    public static function cacheKey($key = '')
    {
        return apply_filters('get_cache_key', $key, $key);
    }

    /**
     * Check if the given ID is a field key (e.g., starts with 'field_').
     *
     * @param string $id Field identifier.
     * @return bool True if it's a field key, false if not.
     */
    public static function isFieldKey($id = '')
    {
        return is_string($id) && substr($id, 0, 6) === 'field_';
    }

    public static function smackGetSetting($name, $value = null)
    {

        // validate name
        $name = self::$instance->validateSetting($name);

        // check settings
        if (self::$instance->hasSetting($name)) {
            $value = self::$instance->getSetting($name);
        }

        // filter
        $value = apply_filters("smack/settings/{$name}", $value);

        return $value;
    }
    public static function validateSetting($name = '')
    {
        return apply_filters("smack/validateSetting", $name);
    }

    public static function hasSetting($name)
    {
        return isset(self::$instance->settings[$name]);
    }

    public static function settings($customizer)
    {
        // vars
        $data = array();
        $settings = $customizer->settings();

        // bail ealry if no settings
        if (empty($settings)) return false;

        // loop over settings
        foreach ($settings as $setting) {

            // vars
            $id = $setting->id;

            // verify settings type
            if (substr($id, 0, 6) == 'widget' || substr($id, 0, 7) == 'nav_menu') {
                // allow
            } else {
                continue;
            }

            // get value
            $value = $setting->post_value();

            // bail early if no smack
            if (!is_array($value) || !isset($value['smack-field'])) continue;

            // set data	
            $setting->smack = $value['smack'];

            // append
            $data[] = $setting;
        }

        // bail ealry if no settings
        if (empty($data)) return false;

        return $data;
    }

    public static function getSetting($name)
    {
        return isset(self::$instance->settings[$name]) ? self::$instance->settings[$name] : null;
    }
    public static function isFilterEnabled($name = '')
    {
        return self::$instance->getStore('filters')->get($name);
    }

    public static function getStore($name = '')
    {
        global $isStores;
        return isset($isStores[$name]) ? $isStores[$name] : false;
    }

    public static function getRawField($id = 0)
    {

        $post = self::$instance->getFieldPost($id);

        if (!$post) {
            return false;
        }


        if ($post->post_type !== 'smack-field') {
            return false;
        }

        $field = (array) maybe_unserialize($post->post_content);
        //added
        if (isset($field['choices']) && !empty($field['choices'])) {
            $field['choices'] = str_replace('<br />', "\n", $field['choices']);
        }
        if ((isset($field['select_multiple_values'])) && ($field['select_multiple_values'] == 1) && (isset($field['default_value']))) {
            $field['default_value'] = str_replace('<br />', "\n", $field['default_value']);
        }

        if (isset($field['message']) && !empty($field['message'])) {
            $field['message'] = str_replace('<br />', "\n", $field['message']);
        }

        // update attributes
        $field['ID'] = $post->ID;
        $field['key'] = $post->post_excerpt;
        $field['label'] = $post->post_title;
        $field['name'] = $post->post_name;
        $field['menu_order'] = $post->menu_order;
        $field['parent'] = $post->post_parent;

        return $field;
    }

    public function getFields($parent)
    {
        $fields = [];

        if (!is_array($parent)) {
            $parent = self::$groupInst->getFieldGroup($parent);
            if (!$parent) {
                return array();
            }
        }

        $raw_fields = self::$instance->getRawFields($parent['ID']);
        foreach ($raw_fields as $raw_field) {
            $fields[] = self::$instance->getField($raw_field['ID']);
        }
        return $fields;
    }
    public static function getField($id = 0)
    {
        global $wpdb;
        if (is_object($id)) {
            $id = $id->ID;
        }

        $field = self::$instance->getRawField($id);
        $field = self::$validateField->validateField($field);
        $field['prefix'] = 'smack-field';

        if ($field['type'] === 'group' || $field['type'] === 'repeater') {
            $sub_fields = [];
            $get_id = $wpdb->get_results("SELECT ID FROM {$wpdb->prefix}posts WHERE post_parent = $id AND post_type = 'smack-field' ", ARRAY_A);
            foreach ($get_id as $ids) {
                $sub_fields[] = self::$instance->getField($ids['ID']);
            }

            $field['sub_fields'] = $sub_fields;
        } elseif ($field['type'] === 'flexible_content') {

            // Get all child field posts for this flexible content
            $child_field_posts = $wpdb->get_results(
                "SELECT ID FROM {$wpdb->prefix}posts WHERE post_parent = $id AND post_type = 'smack-field'",
                ARRAY_A
            );

            // Map child fields by their field_index to merge into sub_fields later
            $child_fields_map = [];
            foreach ($child_field_posts as $child) {
                $child_field = self::$instance->getField($child['ID']);
                if (!empty($child_field['field_index'])) {
                    $child_fields_map[$child_field['field_index']] = $child_field;
                }
            }

            $layouts = [];

            foreach ($field['layouts'] as $layout_key => $layout_blocks) {
                $layout = [];

                foreach ($layout_blocks as $block) {
                    if (!is_array($block)) {
                        continue;
                    }

                    // Handle sub_fields separately
                    if (isset($block['sub_fields']) && is_array($block['sub_fields'])) {
                        $clean_sub_fields = [];

                        $iterator = new RecursiveIteratorIterator(new RecursiveArrayIterator($block['sub_fields']));
                        foreach ($iterator as $sub_field_index => $value) {
                            if (is_string($sub_field_index) && isset($child_fields_map[$sub_field_index])) {
                                $clean_sub_fields[] = $child_fields_map[$sub_field_index];
                            } elseif (is_string($value) && isset($child_fields_map[$value])) {
                                $clean_sub_fields[] = $child_fields_map[$value];
                            }
                        }

                        $layout['sub_fields'] = $clean_sub_fields;
                    } else {
                        // Regular layout key-value
                        foreach ($block as $k => $v) {
                            $layout[$k] = $v;
                        }
                    }
                }

                // Use layout name as key (fallback to layout_key if name is missing)
                $layout_name = $layout['name'] ?? $layout_key;
                $layouts[$layout_name] = $layout;
            }

            $field['layouts'] = $layouts;
        }
        return $field;
    }
    public static function getRawFields($id = 0)
    {

        $posts = get_posts(array(
            'posts_per_page'            => -1,
            'post_type'                    => 'smack-field',
            'orderby'                    => 'menu_order',
            'order'                        => 'ASC',
            'suppress_filters'            => true,
            'cache_results'                => true,
            'update_post_meta_cache'    => false,
            'update_post_term_cache'    => false,
            'post_parent'               => $id,
            'post_status'                => array('publish', 'trash', 'draft'),
        ));


        $post_ids = array();
        foreach ($posts as $post) {
            $post_ids[] = $post->ID;
        }

        $fields = array();
        foreach ($post_ids as $post_id) {
            $fields[] = self::$instance->getRawField($post_id);
        }

        return $fields;
    }
    public static function getFieldByKey($field_key, $post_id = null)
    {
        $post_id = $post_id ?: get_the_ID();

        $groupInst    = FieldGroup::getInstance();
        $field_groups = $groupInst->getFieldGroupsView(['post_id' => $post_id]);

        if (empty($field_groups)) {
            return null;
        }

        foreach ($field_groups as $group) {
            $fields = self::$instance->getFields($group);
            foreach ($fields as $field) {
                if (isset($field['name']) && $field['name'] === $field_key) {
                    return $field;
                }
            }
        }

        return null;
    }
}
