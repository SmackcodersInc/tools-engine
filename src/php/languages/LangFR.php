<?php

namespace Smackcoders\TOOLSENGINE;

if (! defined('ABSPATH')) {
    exit; // Exit if accessed directly
}

class LangFR
{
    private static $france_instance = null;

    public static function getInstance()
    {
        if (LangFR::$france_instance === null) {
            LangFR::$france_instance = new LangFR();
        }
        return LangFR::$france_instance;
    }

    public static function contents()
    {
        return [
            'Title'            => 'Titre',
            'EnterTitleHere'   => 'Entrez le titre ici',
            'AddField'         => 'Ajouter un champ',
            'FieldLabel'       => 'Étiquette de champ',
            'FieldName'        => 'Nom du champ',
            'FieldType'        => 'Type de champ',
            'Label'            => 'Étiquette',
            'Name'             => 'Nom',
            'Instructions'     => 'Instructions',
            'Condition'        => 'Condition',
            'EnableCondition'  => 'Activer la condition',
            'Settings'         => 'Paramètres',
            'Save'             => 'Enregistrer',
            'PostType'         => 'Type de publication',
            'IsEqualTo'        => 'est égal à',
            'Post'             => 'Article',
            'AddRuleGroup'     => 'Ajouter un groupe de règles', // ✅ Confirmed present
            'NoLabel'          => '(aucune étiquette)',
            'NoName'           => '(aucun nom)',
            'Actions'          => 'Actions',
            'Or'               => 'ou',
            'And'              => 'ET',
            'Select'           => 'Sélectionner',
            'EnterValue'       => 'Entrez la valeur'
        ];
    }
}
