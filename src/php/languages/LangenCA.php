<?php

namespace Smackcoders\TOOLSENGINE;

if (! defined('ABSPATH'))
        exit; // Exit if accessed directly


class LangEN_CA
{
        private static $en_CA_instance = null, $media_instance;

        public static function getInstance()
        {
                if (LangEN_CA::$en_CA_instance == null) {
                        LangEN_CA::$en_CA_instance = new LangEN_CA;
                        return LangEN_CA::$en_CA_instance;
                }
                return LangEN_CA::$en_CA_instance;
        }

        public static function contents()
        {
                $response = array(

                        /*** Field Group type related */

                        'Title'            => 'Title',
                        'EnterTitleHere'   => 'Enter title here',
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
                        'NoItemsFoundInTrash'         => 'No items found in Trash',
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
                        'TaxonomyKeyNote'               => 'Lowercase letters, underscores, and dashes only. Max 32 characters.',
                        'PostTypes'                     => 'Post Types',
                        'PostTypesNote'                 => 'One or more post types that can be classified with this taxonomy.',
                        'TaxPublicNote'                 => 'Makes the taxonomy visible on the site and in the admin interface.',
                        'TaxHierarchicalNote'          => 'Hierarchical taxonomies can have child terms (like categories).',
                        'TaxAdvancedConfigurationNote' => 'I know what I’m doing. Show all options.',

                        'SortTerms'                    => 'Sort Terms',
                        'SortTermsNote'                => 'Should terms be sorted in the order provided to `wp_set_object_terms()`?',
                        'DefaultTerm'                  => 'Default Term',
                        'DefaultTermNote'              => 'Create a term that cannot be deleted. It won’t be selected by default.',
                        'TaxDescriptionNote'           => 'A descriptive summary of the taxonomy.',
                        'TaxActiveNote'                => 'Active taxonomies are registered and available in WordPress.',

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
                        'NameFieldDescription'         => 'Describes the Name field on the Edit Tags screen.',
                        'SlugFieldDescription'         => 'Describes the Slug field on the Edit Tags screen.',
                        'DescriptionFieldDescription'  => 'Describes the Description field on the Edit Tags screen.',
                        'BackToItems'                  => 'Back to items',
                        'ItemLinkDescriptionTax'       => 'Description of the item link used in the block editor',

                        // Visibility
                        'TaxShowInUIDesc'                => 'Terms can be edited and managed from the admin dashboard.',
                        'TaxShowInAdminMenuDesc'        => 'Admin editor navigation in the sidebar menu.',
                        'MetaBox'                       => 'Meta Box',
                        'TagsMetaBox'                   => 'Tags Meta Box',
                        'AppearanceMenusSupportDesc'    => 'Allows terms to be added to menus under Appearance > Menus. Must be enabled in screen options.',
                        'TagCloud'                      => 'Tag Cloud',
                        'TagCloudDesc'                  => 'Displays the taxonomy in the Tag Cloud Widget controls.',
                        'QuickEdit'                     => 'Quick Edit',
                        'QuickEditDesc'                 => 'Displays the taxonomy in the quick/bulk edit panel.',
                        'ShowAdminColumn'               => 'Show Admin Column',
                        'ShowAdminColumnDesc'           => 'Displays a column for the taxonomy on the post type list screen.',

                        // URLs
                        'PermalinkRewriteDesc'          => 'Select the permalink type for this taxonomy. e.g., {slug}.',
                        'FrontURLPrefixDesc'            => 'Changes the permalink structure to add the `WP_Rewrite::$front` prefix to URLs.',
                        'TaxHierarchicalURLDesc'        => 'Include parent-child terms in URLs for hierarchical taxonomies.',
                        'PubliclyQueryableDesc'         => 'URLs for a term and its items can be accessed via query string.',
                        'QueryVariableSupportDesc'      => 'Terms can be accessed via non-pretty permalinks, e.g., {query_var}={term_slug}.',

                        // Permissions
                        'ManageTermsCapability'         => 'Manage Terms Capability',
                        'ManageTermsCapabilityDesc'     => 'Capability name used to manage terms in this taxonomy. e.g., manage_categories',
                        'EditTermsCapability'           => 'Edit Terms Capability',
                        'EditTermsCapabilityDesc'       => 'Capability name used to edit terms in this taxonomy. e.g., manage_categories',
                        'DeleteTermsCapability'         => 'Delete Terms Capability',
                        'DeleteTermsCapabilityDesc'     => 'Capability name used to delete terms in this taxonomy. e.g., manage_categories',
                        'AssignTermsCapability'         => 'Assign Terms Capability',
                        'AssignTermsCapabilityDesc'     => 'Capability name used to assign terms in this taxonomy. e.g., edit_posts',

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
