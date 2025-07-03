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

                        /*** Field Group type related */

                        'Title'            => 'Titel',
                        'EnterTitleHere'   => 'Titel hier eingeben',
                        'AddField'         => 'Feld hinzufügen',
                        'FieldLabel'       => 'Feldbezeichnung',
                        'FieldName'        => 'Feldname',
                        'FieldType'        => 'Feldtyp',
                        'Label'            => 'Bezeichnung',
                        'Name'             => 'Name',
                        'Instructions'     => 'Anweisungen',
                        'Condition'        => 'Bedingung',
                        'EnableCondition'  => 'Bedingung aktivieren',
                        'Settings'         => 'Einstellungen',
                        'Save'             => 'Speichern',
                        'PostType'         => 'Beitragstyp',
                        'IsEqualTo'        => 'ist gleich',
                        'Post'             => 'Beitrag',
                        'AddRuleGroup'     => 'Regelgruppe hinzufügen',
                        'NoLabel'          => '(keine Bezeichnung)',
                        'NoName'           => '(kein Name)',
                        'Actions'          => 'Aktionen',
                        'Or'               => 'oder',
                        'And'              => 'und',
                        'Select'           => 'Auswählen',
                        'EnterValue'       => 'Wert eingeben',
                        'GroupField'        => 'Gruppenfeld',
                        'RepeaterField'     => 'Wiederholfeld',
                        'Level'             => 'Ebene',
                        'AddGroupField'     => 'Gruppenfeld hinzufügen',
                        'DeleteGroupField'  => 'Gruppenfeld löschen',
                        'AddSubField'       => 'Unterfeld hinzufügen',
                        'Field'             => 'Feld',
                        'DeleteField'       => 'Feld löschen',
                        'Layout'            => 'Layout',
                        'AddLayout'         => 'Layout hinzufügen',
                        'DeleteLayout'      => 'Layout löschen',

                        /*** Custom Post type related */

                        // Post Type Configuration
                        'PluralLabel'                  => 'Pluralbezeichnung',
                        'SingularLabel'                => 'Singularbezeichnung',
                        'PostTypeKey'                  => 'Beitragstyp-Schlüssel',
                        'Taxonomies'                   => 'Taxonomien',
                        'Public'                       => 'Öffentlich',
                        'VisibleFrontendAdmin'        => 'Sichtbar auf der Website und im Admin-Dashboard',
                        'Hierarchical'                => 'Hierarchisch',
                        'HierarchicalDescription'     => 'Hierarchische Typen können untergeordnete Elemente haben (wie Seiten).',
                        'AdvancedConfiguration'       => 'Erweiterte Konfiguration',

                        // General
                        'General'                     => 'Allgemein',
                        'TitlePlaceholder'            => 'Titel hier eingeben',
                        'Author'                      => 'Autor',
                        'Comments'                    => 'Kommentare',
                        'Trackbacks'                  => 'Trackbacks',
                        'Editor'                      => 'Editor',
                        'Excerpt'                     => 'Auszug',
                        'PageAttributes'              => 'Seitenattribute',
                        'FeaturedImage'               => 'Beitragsbild',
                        'CustomFields'                => 'Benutzerdefinierte Felder',
                        'PostFormats'                 => 'Beitragsformate',

                        // Labels
                        'Labels'                      => 'Bezeichnungen',
                        'MenuName'                    => 'Menüname',
                        'AllItems'                    => 'Alle Elemente',
                        'EditItem'                    => 'Element bearbeiten',
                        'ViewItem'                    => 'Element anzeigen',
                        'ViewItems'                   => 'Elemente anzeigen',
                        'AddNewItem'                  => 'Neues Element hinzufügen',
                        'AddNew'                      => 'Neu hinzufügen',
                        'NewItem'                     => 'Neues Element',
                        'ParentItemPrefix'            => 'Übergeordnetes Element:',
                        'SearchItems'                 => 'Elemente durchsuchen',
                        'NoItemsFound'                => 'Keine Elemente gefunden',
                        'NoItemsFoundInTrash'         => 'Keine Elemente im Papierkorb gefunden',
                        'ArchivesNavMenu'             => 'Archiv',
                        'AttributesMetaBox'           => 'Attribut-Metabox',
                        'FeaturedImageMetaBox'        => 'Beitragsbild-Metabox',
                        'SetFeaturedImage'            => 'Beitragsbild festlegen',
                        'RemoveFeaturedImage'         => 'Beitragsbild entfernen',
                        'UseFeaturedImage'            => 'Als Beitragsbild verwenden',
                        'InsertIntoMediaButton'       => 'In Element einfügen',
                        'UploadToThisItem'            => 'Zu diesem Element hochladen',
                        'FilterItemsList'             => 'Elementliste filtern',
                        'FilterItemsByDate'           => 'Elemente nach Datum filtern',
                        'ItemsListNavigation'         => 'Elementlisten-Navigation',
                        'ItemsList'                   => 'Elementliste',
                        'ItemPublished'               => 'Element veröffentlicht',
                        'ItemPublishedPrivately'      => 'Element privat veröffentlicht',
                        'ItemRevertedToDraft'         => 'Element zurück zum Entwurf',
                        'ItemScheduled'               => 'Element geplant',
                        'ItemUpload'                  => 'Element hochgeladen',
                        'ItemLink'                    => 'Element-Link',
                        'ItemLinkDescription'         => 'Linkbeschreibung für dieses Element',

                        // UI Toggles
                        'Description'                 => 'Beschreibung',
                        'Active'                      => 'Aktiv',
                        'Visibility'                  => 'Sichtbarkeit',
                        'ShowInUI'                    => 'In Benutzeroberfläche anzeigen',
                        'ShowInAdminMenu'             => 'Im Admin-Menü anzeigen',
                        'AdminMenuParent'             => 'Übergeordnetes Admin-Menü',
                        'MenuPosition'                => 'Menüposition',
                        'MenuIcon'                    => 'Menüsymbol',
                        'CustomMetaBoxCallback'       => 'Benutzerdefinierter Metabox-Callback',
                        'ShowInAdminBar'              => 'In Admin-Leiste anzeigen',
                        'AppearanceMenusSupport'      => 'Menüunterstützung im Erscheinungsbild (Design > Menüs)',
                        'ExcludeFromSearch'           => 'Von der Suche ausschließen',

                        // URLs
                        'URLs'                        => 'URLs',
                        'PermalinkRewrite'            => 'Permalink-Umschreibung',
                        'FrontURLPrefix'              => 'Front-URL-Präfix',
                        'FeedURL'                     => 'Feed-URL',
                        'Pagination'                  => 'Seitennummerierung',
                        'Archive'                     => 'Archiv',
                        'PubliclyQueryable'           => 'Öffentlich abfragbar',
                        'QueryVariableSupport'        => 'Unterstützung für Abfragevariablen',

                        // Permissions
                        'Permissions'                 => 'Berechtigungen',
                        'RenameCapabilities'          => 'Fähigkeiten umbenennen',
                        'CanExport'                   => 'Kann exportieren',
                        'DeleteWithUser'              => 'Mit Benutzer löschen',

                        /*** Custom Taxonomy related */

                        'TaxonomyKey'                   => 'Taxonomie-Schlüssel',
                        'TaxonomyKeyNote'               => 'Nur Kleinbuchstaben, Unterstriche oder Bindestriche. Maximal 32 Zeichen.',
                        'PostTypes'                     => 'Beitragstypen',
                        'PostTypesNote'                 => 'Beitragstypen, die mit dieser Taxonomie verknüpft werden können.',
                        'TaxPublicNote'                 => 'Macht die Taxonomie auf der Website und im Admin-Bereich sichtbar.',
                        'TaxHierarchicalNote'          => 'Hierarchische Taxonomien können untergeordnete Begriffe enthalten (z. B. Kategorien).',
                        'TaxAdvancedConfigurationNote' => 'Ich weiß, was ich tue. Zeige alle Optionen an.',

                        'SortTerms'                    => 'Begriffe sortieren',
                        'SortTermsNote'                => 'Sollen Begriffe nach der Reihenfolge von `wp_set_object_terms()` sortiert werden?',
                        'DefaultTerm'                  => 'Standardbegriff',
                        'DefaultTermNote'              => 'Ein permanenter Begriff, der nicht gelöscht werden kann. Wird nicht vorausgewählt.',
                        'TaxDescriptionNote'           => 'Gib eine Beschreibung für die Taxonomie ein.',
                        'TaxActiveNote'                => 'Aktive Taxonomien sind in WordPress registriert und nutzbar.',

                        // Labels
                        'MenuLabel'                    => 'Menübezeichnung',
                        'UpdateItem'                   => 'Element aktualisieren',
                        'NewItemName'                  => 'Name des neuen Elements',
                        'PopularItems'                 => 'Beliebte Elemente',
                        'SeparateItemsWithCommas'      => 'Elemente mit Kommas trennen',
                        'AddOrRemoveItems'             => 'Elemente hinzufügen oder entfernen',
                        'ChooseFromMostUsed'           => 'Aus den meistgenutzten auswählen',
                        'MostUsed'                     => 'Meistverwendet',
                        'NoTerms'                      => 'Keine Begriffe',
                        'NameFieldDescription'         => 'Details für das Feld „Name“ im Tag-Bildschirm.',
                        'SlugFieldDescription'         => 'Details für das Feld „Slug“ im Tag-Bildschirm.',
                        'DescriptionFieldDescription'  => 'Details für das Feld „Beschreibung“ im Tag-Bildschirm.',
                        'BackToItems'                  => 'Zurück zu den Elementen',
                        'ItemLinkDescriptionTax'       => 'Beschreibung des Taxonomie-Links im Editor',

                        // Visibility
                        'TaxShowInUIDesc'                => 'Ermöglicht die Verwaltung von Begriffen im Admin-Bereich.',
                        'TaxShowInAdminMenuDesc'        => 'Zeigt die Taxonomie in der Admin-Seitenleiste an.',
                        'MetaBox'                       => 'Metabox',
                        'TagsMetaBox'                   => 'Tags-Metabox',
                        'AppearanceMenusSupportDesc'    => 'Ermöglicht die Verwendung von Begriffen in Design > Menüs.',
                        'TagCloud'                      => 'Tag-Cloud',
                        'TagCloudDesc'                  => 'Zeigt die Taxonomie im Tag-Cloud-Widget an.',
                        'QuickEdit'                     => 'Schnellbearbeitung',
                        'QuickEditDesc'                 => 'Bearbeitung der Taxonomie in der Schnell-/Massenbearbeitung aktivieren.',
                        'ShowAdminColumn'               => 'Admin-Spalte anzeigen',
                        'ShowAdminColumnDesc'           => 'Fügt in der Beitragsliste eine Spalte für die Taxonomie hinzu.',

                        // URLs
                        'PermalinkRewriteDesc'          => 'Wähle den Permalink-Typ für diese Taxonomie, z. B. {slug}.',
                        'FrontURLPrefixDesc'            => 'Präfix für die URL mit `WP_Rewrite::$front` verwenden.',
                        'TaxHierarchicalURLDesc'        => 'Übergeordnete und untergeordnete Begriffe in der URL anzeigen.',
                        'PubliclyQueryableDesc'         => 'URL-Zugriff für Begriffe aktivieren.',
                        'QueryVariableSupportDesc'      => 'Zugriff auf Begriffe über Query-Strings erlauben, z. B. {query_var}={term_slug}.',

                        // Permissions
                        'ManageTermsCapability'         => 'Fähigkeit zum Verwalten von Begriffen',
                        'ManageTermsCapabilityDesc'     => 'Erforderliche Berechtigung zum Verwalten von Begriffen, z. B. manage_categories',
                        'EditTermsCapability'           => 'Fähigkeit zum Bearbeiten von Begriffen',
                        'EditTermsCapabilityDesc'       => 'Erforderliche Berechtigung zum Bearbeiten von Begriffen, z. B. manage_categories',
                        'DeleteTermsCapability'         => 'Fähigkeit zum Löschen von Begriffen',
                        'DeleteTermsCapabilityDesc'     => 'Erforderliche Berechtigung zum Löschen von Begriffen, z. B. manage_categories',
                        'AssignTermsCapability'         => 'Fähigkeit zum Zuweisen von Begriffen',
                        'AssignTermsCapabilityDesc'     => 'Erforderliche Berechtigung zum Zuweisen von Begriffen, z. B. edit_posts',

                        /*** Import/Export */
                        'IMPORT'                        => 'IMPORTIEREN',
                        'EXPORT'                        => 'EXPORTIEREN',
                        'ImportFieldGroups'            => 'Feldgruppen importieren',
                        'ChooseFile'                   => 'Datei auswählen',
                        'NoFileChosen'                 => 'Keine Datei ausgewählt',
                        'Import'                       => 'Importieren',
                        'Export'                       => 'Exportieren',
                        'SelectFieldGroupsToExport'   => 'Feldgruppen für den Export auswählen',
                );

                return $response;
        }
}
