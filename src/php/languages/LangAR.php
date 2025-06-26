<?php

namespace Smackcoders\TOOLSENGINE;

if (! defined('ABSPATH'))
    exit; // Exit if accessed directly


class LangAR
{
    private static $turkish_instance = null, $media_instance;

    public static function getInstance()
    {
        if (LangAR::$turkish_instance == null) {
            LangAR::$turkish_instance = new LangAR;
            return LangAR::$turkish_instance;
        }
        return LangAR::$turkish_instance;
    }

    public static function contents()
    {
        $response = array(
            'ImportUpdate' => 'Güncellemeyi İçe Aktar',

        );
        return $response;
    }
}
