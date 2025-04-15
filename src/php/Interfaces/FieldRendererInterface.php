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
interface FieldRendererInterface {
    public function render(
        $field,
        $name,
        $label,
        $value,
        $page_type,
        $source,
        $options
    );
}
