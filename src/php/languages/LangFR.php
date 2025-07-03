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
                        /*** Field Group type related */
                        'Title'            => 'Titre',
                        'EnterTitleHere'   => 'Saisissez le titre ici',
                        'AddField'         => 'Ajouter un champ',
                        'FieldLabel'       => 'Libellé du champ',
                        'FieldName'        => 'Nom du champ',
                        'FieldType'        => 'Type de champ',
                        'Label'            => 'Libellé',
                        'Name'             => 'Nom',
                        'Instructions'     => 'Instructions',
                        'Condition'        => 'Condition',
                        'EnableCondition'  => 'Activer la condition',
                        'Settings'         => 'Paramètres',
                        'Save'             => 'Enregistrer',
                        'PostType'         => 'Type de publication',
                        'IsEqualTo'        => 'est égal à',
                        'Post'             => 'Publication',
                        'AddRuleGroup'     => 'Ajouter un groupe de règles',
                        'NoLabel'          => '(aucun libellé)',
                        'NoName'           => '(aucun nom)',
                        'Actions'          => 'Actions',
                        'Or'               => 'ou',
                        'And'              => 'et',
                        'Select'           => 'Sélectionner',
                        'EnterValue'       => 'Saisir une valeur',
                        'GroupField'        => 'Champ de groupe',
                        'RepeaterField'     => 'Champ répétitif',
                        'Level'             => 'Niveau',
                        'AddGroupField'     => 'Ajouter un champ de groupe',
                        'DeleteGroupField'  => 'Supprimer le champ de groupe',
                        'AddSubField'       => 'Ajouter un sous-champ',
                        'Field'             => 'Champ',
                        'DeleteField'       => 'Supprimer le champ',
                        'Layout'            => 'Disposition',
                        'AddLayout'         => 'Ajouter une disposition',
                        'DeleteLayout'      => 'Supprimer la disposition',

                        /*** Custom Post type related */

                        // Post Type Configuration
                        'PluralLabel'                  => 'Libellé pluriel',
                        'SingularLabel'                => 'Libellé singulier',
                        'PostTypeKey'                  => 'Clé du type de publication',
                        'Taxonomies'                   => 'Taxonomies',
                        'Public'                       => 'Public',
                        'VisibleFrontendAdmin'        => 'Visible sur le site et dans l’administration',
                        'Hierarchical'                => 'Hiérarchique',
                        'HierarchicalDescription'      => 'Les types hiérarchiques peuvent avoir des enfants (comme les pages).',
                        'AdvancedConfiguration'        => 'Configuration avancée',

                        // General
                        'General'                      => 'Général',
                        'TitlePlaceholder'             => 'Saisissez le titre ici',
                        'Author'                       => 'Auteur',
                        'Comments'                     => 'Commentaires',
                        'Trackbacks'                   => 'Rétroliens',
                        'Editor'                       => 'Éditeur',
                        'Excerpt'                      => 'Extrait',
                        'PageAttributes'              => 'Attributs de la page',
                        'FeaturedImage'               => 'Image mise en avant',
                        'CustomFields'                => 'Champs personnalisés',
                        'PostFormats'                 => 'Formats de publication',

                        // Labels
                        'Labels'                      => 'Libellés',
                        'MenuName'                    => 'Nom du menu',
                        'AllItems'                    => 'Tous les éléments',
                        'EditItem'                    => 'Modifier l’élément',
                        'ViewItem'                    => 'Voir l’élément',
                        'ViewItems'                   => 'Voir les éléments',
                        'AddNewItem'                  => 'Ajouter un nouvel élément',
                        'AddNew'                      => 'Ajouter',
                        'NewItem'                     => 'Nouvel élément',
                        'ParentItemPrefix'            => 'Élément parent :',
                        'SearchItems'                 => 'Rechercher des éléments',
                        'NoItemsFound'                => 'Aucun élément trouvé',
                        'NoItemsFoundInTrash'         => 'Aucun élément trouvé dans la corbeille',
                        'ArchivesNavMenu'             => 'Archives',
                        'AttributesMetaBox'           => 'Boîte des attributs',
                        'FeaturedImageMetaBox'        => 'Boîte de l’image à la une',
                        'SetFeaturedImage'            => 'Définir l’image à la une',
                        'RemoveFeaturedImage'         => 'Supprimer l’image à la une',
                        'UseFeaturedImage'            => 'Utiliser comme image à la une',
                        'InsertIntoMediaButton'       => 'Insérer dans l’élément',
                        'UploadToThisItem'            => 'Téléverser vers cet élément',
                        'FilterItemsList'             => 'Filtrer la liste des éléments',
                        'FilterItemsByDate'           => 'Filtrer par date',
                        'ItemsListNavigation'         => 'Navigation dans la liste des éléments',
                        'ItemsList'                   => 'Liste des éléments',
                        'ItemPublished'               => 'Élément publié',
                        'ItemPublishedPrivately'      => 'Élément publié en privé',
                        'ItemRevertedToDraft'         => 'Élément repassé en brouillon',
                        'ItemScheduled'               => 'Élément planifié',
                        'ItemUpload'                  => 'Téléversement de l’élément',
                        'ItemLink'                    => 'Lien vers l’élément',
                        'ItemLinkDescription'         => 'Description du lien de l’élément',

                        // UI Toggles
                        'Description'                 => 'Description',
                        'Active'                      => 'Actif',
                        'Visibility'                  => 'Visibilité',
                        'ShowInUI'                    => 'Afficher dans l’interface',
                        'ShowInAdminMenu'             => 'Afficher dans le menu d’administration',
                        'AdminMenuParent'             => 'Parent dans le menu admin',
                        'MenuPosition'                => 'Position dans le menu',
                        'MenuIcon'                    => 'Icône du menu',
                        'CustomMetaBoxCallback'       => 'Fonction de rappel pour la meta box',
                        'ShowInAdminBar'              => 'Afficher dans la barre d’administration',
                        'AppearanceMenusSupport'      => 'Support des menus (Apparence > Menus)',
                        'ExcludeFromSearch'           => 'Exclure de la recherche',

                        // URLs
                        'URLs'                        => 'URLs',
                        'PermalinkRewrite'            => 'Réécriture de permalien',
                        'FrontURLPrefix'              => 'Préfixe d’URL frontal',
                        'FeedURL'                     => 'URL du flux',
                        'Pagination'                  => 'Pagination',
                        'Archive'                     => 'Archive',
                        'PubliclyQueryable'           => 'Accessible publiquement',
                        'QueryVariableSupport'        => 'Support des variables de requête',

                        // Permissions
                        'Permissions'                 => 'Autorisations',
                        'RenameCapabilities'          => 'Renommer les capacités',
                        'CanExport'                   => 'Peut être exporté',
                        'DeleteWithUser'              => 'Supprimer avec l’utilisateur',

                        /*** Custom Taxonomy related */

                        'PluralLabelTax'                 => 'Libellé pluriel',
                        'SingularLabelTax'              => 'Libellé singulier',
                        'TaxonomyKey'                   => 'Clé de la taxonomie',
                        'TaxonomyKeyNote'               => 'Lettres minuscules, tirets bas et tirets uniquement, 32 caractères max.',
                        'PostTypes'                     => 'Types de publication',
                        'PostTypesNote'                 => 'Un ou plusieurs types de publication pouvant être classés avec cette taxonomie.',
                        'TaxPublic'                     => 'Public',
                        'TaxPublicNote'                 => 'Rend la taxonomie visible sur le site et dans l’interface d’administration.',
                        'TaxHierarchical'              => 'Hiérarchique',
                        'TaxHierarchicalNote'          => 'Les taxonomies hiérarchiques peuvent avoir des descendants (comme les catégories).',
                        'TaxAdvancedConfiguration'     => 'Configuration avancée',
                        'TaxAdvancedConfigurationNote' => 'Je sais ce que je fais, afficher toutes les options.',

                        //General
                        'TaxGeneral'                   => 'Général',
                        'SortTerms'                    => 'Trier les termes',
                        'SortTermsNote'                => 'Les termes doivent-ils être triés dans l’ordre fourni à `wp_set_object_terms()` ?',
                        'DefaultTerm'                  => 'Terme par défaut',
                        'DefaultTermNote'              => 'Créer un terme pour la taxonomie qui ne peut pas être supprimé. Il ne sera pas sélectionné par défaut.',
                        'TaxDescription'               => 'Description',
                        'TaxDescriptionNote'           => 'Résumé descriptif de la taxonomie.',
                        'TaxActive'                    => 'Actif',
                        'TaxActiveNote'                => 'Les taxonomies actives sont enregistrées et disponibles dans WordPress.',

                        //Labels
                        'TaxLabels'                    => 'Libellés',
                        'MenuLabel'                    => 'Libellé du menu',
                        'AllItemsTax'                  => 'Tous les éléments',
                        'EditItemTax'                  => 'Modifier l’élément',
                        'ViewItemTax'                  => 'Voir l’élément',
                        'UpdateItem'                   => 'Mettre à jour l’élément',
                        'AddNewItemTax'                => 'Ajouter un nouvel élément',
                        'NewItemName'                  => 'Nom du nouvel élément',
                        'SearchItemsTax'               => 'Rechercher des éléments',
                        'PopularItems'                 => 'Éléments populaires',
                        'SeparateItemsWithCommas'      => 'Séparer les éléments avec des virgules',
                        'AddOrRemoveItems'             => 'Ajouter ou supprimer des éléments',
                        'ChooseFromMostUsed'           => 'Choisir parmi les plus utilisés',
                        'MostUsed'                     => 'Les plus utilisés',
                        'NoTerms'                      => 'Aucun terme',
                        'NameFieldDescription'         => 'Décrit le champ Nom sur l’écran d’édition des étiquettes.',
                        'SlugFieldDescription'         => 'Décrit le champ Slug sur l’écran d’édition des étiquettes.',
                        'DescriptionFieldDescription'  => 'Décrit le champ Description sur l’écran d’édition des étiquettes.',
                        'ItemsListNavigationTax'       => 'Navigation dans la liste des éléments',
                        'ItemsListTax'                 => 'Liste des éléments',
                        'BackToItems'                  => 'Retour aux éléments',
                        'ItemLinkTax'                  => 'Lien vers l’élément',
                        'ItemLinkDescriptionTax'       => 'Description du lien de l’élément utilisé dans l’éditeur de blocs',

                        //Visibility
                        'TaxVisibility'                  => 'Visibilité',
                        'TaxShowInUI'                    => 'Afficher dans l’interface',
                        'TaxShowInUIDesc'                => 'Les éléments peuvent être modifiés et gérés dans le tableau de bord admin.',
                        'TaxShowInAdminMenu'            => 'Afficher dans le menu admin',
                        'TaxShowInAdminMenuDesc'        => 'Navigation de l’éditeur dans la barre latérale du menu admin.',
                        'MetaBox'                       => 'Boîte Meta',
                        'TagsMetaBox'                   => 'Boîte Meta des étiquettes',
                        'AppearanceMenusSupportTax'        => 'Support des menus (Apparence > Menus)',
                        'AppearanceMenusSupportDesc'    => 'Autorise l’ajout des éléments dans le menu via Apparence > Menus. Doit être activé dans les options d’écran.',
                        'TagCloud'                      => 'Nuage de tags',
                        'TagCloudDesc'                  => 'Afficher la taxonomie dans les contrôles du widget Nuage de tags.',
                        'QuickEdit'                     => 'Édition rapide',
                        'QuickEditDesc'                 => 'Afficher la taxonomie dans les panneaux d’édition rapide/en masse.',
                        'ShowAdminColumn'               => 'Afficher la colonne admin',
                        'ShowAdminColumnDesc'           => 'Afficher une colonne pour la taxonomie dans la liste des types de publication.',

                        //URLs
                        'PermalinkRewrite'                => 'Réécriture de permalien',
                        'PermalinkRewriteDesc'            => 'Sélectionnez le type de permalien à utiliser pour cette taxonomie. Exemple : {slug}.',
                        'FrontURLPrefix'                  => 'Préfixe d’URL frontal',
                        'FrontURLPrefixDesc'              => 'Modifie la structure du permalien pour ajouter le préfixe `WP_Rewrite::$front` aux URLs.',
                        'TaxHierarchicalURL'             => 'Hiérarchique',
                        'TaxHierarchicalURLDesc'         => 'Inclure les termes parent/enfant dans les URLs pour les taxonomies hiérarchiques.',
                        'PubliclyQueryable'              => 'Accessible publiquement',
                        'PubliclyQueryableDesc'          => 'Les URLs d’un terme ou de ses éléments peuvent être accessibles via une chaîne de requête.',
                        'QueryVariableSupport'           => 'Support des variables de requête',
                        'QueryVariableSupportDesc'       => 'Les termes peuvent être accédés via des permaliens non esthétiques, par exemple : {query_var}={term_slug}.',

                        //Permissions
                        'TaxPermissions'                    => 'Autorisations',
                        'ManageTermsCapability'            => 'Capacité de gestion des termes',
                        'ManageTermsCapabilityDesc'        => 'Nom de la capacité pour gérer les termes de cette taxonomie. Exemple : manage_categories',

                        'EditTermsCapability'              => 'Capacité d’édition des termes',
                        'EditTermsCapabilityDesc'          => 'Nom de la capacité pour modifier les termes de cette taxonomie. Exemple : manage_categories',

                        'DeleteTermsCapability'            => 'Capacité de suppression des termes',
                        'DeleteTermsCapabilityDesc'        => 'Nom de la capacité pour supprimer les termes de cette taxonomie. Exemple : manage_categories',

                        'AssignTermsCapability'            => 'Capacité d’attribution des termes',
                        'AssignTermsCapabilityDesc'        => 'Nom de la capacité pour attribuer les termes de cette taxonomie. Exemple : edit_posts',


                        /*** Import/Export */
                        'IMPORT'                       => 'IMPORTER',
                        'EXPORT'                       => 'EXPORTER',
                        'ImportFieldGroups'           => 'Importer les groupes de champs',
                        'ChooseFile'                  => 'Choisir un fichier',
                        'NoFileChosen'                => 'Aucun fichier sélectionné',
                        'Import'                      => 'Importer',
                        'Export'                      => 'Exporter',
                        'SelectFieldGroupsToExport'  => 'Sélectionner les groupes de champs à exporter',


                ];
        }
}
