<?php

namespace Smackcoders\TOOLSENGINE;

if (! defined('ABSPATH'))
        exit; // Exit if accessed directly


class LangGE
{
        private static $german_instance = null, $media_instance;

        public static function getInstance()
        {
                if (LangGE::$german_instance == null) {
                        LangGE::$german_instance = new LangGE;
                        return LangGE::$german_instance;
                }
                return LangGE::$german_instance;
        }

        public static function contents()
        {
                $response = array(
                        'ImportUpdate' => 'Importieren / Aktualisieren',

                );
                return $response;
        }
}
