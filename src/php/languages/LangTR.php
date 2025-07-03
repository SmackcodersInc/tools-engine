<?php

namespace Smackcoders\TOOLSENGINE;

if (! defined('ABSPATH'))
        exit; // Exit if accessed directly


class LangTR
{
        private static $turkish_instance = null, $media_instance;

        public static function getInstance()
        {
                if (LangTR::$turkish_instance == null) {
                        LangTR::$turkish_instance = new LangTR;
                        return LangTR::$turkish_instance;
                }
                return LangTR::$turkish_instance;
        }

        public static function contents()
        {
                $response = array(

                        /*** Alan Grubu ile ilgili */

                        'Title'            => 'Başlık',
                        'EnterTitleHere'   => 'Başlığı buraya girin',
                        'AddField'         => 'Alan ekle',
                        'FieldLabel'       => 'Alan etiketi',
                        'FieldName'        => 'Alan adı',
                        'FieldType'        => 'Alan türü',
                        'Label'            => 'Etiket',
                        'Name'             => 'Ad',
                        'Instructions'     => 'Talimatlar',
                        'Condition'        => 'Koşul',
                        'EnableCondition'  => 'Koşulu etkinleştir',
                        'Settings'         => 'Ayarlar',
                        'Save'             => 'Kaydet',
                        'PostType'         => 'Yazı türü',
                        'IsEqualTo'        => 'eşittir',
                        'Post'             => 'Yazı',
                        'AddRuleGroup'     => 'Kural grubu ekle',
                        'NoLabel'          => '(etiket yok)',
                        'NoName'           => '(isim yok)',
                        'Actions'          => 'İşlemler',
                        'Or'               => 'veya',
                        'And'              => 've',
                        'Select'           => 'Seç',
                        'EnterValue'       => 'Değer girin',
                        'GroupField'        => 'Grup Alanı',
                        'RepeaterField'     => 'Tekrarlayıcı Alan',
                        'Level'             => 'Seviye',
                        'AddGroupField'     => 'Grup Alanı Ekle',
                        'DeleteGroupField'  => 'Grup Alanını Sil',
                        'AddSubField'       => 'Alt Alan Ekle',
                        'Field'             => 'Alan',
                        'DeleteField'       => 'Alanı Sil',
                        'Layout'            => 'Düzen',
                        'AddLayout'         => 'Düzen Ekle',
                        'DeleteLayout'      => 'Düzeni Sil',

                        /*** Özel Yazı Türü ile ilgili */

                        'PluralLabel'                  => 'Çoğul etiket',
                        'SingularLabel'                => 'Tekil etiket',
                        'PostTypeKey'                  => 'Yazı türü anahtarı',
                        'Taxonomies'                   => 'Sınıflandırmalar',
                        'Public'                       => 'Genel',
                        'VisibleFrontendAdmin'        => 'Sitede ve yönetici panelinde görünür',
                        'Hierarchical'                => 'Hiyerarşik',
                        'HierarchicalDescription'     => 'Hiyerarşik türler alt öğelere sahip olabilir (sayfalar gibi).',
                        'AdvancedConfiguration'       => 'Gelişmiş yapılandırma',

                        'General'                     => 'Genel',
                        'TitlePlaceholder'            => 'Başlığı buraya girin',
                        'Author'                      => 'Yazar',
                        'Comments'                    => 'Yorumlar',
                        'Trackbacks'                  => 'Trackback',
                        'Editor'                      => 'Editör',
                        'Excerpt'                     => 'Özet',
                        'PageAttributes'              => 'Sayfa öznitelikleri',
                        'FeaturedImage'               => 'Öne çıkan görsel',
                        'CustomFields'                => 'Özel alanlar',
                        'PostFormats'                 => 'Yazı formatları',

                        'Labels'                      => 'Etiketler',
                        'MenuName'                    => 'Menü Adı',
                        'AllItems'                    => 'Tüm Öğeler',
                        'EditItem'                    => 'Öğeyi Düzenle',
                        'ViewItem'                    => 'Öğeyi Görüntüle',
                        'ViewItems'                   => 'Öğeleri Görüntüle',
                        'AddNewItem'                  => 'Yeni Öğe Ekle',
                        'AddNew'                      => 'Yeni Ekle',
                        'NewItem'                     => 'Yeni Öğe',
                        'ParentItemPrefix'            => 'Üst Öğesi:',
                        'SearchItems'                 => 'Öğeleri Ara',
                        'NoItemsFound'                => 'Öğe bulunamadı',
                        'NoItemsFoundInTrash'         => 'Çöpte öğe bulunamadı',
                        'ArchivesNavMenu'             => 'Arşivler',
                        'AttributesMetaBox'           => 'Öznitelikler Meta Kutusu',
                        'FeaturedImageMetaBox'        => 'Öne Çıkan Görsel Meta Kutusu',
                        'SetFeaturedImage'            => 'Öne çıkarılan görseli ayarla',
                        'RemoveFeaturedImage'         => 'Öne çıkan görseli kaldır',
                        'UseFeaturedImage'            => 'Öne çıkan görsel olarak kullan',
                        'InsertIntoMediaButton'       => 'Öğeye ekle',
                        'UploadToThisItem'            => 'Bu öğeye yükle',
                        'FilterItemsList'             => 'Öğe listesini filtrele',
                        'FilterItemsByDate'           => 'Tarihe göre filtrele',
                        'ItemsListNavigation'         => 'Öğe listesi gezintisi',
                        'ItemsList'                   => 'Öğe Listesi',
                        'ItemPublished'               => 'Öğe yayınlandı',
                        'ItemPublishedPrivately'      => 'Öğe özel olarak yayınlandı',
                        'ItemRevertedToDraft'         => 'Öğe taslağa döndürüldü',
                        'ItemScheduled'               => 'Öğe planlandı',
                        'ItemUpload'                  => 'Öğe yükleme',
                        'ItemLink'                    => 'Öğe bağlantısı',
                        'ItemLinkDescription'         => 'Bu öğe için bağlantı açıklaması',

                        'Description'                 => 'Açıklama',
                        'Active'                      => 'Etkin',
                        'Visibility'                  => 'Görünürlük',
                        'ShowInUI'                    => 'Arayüzde göster',
                        'ShowInAdminMenu'             => 'Yönetici menüsünde göster',
                        'AdminMenuParent'             => 'Yönetici menüsü üstü',
                        'MenuPosition'                => 'Menü pozisyonu',
                        'MenuIcon'                    => 'Menü simgesi',
                        'CustomMetaBoxCallback'       => 'Özel meta kutusu çağrısı',
                        'ShowInAdminBar'              => 'Yönetici çubuğunda göster',
                        'AppearanceMenusSupport'      => 'Görünüm > Menüler desteği',
                        'ExcludeFromSearch'           => 'Aramadan çıkar',

                        'URLs'                        => 'URL’ler',
                        'PermalinkRewrite'            => 'Kalıcı bağlantıyı yeniden yaz',
                        'FrontURLPrefix'              => 'Ön uç URL ön eki',
                        'FeedURL'                     => 'Besleme URL’si',
                        'Pagination'                  => 'Sayfalandırma',
                        'Archive'                     => 'Arşiv',
                        'PubliclyQueryable'           => 'Halka açık sorgulanabilir',
                        'QueryVariableSupport'        => 'Sorgu değişkeni desteği',

                        'Permissions'                 => 'İzinler',
                        'RenameCapabilities'          => 'İzin adını değiştir',
                        'CanExport'                   => 'Dışa aktarılabilir',
                        'DeleteWithUser'              => 'Kullanıcıyla birlikte sil',

                        'TaxonomyKey'                   => 'Sınıflandırma Anahtarı',
                        'TaxonomyKeyNote'               => 'Altta çizili veya tireli küçük harfler kullanın. Maks. 32 karakter.',
                        'PostTypes'                     => 'Yazı Türleri',
                        'PostTypesNote'                 => 'Bu sınıflandırmaya atanabilecek yazı türleri.',
                        'TaxPublicNote'                 => 'Sınıflandırmayı ön uçta ve yönetici panelinde görünür yap.',
                        'TaxHierarchicalNote'          => 'Hiyerarşik sınıflandırmalar alt terimler içerebilir.',
                        'TaxAdvancedConfigurationNote' => 'Ne yaptığımı biliyorum. Tüm seçenekleri göster.',

                        'SortTerms'                    => 'Terimleri sırala',
                        'SortTermsNote'                => '`wp_set_object_terms()` sırasına göre sırala mı?',
                        'DefaultTerm'                  => 'Varsayılan Terim',
                        'DefaultTermNote'              => 'Silinemez ve varsayılan olarak seçilmez.',
                        'TaxDescriptionNote'           => 'Sınıflandırma için açıklayıcı özet.',
                        'TaxActiveNote'                => 'Aktif sınıflandırmalar WordPress’e kayıtlıdır.',

                        'MenuLabel'                    => 'Menü Etiketi',
                        'UpdateItem'                   => 'Öğeyi Güncelle',
                        'NewItemName'                  => 'Yeni Öğenin Adı',
                        'PopularItems'                 => 'Popüler Öğeler',
                        'SeparateItemsWithCommas'      => 'Öğeleri virgülle ayır',
                        'AddOrRemoveItems'             => 'Öğeleri ekle veya çıkar',
                        'ChooseFromMostUsed'           => 'En çok kullanılanlardan seç',
                        'MostUsed'                     => 'En Çok Kullanılan',
                        'NoTerms'                      => 'Terim yok',
                        'NameFieldDescription'         => 'Etiket ekranındaki “Ad” alanı açıklaması.',
                        'SlugFieldDescription'         => 'Etiket ekranındaki “Slug” alanı açıklaması.',
                        'DescriptionFieldDescription'  => 'Etiket ekranındaki “Açıklama” alanı açıklaması.',
                        'BackToItems'                  => 'Öğelere Geri Dön',
                        'ItemLinkDescriptionTax'       => 'Editörde görünen sınıflandırma bağlantısı açıklaması',

                        'TaxShowInUIDesc'                => 'Termler yönetici alanında düzenlenebilir.',
                        'TaxShowInAdminMenuDesc'        => 'Sınıflandırmayı yönetici yan menüsünde göster.',
                        'MetaBox'                       => 'Meta Kutusu',
                        'TagsMetaBox'                   => 'Etiket Meta Kutusu',
                        'AppearanceMenusSupportDesc'    => 'Ön uçta Kullanıcılar > Menü’de terimler kullanılabilir.',
                        'TagCloud'                      => 'Etiket Bulutu',
                        'TagCloudDesc'                  => 'Etiket bulutu bileşeninde sınıflandırmayı görüntüler.',
                        'QuickEdit'                     => 'Hızlı Düzenle',
                        'QuickEditDesc'                 => 'Hızlı/toplu düzenleme panelinde sınıflandırmayı göster.',
                        'ShowAdminColumn'               => 'Yönetici Sütununu Göster',
                        'ShowAdminColumnDesc'           => 'Yazı listesinde sınıflandırma sütunu ekler.',

                        'PermalinkRewriteDesc'          => 'Bu sınıflandırma için kalıcı bağlantı türünü seçin. Örn. {slug}.',
                        'FrontURLPrefixDesc'            => 'URL yapısına `WP_Rewrite::$front` öneki ekleyin.',
                        'TaxHierarchicalURLDesc'        => 'URL’de üst-alt terimleri dahil edin.',
                        'PubliclyQueryableDesc'         => 'Terim URL’lerine sorgu ile erişime izin verin.',
                        'QueryVariableSupportDesc'      => 'Terimlere `{query_var}={term_slug}` ile erişime izin verin.',

                        'ManageTermsCapability'         => 'Terimleri Yönetme İzni',
                        'ManageTermsCapabilityDesc'     => 'Bu sınıflandırmanın terimlerini yönetmek için gereken izin.',
                        'EditTermsCapability'           => 'Terimleri Düzenleme İzni',
                        'EditTermsCapabilityDesc'       => 'Terimleri düzenlemek için gereken izin.',
                        'DeleteTermsCapability'         => 'Terimleri Silme İzni',
                        'DeleteTermsCapabilityDesc'     => 'Terimleri silmek için gereken izin.',
                        'AssignTermsCapability'         => 'Terimleri Atama İzni',
                        'AssignTermsCapabilityDesc'     => 'Terimleri atamak için gereken izin.',

                        'IMPORT'                        => 'İÇE AKTAR',
                        'EXPORT'                        => 'DIŞA AKTAR',
                        'ImportFieldGroups'            => 'Alan Gruplarını İçe Aktar',
                        'ChooseFile'                   => 'Dosya Seç',
                        'NoFileChosen'                 => 'Dosya Seçilmedi',
                        'Import'                       => 'İçe Aktar',
                        'Export'                       => 'Dışa Aktar',
                        'SelectFieldGroupsToExport'   => 'Dışa Aktarılacak Alan Gruplarını Seçin',
                );

                return $response;
        }
}
