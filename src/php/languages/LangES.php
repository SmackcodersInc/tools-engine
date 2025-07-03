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

                        /*** Field Group type related */

                        'Title'            => 'Título',
                        'EnterTitleHere'   => 'Introduce el título aquí',
                        'AddField'         => 'Agregar campo',
                        'FieldLabel'       => 'Etiqueta del campo',
                        'FieldName'        => 'Nombre del campo',
                        'FieldType'        => 'Tipo de campo',
                        'Label'            => 'Etiqueta',
                        'Name'             => 'Nombre',
                        'Instructions'     => 'Instrucciones',
                        'Condition'        => 'Condición',
                        'EnableCondition'  => 'Habilitar condición',
                        'Settings'         => 'Configuraciones',
                        'Save'             => 'Guardar',
                        'PostType'         => 'Tipo de contenido',
                        'IsEqualTo'        => 'es igual a',
                        'Post'             => 'Publicación',
                        'AddRuleGroup'     => 'Agregar grupo de reglas',
                        'NoLabel'          => '(sin etiqueta)',
                        'NoName'           => '(sin nombre)',
                        'Actions'          => 'Acciones',
                        'Or'               => 'o',
                        'And'              => 'y',
                        'Select'           => 'Seleccionar',
                        'EnterValue'       => 'Introducir valor',
                        'GroupField'        => 'Campo de grupo',
                        'RepeaterField'     => 'Campo repetidor',
                        'Level'             => 'Nivel',
                        'AddGroupField'     => 'Agregar campo de grupo',
                        'DeleteGroupField'  => 'Eliminar campo de grupo',
                        'AddSubField'       => 'Agregar subcampo',
                        'Field'             => 'Campo',
                        'DeleteField'       => 'Eliminar campo',
                        'Layout'            => 'Diseño',
                        'AddLayout'         => 'Agregar diseño',
                        'DeleteLayout'      => 'Eliminar diseño',

                        /*** Custom Post type related */

                        // Post Type Configuration
                        'PluralLabel'                  => 'Etiqueta plural',
                        'SingularLabel'                => 'Etiqueta singular',
                        'PostTypeKey'                  => 'Clave del tipo de contenido',
                        'Taxonomies'                   => 'Taxonomías',
                        'Public'                       => 'Público',
                        'VisibleFrontendAdmin'        => 'Visible en el sitio y en el panel de administración',
                        'Hierarchical'                => 'Jerárquico',
                        'HierarchicalDescription'     => 'Los tipos jerárquicos pueden tener hijos (como las páginas).',
                        'AdvancedConfiguration'       => 'Configuración avanzada',

                        // General
                        'General'                     => 'General',
                        'TitlePlaceholder'            => 'Introduce el título aquí',
                        'Author'                      => 'Autor',
                        'Comments'                    => 'Comentarios',
                        'Trackbacks'                  => 'Trackbacks',
                        'Editor'                      => 'Editor',
                        'Excerpt'                     => 'Extracto',
                        'PageAttributes'              => 'Atributos de página',
                        'FeaturedImage'               => 'Imagen destacada',
                        'CustomFields'                => 'Campos personalizados',
                        'PostFormats'                 => 'Formatos de entrada',

                        // Labels
                        'Labels'                      => 'Etiquetas',
                        'MenuName'                    => 'Nombre del menú',
                        'AllItems'                    => 'Todos los elementos',
                        'EditItem'                    => 'Editar elemento',
                        'ViewItem'                    => 'Ver elemento',
                        'ViewItems'                   => 'Ver elementos',
                        'AddNewItem'                  => 'Añadir nuevo elemento',
                        'AddNew'                      => 'Añadir nuevo',
                        'NewItem'                     => 'Nuevo elemento',
                        'ParentItemPrefix'            => 'Elemento padre:',
                        'SearchItems'                 => 'Buscar elementos',
                        'NoItemsFound'                => 'No se encontraron elementos',
                        'NoItemsFoundInTrash'         => 'No se encontraron elementos en la papelera',
                        'ArchivesNavMenu'             => 'Archivos',
                        'AttributesMetaBox'           => 'Caja de atributos',
                        'FeaturedImageMetaBox'        => 'Caja de imagen destacada',
                        'SetFeaturedImage'            => 'Establecer imagen destacada',
                        'RemoveFeaturedImage'         => 'Eliminar imagen destacada',
                        'UseFeaturedImage'            => 'Usar como imagen destacada',
                        'InsertIntoMediaButton'       => 'Insertar en el elemento',
                        'UploadToThisItem'            => 'Subir a este elemento',
                        'FilterItemsList'             => 'Filtrar lista de elementos',
                        'FilterItemsByDate'           => 'Filtrar elementos por fecha',
                        'ItemsListNavigation'         => 'Navegación de lista de elementos',
                        'ItemsList'                   => 'Lista de elementos',
                        'ItemPublished'               => 'Elemento publicado',
                        'ItemPublishedPrivately'      => 'Elemento publicado de forma privada',
                        'ItemRevertedToDraft'         => 'Elemento vuelto a borrador',
                        'ItemScheduled'               => 'Elemento programado',
                        'ItemUpload'                  => 'Subida de elemento',
                        'ItemLink'                    => 'Enlace del elemento',
                        'ItemLinkDescription'         => 'Descripción del enlace para este elemento',

                        // UI Toggles
                        'Description'                 => 'Descripción',
                        'Active'                      => 'Activo',
                        'Visibility'                  => 'Visibilidad',
                        'ShowInUI'                    => 'Mostrar en la interfaz',
                        'ShowInAdminMenu'             => 'Mostrar en el menú de administración',
                        'AdminMenuParent'             => 'Menú padre de administración',
                        'MenuPosition'                => 'Posición del menú',
                        'MenuIcon'                    => 'Icono del menú',
                        'CustomMetaBoxCallback'       => 'Callback de metabox personalizado',
                        'ShowInAdminBar'              => 'Mostrar en la barra de administración',
                        'AppearanceMenusSupport'      => 'Soporte de menús en Apariencia (Apariencia > Menús)',
                        'ExcludeFromSearch'           => 'Excluir de la búsqueda',

                        // URLs
                        'URLs'                        => 'URLs',
                        'PermalinkRewrite'            => 'Reescritura del enlace permanente',
                        'FrontURLPrefix'              => 'Prefijo de URL frontal',
                        'FeedURL'                     => 'URL del feed',
                        'Pagination'                  => 'Paginación',
                        'Archive'                     => 'Archivo',
                        'PubliclyQueryable'           => 'Consultable públicamente',
                        'QueryVariableSupport'        => 'Soporte de variable de consulta',

                        // Permissions
                        'Permissions'                 => 'Permisos',
                        'RenameCapabilities'          => 'Renombrar capacidades',
                        'CanExport'                   => 'Puede exportar',
                        'DeleteWithUser'              => 'Eliminar con el usuario',

                        /*** Custom Taxonomy related */

                        'TaxonomyKey'                   => 'Clave de taxonomía',
                        'TaxonomyKeyNote'               => 'Usa solo letras minúsculas, guiones bajos o guiones. Máximo 32 caracteres.',
                        'PostTypes'                     => 'Tipos de contenido',
                        'PostTypesNote'                 => 'Tipos de contenido asociados a esta taxonomía.',
                        'TaxPublicNote'                 => 'Hace que la taxonomía sea visible en el sitio y en el área de administración.',
                        'TaxHierarchicalNote'          => 'Las taxonomías jerárquicas pueden tener términos hijos (como las categorías).',
                        'TaxAdvancedConfigurationNote' => 'Sé lo que hago. Mostrar todas las opciones.',

                        'SortTerms'                    => 'Ordenar términos',
                        'SortTermsNote'                => '¿Deben ordenarse los términos según el orden pasado a `wp_set_object_terms()`?',
                        'DefaultTerm'                  => 'Término predeterminado',
                        'DefaultTermNote'              => 'Término permanente que no se puede eliminar. No se seleccionará por defecto.',
                        'TaxDescriptionNote'           => 'Resumen descriptivo de la taxonomía.',
                        'TaxActiveNote'                => 'Las taxonomías activas están registradas y disponibles en WordPress.',

                        // Labels
                        'MenuLabel'                    => 'Etiqueta del menú',
                        'UpdateItem'                   => 'Actualizar elemento',
                        'NewItemName'                  => 'Nombre del nuevo elemento',
                        'PopularItems'                 => 'Elementos populares',
                        'SeparateItemsWithCommas'      => 'Separar elementos con comas',
                        'AddOrRemoveItems'             => 'Agregar o eliminar elementos',
                        'ChooseFromMostUsed'           => 'Elegir entre los más utilizados',
                        'MostUsed'                     => 'Más utilizados',
                        'NoTerms'                      => 'Sin términos',
                        'NameFieldDescription'         => 'Descripción del campo Nombre en la pantalla de etiquetas.',
                        'SlugFieldDescription'         => 'Descripción del campo Slug en la pantalla de etiquetas.',
                        'DescriptionFieldDescription'  => 'Descripción del campo Descripción en la pantalla de etiquetas.',
                        'BackToItems'                  => 'Volver a los elementos',
                        'ItemLinkDescriptionTax'       => 'Descripción del enlace del término mostrado en el editor',

                        // Visibility
                        'TaxShowInUIDesc'                => 'Permite gestionar términos desde el área de administración.',
                        'TaxShowInAdminMenuDesc'        => 'Muestra la taxonomía en la barra lateral de administración.',
                        'MetaBox'                       => 'Caja Meta',
                        'TagsMetaBox'                   => 'Caja de etiquetas',
                        'AppearanceMenusSupportDesc'    => 'Permite agregar términos al menú desde Apariencia > Menús.',
                        'TagCloud'                      => 'Nube de etiquetas',
                        'TagCloudDesc'                  => 'Muestra la taxonomía en el widget de nube de etiquetas.',
                        'QuickEdit'                     => 'Edición rápida',
                        'QuickEditDesc'                 => 'Permite la edición rápida o masiva de la taxonomía.',
                        'ShowAdminColumn'               => 'Mostrar columna en admin',
                        'ShowAdminColumnDesc'           => 'Agrega una columna para la taxonomía en la lista de publicaciones.',

                        // URLs
                        'PermalinkRewriteDesc'          => 'Elige el tipo de enlace permanente para esta taxonomía. p. ej., {slug}.',
                        'FrontURLPrefixDesc'            => 'Agrega el prefijo `WP_Rewrite::$front` a la estructura del enlace.',
                        'TaxHierarchicalURLDesc'        => 'Incluye términos padre e hijo en las URLs.',
                        'PubliclyQueryableDesc'         => 'Permite acceder a las URLs de los términos mediante cadenas de consulta.',
                        'QueryVariableSupportDesc'      => 'Permite acceder a los términos con enlaces no bonitos, p. ej., {query_var}={term_slug}.',

                        // Permissions
                        'ManageTermsCapability'         => 'Capacidad para gestionar términos',
                        'ManageTermsCapabilityDesc'     => 'Nombre de la capacidad usada para gestionar términos. p. ej., manage_categories',
                        'EditTermsCapability'           => 'Capacidad para editar términos',
                        'EditTermsCapabilityDesc'       => 'Nombre de la capacidad usada para editar términos. p. ej., manage_categories',
                        'DeleteTermsCapability'         => 'Capacidad para eliminar términos',
                        'DeleteTermsCapabilityDesc'     => 'Nombre de la capacidad usada para eliminar términos. p. ej., manage_categories',
                        'AssignTermsCapability'         => 'Capacidad para asignar términos',
                        'AssignTermsCapabilityDesc'     => 'Nombre de la capacidad usada para asignar términos. p. ej., edit_posts',

                        /*** Import/Export */
                        'IMPORT'                        => 'IMPORTAR',
                        'EXPORT'                        => 'EXPORTAR',
                        'ImportFieldGroups'            => 'Importar los grupos de campos',
                        'ChooseFile'                   => 'Elegir archivo',
                        'NoFileChosen'                 => 'Ningún archivo elegido',
                        'Import'                       => 'Importar',
                        'Export'                       => 'Exportar',
                        'SelectFieldGroupsToExport'   => 'Selecciona los grupos de campos a exportar',
                );

                return $response;
        }
}
