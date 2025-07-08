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
            'radio',
            'buttongroup',
            'datepicker',
            'datetimepicker',
            'timepicker',
            //'colorpicker',
            'googlemap',
            'select',
            'checkbox'
        ];

        // Handle Simple Field
        if (in_array($type, $simple_types)) {
            $field_code['theme_code_name'] = $get_field['post_title'];
            $field_code['theme_code'] = "<?php echo apply_filters( '{$field_name}', \Smackcoders\TOOLSENGINE\TEFunctions::get_te_field( '{$field_name}' )); ?>";
        }
        if ($get_content_details['type'] == 'colorpicker') {
            $post_title = $get_field['post_title'];
            $field_name = $get_field['post_name'];

            $color_code  = "<?php \${$field_name} = \\Smackcoders\\TOOLSENGINE\\TEFunctions::get_te_field('{$field_name}'); ?>\n";
            $color_code .= "<?php if ( \${$field_name} ) : ?>\n";
            $color_code .= "    <div class=\"color-field\">\n";
            $color_code .= "        <strong>{$post_title}:</strong> <?php echo esc_html(\${$field_name}); ?>\n";
            $color_code .= "        <div style=\"width: 20px; height: 20px; background-color: <?php echo esc_attr(\${$field_name}); ?>; display: inline-block; margin-left: 10px;\"></div>\n";
            $color_code .= "    </div>\n";
            $color_code .= "<?php endif; ?>";

            $field_code['theme_code_name'] = $post_title;
            $field_code['theme_code'] = apply_filters('smack_filter_colorpicker_code', $color_code);
        }
        // Handle Repeater Field
        else if ($get_content_details['type'] == 'repeater') {
            $rep_group = esc_attr($get_field['post_name']);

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
        } else if ($type === 'group') {
            $group_code = "<?php if ( \\Smackcoders\\TOOLSENGINE\\TEFunctions::check_rows('" . esc_attr($get_field['post_name']) . "') ) : ?>\n";

            $final_result = self::$instance->smack_theme_code($get_field['ID'], 'group');
            foreach ($final_result as $final_value) {
                $group_code .= "  " . $final_value['theme_code'] . "\n";
            }

            $group_code .= "<?php endif; ?>";

            $field_code['theme_code_name'] = $get_field['post_title'];
            $field_code['theme_code'] = $group_code;
        } else if ($get_content_details['type'] == 'clone') {
            $clone_index = 0;
            $temp = 0;
            $clone_field_code = [];
            $field_code['theme_code'] = '';
            $field_code['theme_code_name'] = $get_field['post_title'];
            $clone_name = sanitize_title($get_field['post_name']); // clone label

            foreach ($get_content_details['fields'] as $subfields) {
                foreach ($subfields as $clone_fields) {
                    $clonefd_array[$temp] = explode(" ", $clone_fields);

                    // Handle Field (2 elements: post_excerpt + type)
                    if (count($clonefd_array[$temp]) == 2) {
                        $clone_postexcerpt = $clonefd_array[$temp][0];

                        $getfield_data = $wpdb->get_results(
                            "SELECT * FROM {$wpdb->prefix}posts 
                     WHERE post_excerpt = '{$clone_postexcerpt}' 
                     AND post_type = 'smack-field' 
                     AND post_status != 'trash' 
                     ORDER BY menu_order ASC",
                            ARRAY_A
                        );

                        foreach ($getfield_data as $get_field) {
                            $field_name = $get_field['post_excerpt']; // like 'number', 'email'
                            $theme_code = "<?php echo apply_filters( '{$clone_name}_{$field_name}', \\Smackcoders\\TOOLSENGINE\\TEFunctions::get_te_field( '{$clone_name}_{$field_name}' ) ); ?>";
                            $clone_field_code[$clone_index] = ['theme_code' => $theme_code];
                            $clone_index++;
                        }
                    }

                    // Handle Group (optional - unchanged)
                    elseif (count($clonefd_array[$temp]) == 6) {
                        // your original group handling logic
                    }

                    $temp++;
                    break;
                }
            }

            foreach ($clone_field_code as $data) {
                $field_code['theme_code'] .= "  " . $data['theme_code'] . "\n";
            }
        }
        // oEmbed
        elseif ($type === 'oembed') {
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
        else if ($type === 'password') {
            $field_code['theme_code_name'] = $get_field['post_title'];
            $field_code['theme_code'] = "<?php echo apply_filters('get_{$field_name}', \Smackcoders\TOOLSENGINE\TEFunctions::get_te_field( '{$field_name}' )); ?>";
        }

        // Image
        else if ($type === 'image') {
            $return_format = $get_content_details['return_format'] ?? 'image_id';

            $code = "<?php \${$field_title} = \Smackcoders\TOOLSENGINE\TEFunctions::get_te_field( '{$field_name}' ); ?>\n";
            $code .= "<?php if (\${$field_title}) : ?>\n";

            if ($return_format === 'imageArray') {
                $code .= "    <?php echo apply_filters('{$field_name}_image_html', '<img src=\"' . esc_url(\${$field_title}['url']) . '\" alt=\"' . esc_attr(\${$field_title}['alt']) . '\" />'); ?>\n";
            } elseif ($return_format === 'imageUrl') {
                $code = "<?php if (\Smackcoders\TOOLSENGINE\TEFunctions::get_te_field( '{$field_name}' )) : ?>\n";
                $code .= "    <?php echo apply_filters('{$field_name}_image_html', '<img src=\"' . \Smackcoders\TOOLSENGINE\TEFunctions::get_te_field( '{$field_name}' ) . '\" />'); ?>\n";
            } else {
                // fallback to image ID
                $code .= "<?php \$size = 'full'; ?>\n";
                $code .= "    <?php echo apply_filters('{$field_name}_image_html', wp_get_attachment_image( \${$field_title}, \$size ), \${$field_title}); ?>\n";
            }

            $code .= "<?php endif; ?>\n";

            $field_code['theme_code_name'] = $get_field['post_title'];
            $field_code['theme_code'] = $code;
        } else if ($get_content_details['type'] == 'file') {
            $file_code = '';
            $post_title_var = '$' . $get_field['post_title'];
            $post_name = $get_field['post_name'];
            $post_title = $get_field['post_title'];

            $field_code['theme_code_name'] = $post_title;

            $return_format = $get_content_details['return_format'] ?? 'fileId';

            // Case 1: Return format is an array with file details
            if ($return_format === 'fileArray') {
                $file_code .= "<?php {$post_title_var} = \\Smackcoders\\TOOLSENGINE\\TEFunctions::get_te_field('{$post_name}'); ?>\n";
                $file_code .= "<?php if ({$post_title_var}) : ?>\n";
                $file_code .= "    <a href=\"<?php echo esc_url({$post_title_var}['url']); ?>\"><?php echo esc_html({$post_title_var}['filename']); ?></a>\n";
                $file_code .= "<?php endif; ?>\n";

                // Case 2: Return format is just the file URL string
            } elseif ($return_format === 'fileUrl') {
                $file_code .= "<?php \$file_url = \\Smackcoders\\TOOLSENGINE\\TEFunctions::get_te_field('{$post_name}'); ?>\n";
                $file_code .= "<?php if (\$file_url) : ?>\n";
                $file_code .= "    <a href=\"<?php echo esc_url(\$file_url); ?>\">Download File</a>\n";
                $file_code .= "<?php endif; ?>\n";

                // Case 3: Assume it's an attachment ID
            } else {
                $file_code .= "<?php {$post_title_var} = \\Smackcoders\\TOOLSENGINE\\TEFunctions::get_te_field('{$post_name}'); ?>\n";
                $file_code .= "<?php if ({$post_title_var}) : ?>\n";
                $file_code .= "    <?php \$url = apply_filters('wp_get_attachment_url', wp_get_attachment_url({$post_title_var})); ?>\n";
                $file_code .= "    <a href=\"<?php echo esc_url(\$url); ?>\">Download File</a>\n";
                $file_code .= "<?php endif; ?>\n";
            }

            $field_code['theme_code'] = apply_filters('smack_filter_file_code', $file_code);
        } else if ($get_content_details['type'] == 'select' || $get_content_details['type'] == 'checkbox') {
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
        } else if ($get_content_details['type'] == 'truefalse') {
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
        } else if ($get_content_details['type'] == 'link') {
            $link_code = '';
            $post_title = $get_field['post_title'];
            $post_name = $get_field['post_name'];
            $var_name = '$' . $post_title;

            // Link array format
            if (!empty($get_content_details['return_format']) && ($get_content_details['return_format'] == 'linkarray')) {
                $link_code .= "<?php {$var_name} = \\Smackcoders\\TOOLSENGINE\\TEFunctions::get_te_field('{$post_name}'); ?>\n";
                $link_code .= "<?php if ( {$var_name} && isset({$var_name}['url'], {$var_name}['title']) ) : ?>\n";
                $link_code .= "    <?php \$target = !empty({$var_name}['target']) ? esc_attr({$var_name}['target']) : '_self'; ?>\n";
                $link_code .= "    <a href=\"<?php echo esc_url({$var_name}['url']); ?>\" target=\"<?php echo \$target; ?>\" rel=\"noopener noreferrer\">\n";
                $link_code .= "        <?php echo esc_html({$var_name}['title']); ?>\n";
                $link_code .= "    </a>\n";
                $link_code .= "<?php endif; ?>\n";
            }

            // Direct link URL format
            if (!empty($get_content_details['return_format']) && ($get_content_details['return_format'] == 'linkurl')) {
                $link_code .= "<?php {$var_name} = \\Smackcoders\\TOOLSENGINE\\TEFunctions::get_te_field('{$post_name}'); ?>\n";
                $link_code .= "<?php if ( {$var_name} ) : ?>\n";
                $link_code .= "    <a href=\"<?php echo esc_url({$var_name}); ?>\" target=\"_self\" rel=\"noopener noreferrer\">\n";
                $link_code .= "        <?php echo esc_html({$var_name}); ?>\n";
                $link_code .= "    </a>\n";
                $link_code .= "<?php endif; ?>\n";
            }

            $field_code['theme_code_name'] = $post_title;
            $field_code['theme_code'] = $link_code;
        } else if ($get_content_details['type'] == 'pagelink') {
            $pagelink_code = '';
            $post_title = $get_field['post_title'];
            $post_name = $get_field['post_name'];

            $pagelink_code .= "<?php \${$post_title} = \\Smackcoders\\TOOLSENGINE\\TEFunctions::get_te_field('{$post_name}'); ?>\n";
            $pagelink_code .= "<?php if ( \${$post_title} ) : ?>\n";
            $pagelink_code .= "    <a href=\"<?php echo esc_url( \${$post_title} ); ?>\"><?php echo esc_html( \${$post_title} ); ?></a>\n";
            $pagelink_code .= "<?php endif; ?>\n";

            $field_code['theme_code_name'] = $post_title;
            $field_code['theme_code'] = $pagelink_code;
        } else if ($get_content_details['type'] === 'user') {
            $user_code = '';
            $post_title = $get_field['post_title'];
            $post_name  = $get_field['post_name'];

            $return_format = $get_content_details['return_format'] ?? 'userId';

            $field_code['theme_code_name'] = $post_title;

            if ($return_format === 'userarray') {
                // Array format (associative arrays)
                $user_code .= "<?php \${$post_title} = \\Smackcoders\\TOOLSENGINE\\TEFunctions::get_te_field('{$post_name}'); ?>\n";
                $user_code .= "<?php if ( \${$post_title} ) : ?>\n";
                $user_code .= "    <?php foreach ( \${$post_title} as \${$post_name}_value ) : ?>\n";
                $user_code .= "        <a href=\"<?php echo get_author_posts_url( \${$post_name}_value['ID'] ); ?>\">\n";
                $user_code .= "            <?php echo esc_html( \${$post_name}_value['display_name'] ); ?>\n";
                $user_code .= "        </a>\n";
                $user_code .= "    <?php endforeach; ?>\n";
                $user_code .= "<?php endif; ?>\n";
            } elseif ($return_format === 'userobject') {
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
                // Default format — user IDs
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

            $field_code['theme_code'] = $user_code;
        } else if ($get_content_details['type'] === 'taxonomy') {
            $taxonomy_code = '';
            $taxonomy_type = !empty($get_content_details['taxonomy']['value']) ? $get_content_details['taxonomy']['value'] : 'category';

            $field_var = '$' . $get_field['post_title'];
            $field_name = $get_field['post_name'];

            // If returning full term objects
            if (!empty($get_content_details['return_format']) && ($get_content_details['return_format'] == 'termobject')) {
                $taxonomy_code .= "<?php {$field_var} = \\Smackcoders\\TOOLSENGINE\\TEFunctions::get_te_field('{$field_name}'); ?>\n";
                $taxonomy_code .= "<?php if (!empty({$field_var})) : ?>\n";
                $taxonomy_code .= "    <?php foreach ((array) {$field_var} as \$term) : ?>\n";
                $taxonomy_code .= "        <?php if (\$term instanceof WP_Term) : ?>\n";
                $taxonomy_code .= "            <a href=\"<?php echo esc_url(get_term_link(\$term)); ?>\"><?php echo esc_html(\$term->name); ?></a>\n";
                $taxonomy_code .= "        <?php endif; ?>\n";
                $taxonomy_code .= "    <?php endforeach; ?>\n";
                $taxonomy_code .= "<?php endif; ?>\n";
            } else {
                // If returning term IDs
                $taxonomy_code .= "<?php {$field_var} = \\Smackcoders\\TOOLSENGINE\\TEFunctions::get_te_field('{$field_name}'); ?>\n";
                $taxonomy_code .= "<?php if (!empty({$field_var})) : ?>\n";
                $taxonomy_code .= "    <?php \$terms = get_terms([\n";
                $taxonomy_code .= "        'taxonomy'   => '{$taxonomy_type}',\n";
                $taxonomy_code .= "        'hide_empty' => false,\n";
                $taxonomy_code .= "        'include'    => (array) {$field_var},\n";
                $taxonomy_code .= "    ]); ?>\n";
                $taxonomy_code .= "    <?php if (!empty(\$terms) && !is_wp_error(\$terms)) : ?>\n";
                $taxonomy_code .= "        <?php foreach (\$terms as \$term) : ?>\n";
                $taxonomy_code .= "            <a href=\"<?php echo esc_url(get_term_link(\$term)); ?>\"><?php echo esc_html(\$term->name); ?></a>\n";
                $taxonomy_code .= "        <?php endforeach; ?>\n";
                $taxonomy_code .= "    <?php endif; ?>\n";
                $taxonomy_code .= "<?php endif; ?>\n";
            }

            $field_code['theme_code_name'] = $get_field['post_title'];
            $field_code['theme_code'] = $taxonomy_code;
        } else if ($get_content_details['type'] === 'gallery') {
            $gallery_code = '';

            $post_title = $get_field['post_title'];
            $post_name  = $get_field['post_name'];

            // ✅ Correct return_format key (not [0])
            $return_format = $get_content_details['return_format'] ?? 'galleryId';

            if ($return_format === 'galleryArray') {
                $gallery_code .= "<?php \${$post_title}_images = \\Smackcoders\\TOOLSENGINE\\TEFunctions::get_te_field('{$post_name}'); ?>\n";
                $gallery_code .= "<?php if (!empty(\${$post_title}_images)) : ?>\n";
                $gallery_code .= "    <?php foreach (\${$post_title}_images as \${$post_name}_image) : ?>\n";
                $gallery_code .= "        <a href=\"<?php echo esc_url(\${$post_name}_image['url']); ?>\">\n";
                $gallery_code .= "            <img src=\"<?php echo esc_url(\${$post_name}_image['url']); ?>\" alt=\"<?php echo esc_attr(\${$post_name}_image['alt']); ?>\" />\n";
                $gallery_code .= "        </a>\n";
                $gallery_code .= "        <p><?php echo esc_html(\${$post_name}_image['caption']); ?></p>\n";
                $gallery_code .= "    <?php endforeach; ?>\n";
                $gallery_code .= "<?php endif; ?>\n";
            } elseif ($return_format === 'galleryUrl') {
                $gallery_code .= "<?php \${$post_title}_urls = \\Smackcoders\\TOOLSENGINE\\TEFunctions::get_te_field('{$post_name}'); ?>\n";
                $gallery_code .= "<?php if (!empty(\${$post_title}_urls)) : ?>\n";
                $gallery_code .= "    <?php foreach (\${$post_title}_urls as \${$post_name}_url) : ?>\n";
                $gallery_code .= "        <img src=\"<?php echo esc_url(\${$post_name}_url); ?>\" />\n";
                $gallery_code .= "    <?php endforeach; ?>\n";
                $gallery_code .= "<?php endif; ?>\n";
            } else {
                // Fallback: galleryId
                $gallery_code .= "<?php \${$post_title}_ids = \\Smackcoders\\TOOLSENGINE\\TEFunctions::get_te_field('{$post_name}'); ?>\n";
                $gallery_code .= "<?php \$size = 'thumbnail'; ?>\n";
                $gallery_code .= "<?php if (!empty(\${$post_title}_ids)) : ?>\n";
                $gallery_code .= "    <?php foreach (\${$post_title}_ids as \${$post_name}_id) : ?>\n";
                $gallery_code .= "        <?php echo wp_get_attachment_image(\${$post_name}_id, \$size); ?>\n";
                $gallery_code .= "    <?php endforeach; ?>\n";
                $gallery_code .= "<?php endif; ?>\n";
            }

            $field_code['theme_code_name'] = $post_title;
            $field_code['theme_code'] = $gallery_code;
        } else if (
            $get_content_details['type'] === 'postobject' ||
            $get_content_details['type'] === 'relationship'
        ) {
            $postobject_code = '';

            $field_var_name = $get_field['post_title'];
            $field_key = $get_field['post_name'];

            $return_format = $get_content_details['return_format'] ?? 'postid';

            $postobject_code .= "<?php \$$field_var_name = \\Smackcoders\\TOOLSENGINE\\TEFunctions::get_te_field('$field_key'); ?>\n";
            $postobject_code .= "<?php if (!empty(\$$field_var_name)) : ?>\n";

            if ($return_format === 'postobject') {
                $postobject_code .= "    <?php if (is_array(\$$field_var_name)) : ?>\n";
                $postobject_code .= "        <?php foreach (\$$field_var_name as \$post) : ?>\n";
                $postobject_code .= "            <?php setup_postdata(\$post); ?>\n";
                $postobject_code .= "            <a href=\"<?php the_permalink(); ?>\"><?php the_title(); ?></a>\n";
                $postobject_code .= "        <?php endforeach; ?>\n";
                $postobject_code .= "        <?php wp_reset_postdata(); ?>\n";
                $postobject_code .= "    <?php else : ?>\n";
                $postobject_code .= "        <?php setup_postdata(\$$field_var_name); ?>\n";
                $postobject_code .= "        <a href=\"<?php echo get_permalink(\$$field_var_name); ?>\"><?php echo get_the_title(\$$field_var_name); ?></a>\n";
                $postobject_code .= "        <?php wp_reset_postdata(); ?>\n";
                $postobject_code .= "    <?php endif; ?>\n";
            } else {
                // Fallback: post IDs
                $postobject_code .= "    <?php foreach (\$$field_var_name as \$post_id) : ?>\n";
                $postobject_code .= "        <a href=\"<?php echo get_permalink(\$post_id); ?>\"><?php echo get_the_title(\$post_id); ?></a>\n";
                $postobject_code .= "    <?php endforeach; ?>\n";
            }

            $postobject_code .= "<?php endif; ?>\n";

            $field_code['theme_code_name'] = $field_var_name;
            $field_code['theme_code'] = $postobject_code;
        } else if ($get_content_details['type'] == 'message') {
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
