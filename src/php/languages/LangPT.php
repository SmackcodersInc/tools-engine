<?php

namespace Smackcoders\TOOLSENGINE;

if (! defined('ABSPATH'))
        exit; // Exit if accessed directly


class LangPT
{
        private static $portuguese_instance = null, $media_instance;

        public static function getInstance()
        {
                if (LangPT::$portuguese_instance == null) {
                        LangPT::$portuguese_instance = new LangPT;
                        return LangPT::$portuguese_instance;
                }
                return LangPT::$portuguese_instance;
        }

        public static function contents()
        {
                $response = array(
                        'ImportUpdate' => 'Importar',

                );
                return $response;
        }
}
