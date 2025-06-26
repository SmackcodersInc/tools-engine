<?php

namespace Smackcoders\TOOLSENGINE;

if (! defined('ABSPATH'))
        exit; // Exit if accessed directly


class LangEN_CA
{
        private static $en_CA_instance = null, $media_instance;

        public static function getInstance()
        {
                if (LangEN_CA::$en_CA_instance == null) {
                        LangEN_CA::$en_CA_instance = new LangEN_CA;
                        return LangEN_CA::$en_CA_instance;
                }
                return LangEN_CA::$en_CA_instance;
        }

        public static function contents()
        {
                $response = array(
                        'ImportUpdate' => 'Import / Update',

                );
                return $response;
        }
}
