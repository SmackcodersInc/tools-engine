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

                        /*** Field Group type related */

                        'Title'            => 'Titel',
                        'EnterTitleHere'   => 'Voer hier de titel in',
                        'AddField'         => 'Veld toevoegen',
                        'FieldLabel'       => 'Veldlabel',
                        'FieldName'        => 'Veldnaam',
                        'FieldType'        => 'Veldtype',
                        'Label'            => 'Label',
                        'Name'             => 'Naam',
                        'Instructions'     => 'Instructies',
                        'Condition'        => 'Voorwaarde',
                        'EnableCondition'  => 'Voorwaarde inschakelen',
                        'Settings'         => 'Instellingen',
                        'Save'             => 'Opslaan',
                        'PostType'         => 'Berichttype',
                        'IsEqualTo'        => 'is gelijk aan',
                        'Post'             => 'Bericht',
                        'AddRuleGroup'     => 'Regelgroep toevoegen',
                        'NoLabel'          => '(geen label)',
                        'NoName'           => '(geen naam)',
                        'Actions'          => 'Acties',
                        'Or'               => 'of',
                        'And'              => 'en',
                        'Select'           => 'Selecteren',
                        'EnterValue'       => 'Waarde invoeren',
                        'GroupField'        => 'Groepsveld',
                        'RepeaterField'     => 'Herhalingsveld',
                        'Level'             => 'Niveau',
                        'AddGroupField'     => 'Groepsveld toevoegen',
                        'DeleteGroupField'  => 'Groepsveld verwijderen',
                        'AddSubField'       => 'Subveld toevoegen',
                        'Field'             => 'Veld',
                        'DeleteField'       => 'Veld verwijderen',
                        'Layout'            => 'Lay-out',
                        'AddLayout'         => 'Lay-out toevoegen',
                        'DeleteLayout'      => 'Lay-out verwijderen',

                        /*** Custom Post type related */

                        // Post Type Configuration
                        'PluralLabel'                  => 'Meervoud label',
                        'SingularLabel'                => 'Enkelvoud label',
                        'PostTypeKey'                  => 'Sleutel berichttype',
                        'Taxonomies'                   => 'Taxonomieën',
                        'Public'                       => 'Publiek',
                        'VisibleFrontendAdmin'        => 'Zichtbaar op de site en in het beheerderspaneel',
                        'Hierarchical'                => 'Hiërarchisch',
                        'HierarchicalDescription'     => 'Hiërarchische types kunnen kinderen hebben (zoals pagina’s).',
                        'AdvancedConfiguration'       => 'Geavanceerde configuratie',

                        // General
                        'General'                     => 'Algemeen',
                        'TitlePlaceholder'            => 'Voer hier de titel in',
                        'Author'                      => 'Auteur',
                        'Comments'                    => 'Reacties',
                        'Trackbacks'                  => 'Trackbacks',
                        'Editor'                      => 'Editor',
                        'Excerpt'                     => 'Uittreksel',
                        'PageAttributes'              => 'Pagina-attributen',
                        'FeaturedImage'               => 'Uitgelichte afbeelding',
                        'CustomFields'                => 'Aangepaste velden',
                        'PostFormats'                 => 'Berichtformaten',

                        // Labels
                        'Labels'                      => 'Labels',
                        'MenuName'                    => 'Menu naam',
                        'AllItems'                    => 'Alle items',
                        'EditItem'                    => 'Item bewerken',
                        'ViewItem'                    => 'Item bekijken',
                        'ViewItems'                   => 'Items bekijken',
                        'AddNewItem'                  => 'Nieuw item toevoegen',
                        'AddNew'                      => 'Nieuw toevoegen',
                        'NewItem'                     => 'Nieuw item',
                        'ParentItemPrefix'            => 'Ouder-item:',
                        'SearchItems'                 => 'Items zoeken',
                        'NoItemsFound'                => 'Geen items gevonden',
                        'NoItemsFoundInTrash'         => 'Geen items in prullenbak gevonden',
                        'ArchivesNavMenu'             => 'Archieven',
                        'AttributesMetaBox'           => 'Attributen meta box',
                        'FeaturedImageMetaBox'        => 'Uitgelichte afbeelding meta box',
                        'SetFeaturedImage'            => 'Stel uitgelichte afbeelding in',
                        'RemoveFeaturedImage'         => 'Verwijder uitgelichte afbeelding',
                        'UseFeaturedImage'            => 'Gebruik als uitgelichte afbeelding',
                        'InsertIntoMediaButton'       => 'Invoegen in item',
                        'UploadToThisItem'            => 'Uploaden naar dit item',
                        'FilterItemsList'             => 'Filter itemlijst',
                        'FilterItemsByDate'           => 'Filter items op datum',
                        'ItemsListNavigation'         => 'Navigatie itemlijst',
                        'ItemsList'                   => 'Itemlijst',
                        'ItemPublished'               => 'Item gepubliceerd',
                        'ItemPublishedPrivately'      => 'Item privé gepubliceerd',
                        'ItemRevertedToDraft'         => 'Item teruggezet naar concept',
                        'ItemScheduled'               => 'Item ingepland',
                        'ItemUpload'                  => 'Item uploaden',
                        'ItemLink'                    => 'Item-link',
                        'ItemLinkDescription'         => 'Linkbeschrijving voor dit item',

                        // UI Toggles
                        'Description'                 => 'Beschrijving',
                        'Active'                      => 'Actief',
                        'Visibility'                  => 'Zichtbaarheid',
                        'ShowInUI'                    => 'Toon in UI',
                        'ShowInAdminMenu'             => 'Toon in Admin-menu',
                        'AdminMenuParent'             => 'Ouder Admin-menu',
                        'MenuPosition'                => 'Menupositie',
                        'MenuIcon'                    => 'Menu-icoon',
                        'CustomMetaBoxCallback'       => 'Aangepaste meta box callback',
                        'ShowInAdminBar'              => 'Toon in Admin-balk',
                        'AppearanceMenusSupport'      => 'Menu-ondersteuning (Weergave > Menu’s)',
                        'ExcludeFromSearch'           => 'Uitsluiten van zoeken',

                        // URLs
                        'URLs'                        => 'URL’s',
                        'PermalinkRewrite'            => 'Permalink herschrijven',
                        'FrontURLPrefix'              => 'Voorvoegsel front-URL',
                        'FeedURL'                     => 'Feed-URL',
                        'Pagination'                  => 'Paginering',
                        'Archive'                     => 'Archief',
                        'PubliclyQueryable'           => 'Publiek opvraagbaar',
                        'QueryVariableSupport'        => 'Ondersteuning queryvariabele',

                        // Permissions
                        'Permissions'                 => 'Rechten',
                        'RenameCapabilities'          => 'Machtigingen hernoemen',
                        'CanExport'                   => 'Kan exporteren',
                        'DeleteWithUser'              => 'Verwijderen met gebruiker',

                        /*** Custom Taxonomy related */

                        'TaxonomyKey'                   => 'Taxonomie-sleutel',
                        'TaxonomyKeyNote'               => 'Gebruik alleen kleine letters, underscores of koppeltekens. Max. 32 tekens.',
                        'PostTypes'                     => 'Berichttypes',
                        'PostTypesNote'                 => 'Berichttypes te koppelen aan deze taxonomie.',
                        'TaxPublicNote'                 => 'Zichtbaar maken op de site en in de beheerdersinterface.',
                        'TaxHierarchicalNote'          => 'Hiërarchische taxonomieën kunnen kindtermen bevatten (zoals categorieën).',
                        'TaxAdvancedConfigurationNote' => 'Ik weet wat ik doe. Toon alle opties.',

                        'SortTerms'                    => 'Termen sorteren',
                        'SortTermsNote'                => 'Termen sorteren op volgorde volgens `wp_set_object_terms()`?',
                        'DefaultTerm'                  => 'Standaardterm',
                        'DefaultTermNote'              => 'Een term die niet verwijderd kan worden. Wordt niet vooraf geselecteerd.',
                        'TaxDescriptionNote'           => 'Geef een omschrijving voor de taxonomie.',
                        'TaxActiveNote'                => 'Actieve taxonomieën zijn geregistreerd in WordPress.',

                        // Labels
                        'MenuLabel'                    => 'Menulabel',
                        'UpdateItem'                   => 'Item bijwerken',
                        'NewItemName'                  => 'Naam nieuw item',
                        'PopularItems'                 => 'Populaire items',
                        'SeparateItemsWithCommas'      => 'Scheiden met komma’s',
                        'AddOrRemoveItems'             => 'Items toevoegen of verwijderen',
                        'ChooseFromMostUsed'           => 'Kies uit meest gebruikt',
                        'MostUsed'                     => 'Meest gebruikt',
                        'NoTerms'                      => 'Geen termen',
                        'NameFieldDescription'         => 'Details van veld Naam op Tags scherm.',
                        'SlugFieldDescription'         => 'Details van veld Slug op Tags scherm.',
                        'DescriptionFieldDescription'  => 'Details van veld Omschrijving op Tags scherm.',
                        'BackToItems'                  => 'Terug naar items',
                        'ItemLinkDescriptionTax'       => 'Beschrijving van taxonomielink in editor',

                        // Visibility
                        'TaxShowInUIDesc'                => 'Termen kunnen beheerd worden vanuit het beheerdersgedeelte.',
                        'TaxShowInAdminMenuDesc'        => 'Toont taxonomie in de admin-zijbalk.',
                        'MetaBox'                       => 'Meta box',
                        'TagsMetaBox'                   => 'Tags meta box',
                        'AppearanceMenusSupportDesc'    => 'Activeert termen voor gebruik in Weergave > Menu’s.',
                        'TagCloud'                      => 'Tagcloud',
                        'TagCloudDesc'                  => 'Toont taxonomie in de tagcloud-widget.',
                        'QuickEdit'                     => 'Snel bewerken',
                        'QuickEditDesc'                 => 'Maakt snelle/bulk bewerking van taxonomie mogelijk.',
                        'ShowAdminColumn'               => 'Admin-kolom tonen',
                        'ShowAdminColumnDesc'           => 'Voegt een kolom toe voor deze taxonomie op post-lijst.',

                        // URLs
                        'PermalinkRewriteDesc'          => 'Kies permalink-type voor deze taxonomie, bijv. {slug}.',
                        'FrontURLPrefixDesc'            => 'Voeg `WP_Rewrite::$front` voorvoegsel toe aan URL-structuur.',
                        'TaxHierarchicalURLDesc'        => 'Toon ouder-kind termen in URL.',
                        'PubliclyQueryableDesc'         => 'Maak URL-toegang voor termen beschikbaar.',
                        'QueryVariableSupportDesc'      => 'Laat toegang via querystring toe, bijv. {query_var}={term_slug}.',

                        // Permissions
                        'ManageTermsCapability'         => 'Recht om termen te beheren',
                        'ManageTermsCapabilityDesc'     => 'Vereiste machtiging voor beheren van termen, bijv. manage_categories',
                        'EditTermsCapability'           => 'Recht om termen te bewerken',
                        'EditTermsCapabilityDesc'       => 'Vereiste machtiging voor bewerken, bijv. manage_categories',
                        'DeleteTermsCapability'         => 'Recht om termen te verwijderen',
                        'DeleteTermsCapabilityDesc'     => 'Vereiste machtiging voor verwijderen, bijv. manage_categories',
                        'AssignTermsCapability'         => 'Recht om termen toe te wijzen',
                        'AssignTermsCapabilityDesc'     => 'Vereiste machtiging voor toewijzing, bijv. edit_posts',

                        /*** Import/Export */
                        'IMPORT'                        => 'IMPORTEREN',
                        'EXPORT'                        => 'EXPORTEREN',
                        'ImportFieldGroups'            => 'Importeer veldgroepen',
                        'ChooseFile'                   => 'Kies bestand',
                        'NoFileChosen'                 => 'Geen bestand gekozen',
                        'Import'                       => 'Importeren',
                        'Export'                       => 'Exporteren',
                        'SelectFieldGroupsToExport'   => 'Selecteer veldgroepen om te exporteren',
                );

                return $response;
        }
}
