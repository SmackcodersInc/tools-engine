<?php

namespace Smackcoders\TOOLSENGINE;

if (!defined('ABSPATH')) {
    exit;
}

class Tools_Engine_Dynamic_Tags
{

    public function __construct()
    {
        add_action('elementor/init', [$this, 'init']);
    }

    public function init()
    {
        // Register our dynamic tag group first
        add_action('elementor/dynamic_tags/register_tags', [$this, 'register_tags']);
    }

    public function register_tags($dynamic_tags)
    {
        // First register our group
        \Elementor\Plugin::$instance->dynamic_tags->register_group('toolsengine', [
            'title' => esc_html__('Tools Engine', 'tools-engine')
        ]);

        require_once __DIR__ . '/tags/class-tools-engine-dynamic-tag-text.php';
        require_once __DIR__ . '/tags/class-tools-engine-dynamic-tag-image.php';
        require_once __DIR__ . '/tags/class-tools-engine-dynamic-tag-color.php';
        require_once __DIR__ . '/tags/class-tools-engine-dynamic-tag-gallery.php';
        require_once __DIR__ . '/tags/class-tools-engine-dynamic-tag-number.php';
        require_once __DIR__ . '/tags/class-tools-engine-dynamic-tag-file.php';
        require_once __DIR__ . '/tags/class-tools-engine-dynamic-tag-url.php';
        require_once __DIR__ . '/tags/class-tools-engine-dynamic-tag-date-time.php';



        $dynamic_tags->register(new Tools_Engine_Dynamic_Tag_Text());
        $dynamic_tags->register(new Tools_Engine_Dynamic_Tag_Image());
        $dynamic_tags->register(new Tools_Engine_Dynamic_Tag_Color());
        $dynamic_tags->register(new Tools_Engine_Dynamic_Tag_Gallery());
        $dynamic_tags->register(new Tools_Engine_Dynamic_Tag_Number());
        $dynamic_tags->register(new Tools_Engine_Dynamic_Tag_File());
        $dynamic_tags->register(new Tools_Engine_Dynamic_Tag_URL());
        $dynamic_tags->register(new Tools_Engine_Dynamic_Tag_Date_Time());
        $dynamic_tags->register(new Tools_Engine_Dynamic_Tag_Text());
    }
}

new Tools_Engine_Dynamic_Tags(); 
