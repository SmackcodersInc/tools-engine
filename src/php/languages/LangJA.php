<?php

namespace Smackcoders\TOOLSENGINE;

if (! defined('ABSPATH'))
        exit; // Exit if accessed directly


class LangJA
{
        private static $japanese_instance = null, $media_instance;

        public static function getInstance()
        {
                if (LangJA::$japanese_instance == null) {
                        LangJA::$japanese_instance = new LangJA;
                        return LangJA::$japanese_instance;
                }
                return LangJA::$japanese_instance;
        }

        public static function contents()
        {
                $response = array(
                        'ImportUpdate' => 'インポート/更新',

                );
                return $response;
        }
}
