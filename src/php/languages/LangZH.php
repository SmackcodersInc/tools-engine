<?php

namespace Smackcoders\TOOLSENGINE;

if (! defined('ABSPATH'))
    exit; // Exit if accessed directly


class LangZH
{
    private static $turkish_instance = null, $media_instance;

    public static function getInstance()
    {
        if (LangZH::$turkish_instance == null) {
            LangZH::$turkish_instance = new LangZH;
            return LangZH::$turkish_instance;
        }
        return LangZH::$turkish_instance;
    }

    public static function contents()
    {
        $response = array(

            /*** 字段组 相关 */

            'Title'            => '标题',
            'EnterTitleHere'   => '在此输入标题',
            'AddField'         => '添加字段',
            'FieldLabel'       => '字段标签',
            'FieldName'        => '字段名称',
            'FieldType'        => '字段类型',
            'Label'            => '标签',
            'Name'             => '名称',
            'Instructions'     => '说明',
            'Condition'        => '条件',
            'EnableCondition'  => '启用条件',
            'Settings'         => '设置',
            'Save'             => '保存',
            'PostType'         => '文章类型',
            'IsEqualTo'        => '等于',
            'Post'             => '文章',
            'AddRuleGroup'     => '添加规则组',
            'NoLabel'          => '（无标签）',
            'NoName'           => '（无名称）',
            'Actions'          => '操作',
            'Or'               => '或',
            'And'              => '且',
            'Select'           => '选择',
            'EnterValue'       => '输入值',
            'GroupField'        => '分组字段',
            'RepeaterField'     => '重复字段',
            'Level'             => '层级',
            'AddGroupField'     => '添加分组字段',
            'DeleteGroupField'  => '删除分组字段',
            'AddSubField'       => '添加子字段',
            'Field'             => '字段',
            'DeleteField'       => '删除字段',
            'Layout'            => '布局',
            'AddLayout'         => '添加布局',
            'DeleteLayout'      => '删除布局',

            /*** 自定义文章类型 相关 */

            'PluralLabel'                  => '复数标签',
            'SingularLabel'                => '单数标签',
            'PostTypeKey'                  => '文章类型键',
            'Taxonomies'                   => '分类法',
            'Public'                       => '公开',
            'VisibleFrontendAdmin'        => '在前端和后台可见',
            'Hierarchical'                => '层级结构',
            'HierarchicalDescription'     => '层级类型可包含子项目（例如页面）。',
            'AdvancedConfiguration'       => '高级设置',

            'General'                     => '常规',
            'TitlePlaceholder'            => '在此输入标题',
            'Author'                      => '作者',
            'Comments'                    => '评论',
            'Trackbacks'                  => '引用通告',
            'Editor'                      => '编辑器',
            'Excerpt'                     => '摘要',
            'PageAttributes'              => '页面属性',
            'FeaturedImage'               => '特色图片',
            'CustomFields'                => '自定义字段',
            'PostFormats'                 => '文章格式',

            'Labels'                      => '标签设置',
            'MenuName'                    => '菜单名称',
            'AllItems'                    => '全部项目',
            'EditItem'                    => '编辑项目',
            'ViewItem'                    => '查看项目',
            'ViewItems'                   => '查看所有',
            'AddNewItem'                  => '添加新项目',
            'AddNew'                      => '添加新',
            'NewItem'                     => '新项目',
            'ParentItemPrefix'            => '父级项目：',
            'SearchItems'                 => '搜索项目',
            'NoItemsFound'                => '未找到项目',
            'NoItemsFoundInTrash'         => '回收站中无项目',
            'ArchivesNavMenu'             => '归档',
            'AttributesMetaBox'           => '属性 Meta Box',
            'FeaturedImageMetaBox'        => '特色图片 Meta Box',
            'SetFeaturedImage'            => '设置特色图片',
            'RemoveFeaturedImage'         => '移除特色图片',
            'UseFeaturedImage'            => '设为特色图片',
            'InsertIntoMediaButton'       => '插入到项目',
            'UploadToThisItem'            => '上传到此项目',
            'FilterItemsList'             => '筛选项目列表',
            'FilterItemsByDate'           => '按日期筛选',
            'ItemsListNavigation'         => '项目列表导航',
            'ItemsList'                   => '项目列表',
            'ItemPublished'               => '项目已发布',
            'ItemPublishedPrivately'      => '项目私密发布',
            'ItemRevertedToDraft'         => '项目已恢复为草稿',
            'ItemScheduled'               => '项目已安排',
            'ItemUpload'                  => '项目上传',
            'ItemLink'                    => '项目链接',
            'ItemLinkDescription'         => '项目链接说明',

            'Description'                 => '描述',
            'Active'                      => '启用',
            'Visibility'                  => '可见性',
            'ShowInUI'                    => '显示在界面',
            'ShowInAdminMenu'             => '显示在后台菜单',
            'AdminMenuParent'             => '后台菜单父级',
            'MenuPosition'                => '菜单位置',
            'MenuIcon'                    => '菜单图标',
            'CustomMetaBoxCallback'       => '自定义 Meta Box 回调',
            'ShowInAdminBar'              => '显示在后台工具栏',
            'AppearanceMenusSupport'      => '支持外观 > 菜单',
            'ExcludeFromSearch'           => '搜索中排除',

            'URLs'                        => 'URL',
            'PermalinkRewrite'            => '固定链接重写',
            'FrontURLPrefix'              => '前端 URL 前缀',
            'FeedURL'                     => 'Feed URL',
            'Pagination'                  => '分页',
            'Archive'                     => '归档',
            'PubliclyQueryable'           => '可公开查询',
            'QueryVariableSupport'        => '支持查询变量',

            'Permissions'                 => '权限',
            'RenameCapabilities'          => '重命名权限',
            'CanExport'                   => '是否可导出',
            'DeleteWithUser'              => '随用户删除',

            'TaxonomyKey'                   => '分类法键',
            'TaxonomyKeyNote'               => '仅限小写字母、下划线或连字符，最多 32 个字符。',
            'PostTypes'                     => '文章类型',
            'PostTypesNote'                 => '可归此分类法的文章类型。',
            'TaxPublicNote'                 => '在前台和后台显示分类法。',
            'TaxHierarchicalNote'          => '层级分类法可含子术语（如分类）。',
            'TaxAdvancedConfigurationNote' => '我知道自己在做，显示所有选项。',

            'SortTerms'                    => '排序术语',
            'SortTermsNote'                => '是否按 `wp_set_object_terms()` 顺序排序？',
            'DefaultTerm'                  => '默认术语',
            'DefaultTermNote'              => '不可删除的术语，不会默认选中。',
            'TaxDescriptionNote'           => '分类法的描述性摘要。',
            'TaxActiveNote'                => '已激活分类法已注册到 WordPress。',

            'MenuLabel'                    => '菜单标签',
            'UpdateItem'                   => '更新项目',
            'NewItemName'                  => '新项目名称',
            'PopularItems'                 => '热门项目',
            'SeparateItemsWithCommas'      => '用逗号分隔项目',
            'AddOrRemoveItems'             => '添加或移除项目',
            'ChooseFromMostUsed'           => '从最常用中选择',
            'MostUsed'                     => '最常用',
            'NoTerms'                      => '无术语',
            'NameFieldDescription'         => '编辑标签界面中“名称”字段说明。',
            'SlugFieldDescription'         => '编辑标签界面中“别名”字段说明。',
            'DescriptionFieldDescription'  => '编辑标签界面中“描述”字段说明。',
            'BackToItems'                  => '返回项目列表',
            'ItemLinkDescriptionTax'       => '编辑器中的术语链接说明',

            'TaxShowInUIDesc'                => '可在后台管理术语。',
            'TaxShowInAdminMenuDesc'        => '在后台侧边菜单显示分类法。',
            'MetaBox'                       => 'Meta Box',
            'TagsMetaBox'                   => '标签 Meta Box',
            'AppearanceMenusSupportDesc'    => '允许在外观 > 菜单 中使用术语。',
            'TagCloud'                      => '标签云',
            'TagCloudDesc'                  => '在标签云小工具中显示分类法。',
            'QuickEdit'                     => '快速编辑',
            'QuickEditDesc'                 => '在快速/批量编辑界面中显示分类法。',
            'ShowAdminColumn'               => '显示后台列',
            'ShowAdminColumnDesc'           => '在文章列表中添加分类法列。',

            'PermalinkRewriteDesc'          => '选择分类法使用的固定链接类型，例如 {slug}。',
            'FrontURLPrefixDesc'            => 'URL 前端结构添加 `WP_Rewrite::$front` 前缀。',
            'TaxHierarchicalURLDesc'        => '在 URL 中包含父/子术语。',
            'PubliclyQueryableDesc'         => '术语 URL 可通过查询访问。',
            'QueryVariableSupportDesc'      => '允许通过 `{query_var}={term_slug}` 访问术语。',

            'ManageTermsCapability'         => '管理术语权限',
            'ManageTermsCapabilityDesc'     => '管理此分类法术语所需权限。例如 manage_categories。',
            'EditTermsCapability'           => '编辑术语权限',
            'EditTermsCapabilityDesc'       => '编辑术语所需权限。例如 manage_categories。',
            'DeleteTermsCapability'         => '删除术语权限',
            'DeleteTermsCapabilityDesc'     => '删除术语所需权限。例如 manage_categories。',
            'AssignTermsCapability'         => '分配术语权限',
            'AssignTermsCapabilityDesc'     => '分配术语所需权限。例如 edit_posts。',

            'IMPORT'                        => '导入',
            'EXPORT'                        => '导出',
            'ImportFieldGroups'            => '导入字段组',
            'ChooseFile'                   => '选择文件',
            'NoFileChosen'                 => '未选择文件',
            'Import'                       => '导入',
            'Export'                       => '导出',
            'SelectFieldGroupsToExport'   => '选择要导出的字段组',
        );

        return $response;
    }
}
