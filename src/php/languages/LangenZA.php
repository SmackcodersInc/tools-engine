<?php

namespace Smackcoders\TOOLSENGINE;

if (! defined('ABSPATH'))
        exit; // Exit if accessed directly


class LangEN_ZA
{
        private static $en_ZA_instance = null, $media_instance;

        public static function getInstance()
        {
                if (LangEN_ZA::$en_ZA_instance == null) {
                        LangEN_ZA::$en_ZA_instance = new LangEN_ZA;
                        return LangEN_ZA::$en_ZA_instance;
                }
                return LangEN_ZA::$en_ZA_instance;
        }

        public static function contents()
        {
                $response = array(

                        /*** Field Group type related */

                        'Title'            => 'Title',
                        'EnterTitleHere'   => 'Enter the title here',
                        'AddField'         => 'Add Field',
                        'FieldLabel'       => 'Field Label',
                        'FieldName'        => 'Field Name',
                        'FieldType'        => 'Field Type',
                        'Label'            => 'Label',
                        'Name'             => 'Name',
                        'Instructions'     => 'Instructions',
                        'Condition'        => 'Condition',
                        'EnableCondition'  => 'Enable Condition',
                        'Settings'         => 'Settings',
                        'Save'             => 'Save',
                        'PostType'         => 'Post Type',
                        'IsEqualTo'        => 'is equal to',
                        'Post'             => 'Post',
                        'AddRuleGroup'     => 'Add Rule Group',
                        'NoLabel'          => '(no label)',
                        'NoName'           => '(no name)',
                        'Actions'          => 'Actions',
                        'Or'               => 'or',
                        'And'              => 'and',
                        'Select'           => 'Select',
                        'EnterValue'       => 'Enter value',
                        'GroupField'        => 'Group Field',
                        'RepeaterField'     => 'Repeater Field',
                        'Level'             => 'Level',
                        'AddGroupField'     => 'Add Group Field',
                        'DeleteGroupField'  => 'Delete Group Field',
                        'AddSubField'       => 'Add Sub Field',
                        'Field'             => 'Field',
                        'DeleteField'       => 'Delete Field',
                        'Layout'            => 'Layout',
                        'AddLayout'         => 'Add Layout',
                        'DeleteLayout'      => 'Delete Layout',

                        /*** Custom Post type related */

                        // Post Type Configuration
                        'PluralLabel'                  => 'Plural Label',
                        'SingularLabel'                => 'Singular Label',
                        'PostTypeKey'                  => 'Post Type Key',
                        'Taxonomies'                   => 'Taxonomies',
                        'Public'                       => 'Public',
                        'VisibleFrontendAdmin'        => 'Visible on the site and in the admin dashboard',
                        'Hierarchical'                => 'Hierarchical',
                        'HierarchicalDescription'     => 'Hierarchical types can have children (like pages).',
                        'AdvancedConfiguration'       => 'Advanced Configuration',

                        // General
                        'General'                     => 'General',
                        'TitlePlaceholder'            => 'Enter the title here',
                        'Author'                      => 'Author',
                        'Comments'                    => 'Comments',
                        'Trackbacks'                  => 'Trackbacks',
                        'Editor'                      => 'Editor',
                        'Excerpt'                     => 'Excerpt',
                        'PageAttributes'              => 'Page Attributes',
                        'FeaturedImage'               => 'Featured Image',
                        'CustomFields'                => 'Custom Fields',
                        'PostFormats'                 => 'Post Formats',

                        // Labels
                        'Labels'                      => 'Labels',
                        'MenuName'                    => 'Menu Name',
                        'AllItems'                    => 'All Items',
                        'EditItem'                    => 'Edit Item',
                        'ViewItem'                    => 'View Item',
                        'ViewItems'                   => 'View Items',
                        'AddNewItem'                  => 'Add New Item',
                        'AddNew'                      => 'Add New',
                        'NewItem'                     => 'New Item',
                        'ParentItemPrefix'            => 'Parent Item:',
                        'SearchItems'                 => 'Search Items',
                        'NoItemsFound'                => 'No items found',
                        'NoItemsFoundInTrash'         => 'No items found in trash',
                        'ArchivesNavMenu'             => 'Archives',
                        'AttributesMetaBox'           => 'Attributes Meta Box',
                        'FeaturedImageMetaBox'        => 'Featured Image Meta Box',
                        'SetFeaturedImage'            => 'Set Featured Image',
                        'RemoveFeaturedImage'         => 'Remove Featured Image',
                        'UseFeaturedImage'            => 'Use as Featured Image',
                        'InsertIntoMediaButton'       => 'Insert into item',
                        'UploadToThisItem'            => 'Upload to this item',
                        'FilterItemsList'             => 'Filter items list',
                        'FilterItemsByDate'           => 'Filter items by date',
                        'ItemsListNavigation'         => 'Items list navigation',
                        'ItemsList'                   => 'Items list',
                        'ItemPublished'               => 'Item published',
                        'ItemPublishedPrivately'      => 'Item published privately',
                        'ItemRevertedToDraft'         => 'Item reverted to draft',
                        'ItemScheduled'               => 'Item scheduled',
                        'ItemUpload'                  => 'Item upload',
                        'ItemLink'                    => 'Item link',
                        'ItemLinkDescription'         => 'Link description for this item',

                        // UI Toggles
                        'Description'                 => 'Description',
                        'Active'                      => 'Active',
                        'Visibility'                  => 'Visibility',
                        'ShowInUI'                    => 'Show in UI',
                        'ShowInAdminMenu'             => 'Show in Admin Menu',
                        'AdminMenuParent'             => 'Admin Menu Parent',
                        'MenuPosition'                => 'Menu Position',
                        'MenuIcon'                    => 'Menu Icon',
                        'CustomMetaBoxCallback'       => 'Custom Meta Box Callback',
                        'ShowInAdminBar'              => 'Show in Admin Bar',
                        'AppearanceMenusSupport'      => 'Appearance Menus Support (Appearance > Menus)',
                        'ExcludeFromSearch'           => 'Exclude from Search',

                        // URLs
                        'URLs'                        => 'URLs',
                        'PermalinkRewrite'            => 'Permalink Rewrite',
                        'FrontURLPrefix'              => 'Front URL Prefix',
                        'FeedURL'                     => 'Feed URL',
                        'Pagination'                  => 'Pagination',
                        'Archive'                     => 'Archive',
                        'PubliclyQueryable'           => 'Publicly Queryable',
                        'QueryVariableSupport'        => 'Query Variable Support',

                        // Permissions
                        'Permissions'                 => 'Permissions',
                        'RenameCapabilities'          => 'Rename Capabilities',
                        'CanExport'                   => 'Can Export',
                        'DeleteWithUser'              => 'Delete With User',

                        /*** Custom Taxonomy related */

                        'TaxonomyKey'                   => 'Taxonomy Key',
                        'TaxonomyKeyNote'               => 'Use lowercase letters, underscores, or hyphens. Maximum 32 characters.',
                        'PostTypes'                     => 'Post Types',
                        'PostTypesNote'                 => 'Post types that can be linked with this taxonomy.',
                        'TaxPublicNote'                 => 'Make the taxonomy visible on the front-end and admin area.',
                        'TaxHierarchicalNote'          => 'Hierarchical taxonomies can contain child terms (e.g., categories).',
                        'TaxAdvancedConfigurationNote' => 'I know what I’m doing. Show all options.',

                        'SortTerms'                    => 'Sort Terms',
                        'SortTermsNote'                => 'Should terms be sorted based on the order passed to `wp_set_object_terms()`?',
                        'DefaultTerm'                  => 'Default Term',
                        'DefaultTermNote'              => 'A permanent term that cannot be deleted. It won’t be pre-selected.',
                        'TaxDescriptionNote'           => 'Provide a summary description for the taxonomy.',
                        'TaxActiveNote'                => 'Active taxonomies are registered and usable in WordPress.',

                        // Labels
                        'MenuLabel'                    => 'Menu Label',
                        'UpdateItem'                   => 'Update Item',
                        'NewItemName'                  => 'New Item Name',
                        'PopularItems'                 => 'Popular Items',
                        'SeparateItemsWithCommas'      => 'Separate items with commas',
                        'AddOrRemoveItems'             => 'Add or remove items',
                        'ChooseFromMostUsed'           => 'Choose from the most used',
                        'MostUsed'                     => 'Most Used',
                        'NoTerms'                      => 'No Terms',
                        'NameFieldDescription'         => 'Details for the Name field on the Tags screen.',
                        'SlugFieldDescription'         => 'Details for the Slug field on the Tags screen.',
                        'DescriptionFieldDescription'  => 'Details for the Description field on the Tags screen.',
                        'BackToItems'                  => 'Back to items',
                        'ItemLinkDescriptionTax'       => 'Description of the taxonomy link shown in the editor',

                        // Visibility
                        'TaxShowInUIDesc'                => 'Allow managing terms from the admin area.',
                        'TaxShowInAdminMenuDesc'        => 'Displays the taxonomy in the admin sidebar.',
                        'MetaBox'                       => 'Meta Box',
                        'TagsMetaBox'                   => 'Tags Meta Box',
                        'AppearanceMenusSupportDesc'    => 'Enable terms for Appearance > Menus. Toggle in screen options.',
                        'TagCloud'                      => 'Tag Cloud',
                        'TagCloudDesc'                  => 'Displays taxonomy in the tag cloud widget.',
                        'QuickEdit'                     => 'Quick Edit',
                        'QuickEditDesc'                 => 'Enable taxonomy editing in quick/bulk edit.',
                        'ShowAdminColumn'               => 'Show Admin Column',
                        'ShowAdminColumnDesc'           => 'Adds a column for the taxonomy on the post list screen.',

                        // URLs
                        'PermalinkRewriteDesc'          => 'Set the type of permalink to use for this taxonomy. e.g., {slug}.',
                        'FrontURLPrefixDesc'            => 'Prefix the URL using `WP_Rewrite::$front`.',
                        'TaxHierarchicalURLDesc'        => 'Show parent and child terms in the URL.',
                        'PubliclyQueryableDesc'         => 'Enable URL access for taxonomy terms.',
                        'QueryVariableSupportDesc'      => 'Allow term access using query strings, e.g., {query_var}={term_slug}.',

                        // Permissions
                        'ManageTermsCapability'         => 'Manage Terms Capability',
                        'ManageTermsCapabilityDesc'     => 'The permission required to manage terms. e.g., manage_categories',
                        'EditTermsCapability'           => 'Edit Terms Capability',
                        'EditTermsCapabilityDesc'       => 'The permission required to edit terms. e.g., manage_categories',
                        'DeleteTermsCapability'         => 'Delete Terms Capability',
                        'DeleteTermsCapabilityDesc'     => 'The permission required to delete terms. e.g., manage_categories',
                        'AssignTermsCapability'         => 'Assign Terms Capability',
                        'AssignTermsCapabilityDesc'     => 'The permission required to assign terms. e.g., edit_posts',

                        /*** Import/Export */
                        'IMPORT'                        => 'IMPORT',
                        'EXPORT'                        => 'EXPORT',
                        'ImportFieldGroups'            => 'Import the Field Groups',
                        'ChooseFile'                   => 'Choose File',
                        'NoFileChosen'                 => 'No File Chosen',
                        'Import'                       => 'Import',
                        'Export'                       => 'Export',
                        'SelectFieldGroupsToExport'   => 'Select the Field Groups to Export',
                );

                return $response;
        }
}
