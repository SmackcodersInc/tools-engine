<?php

namespace Smackcoders\TOOLSENGINE;

if (! defined('ABSPATH'))
        exit; // Exit if accessed directly


class LangNL
{
        private static $dutch_instance = null, $media_instance;

        public static function getInstance()
        {
                if (LangNL::$dutch_instance == null) {
                        LangNL::$dutch_instance = new LangNL;
                        return LangNL::$dutch_instance;
                }
                return LangNL::$dutch_instance;
        }

        public static function contents()
        {
                $response = array(
                        'ImportUpdate' => 'Importeren / bijwerken',

                );
                return $response;
        }
}
