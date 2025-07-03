<?php

namespace Smackcoders\TOOLSENGINE;

if (! defined('ABSPATH'))
        exit; // Exit if accessed directly


class LangJA
{
        private static $japanese_instance = null, $media_instance;

        public static function getInstance()
        {
                if (LangJA::$japanese_instance == null) {
                        LangJA::$japanese_instance = new LangJA;
                        return LangJA::$japanese_instance;
                }
                return LangJA::$japanese_instance;
        }

        public static function contents()
        {
                $response = array(

                        /*** Field Group type related */

                        'Title'            => 'タイトル',
                        'EnterTitleHere'   => 'ここにタイトルを入力',
                        'AddField'         => 'フィールドを追加',
                        'FieldLabel'       => 'フィールドラベル',
                        'FieldName'        => 'フィールド名',
                        'FieldType'        => 'フィールドタイプ',
                        'Label'            => 'ラベル',
                        'Name'             => '名前',
                        'Instructions'     => '説明',
                        'Condition'        => '条件',
                        'EnableCondition'  => '条件を有効化',
                        'Settings'         => '設定',
                        'Save'             => '保存',
                        'PostType'         => '投稿タイプ',
                        'IsEqualTo'        => '次に等しい',
                        'Post'             => '投稿',
                        'AddRuleGroup'     => 'ルールグループを追加',
                        'NoLabel'          => '(ラベルなし)',
                        'NoName'           => '(名前なし)',
                        'Actions'          => '操作',
                        'Or'               => 'または',
                        'And'              => 'かつ',
                        'Select'           => '選択',
                        'EnterValue'       => '値を入力',
                        'GroupField'        => 'グループフィールド',
                        'RepeaterField'     => 'リピーターフィールド',
                        'Level'             => 'レベル',
                        'AddGroupField'     => 'グループフィールドを追加',
                        'DeleteGroupField'  => 'グループフィールドを削除',
                        'AddSubField'       => 'サブフィールドを追加',
                        'Field'             => 'フィールド',
                        'DeleteField'       => 'フィールドを削除',
                        'Layout'            => 'レイアウト',
                        'AddLayout'         => 'レイアウトを追加',
                        'DeleteLayout'      => 'レイアウトを削除',
                        /*** Custom Post type related */

                        // Post Type Configuration
                        'PluralLabel'                  => '複数形ラベル',
                        'SingularLabel'                => '単数形ラベル',
                        'PostTypeKey'                  => '投稿タイプキー',
                        'Taxonomies'                   => 'タクソノミー',
                        'Public'                       => '公開',
                        'VisibleFrontendAdmin'        => 'フロントエンドおよび管理画面に表示',
                        'Hierarchical'                => '階層型',
                        'HierarchicalDescription'     => '階層型タイプは子要素を持てます（例：固定ページ）。',
                        'AdvancedConfiguration'       => '高度な設定',

                        // General
                        'General'                     => '一般',
                        'TitlePlaceholder'            => 'ここにタイトルを入力',
                        'Author'                      => '投稿者',
                        'Comments'                    => 'コメント',
                        'Trackbacks'                  => 'トラックバック',
                        'Editor'                      => 'エディター',
                        'Excerpt'                     => '抜粋',
                        'PageAttributes'              => 'ページ属性',
                        'FeaturedImage'               => 'アイキャッチ画像',
                        'CustomFields'                => 'カスタムフィールド',
                        'PostFormats'                 => '投稿フォーマット',

                        // Labels
                        'Labels'                      => 'ラベル',
                        'MenuName'                    => 'メニュー名',
                        'AllItems'                    => 'すべてのアイテム',
                        'EditItem'                    => 'アイテムを編集',
                        'ViewItem'                    => 'アイテムを表示',
                        'ViewItems'                   => 'アイテムを表示',
                        'AddNewItem'                  => '新しいアイテムを追加',
                        'AddNew'                      => '新規追加',
                        'NewItem'                     => '新しいアイテム',
                        'ParentItemPrefix'            => '親アイテム:',
                        'SearchItems'                 => 'アイテムを検索',
                        'NoItemsFound'                => 'アイテムが見つかりません',
                        'NoItemsFoundInTrash'         => 'ゴミ箱にアイテムがありません',
                        'ArchivesNavMenu'             => 'アーカイブ',
                        'AttributesMetaBox'           => '属性メタボックス',
                        'FeaturedImageMetaBox'        => 'アイキャッチ画像メタボックス',
                        'SetFeaturedImage'            => 'アイキャッチ画像を設定',
                        'RemoveFeaturedImage'         => 'アイキャッチ画像を削除',
                        'UseFeaturedImage'            => 'アイキャッチ画像として使用',
                        'InsertIntoMediaButton'       => 'メディアに挿入',
                        'UploadToThisItem'            => 'このアイテムにアップロード',
                        'FilterItemsList'             => 'アイテム一覧をフィルター',
                        'FilterItemsByDate'           => '日付でフィルター',
                        'ItemsListNavigation'         => 'アイテム一覧ナビゲーション',
                        'ItemsList'                   => 'アイテム一覧',
                        'ItemPublished'               => 'アイテムが公開されました',
                        'ItemPublishedPrivately'      => 'アイテムが非公開で公開されました',
                        'ItemRevertedToDraft'         => 'アイテムが下書きに戻されました',
                        'ItemScheduled'               => 'アイテムが予約されました',
                        'ItemUpload'                  => 'アイテムアップロード',
                        'ItemLink'                    => 'アイテムリンク',
                        'ItemLinkDescription'         => 'このアイテムへのリンクの説明',

                        // UI Toggles
                        'Description'                 => '説明',
                        'Active'                      => 'アクティブ',
                        'Visibility'                  => '表示状態',
                        'ShowInUI'                    => 'UI に表示',
                        'ShowInAdminMenu'             => '管理メニューに表示',
                        'AdminMenuParent'             => '親管理メニュー',
                        'MenuPosition'                => 'メニュー位置',
                        'MenuIcon'                    => 'メニューアイコン',
                        'CustomMetaBoxCallback'       => 'カスタムメタボックスコールバック',
                        'ShowInAdminBar'              => '管理バーに表示',
                        'AppearanceMenusSupport'      => '外観 > メニュー対応',
                        'ExcludeFromSearch'           => '検索対象外',

                        // URLs
                        'URLs'                        => 'URL',
                        'PermalinkRewrite'            => 'パーマリンク書き換え',
                        'FrontURLPrefix'              => 'URLプレフィックス',
                        'FeedURL'                     => 'フィードURL',
                        'Pagination'                  => 'ページネーション',
                        'Archive'                     => 'アーカイブ',
                        'PubliclyQueryable'           => '公開クエリ可能',
                        'QueryVariableSupport'        => 'クエリ変数対応',

                        // Permissions
                        'Permissions'                 => '権限',
                        'RenameCapabilities'          => '権限の名前を変更',
                        'CanExport'                   => 'エクスポート可能',
                        'DeleteWithUser'              => 'ユーザーと一緒に削除',

                        /*** Custom Taxonomy related */

                        'TaxonomyKey'                   => 'タクソノミーキー',
                        'TaxonomyKeyNote'               => '小文字、ハイフン、アンダースコアのみ使用可能。最大 32 文字。',
                        'PostTypes'                     => '投稿タイプ',
                        'PostTypesNote'                 => 'このタクソノミーに関連付け可能な投稿タイプ。',
                        'TaxPublicNote'                 => 'タクソノミーをサイトと管理画面に表示します。',
                        'TaxHierarchicalNote'          => '階層型タクソノミーは親子関係を持てます（例：カテゴリー）。',
                        'TaxAdvancedConfigurationNote' => '高度なオプションを表示します。',

                        'SortTerms'                    => '用語を並べ替え',
                        'SortTermsNote'                => '`wp_set_object_terms()` に従って並べ替えますか？',
                        'DefaultTerm'                  => 'デフォルトの用語',
                        'DefaultTermNote'              => '削除できない固定用語。初期選択されません。',
                        'TaxDescriptionNote'           => 'このタクソノミーの説明を入力してください。',
                        'TaxActiveNote'                => '有効なタクソノミーは WordPress に登録されます。',

                        // Labels
                        'MenuLabel'                    => 'メニューラベル',
                        'UpdateItem'                   => 'アイテムを更新',
                        'NewItemName'                  => '新しいアイテム名',
                        'PopularItems'                 => '人気のアイテム',
                        'SeparateItemsWithCommas'      => 'カンマで区切って入力',
                        'AddOrRemoveItems'             => 'アイテムを追加または削除',
                        'ChooseFromMostUsed'           => 'よく使われているものから選択',
                        'MostUsed'                     => '最も使用された',
                        'NoTerms'                      => '用語なし',
                        'NameFieldDescription'         => 'タグ画面で表示される「名前」フィールドの説明。',
                        'SlugFieldDescription'         => 'タグ画面で表示される「スラッグ」フィールドの説明。',
                        'DescriptionFieldDescription'  => 'タグ画面で表示される「説明」フィールドの説明。',
                        'BackToItems'                  => 'アイテムに戻る',
                        'ItemLinkDescriptionTax'       => 'エディターに表示されるリンクの説明',

                        // Visibility
                        'TaxShowInUIDesc'                => '管理画面で用語の管理を許可します。',
                        'TaxShowInAdminMenuDesc'        => '管理メニューにタクソノミーを表示します。',
                        'MetaBox'                       => 'メタボックス',
                        'TagsMetaBox'                   => 'タグメタボックス',
                        'AppearanceMenusSupportDesc'    => '外観 > メニューで用語を使用可能にします。',
                        'TagCloud'                      => 'タグクラウド',
                        'TagCloudDesc'                  => 'タグクラウドウィジェットで表示します。',
                        'QuickEdit'                     => 'クイック編集',
                        'QuickEditDesc'                 => 'クイック編集／一括編集を有効にします。',
                        'ShowAdminColumn'               => '管理画面カラムに表示',
                        'ShowAdminColumnDesc'           => '投稿一覧にタクソノミー列を追加します。',

                        // URLs
                        'PermalinkRewriteDesc'          => 'タクソノミーのパーマリンク形式を選択します。例：{slug}',
                        'FrontURLPrefixDesc'            => '`WP_Rewrite::$front` を URL に追加します。',
                        'TaxHierarchicalURLDesc'        => '親・子の用語構造を URL に含めます。',
                        'PubliclyQueryableDesc'         => 'ターム URL へのアクセスを許可します。',
                        'QueryVariableSupportDesc'      => 'クエリ文字列でのアクセスを有効にします（例：{query_var}={term_slug}）',

                        // Permissions
                        'ManageTermsCapability'         => '用語の管理権限',
                        'ManageTermsCapabilityDesc'     => '用語を管理するための権限（例：manage_categories）',
                        'EditTermsCapability'           => '用語の編集権限',
                        'EditTermsCapabilityDesc'       => '用語を編集するための権限（例：manage_categories）',
                        'DeleteTermsCapability'         => '用語の削除権限',
                        'DeleteTermsCapabilityDesc'     => '用語を削除するための権限（例：manage_categories）',
                        'AssignTermsCapability'         => '用語の割り当て権限',
                        'AssignTermsCapabilityDesc'     => '用語を割り当てるための権限（例：edit_posts）',

                        /*** Import/Export */
                        'IMPORT'                        => 'インポート',
                        'EXPORT'                        => 'エクスポート',
                        'ImportFieldGroups'            => 'フィールドグループをインポート',
                        'ChooseFile'                   => 'ファイルを選択',
                        'NoFileChosen'                 => 'ファイルが選択されていません',
                        'Import'                       => 'インポート',
                        'Export'                       => 'エクスポート',
                        'SelectFieldGroupsToExport'   => 'エクスポートするフィールドグループを選択',
                );

                return $response;
        }
}
