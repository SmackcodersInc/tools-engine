<?php

namespace Smackcoders\TOOLSENGINE;

if (! defined('ABSPATH'))
        exit; // Exit if accessed directly


class LangEN_ZA
{
        private static $en_ZA_instance = null, $media_instance;

        public static function getInstance()
        {
                if (LangEN_ZA::$en_ZA_instance == null) {
                        LangEN_ZA::$en_ZA_instance = new LangEN_ZA;
                        return LangEN_ZA::$en_ZA_instance;
                }
                return LangEN_ZA::$en_ZA_instance;
        }

        public static function contents()
        {
                $response = array(
                        'ImportUpdate' => 'Import / Update',
                );
                return $response;
        }
}
