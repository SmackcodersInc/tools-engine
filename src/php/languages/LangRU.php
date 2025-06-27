<?php

namespace Smackcoders\TOOLSENGINE;

if (! defined('ABSPATH'))
        exit; // Exit if accessed directly


class LangRU
{
        private static $russian_instance = null, $media_instance;

        public static function getInstance()
        {
                if (LangRU::$russian_instance == null) {
                        LangRU::$russian_instance = new LangRU;
                        return LangRU::$russian_instance;
                }
                return LangRU::$russian_instance;
        }

        public static function contents()
        {
                $response = array(
                        'ImportUpdate' => 'импорт',

                );
                return $response;
        }
}
