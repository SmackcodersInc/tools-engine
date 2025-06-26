<?php

namespace Smackcoders\TOOLSENGINE;

if (! defined('ABSPATH'))
        exit; // Exit if accessed directly


class LangFR
{
        private static $france_instance = null, $media_instance;

        public static function getInstance()
        {
                if (LangFR::$france_instance == null) {
                        LangFR::$france_instance = new LangFR;
                        return LangFR::$france_instance;
                }
                return LangFR::$france_instance;
        }

        public static function contents()
        {
                $response = array(
                        'ImportUpdate' => 'Import / Mise à jour',
                );
                return $response;
        }
}
