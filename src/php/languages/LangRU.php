<?php

namespace Smackcoders\TOOLSENGINE;

if (! defined('ABSPATH'))
        exit; // Exit if accessed directly


class LangRU
{
        private static $russian_instance = null, $media_instance;

        public static function getInstance()
        {
                if (LangRU::$russian_instance == null) {
                        LangRU::$russian_instance = new LangRU;
                        return LangRU::$russian_instance;
                }
                return LangRU::$russian_instance;
        }

        public static function contents()
        {
                $response = array(

                        /*** Field Group type related */

                        'Title'            => 'Заголовок',
                        'EnterTitleHere'   => 'Введите заголовок здесь',
                        'AddField'         => 'Добавить поле',
                        'FieldLabel'       => 'Метка поля',
                        'FieldName'        => 'Имя поля',
                        'FieldType'        => 'Тип поля',
                        'Label'            => 'Метка',
                        'Name'             => 'Имя',
                        'Instructions'     => 'Инструкции',
                        'Condition'        => 'Условие',
                        'EnableCondition'  => 'Включить условие',
                        'Settings'         => 'Настройки',
                        'Save'             => 'Сохранить',
                        'PostType'         => 'Тип записи',
                        'IsEqualTo'        => 'равно',
                        'Post'             => 'Запись',
                        'AddRuleGroup'     => 'Добавить группу правил',
                        'NoLabel'          => '(нет метки)',
                        'NoName'           => '(нет имени)',
                        'Actions'          => 'Действия',
                        'Or'               => 'или',
                        'And'              => 'и',
                        'Select'           => 'Выбрать',
                        'EnterValue'       => 'Введите значение',
                        'GroupField'        => 'Групповое поле',
                        'RepeaterField'     => 'Повторяющееся поле',
                        'Level'             => 'Уровень',
                        'AddGroupField'     => 'Добавить групповое поле',
                        'DeleteGroupField'  => 'Удалить групповое поле',
                        'AddSubField'       => 'Добавить подполе',
                        'Field'             => 'Поле',
                        'DeleteField'       => 'Удалить поле',
                        'Layout'            => 'Макет',
                        'AddLayout'         => 'Добавить макет',
                        'DeleteLayout'      => 'Удалить макет',

                        /*** Custom Post type related */

                        // Post Type Configuration
                        'PluralLabel'                  => 'Множественное число',
                        'SingularLabel'                => 'Единственное число',
                        'PostTypeKey'                  => 'Ключ типа записи',
                        'Taxonomies'                   => 'Таксономии',
                        'Public'                       => 'Публичный',
                        'VisibleFrontendAdmin'        => 'Видимо на сайте и в панели администрирования',
                        'Hierarchical'                => 'Иерархический',
                        'HierarchicalDescription'     => 'Иерархические типы могут иметь дочерние элементы (например, страницы).',
                        'AdvancedConfiguration'       => 'Расширенные настройки',

                        // General
                        'General'                     => 'Общие',
                        'TitlePlaceholder'            => 'Введите заголовок здесь',
                        'Author'                      => 'Автор',
                        'Comments'                    => 'Комментарии',
                        'Trackbacks'                  => 'Трекбэки',
                        'Editor'                      => 'Редактор',
                        'Excerpt'                     => 'Краткое описание',
                        'PageAttributes'              => 'Атрибуты страницы',
                        'FeaturedImage'               => 'Изображение записи',
                        'CustomFields'                => 'Пользовательские поля',
                        'PostFormats'                 => 'Форматы записей',

                        // Labels
                        'Labels'                      => 'Метки',
                        'MenuName'                    => 'Название меню',
                        'AllItems'                    => 'Все элементы',
                        'EditItem'                    => 'Редактировать элемент',
                        'ViewItem'                    => 'Просмотреть элемент',
                        'ViewItems'                   => 'Просмотреть элементы',
                        'AddNewItem'                  => 'Добавить новый элемент',
                        'AddNew'                      => 'Добавить новый',
                        'NewItem'                     => 'Новый элемент',
                        'ParentItemPrefix'            => 'Родительский элемент:',
                        'SearchItems'                 => 'Поиск элементов',
                        'NoItemsFound'                => 'Элементы не найдены',
                        'NoItemsFoundInTrash'         => 'В корзине нет элементов',
                        'ArchivesNavMenu'             => 'Архивы',
                        'AttributesMetaBox'           => 'Meta-бокс атрибутов',
                        'FeaturedImageMetaBox'        => 'Meta-бокс изображения записи',
                        'SetFeaturedImage'            => 'Установить изображение',
                        'RemoveFeaturedImage'         => 'Удалить изображение',
                        'UseFeaturedImage'            => 'Использовать изображение записи',
                        'InsertIntoMediaButton'       => 'Вставить в запись',
                        'UploadToThisItem'            => 'Загрузить в этот элемент',
                        'FilterItemsList'             => 'Фильтровать список',
                        'FilterItemsByDate'           => 'Фильтровать по дате',
                        'ItemsListNavigation'         => 'Навигация списка',
                        'ItemsList'                   => 'Список элементов',
                        'ItemPublished'               => 'Элемент опубликован',
                        'ItemPublishedPrivately'      => 'Элемент опубликован приватно',
                        'ItemRevertedToDraft'         => 'Элемент возвращён в черновик',
                        'ItemScheduled'               => 'Элемент запланирован',
                        'ItemUpload'                  => 'Загрузка элемента',
                        'ItemLink'                    => 'Ссылка на элемент',
                        'ItemLinkDescription'         => 'Описание ссылки элемента',

                        // UI Toggles
                        'Description'                 => 'Описание',
                        'Active'                      => 'Активный',
                        'Visibility'                  => 'Видимость',
                        'ShowInUI'                    => 'Показывать в интерфейсе',
                        'ShowInAdminMenu'             => 'Показывать в меню админа',
                        'AdminMenuParent'             => 'Родитель меню',
                        'MenuPosition'                => 'Позиция меню',
                        'MenuIcon'                    => 'Иконка меню',
                        'CustomMetaBoxCallback'       => 'Callback пользовательского meta-box',
                        'ShowInAdminBar'              => 'Показывать в админ-баре',
                        'AppearanceMenusSupport'      => 'Поддержка меню (Внешний вид > Меню)',
                        'ExcludeFromSearch'           => 'Исключить из поиска',

                        // URLs
                        'URLs'                        => 'URL-адреса',
                        'PermalinkRewrite'            => 'Переписать ссылку',
                        'FrontURLPrefix'              => 'Префикс фронт-URL',
                        'FeedURL'                     => 'URL канала',
                        'Pagination'                  => 'Нумерация страниц',
                        'Archive'                     => 'Архив',
                        'PubliclyQueryable'           => 'Доступно публично',
                        'QueryVariableSupport'        => 'Поддержка переменных запроса',

                        // Permissions
                        'Permissions'                 => 'Разрешения',
                        'RenameCapabilities'          => 'Переименовать права',
                        'CanExport'                   => 'Можно экспортировать',
                        'DeleteWithUser'              => 'Удаление вместе с пользователем',

                        /*** Custom Taxonomy related */

                        'TaxonomyKey'                   => 'Ключ таксономии',
                        'TaxonomyKeyNote'               => 'Только строчные буквы, подчёркивания или тире. Максимум 32 символа.',
                        'PostTypes'                     => 'Типы записей',
                        'PostTypesNote'                 => 'Типы записей, которые могут использоваться в этой таксономии.',
                        'TaxPublicNote'                 => 'Показывать таксономию на сайте и в админке.',
                        'TaxHierarchicalNote'          => 'Иерархические таксономии могут содержать подтермины (например, категории).',
                        'TaxAdvancedConfigurationNote' => 'Я понимаю, что делаю. Показать все параметры.',

                        'SortTerms'                    => 'Сортировать термины',
                        'SortTermsNote'                => 'Сортировать термины в порядке передачи в `wp_set_object_terms()`?',
                        'DefaultTerm'                  => 'Термин по умолчанию',
                        'DefaultTermNote'              => 'Нельзя удалить. Не будет выбран по умолчанию.',
                        'TaxDescriptionNote'           => 'Описание таксономии.',
                        'TaxActiveNote'                => 'Активные таксономии зарегистрированы в WordPress.',

                        // Labels
                        'MenuLabel'                    => 'Метка меню',
                        'UpdateItem'                   => 'Обновить элемент',
                        'NewItemName'                  => 'Имя нового элемента',
                        'PopularItems'                 => 'Популярные элементы',
                        'SeparateItemsWithCommas'      => 'Разделять элементы запятыми',
                        'AddOrRemoveItems'             => 'Добавить или удалить элементы',
                        'ChooseFromMostUsed'           => 'Выбрать наиболее используемые',
                        'MostUsed'                     => 'Наиболее используемые',
                        'NoTerms'                      => 'Нет терминов',
                        'NameFieldDescription'         => 'Описание поля "Имя" на экране меток.',
                        'SlugFieldDescription'         => 'Описание поля "Слаг" на экране меток.',
                        'DescriptionFieldDescription'  => 'Описание поля "Описание" на экране меток.',
                        'BackToItems'                  => 'Вернуться к элементам',
                        'ItemLinkDescriptionTax'       => 'Описание ссылки таксономии в редакторе',

                        // Visibility
                        'TaxShowInUIDesc'                => 'Разрешает редактировать термины в админке.',
                        'TaxShowInAdminMenuDesc'        => 'Показывать таксономию в боковом меню админки.',
                        'MetaBox'                       => 'Meta-box',
                        'TagsMetaBox'                   => 'Meta-box тегов',
                        'AppearanceMenusSupportDesc'    => 'Разрешает добавление терминов в меню (Внешний вид > Меню).',
                        'TagCloud'                      => 'Облако тегов',
                        'TagCloudDesc'                  => 'Отображать таксономию в виджете облака тегов.',
                        'QuickEdit'                     => 'Быстрое редактирование',
                        'QuickEditDesc'                 => 'Отображать таксономию в быстром/групповом редактировании.',
                        'ShowAdminColumn'               => 'Показывать колонку в админке',
                        'ShowAdminColumnDesc'           => 'Добавляет колонку с таксономией в список записей.',

                        // URLs
                        'PermalinkRewriteDesc'          => 'Выбрать тип постоянной ссылки для этой таксономии, напр. {slug}.',
                        'FrontURLPrefixDesc'            => 'Добавить префикс `WP_Rewrite::$front` к URL.',
                        'TaxHierarchicalURLDesc'        => 'Включать родительские и дочерние термины в URL.',
                        'PubliclyQueryableDesc'         => 'Сделать URL терминов доступными.',
                        'QueryVariableSupportDesc'      => 'Позволяет доступ через query string, напр. {query_var}={term_slug}.',

                        // Permissions
                        'ManageTermsCapability'         => 'Право управлять терминами',
                        'ManageTermsCapabilityDesc'     => 'Права для управления терминами, напр. manage_categories',
                        'EditTermsCapability'           => 'Право редактировать термины',
                        'EditTermsCapabilityDesc'       => 'Права для редактирования терминов, напр. manage_categories',
                        'DeleteTermsCapability'         => 'Право удалять термины',
                        'DeleteTermsCapabilityDesc'     => 'Права для удаления терминов, напр. manage_categories',
                        'AssignTermsCapability'         => 'Право назначать термины',
                        'AssignTermsCapabilityDesc'     => 'Права для назначения терминов, напр. edit_posts',

                        /*** Import/Export */
                        'IMPORT'                        => 'ИМПОРТ',
                        'EXPORT'                        => 'ЭКСПОРТ',
                        'ImportFieldGroups'            => 'Импорт групп полей',
                        'ChooseFile'                   => 'Выбрать файл',
                        'NoFileChosen'                 => 'Файл не выбран',
                        'Import'                       => 'Импортировать',
                        'Export'                       => 'Экспортировать',
                        'SelectFieldGroupsToExport'   => 'Выберите группы полей для экспорта',
                );

                return $response;
        }
}
