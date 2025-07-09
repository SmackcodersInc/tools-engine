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

class SmackFieldHelper
{
    protected static $instance = null;
    protected static $smackTextInst = null, $smackTextareaInst, $smackNumberInst, $smackRangeInst, $smackUrlInst, $smackPasswordInst, $smackEmailInst,
        $smackImageInst, $smackGalleryInst, $smackFileInst, $smackSiwygInst, $smackEmbedInst,
        $smackSelectInst, $smackCheckboxInst, $smackRadioButtonInst, $smackButtonGroupInst, $smackTrueFalseInst,
        $smackLinkInst, $smackPostObjectInst, $smackPageLinkInst, $smackRelationshipInst, $smackTaxonomyInst, $smackUserInst,
        $smackDateInst, $smackDateTimeInst, $smackTimeInst, $smackColorInst,
        $smackMessageInst, $smackGroupInst, $smackRepeaterInst, $smackGoogleMapInst, $smackCloneInst, $getFieldRenderer;

    public static function getInstance()
    {
        if (null == self::$instance) {
            self::$instance = new self;
            self::$getFieldRenderer = FieldRendererFactory::getInstance();
            self::$smackTextInst = SmackFieldText::getInstance();
            self::$smackTextareaInst = SmackFieldTextarea::getInstance();
            self::$smackNumberInst = SmackFieldNumber::getInstance();
            self::$smackRangeInst = SmackFieldRange::getInstance();
            self::$smackUrlInst = SmackFieldUrl::getInstance();
            self::$smackPasswordInst = SmackFieldPassword::getInstance();
            self::$smackEmailInst = SmackFieldEmail::getInstance();
            self::$smackImageInst = SmackFieldImage::getInstance();
            self::$smackGalleryInst = SmackFieldGallery::getInstance();
            self::$smackFileInst = SmackFieldFile::getInstance();
            self::$smackSiwygInst = SmackFieldSiwyg::getInstance();
            self::$smackEmbedInst = SmackFieldEmbed::getInstance();
            self::$smackSelectInst = SmackFieldSelect::getInstance();
            self::$smackCheckboxInst = SmackFieldCheckbox::getInstance();
            self::$smackRadioButtonInst = SmackFieldRadioButton::getInstance();
            self::$smackButtonGroupInst = SmackFieldButtonGroup::getInstance();
            self::$smackTrueFalseInst = SmackFieldTrueFalse::getInstance();
            self::$smackLinkInst = SmackFieldLink::getInstance();
            self::$smackPostObjectInst = SmackFieldPostObject::getInstance();
            self::$smackPageLinkInst = SmackFieldPageLink::getInstance();
            self::$smackRelationshipInst = SmackFieldRelationship::getInstance();
            self::$smackTaxonomyInst = SmackFieldTaxonomy::getInstance();
            self::$smackUserInst = SmackFieldUser::getInstance();
            self::$smackDateInst = SmackFieldDate::getInstance();
            self::$smackDateTimeInst = SmackFieldDateTime::getInstance();
            self::$smackTimeInst = SmackFieldTime::getInstance();
            self::$smackColorInst = SmackFieldColor::getInstance();
            self::$smackMessageInst = SmackFieldMessage::getInstance();
            self::$smackGroupInst = SmackFieldGroup::getInstance();
            self::$smackRepeaterInst = SmackFieldRepeater::getInstance();
            self::$smackGoogleMapInst = SmackFieldGoogleMap::getInstance();
            self::$smackCloneInst = SmackFieldClone::getInstance();
        }
        return self::$instance;
    }

    public static function render_sub_fields($screen, $current_screen, $smack_field_name, $smack_field_label, $smack_field_value, $postID, $field, $page_type, $source)
    {
        if (isset($field['type'])) {
            $field_type = $field['type'];
            // Field types that use default value if field value is empty
            $default_types = [
                'textfield',
                'textarea',
                'number',
                'email',
                'url',
                'colorpicker',
                'range',
                'radio',
                'wysiwyg',
                'oembed',
                'password',
                'file'
            ];

            if (in_array($field_type, $default_types, true)) {
                if (empty($smack_field_value)) {
                    $smack_field_value = isset($field['default_value']) ? $field['default_value'] : '';
                }
            }

            if ($field_type === 'truefalse' && $smack_field_value === '') {
                if (gettype($smack_field_value) === 'boolean') {
                    $smack_field_value = isset($field['default']) ? $field['default'] : '';
                }
            }

            // Prepare options array
            $options = [];

            if (in_array($field_type, ['textfield', 'textarea', 'number', 'email', 'url', 'password'], true)) {
                $options['placeholder'] = $field['placeholder'] ?? '';
            }
            if (in_array($field_type, ['flexible_content', 'group,', 'repeater'], true)) {
                $options['screen'] = $screen  ?? '';
                $options['current_screen'] = $current_screen ?? '';
                $options['postID'] = $postID ?? '';
            }

            if (in_array($field_type, ['textfield', 'range', 'number', 'email', 'password', 'clone'], true)) {
                $options['prepend']              = $field['prepend'] ?? '';
                $options['append']               = $field['append'] ?? '';
                $options['condition_field']      = $field['condition_field'] ?? '';
                $options['condition_condition']  = $field['condition_condition'] ?? '';
                $options['condition_text']       = $field['condition_text'] ?? '';
                $options['condition_logic']      = $field['conditional_logic'] ?? '';
                $options['screen'] = $screen  ?? '';
                $options['current_screen'] = $current_screen ?? '';
                $options['postID'] = $postID ?? '';
            }

            if (in_array($field_type, ['number', 'range'], true)) {
                $options['minimum_value']       = $field['minimum_value'] ?? '';
                $options['maximum_value']       = $field['maximum_value'] ?? '';
                $options['step_size'] = $field['step_size'] ?? '';
            }
            if ($field['type'] == 'postobject' || $field['type'] == 'pagelink' || $field['type'] == 'user') {
                global $wpdb;
                $smack_field_title = '';
                $temps = 0;
                // If the field value is a non-empty array (multi-select or repeaters)
                if (!empty($smack_field_value) && is_array($smack_field_value)) {
                    foreach ($smack_field_value as $field_value) {
                        // Get post title for pagelink and postobject types
                        if ($field['type'] == 'pagelink') {
                            $smack_field_title = $wpdb->get_var("SELECT post_title FROM {$wpdb->prefix}posts WHERE ID = $field_value ");
                        }
                        if ($field['type'] == 'postobject' && is_numeric($field_value)) {
                            $smack_field_title = $wpdb->get_var("SELECT post_title FROM {$wpdb->prefix}posts WHERE ID = $field_value ");
                        }
                        // Get user info for user type
                        if ($field['type'] == 'user' && is_numeric($field_value)) {
                            $smack_user_login = $wpdb->get_var("SELECT user_login FROM {$wpdb->prefix}users WHERE ID = $field_value ");
                            $smack_display_name = $wpdb->get_var("SELECT display_name FROM {$wpdb->prefix}users WHERE ID = $field_value ");
                            $smack_field_title = $smack_user_login . '(' . $smack_display_name . ')';
                        }
                        // Store label-value pair in options array
                        if ($smack_field_title) {
                            $options[$temps]['label'] = $smack_field_title;
                            $options[$temps]['value'] = $field_value;
                            $temps++;
                        }
                    }

                    // Handle repeater format values for postobject fields
                    foreach ($smack_field_value as $repkey => $field_value) {
                        if ($field['type'] == 'postobject') {
                            if (is_string($field_value) && strstr($field_value, '{')) {
                                $rep_post = str_replace(['{', '"', '}'], '', $field_value);
                                $rep_post = explode(",", $rep_post);
                                foreach ($rep_post as $repdata) {
                                    $repval[$repkey][] = substr($repdata, strpos($repdata, ':') + 1);
                                }
                                // Convert repval array into label-value format
                                foreach ($repval as $index => $final_data) {
                                    if (is_array($final_data)) {
                                        foreach ($final_data as $finalkey => $finalval) {
                                            if ($finalkey == 0)
                                                $options[$index][0]['label'] = $finalval;
                                            if ($finalkey == 1)
                                                $options[$index][0]['value'] = $finalval;
                                        }
                                    }
                                }
                            } else {
                                // Handle normal array of post IDs
                                if (is_array($field_value)) {
                                    $temps = 0;
                                    foreach ($field_value as $id) {
                                        if (is_numeric($id)) {
                                            $smack_field_title = $wpdb->get_var("SELECT post_title FROM {$wpdb->prefix}posts WHERE ID = $id ");
                                            $options[$repkey][$temps]['label'] = $smack_field_title;
                                            $options[$repkey][$temps]['value'] = $id;
                                            $temps++;
                                        }
                                    }
                                }
                            }
                        }
                        // Handle user field type inside repeater
                        if ($field['type'] == 'user') {
                            if (is_array($field_value)) {
                                $temps = 0;
                                foreach ($field_value as $id) {
                                    if (is_numeric($id)) {
                                        $smack_user_login = $wpdb->get_var("SELECT user_login FROM {$wpdb->prefix}users WHERE ID = $id ");
                                        $smack_display_name = $wpdb->get_var("SELECT display_name FROM {$wpdb->prefix}users WHERE ID = $id ");
                                        $smack_field_title = $smack_user_login . '(' . $smack_display_name . ')';
                                        $options[$repkey][$temps]['label'] = $smack_field_title;
                                        $options[$repkey][$temps]['value'] = $id;
                                        $temps++;
                                    }
                                }
                            }
                        }
                    }
                }

                // If value is a single encoded string instead of array (from export/import)
                if ($smack_field_value != '' && !is_array($smack_field_value)) {
                    if ($field['type'] == 'postobject' || $field['type'] == 'user') {
                        $smack_field_value = str_replace(['{', '"', '}'], '', $smack_field_value);
                        $smack_field_value = explode(",", $smack_field_value);
                        foreach ($smack_field_value as $field_value) {
                            $value[] = substr($field_value, strpos($field_value, ':') + 1);
                        }
                        foreach ($value as $index => $field_value) {
                            if ($index == 0)
                                $options[0]['label'] = $field_value;
                            if ($index == 1)
                                $options[0]['value'] = $field_value;
                        }
                    }
                }
            }

            // Call render method using interface
            $fieldRenderer = self::$getFieldRenderer->getRenderer($field_type);
            //error_log(print_r(['field_type' => $field_type],true),3,'/var/www/html/antony.log');
            $field_result = $fieldRenderer->render(
                $field,
                $smack_field_name,
                $smack_field_label,
                $smack_field_value,
                $page_type,
                $source,
                $options
            );
        }
        if ($source == 'via_group' || $source == 'via_flexible') {
            return $field_result;
        }
    }

    // public function get_all_post_titles($type, $post_type_filter = null, $taxonomy_type_filter = null)
    // {
    //     global $wpdb;
    //     $all_post_titles = [];
    //     $final_array = [];
    //     $temps = 0;

    //     $other_taxo = array('nav_menu', 'action-group', 'product_type', 'product_visibility', 'product_shipping_class', 'wpsc-variation', 'wpsc_log_type', 'post_format', 'link_category', 'revision', 'nav_menu_item', 'custom_css', 'customize_changeset', 'oembed_cache', 'user_request', 'wp_block', 'smack-field', 'tools-engine');
    //     $get_all_post_types = get_post_types();

    //     if (!empty($taxonomy_type_filter)) {
    //         $filter_taxo_result = self::$instance->filter_by_taxonomy($post_type_filter, $taxonomy_type_filter);
    //         return $filter_taxo_result;
    //     }

    //     if (!empty($post_type_filter) && empty($taxonomy_type_filter)) {
    //         $get_all_post_types = array_column($post_type_filter, 'label');
    //     }

    //     foreach ($get_all_post_types as $post_types) {
    //         $post_types = strtolower($post_types);
    //         if (!in_array($post_types, $other_taxo)) {
    //             if ($post_types == 'attachment') {
    //                 $all_post_titles = $wpdb->get_results("SELECT post_title, ID FROM {$wpdb->prefix}posts WHERE post_type = '$post_types' AND post_status = 'inherit' ", ARRAY_A);
    //             } else if ($post_types == 'all') {
    //                 $all_post_titles = $wpdb->get_results("SELECT post_title, ID FROM {$wpdb->prefix}posts WHERE (post_type = 'post' OR post_type = 'page' OR post_type = 'product') AND post_status = 'publish' ", ARRAY_A);
    //             } else {
    //                 $all_post_titles = $wpdb->get_results("SELECT post_title, ID FROM {$wpdb->prefix}posts WHERE post_type = '$post_types' AND post_status = 'publish' ", ARRAY_A);
    //             }

    //             $allpost_titles = array_column($all_post_titles, 'post_title');
    //             $allpost_ids = array_column($all_post_titles, 'ID');

    //             $all_post_title_label_value = [];
    //             $temp = 0;
    //             foreach ($allpost_titles as $all_post_title_value) {
    //                 $post_title_value = $allpost_ids[$temp];
    //                 if ($type == 'link') {
    //                     $get_id = $wpdb->get_var("SELECT ID FROM {$wpdb->prefix}posts WHERE post_title = '$all_post_title_value' AND post_type = '$post_types' ");
    //                     $post_title_value = get_permalink($get_id);
    //                 }

    //                 $all_post_title_label_value[$temp]['label'] = $all_post_title_value;
    //                 $all_post_title_label_value[$temp]['value'] = $post_title_value;
    //                 $temp++;
    //             }

    //             $final_array[$temps]['label'] = $post_types;
    //             $final_array[$temps]['options'] =  $all_post_title_label_value;
    //             $temps++;
    //         }
    //     }
    //     return $final_array;
    // }

    // public function filter_by_taxonomy($get_post_type, $get_taxo_types)
    // {
    //     global $wpdb;

    //     $get_taxo_types = array_column($get_taxo_types, 'value');
    //     foreach ($get_taxo_types as $get_taxo_type) {
    //         $get_taxoid[] = $wpdb->get_var("SELECT term_taxonomy_id FROM {$wpdb->prefix}term_taxonomy WHERE term_id = $get_taxo_type ");
    //     }
    //     $get_taxo_ids = implode(',', $get_taxoid);

    //     if (empty($get_post_type) || $get_post_type == 'undefined') {

    //         $get_taxo_posts = $wpdb->get_results("SELECT object_id FROM {$wpdb->prefix}term_relationships WHERE term_taxonomy_id IN ($get_taxo_ids) ", ARRAY_A);

    //         if (!empty($get_taxo_posts)) {
    //             $get_taxo_post_ids = array_column($get_taxo_posts, 'object_id');

    //             $post_type_title = [];
    //             $post_title_ids = [];
    //             foreach ($get_taxo_post_ids as $get_taxo_post_id) {
    //                 $get_taxo_posttype = $wpdb->get_var("SELECT post_type FROM {$wpdb->prefix}posts WHERE ID = $get_taxo_post_id");
    //                 $get_taxo_posttitle = $wpdb->get_var("SELECT post_title FROM {$wpdb->prefix}posts WHERE ID = $get_taxo_post_id");

    //                 $post_type_title[$get_taxo_posttitle] = $get_taxo_posttype;
    //                 $post_title_ids[$get_taxo_post_id] = $get_taxo_posttitle;
    //             }

    //             $final_array = [];
    //             $temp = 0;
    //             $get_postType = array_unique($post_type_title);
    //             foreach ($get_postType as $postType) {

    //                 $get_posts_basedon_types = array_keys($post_type_title, $postType);
    //                 $posts_basedon_types = [];
    //                 $temps = 0;
    //                 foreach ($get_posts_basedon_types as $per_posts) {
    //                     $per_posts_ids = array_search($per_posts, $post_title_ids);
    //                     $posts_basedon_types[$temps]['label'] = $per_posts;
    //                     $posts_basedon_types[$temps]['value'] = $per_posts_ids;
    //                     $temps++;
    //                 }

    //                 $final_array[$temp]['label'] = $postType;
    //                 $final_array[$temp]['options'] = $posts_basedon_types;
    //                 $temp++;
    //             }

    //             $response['taxo_fields'] = $final_array;
    //         } else {
    //             $response['taxo_fields'] = [];
    //         }

    //         return $response['taxo_fields'];
    //     } else {

    //         $get_taxo_posts = $wpdb->get_results("SELECT object_id FROM {$wpdb->prefix}term_relationships WHERE term_taxonomy_id IN ($get_taxo_ids) ", ARRAY_A);
    //         $get_taxo_posts_id = array_column($get_taxo_posts, 'object_id');
    //         $postTypes = array_column($get_post_type, 'value');

    //         $final_array = [];
    //         $temp = 0;
    //         foreach ($postTypes as $postType) {
    //             $postType = strtolower($postType);
    //             $get_all_posts = $wpdb->get_results("SELECT post_title, ID FROM {$wpdb->prefix}posts WHERE post_type = '$postType' AND post_status = 'publish' ", ARRAY_A);

    //             $get_all_post_title = array_column($get_all_posts, 'post_title');
    //             $get_all_post_ids = array_column($get_all_posts, 'ID');

    //             $get_all_post_title_ids = array_combine($get_all_post_ids, $get_all_post_title);

    //             $get_posts_taxos = array_intersect($get_taxo_posts_id, $get_all_post_ids);

    //             $all_post_taxos_label_value = [];
    //             $temps = 0;
    //             foreach ($get_posts_taxos as $get_posts_taxos_ids) {
    //                 $all_post_taxos_label_value[$temps]['label'] = $get_all_post_title_ids[$get_posts_taxos_ids];
    //                 $all_post_taxos_label_value[$temps]['value'] = $get_posts_taxos_ids;
    //                 $temps++;
    //             }

    //             $final_array[$temp]['label'] = $postType;
    //             $final_array[$temp]['options'] = $all_post_taxos_label_value;
    //             $temp++;
    //         }

    //         return $final_array;
    //     }
    // }
    public function get_all_post_titles($type, $post_type_filter = [], $taxonomy_filter = [])
    {
        global $wpdb;

        $final_array = [];
        $excluded_post_types = [
            'nav_menu',
            'action-group',
            'product_type',
            'product_visibility',
            'product_shipping_class',
            'wpsc-variation',
            'wpsc_log_type',
            'post_format',
            'link_category',
            'revision',
            'nav_menu_item',
            'custom_css',
            'customize_changeset',
            'oembed_cache',
            'user_request',
            'wp_block',
            'smack-field',
            'tools-engine'
        ];
        $post_types = array_map('strtolower', $post_type_filter);
        if (empty($post_types)) {
            $post_types = get_post_types([], 'names');
        }
        foreach ($post_types as $post_type) {
            if (in_array($post_type, $excluded_post_types)) continue;

            $args = [
                'post_type' => $post_type,
                'post_status' => 'publish',
                'posts_per_page' => -1,
                'fields' => 'ids',
            ];

            // Add tax_query only if taxonomy filter is given
            if (!empty($taxonomy_filter)) {
                $tax_queries = [];
                foreach ($taxonomy_filter as $tax) {
                    $term_id = $tax ?? 0;
                    $term = get_term($term_id);
                    if (!$term || is_wp_error($term)) continue;

                    $tax_queries[] = [
                        'taxonomy' => $term->taxonomy,
                        'field' => 'term_id',
                        'terms' => $term->term_id
                    ];
                }

                if (!empty($tax_queries)) {
                    $args['tax_query'] = [
                        'relation' => 'AND',
                        ...$tax_queries
                    ];
                }
            }
            $post_ids = get_posts($args);
            $options = [];
            foreach ($post_ids as $pid) {
                $title = get_the_title($pid);
                $options[] = [
                    'label' => $title,
                    'value' => ($type === 'link') ? get_permalink($pid) : $pid
                ];
            }

            if (!empty($options)) {
                $final_array[] = [
                    'label' => $post_type,
                    'options' => $options
                ];
            }
        }
        return $final_array;
    }

    public function smack_get_taxonomies()
    {
        $taxo_arr = [];
        $temps = 0;
        $taxo = get_taxonomies();
        foreach ($taxo as $tax) {
            $terms_arg = array(
                'taxonomy' => $tax,
                'hide_empty' => false,
            );
            $get_terms_arg = get_terms($terms_arg);

            $get_related_terms = [];
            $temp = 0;
            foreach ($get_terms_arg as $term_arg) {
                $get_related_terms[$temp]['label'] = $term_arg->name;
                $get_related_terms[$temp]['value'] = $term_arg->term_id;
                $temp++;
            }
            $taxo_arr[$temps]['label'] = $tax;
            $taxo_arr[$temps]['options'] = $get_related_terms;
            $temps++;
        }
        return $taxo_arr;
    }
}
