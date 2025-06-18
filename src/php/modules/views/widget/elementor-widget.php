<?php

use Smackcoders\TOOLSENGINE\FieldGroup;
use Smackcoders\TOOLSENGINE\Tools_Engine_Dynamic_Tag;
use Smackcoders\TOOLSENGINE\Tools_Engine_Elementor_Widget;

/**
 * Load and register Tools Engine Elementor Widget
 */
if (! did_action('elementor/loaded')) {
    return;
}

add_action('elementor/dynamic_tags/register', function ($dynamic_tags) {
    // ✅ Register group and tag
    require_once __DIR__ . '/tools-engine-dynamic-tag.php';

    $dynamic_tags->register_group('toolsengine', [
        'title' => 'Tools Engine Fields',
    ]);

    $dynamic_tags->register(new Tools_Engine_Dynamic_Tag());
});
