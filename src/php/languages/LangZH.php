<?php

namespace Smackcoders\TOOLSENGINE;

if (! defined('ABSPATH'))
    exit; // Exit if accessed directly


class LangZH
{
    private static $turkish_instance = null, $media_instance;

    public static function getInstance()
    {
        if (LangZH::$turkish_instance == null) {
            LangZH::$turkish_instance = new LangZH;
            return LangZH::$turkish_instance;
        }
        return LangZH::$turkish_instance;
    }

    public static function contents()
    {
        $response = array(
            'ImportUpdate' => 'Güncellemeyi İçe Aktar',

        );
        return $response;
    }
}
