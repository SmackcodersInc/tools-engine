<?php

namespace Smackcoders\TOOLSENGINE;

if (! defined('ABSPATH'))
        exit; // Exit if accessed directly


class LangES
{
        private static $spanish_instance = null, $media_instance;

        public static function getInstance()
        {
                if (LangES::$spanish_instance == null) {
                        LangES::$spanish_instance = new LangES;
                        return LangES::$spanish_instance;
                }
                return LangES::$spanish_instance;
        }
        public static function contents()
        {
                $response = array(
                        'SelectAllImages' => 'Seleccione todas las imágenes en su archivo de importación para evitar fallos en la importación',

                );
                return $response;
        }
}
