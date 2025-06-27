<?php

namespace Smackcoders\TOOLSENGINE;

if (! defined('ABSPATH'))
    exit; // Exit if accessed directly

class LangEN
{
    private static $en_instance = null, $media_instance;

    public static function getInstance()
    {
       // error_log(print_r(['getInstance' => 'called'], true), 3, '/var/www/html/antony.log');
        if (LangEN::$en_instance == null) {
            LangEN::$en_instance = new LangEN;
            return LangEN::$en_instance;
        }
        return LangEN::$en_instance;
    }
    public static function contents()
    {
        $response = array(
            'ImportUpdate' => 'Import / Update'
        );
        return $response;
    }
}
