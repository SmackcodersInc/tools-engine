<?php

namespace Smackcoders\TOOLSENGINE;

use Exception;

// If this file is called directly, abort.
if (! defined('ABSPATH')) {
    die;
}

// Include necessary classes dynamically
$folders = [
    'src/php/modules/fields/basicFields',
    'src/php/modules/fields/advancedFields',
    'src/php/modules/fields/layoutFields',
    'src/php/modules/fields/optionsFields',
    'src/php/modules/fields/relationshipFields'
];

foreach ($folders as $folder) {
    foreach (glob(TOOLS_ENGINE_PATH . $folder . '/*.php') as $file) {
        require_once $file;
    }
}

class FieldRendererFactory
{

    protected static $instance = null;
    public static function getInstance()
    {
        if (null == self::$instance) {
            self::$instance = new self;
        }
        return self::$instance;
    }

    // Mapping of field types to their respective renderer class names (fully qualified class names)
    protected static $map = [
        //basicFields
        'textfield'      => 'SmackFieldText',
        'email'          => 'SmackFieldEmail',
        'textarea'       => 'SmackFieldTextarea',
        'wysiwyg'        =>  'SmackFieldSiwyg',
        'number'        =>  'SmackFieldNumber',
        'image'           =>  'SmackFieldImage',
        'gallery'        =>  'SmackFieldGallery',


        //advancedFields
        'color'          => 'SmackFieldColor',
        'date'           => 'SmackFieldDate',
        'file'           => 'SmackFieldFile',
        'oEmbed'         => 'SmackFieldEmbed',
        'colorpicker'    => 'SmackFieldColor',
        'datetimepicker' => 'SmackFieldDateTime',
        'range'          => 'SmackFieldRange',
        'password'       => 'SmackFieldPassword',

        //layoutFields
        'clone'          => 'SmackFieldClone',
        'group'          => 'SmackFieldGroup',
        'message'        => 'SmackFieldMessage',
        'repeater'       => 'SmackFieldRepeater',
        'flexible_content'       => 'SmackFieldFlexible',


        //optionsFields
        'select'          => 'SmackFieldSelect',
        'checkbox'       => 'SmackFieldCheckbox',
        'buttongroup'   => 'SmackFieldButtonGroup',
        'truefalse'          => 'SmackFieldTrueFalse',
        'googlemap'          => 'SmackFieldGoogleMap',
        'radiobutton'          => 'SmackFieldRadioButton',


        //relationshipFields
        'link'           => 'SmackFieldLink',
        'pagelink'      => 'SmackFieldPageLink',
        'postobject'           => 'SmackFieldPostObject',
        'url'           => 'SmackFieldUrl',
        'relationship'           => 'SmackFieldRelationship',
        'taxonomy'           => 'SmackFieldTaxonomy',
        'user'           => 'SmackFieldUser',
    ];

    /**
     * Returns the correct renderer instance based on the field type.
     *
     * @param string $type - The type of the field (e.g., textfield, email)
     * @throws Exception if renderer class is not found
     */
    public static function getRenderer(string $type)
    {
        try {

            if (!isset(self::$map[$type])) {
                throw new Exception("Renderer not mapped for field type: $type");
            }

            $rendererClassName = self::$map[$type];
            $namespaceClass = 'Smackcoders\TOOLSENGINE\\' . $rendererClassName;

            // Check and instantiate
            if (!class_exists($namespaceClass)) {
                throw new Exception("Renderer class $namespaceClass not found.");
            }

            if (!method_exists($namespaceClass, 'getInstance')) {
                throw new Exception("Method getInstance() not found in class $namespaceClass.");
            }

            $instance = $namespaceClass::getInstance();
            if (!$instance instanceof FieldRendererInterface) {
                throw new Exception("$rendererClassName does not implement FieldRendererInterface.");
            }

            return $instance;
        } catch (\Throwable $e) {
            error_log('Error in getRenderer: ' . $e->getMessage(), 3, '/var/www/html/antony.log');
            return null;
        }
    }
}
