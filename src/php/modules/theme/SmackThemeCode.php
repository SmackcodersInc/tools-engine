<?php

/**
 * Tools Engine plugin file. 
 *
 * Copyright (C) 2010-2020, Smackcoders Inc - info@smackcoders.com 
 */

namespace Smackcoders\TOOLSENGINE;

class SmackThemeCode
{
    private static $instance = null;

    public static function getInstance()
    {
        if (null == self::$instance) {
            self::$instance = new self;
        }
        return self::$instance;
    }

    public function smack_theme_code($grp_id, $source = null)
    {
        global $wpdb;

        // Determine function names based on source
        switch ($source) {
            case 'group':
                $get_function_name = 'get_te_sub_field';
                $the_function_name = 'the_te_sub_field';
                break;
            case 'repeater':
                $get_function_name = 'get_te_repsub_field';
                $the_function_name = 'the_te_repsub_field';
                break;
            case 'message':
                $get_function_name = 'get_te_msg_field';
                $the_function_name = 'the_te_msg_field';
                break;
            default:
                $get_function_name = 'smack_csv_field_handling_function';
                $the_function_name = 'smack_csv_field_handling_function';
                break;
        }

        // Get fields inside the group
        $fields = $wpdb->get_results(
            $wpdb->prepare(
                "SELECT * FROM {$wpdb->prefix}posts 
             WHERE post_parent = %d 
             AND post_type = %s 
             AND post_status != %s 
             ORDER BY menu_order ASC",
                $grp_id,
                'smack-field',
                'trash'
            ),
            ARRAY_A
        );

        $field_code = [];
        foreach ($fields as $index => $field) {
            $field_code[] = self::$instance->smack_field_code($field, $get_function_name, $the_function_name, $index);
        }

        return $field_code;
    }

    public function smack_field_code($get_field, $get_function_name, $the_function_name, $index)
    {
        global $wpdb;

        $field_code = [];

        $field_name = sanitize_title($get_field['post_name']);
        $field_title = preg_replace('/[^a-zA-Z0-9_]/', '_', $get_field['post_title']);
        $get_content_details = @unserialize($get_field['post_content']);

        if (!is_array($get_content_details) || empty($get_content_details['type'])) {
            $field_code['theme_code_name'] = $get_field['post_title'];
            $field_code['theme_code'] = '// Invalid field configuration';
            return $field_code;
        }

        $type = $get_content_details['type'];
        // Basic fields
        $simple_types = [
            'textfield',
            'textarea',
            'number',
            'email',
            'url',
            'range',
            'wysiwyg',
            'radiobutton',
            'buttongroup',
            'datepicker',
            'datetimepicker',
            'timepicker',
            'colorpicker',
            'googlemap',
            'select',
            'checkbox'
        ];

        // Handle Simple Field
        if (in_array($type, $simple_types)) {
            $field_code['theme_code_name'] = $get_field['post_title'];
            $field_code['theme_code'] = "<?php echo apply_filters('{$field_name}', \\Smackcoders\\TOOLSENGINE\\TEFunctions::{$get_function_name}('{$field_name}'" . ($get_function_name === 'get_te_repsub_field' ? ", \$index" : "") . ")); ?>";
        }

        // Handle Repeater Field
        if ($get_content_details['type'] == 'repeater') {
            $rep_group = esc_attr($get_field['post_name']); // example: 'gym'

            $rep_code = "<?php \$row_count = \\Smackcoders\\TOOLSENGINE\\TEFunctions::get_te_field('{$rep_group}'); ?>\n";
            $rep_code .= "<?php if (!empty(\$row_count) && is_numeric(\$row_count) && \$row_count > 0) : ?>\n";
            $rep_code .= "<?php for (\$i = 0; \$i < \$row_count; \$i++) : ?>\n";

            $final_result = self::$instance->smack_theme_code($get_field['ID'], 'repeater');
            foreach ($final_result as $final_value) {
                $rep_code .= "  <?php echo apply_filters('" . sanitize_title($final_value['theme_code_name']) . "', ";
                $rep_code .= "\\Smackcoders\\TOOLSENGINE\\TEFunctions::get_te_repsub_field('" . sanitize_title($final_value['theme_code_name']) . "', \$i) ); ?>\n";
            }

            $rep_code .= "<?php endfor; ?>\n";
            $rep_code .= "<?php endif; ?>";

            $field_code['theme_code_name'] = $get_field['post_title'];
            $field_code['theme_code'] = $rep_code;
        }

        if ($get_content_details['type'] == 'group') {
            $group_code = '';
            $group_code .= "<?php if ( \\Smackcoders\\TOOLSENGINE\\TEFunctions::check_rows('" . esc_attr($get_field['post_name']) . "') ) : ?>\n";

            $final_result = self::$instance->smack_theme_code($get_field['ID'], 'group');
            foreach ($final_result as $final_value) {
                $group_code .= "  " . $final_value['theme_code'] . "\n";
            }

            $group_code .= "<?php endif; ?>";

            $field_code['theme_code_name'] = $get_field['post_title'];
            $field_code['theme_code'] = $group_code;
        }

        if ($get_content_details['type'] == 'clone') {
            $clone_index = 0; // Used for sub fields
            $temp = 0;        // Used for total number of fields selected in clone
            $clone_field_code = [];
            $field_code['theme_code'] = '';
            $field_code['theme_code_name'] = $get_field['post_title'];

            foreach ($get_content_details['fields'] as $subfields) {
                foreach ($subfields as $clone_fields) {
                    $clonefd_array[$temp] = explode(" ", $clone_fields);
                    // Handle Field (2 elements: post_excerpt + type)
                    if (count($clonefd_array[$temp]) == 2) {
                        $clone_postexcerpt = $clonefd_array[$temp][0];
                        $clone_fieldtype = str_replace(['(', ')'], '', $clonefd_array[$temp][1]);
                        $getfield_data = $wpdb->get_results(
                            "SELECT * FROM {$wpdb->prefix}posts 
                             WHERE post_excerpt = '{$clone_postexcerpt}' 
                             AND post_type = 'smack-field' 
                             AND post_status != 'trash' 
                             ORDER BY menu_order ASC",
                            ARRAY_A
                        );
                        foreach ($getfield_data as $get_field) {
                            $clone_field_code[$clone_index] = self::$instance->smack_field_code($get_field, $get_function_name, $the_function_name, $clone_index);
                            $clone_index++;
                        }
                    }
                    // Handle Group (6 elements - contains group meta data)
                    elseif (count($clonefd_array[$temp]) == 6) {
                        $clone_postexcerpt = $clonefd_array[$temp][3];

                        $groupid = $wpdb->get_var(
                            "SELECT ID FROM {$wpdb->prefix}posts WHERE post_excerpt = '$clone_postexcerpt' AND post_status != 'trash' AND post_type = 'tools-engine'"
                        );

                        if (!empty($groupid)) {
                            $subfields = $wpdb->get_results(
                                "SELECT * FROM {$wpdb->prefix}posts 
                                 WHERE post_parent = $groupid 
                                 AND post_type = 'smack-field' 
                                 AND post_status != 'trash' 
                                 ORDER BY menu_order ASC",
                                ARRAY_A
                            );


                            foreach ($subfields as $get_field) {
                                $clone_field_code[$clone_index] = self::$instance->smack_field_code($get_field, $get_function_name, $the_function_name, $clone_index);
                                $clone_index++;
                            }
                        }
                    }

                    $temp++;
                    break; // Only one field/group per $subfields expected?
                }
            }
            // Combine the theme code for all selected clone fields
            foreach ($clone_field_code as $data) {
                $field_code['theme_code'] .= "  " . $data['theme_code'] . "\n";
            }
        }

        // oEmbed
        elseif ($type === 'oEmbed') {
            $width = $get_content_details['embed_size'][0]['width'] ?? null;
            $height = $get_content_details['embed_size'][1]['height'] ?? null;

            $code = "<?php \${$field_title} = \Smackcoders\TOOLSENGINE\TEFunctions::get_te_field( '{$field_name}' ); ?>\n";
            $code .= "<?php if (\${$field_title}) : ?>\n";

            if ($width && $height) {
                $code .= "<?php echo apply_filters('embed_oembed_html', wp_oembed_get(\${$field_title}, ['width' => {$width}, 'height' => {$height}]), \${$field_title}); ?>\n";
            } else {
                $code .= "<?php echo apply_filters('embed_oembed_html', wp_oembed_get(\${$field_title}), \${$field_title}); ?>\n";
            }

            $code .= "<?php endif; ?>\n";

            $field_code['theme_code_name'] = $get_field['post_title'];
            $field_code['theme_code'] = $code;
        }

        // Password
        elseif ($type === 'password') {
            $field_code['theme_code_name'] = $get_field['post_title'];
            $field_code['theme_code'] = "<?php echo apply_filters('get_{$field_name}', \Smackcoders\TOOLSENGINE\TEFunctions::get_te_field( '{$field_name}' )); ?>";
        }

        // Image
        elseif ($type === 'image') {
            $return_format = $get_content_details['return_format'] ?? [];

            $code = "<?php \${$field_title} = \Smackcoders\TOOLSENGINE\TEFunctions::get_te_field( '{$field_name}' ); ?>\n";
            $code .= "<?php if (\${$field_title}) : ?>\n";

            if (!empty($return_format[0]['imageArray'])) {
                $code .= "    <?php echo apply_filters('{$field_name}_image_html', '<img src=\"' . esc_url(\${$field_title}['url']) . '\" alt=\"' . esc_attr(\${$field_title}['alt']) . '\" />'); ?>\n";
            } elseif (!empty($return_format[1]['imageUrl'])) {
                $code = "<?php if (\Smackcoders\TOOLSENGINE\TEFunctions::get_te_field( '{$field_name}' )) : ?>\n";
                $code .= "    <?php echo apply_filters('{$field_name}_image_html', '<img src=\"' . \Smackcoders\TOOLSENGINE\TEFunctions::get_te_field( '{$field_name}' ) . '\" />'); ?>\n";
            } else {
                $code .= "<?php \$size = 'full'; ?>\n";
                $code .= "    <?php echo apply_filters('{$field_name}_image_html', wp_get_attachment_image( \${$field_name}, \$size ), \${$field_title}); ?>\n";
            }

            $code .= "<?php endif; ?>\n";

            $field_code['theme_code_name'] = $get_field['post_title'];
            $field_code['theme_code'] = $code;
        }


        if ($get_content_details['type'] == 'file') {
            $file_code = '';
            $post_title_var = '$' . $get_field['post_title'];
            $post_name = $get_field['post_name'];
            $post_title = $get_field['post_title'];

            if (!empty($get_content_details['return_format'][0]['fileArray'])) {
                $file_code .= "<?php {$post_title_var} = \\Smackcoders\\TOOLSENGINE\\TEFunctions::get_te_field( '{$post_name}' ); ?>\n";
                $file_code .= "<?php if ( {$post_title_var} ) : ?>\n";
                $file_code .= "    <a href=\"<?php echo esc_url({$post_title_var}['url']); ?>\"><?php echo esc_html({$post_title_var}['filename']); ?></a>\n";
                $file_code .= "<?php endif; ?>\n";
            } elseif (!empty($get_content_details['return_format'][1]['fileUrl'])) {
                $file_code .= "<?php \$file_url = \\Smackcoders\\TOOLSENGINE\\TEFunctions::get_te_field( '{$post_name}' ); ?>\n";
                $file_code .= "<?php if ( \$file_url ) : ?>\n";
                $file_code .= "    <a href=\"<?php echo esc_url(\$file_url); ?>\">Download File</a>\n";
                $file_code .= "<?php endif; ?>\n";
            } else {
                $file_code .= "<?php {$post_title_var} = \\Smackcoders\\TOOLSENGINE\\TEFunctions::get_te_field( '{$post_name}' ); ?>\n";
                $file_code .= "<?php if ( {$post_title_var} ) : ?>\n";
                $file_code .= "    <?php \$url = apply_filters('wp_get_attachment_url', wp_get_attachment_url({$post_title_var})); ?>\n";
                $file_code .= "    <a href=\"<?php echo esc_url(\$url); ?>\">Download File</a>\n";
                $file_code .= "<?php endif; ?>\n";
            }

            $field_code['theme_code_name'] = $post_title;
            $field_code['theme_code'] = apply_filters('smack_filter_file_code', $file_code);
        }

        if ($get_content_details['type'] == 'select' || $get_content_details['type'] == 'checkbox') {
            $choice_code = '';
            $post_title = $get_field['post_title'];
            $post_name = $get_field['post_name'];
            $choice_code .= "<?php \${$post_title}_values = \\Smackcoders\\TOOLSENGINE\\TEFunctions::get_te_field('{$post_name}'); ?>\n";
            $choice_code .= "<?php if ( \${$post_title}_values ) : ?>\n";
            $choice_code .= "    <?php if ( is_array(\${$post_title}_values) ) : ?>\n";
            $choice_code .= "        <?php foreach ( \${$post_title}_values as \${$post_title}_value ) : ?>\n";
            $choice_code .= "            <?php echo esc_html( \${$post_title}_value ); ?>\n";
            $choice_code .= "        <?php endforeach; ?>\n";
            $choice_code .= "    <?php else : ?>\n";
            $choice_code .= "        <?php echo esc_html( \${$post_title}_values ); ?>\n";
            $choice_code .= "    <?php endif; ?>\n";
            $choice_code .= "<?php endif; ?>\n";

            $field_code['theme_code_name'] = $post_title;
            $field_code['theme_code'] = apply_filters('smack_filter_choice_code', $choice_code);
        }

        if ($get_content_details['type'] == 'truefalse') {
            $truefalse_code = '';
            $post_title = $get_field['post_title'];
            $post_name = $get_field['post_name'];
            $post_excerpt = $get_field['post_excerpt'];

            $truefalse_code .= "<?php \${$post_title} = \\Smackcoders\\TOOLSENGINE\\TEFunctions::get_te_field('{$post_name}'); ?>\n";
            $truefalse_code .= "<?php if ( \${$post_title} == 1 || \${$post_excerpt} === true ) : ?>\n";
            $truefalse_code .= "    <?php echo 'true'; ?>\n";
            $truefalse_code .= "<?php else : ?>\n";
            $truefalse_code .= "    <?php echo 'false'; ?>\n";
            $truefalse_code .= "<?php endif; ?>\n";

            $field_code['theme_code_name'] = $post_title;
            $field_code['theme_code'] = $truefalse_code;
        }
        if ($get_content_details['type'] == 'link') {
            $link_code = '';
            $post_title = $get_field['post_title'];
            $post_name = $get_field['post_name'];

            if (!empty($get_content_details['return_value'][0]['linkarray'])) {
                $link_code .= "<?php \${$post_title} = \\Smackcoders\\TOOLSENGINE\\TEFunctions::get_te_field('{$post_name}'); ?>\n";
                $link_code .= "<?php if ( \${$post_title} ) : ?>\n";
                $link_code .= "    <a href=\"<?php echo esc_url( \${$post_title}['url'] ); ?>\" target=\"<?php echo esc_attr( \${$post_title}['target'] ); ?>\">\n";
                $link_code .= "        <?php echo esc_html( \${$post_title}['title'] ); ?>\n";
                $link_code .= "    </a>\n";
                $link_code .= "<?php endif; ?>\n";
            }

            if (!empty($get_content_details['return_value'][1]['linkurl'])) {
                $link_code .= "<?php \${$post_title} = \\Smackcoders\\TOOLSENGINE\\TEFunctions::get_te_field('{$post_name}'); ?>\n";
                $link_code .= "<?php if ( \${$post_title} ) : ?>\n";
                $link_code .= "    <a href=\"<?php echo esc_url( \${$post_title} ); ?>\"><?php echo esc_html( \${$post_title} ); ?></a>\n";
                $link_code .= "<?php endif; ?>\n";
            }

            $field_code['theme_code_name'] = $post_title;
            $field_code['theme_code'] = $link_code;
        }

        if ($get_content_details['type'] == 'pagelink') {
            $pagelink_code = '';
            $post_title = $get_field['post_title'];
            $post_name = $get_field['post_name'];

            $pagelink_code .= "<?php \${$post_title} = \\Smackcoders\\TOOLSENGINE\\TEFunctions::get_te_field('{$post_name}'); ?>\n";
            $pagelink_code .= "<?php if ( \${$post_title} ) : ?>\n";
            $pagelink_code .= "    <a href=\"<?php echo esc_url( \${$post_title} ); ?>\"><?php echo esc_html( \${$post_title} ); ?></a>\n";
            $pagelink_code .= "<?php endif; ?>\n";

            $field_code['theme_code_name'] = $post_title;
            $field_code['theme_code'] = $pagelink_code;
        }

        if ($get_content_details['type'] == 'user') {
            $user_code = '';
            $post_title = $get_field['post_title'];
            $post_name = $get_field['post_name'];

            if (!empty($get_content_details['return_format'][0]['userarray'])) {
                // Array format (associative arrays)
                $user_code .= "<?php \${$post_title} = \\Smackcoders\\TOOLSENGINE\\TEFunctions::get_te_field('{$post_name}'); ?>\n";
                $user_code .= "<?php if ( \${$post_title} ) : ?>\n";
                $user_code .= "    <?php foreach ( \${$post_title} as \${$post_name}_value ) : ?>\n";
                $user_code .= "        <a href=\"<?php echo get_author_posts_url( \${$post_name}_value['ID'] ); ?>\">\n";
                $user_code .= "            <?php echo esc_html( \${$post_name}_value['display_name'] ); ?>\n";
                $user_code .= "        </a>\n";
                $user_code .= "    <?php endforeach; ?>\n";
                $user_code .= "<?php endif; ?>\n";
            } elseif (!empty($get_content_details['return_format'][1]['userobject'])) {
                // Object format
                $user_code .= "<?php \${$post_title} = \\Smackcoders\\TOOLSENGINE\\TEFunctions::get_te_field('{$post_name}'); ?>\n";
                $user_code .= "<?php if ( \${$post_title} ) : ?>\n";
                $user_code .= "    <?php foreach ( \${$post_title} as \${$post_name}_value ) : ?>\n";
                $user_code .= "        <a href=\"<?php echo get_author_posts_url( \${$post_name}_value->ID ); ?>\">\n";
                $user_code .= "            <?php echo esc_html( \${$post_name}_value->display_name ); ?>\n";
                $user_code .= "        </a>\n";
                $user_code .= "    <?php endforeach; ?>\n";
                $user_code .= "<?php endif; ?>\n";
            } else {
                // Fallback format (array of user IDs)
                $user_code .= "<?php \${$post_title} = \\Smackcoders\\TOOLSENGINE\\TEFunctions::get_te_field('{$post_name}'); ?>\n";
                $user_code .= "<?php if ( \${$post_title} ) : ?>\n";
                $user_code .= "    <?php foreach ( \${$post_title} as \$user_id ) : ?>\n";
                $user_code .= "        <?php \$user_data = get_userdata( \$user_id ); ?>\n";
                $user_code .= "        <?php if ( \$user_data ) : ?>\n";
                $user_code .= "            <a href=\"<?php echo get_author_posts_url( \$user_id ); ?>\">\n";
                $user_code .= "                <?php echo esc_html( \$user_data->display_name ); ?>\n";
                $user_code .= "            </a>\n";
                $user_code .= "        <?php endif; ?>\n";
                $user_code .= "    <?php endforeach; ?>\n";
                $user_code .= "<?php endif; ?>\n";
            }

            $field_code['theme_code_name'] = $post_title;
            $field_code['theme_code'] = $user_code;
        }
        if ($get_content_details['type'] == 'taxonomy') {
            $taxonomy_code = '';
            $taxonomy_type = !empty($get_content_details['taxonomy']['value']) ? $get_content_details['taxonomy']['value'] : 'category';

            if (!empty($get_content_details['return_value'][0]['termobject'])) {
                $taxonomy_code .= "<?php $" . $get_field['post_title'] . " = \\Smackcoders\\TOOLSENGINE\\TEFunctions::get_te_field( '" . $get_field['post_name'] . "' ); ?>\n";
                $taxonomy_code .= "<?php if ($" . $get_field['post_title'] . ") : ?>\n";
                $taxonomy_code .= "    <?php foreach ($" . $get_field['post_title'] . " as \$term) : ?>\n";
                $taxonomy_code .= "        <a href=\"<?php echo esc_url(get_term_link(\$term)); ?>\"><?php echo esc_html(\$term->name); ?></a>\n";
                $taxonomy_code .= "    <?php endforeach; ?>\n";
                $taxonomy_code .= "<?php endif; ?>\n";
            } else {
                $taxonomy_code .= "<?php $" . $get_field['post_title'] . " = \\Smackcoders\\TOOLSENGINE\\TEFunctions::get_te_field( '" . $get_field['post_name'] . "' ); ?>\n";
                $taxonomy_code .= "<?php if ($" . $get_field['post_title'] . ") : ?>\n";
                $taxonomy_code .= "    <?php \$get_terms_args = array(\n";
                $taxonomy_code .= "        'taxonomy'   => '" . esc_js($taxonomy_type) . "',\n";
                $taxonomy_code .= "        'hide_empty' => false,\n";
                $taxonomy_code .= "        'include'    => $" . $get_field['post_title'] . ",\n";
                $taxonomy_code .= "    ); ?>\n";
                $taxonomy_code .= "    <?php \$terms = get_terms(\$get_terms_args); ?>\n";
                $taxonomy_code .= "    <?php if (\$terms && !is_wp_error(\$terms)) : ?>\n";
                $taxonomy_code .= "        <?php foreach (\$terms as \$term) : ?>\n";
                $taxonomy_code .= "            <a href=\"<?php echo esc_url(get_term_link(\$term)); ?>\"><?php echo esc_html(\$term->name); ?></a>\n";
                $taxonomy_code .= "        <?php endforeach; ?>\n";
                $taxonomy_code .= "    <?php endif; ?>\n";
                $taxonomy_code .= "<?php endif; ?>\n";
            }

            $field_code['theme_code_name'] = $get_field['post_title'];
            $field_code['theme_code'] = $taxonomy_code;
        }

        if ($get_content_details['type'] == 'gallery') {
            $gallery_code = '';

            if (!empty($get_content_details['return_format'][0]['galleryArray'])) {
                $gallery_code .= "<?php \${$get_field['post_title']}_images = \\Smackcoders\\TOOLSENGINE\\TEFunctions::get_te_field('{$get_field['post_name']}'); ?>\n";
                $gallery_code .= "<?php if (!empty(\${$get_field['post_title']}_images)) : ?>\n";
                $gallery_code .= "    <?php foreach (\${$get_field['post_title']}_images as \${$get_field['post_name']}_image) : ?>\n";
                $gallery_code .= "        <a href=\"<?php echo esc_url(\${$get_field['post_name']}_image['url']); ?>\">\n";
                $gallery_code .= "            <img src=\"<?php echo esc_url(\${$get_field['post_name']}_image['url']); ?>\" alt=\"<?php echo esc_attr(\${$get_field['post_name']}_image['alt']); ?>\" />\n";
                $gallery_code .= "        </a>\n";
                $gallery_code .= "        <p><?php echo esc_html(\${$get_field['post_name']}_image['caption']); ?></p>\n";
                $gallery_code .= "    <?php endforeach; ?>\n";
                $gallery_code .= "<?php endif; ?>\n";
            } elseif (!empty($get_content_details['return_format'][1]['galleryUrl'])) {
                $gallery_code .= "<?php \${$get_field['post_title']}_urls = \\Smackcoders\\TOOLSENGINE\\TEFunctions::get_te_field('{$get_field['post_name']}'); ?>\n";
                $gallery_code .= "<?php if (!empty(\${$get_field['post_title']}_urls)) : ?>\n";
                $gallery_code .= "    <?php foreach (\${$get_field['post_title']}_urls as \${$get_field['post_name']}_url) : ?>\n";
                $gallery_code .= "        <img src=\"<?php echo esc_url(\${$get_field['post_name']}_url); ?>\" />\n";
                $gallery_code .= "    <?php endforeach; ?>\n";
                $gallery_code .= "<?php endif; ?>\n";
            } else {
                $gallery_code .= "<?php \${$get_field['post_title']}_ids = \\Smackcoders\\TOOLSENGINE\\TEFunctions::get_te_field('{$get_field['post_name']}'); ?>\n";
                $gallery_code .= "<?php \$size = 'thumbnail'; ?>\n";
                $gallery_code .= "<?php if (!empty(\${$get_field['post_title']}_ids)) : ?>\n";
                $gallery_code .= "    <?php foreach (\${$get_field['post_title']}_ids as \${$get_field['post_name']}_id) : ?>\n";
                $gallery_code .= "        <?php echo wp_get_attachment_image(\${$get_field['post_name']}_id, \$size); ?>\n";
                $gallery_code .= "    <?php endforeach; ?>\n";
                $gallery_code .= "<?php endif; ?>\n";
            }

            $field_code['theme_code_name'] = $get_field['post_title'];
            $field_code['theme_code'] = $gallery_code;
        }

        if ($get_content_details['type'] == 'postobject' || $get_content_details['type'] == 'relationship') {
            $postobject_code = '';

            $field_var_name = $get_field['post_title'];
            $field_key = $get_field['post_name'];

            if (!empty($get_content_details['return_format'][0]['postobject'])) {
                // Return full post objects
                $postobject_code .= "<?php \$$field_var_name = \\Smackcoders\\TOOLSENGINE\\TEFunctions::get_te_field('$field_key'); ?>\n";
                $postobject_code .= "<?php if (!empty(\$$field_var_name)) : ?>\n";
                $postobject_code .= "    <?php foreach (\$$field_var_name as \$post) : ?>\n";
                $postobject_code .= "        <?php setup_postdata(\$post); ?>\n";
                $postobject_code .= "        <a href=\"<?php the_permalink(); ?>\"><?php the_title(); ?></a>\n";
                $postobject_code .= "    <?php endforeach; ?>\n";
                $postobject_code .= "    <?php wp_reset_postdata(); ?>\n";
                $postobject_code .= "<?php endif; ?>\n";
            } else {
                // Return only post IDs
                $postobject_code .= "<?php \$$field_var_name = \\Smackcoders\\TOOLSENGINE\\TEFunctions::get_te_field('$field_key'); ?>\n";
                $postobject_code .= "<?php if (!empty(\$$field_var_name)) : ?>\n";
                $postobject_code .= "    <?php foreach (\$$field_var_name as \$post_id) : ?>\n";
                $postobject_code .= "        <a href=\"<?php echo get_permalink(\$post_id); ?>\"><?php echo get_the_title(\$post_id); ?></a>\n";
                $postobject_code .= "    <?php endforeach; ?>\n";
                $postobject_code .= "<?php endif; ?>\n";
            }

            $field_code['theme_code_name'] = $get_field['post_title'];
            $field_code['theme_code'] = $postobject_code;
        }

        if ($get_content_details['type'] == 'message') {
            $message_code = '';
            $message_code .= "<?php if ( \Smackcoders\TOOLSENGINE\TEFunctions::check_rows('" . $get_field['post_name'] . "') ) : ?>\n";

            $final_result = self::$instance->smack_theme_code($get_field['ID'], 'message');
            foreach ($final_result as $final_value) {
                $message_code .=  "  " . $final_value['theme_code'] . "\n";
            }

            $message_code .= "<?php endif; ?>";
            $field_code['theme_code_name'] = $get_field['post_title'];
            $field_code['theme_code'] = $message_code;
        }
        return $field_code;
    }
}
