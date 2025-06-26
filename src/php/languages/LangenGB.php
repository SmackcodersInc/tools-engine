<?php

namespace Smackcoders\TOOLSENGINE;

if (! defined('ABSPATH'))
        exit; // Exit if accessed directly


class LangEN_GB
{
        private static $en_GB_instance = null, $media_instance;

        public static function getInstance()
        {
                if (LangEN_GB::$en_GB_instance == null) {
                        LangEN_GB::$en_GB_instance = new LangEN_GB;
                        return LangEN_GB::$en_GB_instance;
                }
                return LangEN_GB::$en_GB_instance;
        }

        public static function contents()
        {
                $response = array(
                        'ImportUpdate' => 'Import / Update',
                );
                return $response;
        }
}
