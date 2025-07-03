<?php

namespace Smackcoders\TOOLSENGINE;

if (! defined('ABSPATH'))
    exit; // Exit if accessed directly


class LangAR
{
    private static $turkish_instance = null, $media_instance;

    public static function getInstance()
    {
        if (LangAR::$turkish_instance == null) {
            LangAR::$turkish_instance = new LangAR;
            return LangAR::$turkish_instance;
        }
        return LangAR::$turkish_instance;
    }

    public static function contents()
    {
        $response = array(

            /*** Field Group type related */
            'Title'             => 'العنوان',
            'EnterTitleHere'    => 'أدخل العنوان هنا',
            'AddField'          => 'إضافة حقل',
            'FieldLabel'        => 'تسمية الحقل',
            'FieldName'         => 'اسم الحقل',
            'FieldType'         => 'نوع الحقل',
            'Label'             => 'التسمية',
            'Name'              => 'الاسم',
            'Instructions'      => 'التعليمات',
            'Condition'         => 'الشرط',
            'EnableCondition'   => 'تفعيل الشرط',
            'Settings'          => 'الإعدادات',
            'Save'              => 'حفظ',
            'PostType'          => 'نوع المنشور',
            'IsEqualTo'         => 'يساوي',
            'Post'              => 'منشور',
            'AddRuleGroup'      => 'إضافة مجموعة قواعد',
            'NoLabel'           => '(بدون تسمية)',
            'NoName'            => '(بدون اسم)',
            'Actions'           => 'الإجراءات',
            'Or'                => 'أو',
            'And'               => 'و',
            'Select'            => 'اختر',
            'EnterValue'        => 'أدخل القيمة',

            'GroupField'        => 'حقل المجموعة',
            'RepeaterField'     => 'حقل مكرر',
            'Level'             => 'المستوى',
            'AddGroupField'     => 'إضافة حقل مجموعة',
            'DeleteGroupField'  => 'حذف حقل مجموعة',
            'AddSubField'       => 'إضافة حقل فرعي',
            'Field'             => 'حقل',
            'DeleteField'       => 'حذف الحقل',
            'Layout'            => 'التخطيط',
            'AddLayout'         => 'إضافة تخطيط',
            'DeleteLayout'      => 'حذف التخطيط',

            /*** Custom Post type related */

            // Post Type Configuration
            'PluralLabel'                   => 'التسمية الجمع',
            'SingularLabel'                 => 'التسمية المفرد',
            'PostTypeKey'                   => 'مفتاح نوع المنشور',
            'Taxonomies'                    => 'التصنيفات',
            'Public'                        => 'عام',
            'VisibleFrontendAdmin'         => 'مرئي في الموقع ولوحة التحكم',
            'Hierarchical'                 => 'هرمي',
            'HierarchicalDescription'      => 'يمكن أن تحتوي الأنواع الهرمية على أبناء (مثل الصفحات).',
            'AdvancedConfiguration'        => 'إعدادات متقدمة',

            // General
            'General'                      => 'عام',
            'TitlePlaceholder'             => 'أدخل العنوان هنا',
            'Author'                       => 'المؤلف',
            'Comments'                     => 'التعليقات',
            'Trackbacks'                   => 'الإشارات المرجعية',
            'Editor'                       => 'المحرر',
            'Excerpt'                      => 'مقتطف',
            'PageAttributes'              => 'سمات الصفحة',
            'FeaturedImage'               => 'الصورة البارزة',
            'CustomFields'                => 'حقول مخصصة',
            'PostFormats'                 => 'تنسيقات المنشورات',

            // Labels
            'Labels'                      => 'التسميات',
            'MenuName'                    => 'اسم القائمة',
            'AllItems'                    => 'كل العناصر',
            'EditItem'                    => 'تعديل العنصر',
            'ViewItem'                    => 'عرض العنصر',
            'ViewItems'                   => 'عرض العناصر',
            'AddNewItem'                  => 'إضافة عنصر جديد',
            'AddNew'                      => 'إضافة جديد',
            'NewItem'                     => 'عنصر جديد',
            'ParentItemPrefix'            => 'العنصر الأب:',
            'SearchItems'                 => 'بحث عن العناصر',
            'NoItemsFound'                => 'لم يتم العثور على عناصر',
            'NoItemsFoundInTrash'         => 'لم يتم العثور على عناصر في المهملات',
            'ArchivesNavMenu'             => 'الأرشيف',
            'AttributesMetaBox'           => 'مربع السمات',
            'FeaturedImageMetaBox'        => 'مربع الصورة البارزة',
            'SetFeaturedImage'            => 'تعيين الصورة البارزة',
            'RemoveFeaturedImage'         => 'إزالة الصورة البارزة',
            'UseFeaturedImage'            => 'استخدام كصورة بارزة',
            'InsertIntoMediaButton'       => 'إدراج في العنصر',
            'UploadToThisItem'            => 'تحميل إلى هذا العنصر',
            'FilterItemsList'             => 'تصفية قائمة العناصر',
            'FilterItemsByDate'           => 'تصفية حسب التاريخ',
            'ItemsListNavigation'         => 'تنقل قائمة العناصر',
            'ItemsList'                   => 'قائمة العناصر',
            'ItemPublished'               => 'تم نشر العنصر',
            'ItemPublishedPrivately'      => 'تم نشر العنصر بشكل خاص',
            'ItemRevertedToDraft'         => 'تمت إعادة العنصر إلى مسودة',
            'ItemScheduled'               => 'العنصر مجدول',
            'ItemUpload'                  => 'تحميل العنصر',
            'ItemLink'                    => 'رابط العنصر',
            'ItemLinkDescription'         => 'وصف رابط هذا العنصر',

            // UI Toggles
            'Description'                 => 'الوصف',
            'Active'                      => 'نشط',
            'Visibility'                  => 'الظهور',
            'ShowInUI'                    => 'عرض في الواجهة',
            'ShowInAdminMenu'             => 'عرض في قائمة المسؤول',
            'AdminMenuParent'             => 'عنصر قائمة الوالد',
            'MenuPosition'                => 'موضع القائمة',
            'MenuIcon'                    => 'أيقونة القائمة',
            'CustomMetaBoxCallback'       => 'وظيفة استدعاء مخصصة للميتا بوكس',
            'ShowInAdminBar'              => 'عرض في شريط المسؤول',
            'AppearanceMenusSupport'      => 'دعم قوائم الواجهة (المظهر > القوائم)',
            'ExcludeFromSearch'           => 'استبعاد من البحث',

            // URLs
            'URLs'                        => 'الروابط',
            'PermalinkRewrite'            => 'إعادة كتابة الرابط الدائم',
            'FrontURLPrefix'              => 'بادئة عنوان URL الأمامي',
            'FeedURL'                     => 'رابط الخلاصة',
            'Pagination'                  => 'ترقيم الصفحات',
            'Archive'                     => 'الأرشيف',
            'PubliclyQueryable'           => 'قابل للاستعلام علنًا',
            'QueryVariableSupport'        => 'دعم متغيرات الاستعلام',

            // Permissions
            'Permissions'                 => 'الأذونات',
            'RenameCapabilities'          => 'إعادة تسمية الصلاحيات',
            'CanExport'                   => 'يمكن التصدير',
            'DeleteWithUser'              => 'حذف مع المستخدم',

            /*** Custom Taxonomy related */
            'TaxonomyKey'                   => 'مفتاح التصنيف',
            'TaxonomyKeyNote'               => 'أحرف صغيرة، شرطات سفلية وواصلات فقط. الحد الأقصى 32 حرفًا.',
            'PostTypes'                     => 'أنواع المنشورات',
            'PostTypesNote'                 => 'نوع أو أكثر من المنشورات التي يمكن تصنيفها باستخدام هذا التصنيف.',
            'TaxPublicNote'                 => 'يجعل التصنيف مرئيًا في الواجهة ولوحة التحكم.',
            'TaxHierarchicalNote'          => 'يمكن أن تحتوي التصنيفات الهرمية على مصطلحات فرعية (مثل التصنيفات).',
            'TaxAdvancedConfigurationNote' => 'أنا أعلم ما أفعله، اعرض كل الخيارات.',

            'SortTerms'                    => 'ترتيب المصطلحات',
            'SortTermsNote'                => 'هل يجب ترتيب المصطلحات وفقًا للترتيب المقدم في `wp_set_object_terms()`؟',
            'DefaultTerm'                  => 'المصطلح الافتراضي',
            'DefaultTermNote'              => 'إنشاء مصطلح لا يمكن حذفه. لن يتم تحديده افتراضيًا.',
            'TaxDescriptionNote'           => 'ملخص وصفي للتصنيف.',
            'TaxActiveNote'                => 'التصنيفات النشطة مسجلة ومتاحة في ووردبريس.',

            // Labels
            'MenuLabel'                    => 'تسمية القائمة',
            'UpdateItem'                   => 'تحديث العنصر',
            'NewItemName'                  => 'اسم العنصر الجديد',
            'PopularItems'                 => 'العناصر الشائعة',
            'SeparateItemsWithCommas'      => 'افصل العناصر بفواصل',
            'AddOrRemoveItems'             => 'إضافة أو إزالة العناصر',
            'ChooseFromMostUsed'           => 'اختر من الأكثر استخدامًا',
            'MostUsed'                     => 'الأكثر استخدامًا',
            'NoTerms'                      => 'لا توجد مصطلحات',
            'NameFieldDescription'         => 'يصف حقل الاسم في شاشة تحرير العلامات.',
            'SlugFieldDescription'         => 'يصف حقل الرابط الدائم في شاشة تحرير العلامات.',
            'DescriptionFieldDescription'  => 'يصف حقل الوصف في شاشة تحرير العلامات.',
            'BackToItems'                  => 'العودة إلى العناصر',
            'ItemLinkDescriptionTax'       => 'وصف رابط العنصر المستخدم في محرر الكتل',

            // Visibility
            'TaxShowInUIDesc'              => 'يمكن تعديل المصطلحات وإدارتها من لوحة تحكم المشرف.',
            'TaxShowInAdminMenuDesc'       => 'التنقل في المحرر ضمن القائمة الجانبية.',
            'MetaBox'                      => 'مربع البيانات',
            'TagsMetaBox'                  => 'مربع بيانات العلامات',
            'AppearanceMenusSupportDesc'   => 'السماح بإضافة العناصر إلى القوائم في (المظهر > القوائم)',
            'TagCloud'                     => 'سحابة العلامات',
            'TagCloudDesc'                 => 'عرض التصنيف في عنصر واجهة مستخدم سحابة العلامات.',
            'QuickEdit'                    => 'تحرير سريع',
            'QuickEditDesc'                => 'عرض التصنيف في لوحة التحرير السريع/الكتلة.',
            'ShowAdminColumn'              => 'عرض عمود في المسؤول',
            'ShowAdminColumnDesc'          => 'عرض عمود للتصنيف في شاشة قائمة المنشورات',

            // URLs
            'PermalinkRewriteDesc'         => 'حدد نوع الرابط الدائم لهذا التصنيف. مثل: {slug}',
            'FrontURLPrefixDesc'           => 'تعديل هيكل الرابط لإضافة بادئة `WP_Rewrite::$front`',
            'TaxHierarchicalURLDesc'       => 'تضمين التسلسل الهرمي في الروابط لتصنيفات هرمية.',
            'PubliclyQueryableDesc'        => 'يمكن الوصول للعناصر باستخدام سلسلة استعلام.',
            'QueryVariableSupportDesc'     => 'يمكن الوصول للمصطلحات عبر روابط غير جميلة، مثل: {query_var}={term_slug}',

            // Permissions
            'ManageTermsCapability'        => 'صلاحية إدارة المصطلحات',
            'ManageTermsCapabilityDesc'    => 'اسم الصلاحية المستخدمة لإدارة المصطلحات، مثل manage_categories',
            'EditTermsCapability'          => 'صلاحية تعديل المصطلحات',
            'EditTermsCapabilityDesc'      => 'اسم الصلاحية المستخدمة لتعديل المصطلحات، مثل manage_categories',
            'DeleteTermsCapability'        => 'صلاحية حذف المصطلحات',
            'DeleteTermsCapabilityDesc'    => 'اسم الصلاحية المستخدمة لحذف المصطلحات، مثل manage_categories',
            'AssignTermsCapability'        => 'صلاحية تعيين المصطلحات',
            'AssignTermsCapabilityDesc'    => 'اسم الصلاحية المستخدمة لتعيين المصطلحات، مثل edit_posts',

            /*** Import/Export */
            'IMPORT'                       => 'استيراد',
            'EXPORT'                       => 'تصدير',
            'ImportFieldGroups'           => 'استيراد مجموعات الحقول',
            'ChooseFile'                  => 'اختر ملفًا',
            'NoFileChosen'                => 'لم يتم اختيار ملف',
            'Import'                      => 'استيراد',
            'Export'                      => 'تصدير',
            'SelectFieldGroupsToExport'  => 'حدد مجموعات الحقول لتصديرها',
        );

        return $response;
    }
}
