<?php

namespace Smackcoders\TOOLSENGINE;

if (! defined('ABSPATH'))
        exit; // Exit if accessed directly


class LangTR
{
        private static $turkish_instance = null, $media_instance;

        public static function getInstance()
        {
                if (LangTR::$turkish_instance == null) {
                        LangTR::$turkish_instance = new LangTR;
                        return LangTR::$turkish_instance;
                }
                return LangTR::$turkish_instance;
        }

        public static function contents()
        {
                $response = array(
                        'ImportUpdate' => 'Güncellemeyi İçe Aktar',

                );
                return $response;
        }
}
