<?php

namespace Smackcoders\TOOLSENGINE;

if (! defined('ABSPATH'))
        exit; // Exit if accessed directly


class LangPT
{
        private static $portuguese_instance = null, $media_instance;

        public static function getInstance()
        {
                if (LangPT::$portuguese_instance == null) {
                        LangPT::$portuguese_instance = new LangPT;
                        return LangPT::$portuguese_instance;
                }
                return LangPT::$portuguese_instance;
        }

        public static function contents()
        {
                $response = array(

                        /*** Relacionado ao tipo de Grupo de Campos */

                        'Title'            => 'Título',
                        'EnterTitleHere'   => 'Introduza o título aqui',
                        'AddField'         => 'Adicionar campo',
                        'FieldLabel'       => 'Etiqueta do campo',
                        'FieldName'        => 'Nome do campo',
                        'FieldType'        => 'Tipo de campo',
                        'Label'            => 'Etiqueta',
                        'Name'             => 'Nome',
                        'Instructions'     => 'Instruções',
                        'Condition'        => 'Condição',
                        'EnableCondition'  => 'Ativar condição',
                        'Settings'         => 'Definições',
                        'Save'             => 'Guardar',
                        'PostType'         => 'Tipo de publicação',
                        'IsEqualTo'        => 'é igual a',
                        'Post'             => 'Publicação',
                        'AddRuleGroup'     => 'Adicionar grupo de regras',
                        'NoLabel'          => '(sem etiqueta)',
                        'NoName'           => '(sem nome)',
                        'Actions'          => 'Ações',
                        'Or'               => 'ou',
                        'And'              => 'e',
                        'Select'           => 'Selecionar',
                        'EnterValue'       => 'Introduzir valor',
                        'GroupField'        => 'Campo de grupo',
                        'RepeaterField'     => 'Campo repetidor',
                        'Level'             => 'Nível',
                        'AddGroupField'     => 'Adicionar campo de grupo',
                        'DeleteGroupField'  => 'Excluir campo de grupo',
                        'AddSubField'       => 'Adicionar subcampo',
                        'Field'             => 'Campo',
                        'DeleteField'       => 'Excluir campo',
                        'Layout'            => 'Layout',
                        'AddLayout'         => 'Adicionar layout',
                        'DeleteLayout'      => 'Excluir layout',

                        /*** Relacionado ao Custom Post Type */

                        // Configuração do Tipo de Publicação
                        'PluralLabel'                  => 'Rótulo plural',
                        'SingularLabel'                => 'Rótulo singular',
                        'PostTypeKey'                  => 'Chave do tipo de publicação',
                        'Taxonomies'                   => 'Taxonomias',
                        'Public'                       => 'Público',
                        'VisibleFrontendAdmin'        => 'Visível no site e no painel de administração',
                        'Hierarchical'                => 'Hierárquico',
                        'HierarchicalDescription'     => 'Tipos hierárquicos podem ter filhos (como páginas).',
                        'AdvancedConfiguration'       => 'Configuração avançada',

                        // Geral
                        'General'                     => 'Geral',
                        'TitlePlaceholder'            => 'Introduza o título aqui',
                        'Author'                      => 'Autor',
                        'Comments'                    => 'Comentários',
                        'Trackbacks'                  => 'Trackbacks',
                        'Editor'                      => 'Editor',
                        'Excerpt'                     => 'Excerto',
                        'PageAttributes'              => 'Atributos da página',
                        'FeaturedImage'               => 'Imagem em destaque',
                        'CustomFields'                => 'Campos personalizados',
                        'PostFormats'                 => 'Formatos de publicação',

                        // Etiquetas
                        'Labels'                      => 'Rótulos',
                        'MenuName'                    => 'Nome do menu',
                        'AllItems'                    => 'Todos os itens',
                        'EditItem'                    => 'Editar item',
                        'ViewItem'                    => 'Ver item',
                        'ViewItems'                   => 'Ver itens',
                        'AddNewItem'                  => 'Adicionar novo item',
                        'AddNew'                      => 'Adicionar novo',
                        'NewItem'                     => 'Novo item',
                        'ParentItemPrefix'            => 'Item pai:',
                        'SearchItems'                 => 'Pesquisar itens',
                        'NoItemsFound'                => 'Nenhum item encontrado',
                        'NoItemsFoundInTrash'         => 'Nenhum item encontrado no lixo',
                        'ArchivesNavMenu'             => 'Arquivos',
                        'AttributesMetaBox'           => 'Meta-box de atributos',
                        'FeaturedImageMetaBox'        => 'Meta-box da imagem em destaque',
                        'SetFeaturedImage'            => 'Definir imagem em destaque',
                        'RemoveFeaturedImage'         => 'Remover imagem em destaque',
                        'UseFeaturedImage'            => 'Usar como imagem em destaque',
                        'InsertIntoMediaButton'       => 'Inserir no item',
                        'UploadToThisItem'            => 'Carregar neste item',
                        'FilterItemsList'             => 'Filtrar lista de itens',
                        'FilterItemsByDate'           => 'Filtrar itens por data',
                        'ItemsListNavigation'         => 'Navegação da lista de itens',
                        'ItemsList'                   => 'Lista de itens',
                        'ItemPublished'               => 'Item publicado',
                        'ItemPublishedPrivately'      => 'Item publicado de forma privada',
                        'ItemRevertedToDraft'         => 'Item rebaixado a rascunho',
                        'ItemScheduled'               => 'Item agendado',
                        'ItemUpload'                  => 'Carregar item',
                        'ItemLink'                    => 'Link do item',
                        'ItemLinkDescription'         => 'Descrição do link deste item',

                        // Alternar Interface
                        'Description'                 => 'Descrição',
                        'Active'                      => 'Ativo',
                        'Visibility'                  => 'Visibilidade',
                        'ShowInUI'                    => 'Mostrar na interface',
                        'ShowInAdminMenu'             => 'Mostrar no menu de administração',
                        'AdminMenuParent'             => 'Menu-Admin Pai',
                        'MenuPosition'                => 'Posição no menu',
                        'MenuIcon'                    => 'Ícone do menu',
                        'CustomMetaBoxCallback'       => 'Callback de meta-box personalizada',
                        'ShowInAdminBar'              => 'Mostrar na barra de administração',
                        'AppearanceMenusSupport'      => 'Suporte a menus (Aparência > Menus)',
                        'ExcludeFromSearch'           => 'Excluir da pesquisa',

                        // URLs
                        'URLs'                        => 'URLs',
                        'PermalinkRewrite'            => 'Reescrita de permalinks',
                        'FrontURLPrefix'              => 'Prefixo da URL frontal',
                        'FeedURL'                     => 'URL do feed',
                        'Pagination'                  => 'Paginação',
                        'Archive'                     => 'Arquivo',
                        'PubliclyQueryable'           => 'Consultável publicamente',
                        'QueryVariableSupport'        => 'Suporte a variáveis de consulta',

                        // Permissões
                        'Permissions'                 => 'Permissões',
                        'RenameCapabilities'          => 'Renomear capacidades',
                        'CanExport'                   => 'Pode exportar',
                        'DeleteWithUser'              => 'Eliminar com o usuário',

                        /*** Relacionado a Taxonomia Personalizada */

                        'TaxonomyKey'                   => 'Chave de taxonomia',
                        'TaxonomyKeyNote'               => 'Use apenas letras minúsculas, underlines ou hífens. Máximo 32 caracteres.',
                        'PostTypes'                     => 'Tipos de publicação',
                        'PostTypesNote'                 => 'Tipos de publicação que podem ser classificados com esta taxonomia.',
                        'TaxPublicNote'                 => 'Torna a taxonomia visível no site e na administração.',
                        'TaxHierarchicalNote'          => 'Taxonomias hierárquicas podem ter termos filhos (como categorias).',
                        'TaxAdvancedConfigurationNote' => 'Sei o que estou a fazer. Mostrar todas opções.',

                        'SortTerms'                    => 'Ordenar termos',
                        'SortTermsNote'                => 'Ordenar termos seguindo `wp_set_object_terms()`?',
                        'DefaultTerm'                  => 'Termo padrão',
                        'DefaultTermNote'              => 'Termo permanente que não pode ser eliminado. Não será pré-selecionado.',
                        'TaxDescriptionNote'           => 'Resumo descritivo da taxonomia.',
                        'TaxActiveNote'                => 'Taxonomias ativas estão registadas e disponíveis no WordPress.',

                        // Etiquetas
                        'MenuLabel'                    => 'Etiqueta de menu',
                        'UpdateItem'                   => 'Atualizar item',
                        'NewItemName'                  => 'Nome do novo item',
                        'PopularItems'                 => 'Itens populares',
                        'SeparateItemsWithCommas'      => 'Separar itens com vírgulas',
                        'AddOrRemoveItems'             => 'Adicionar ou remover itens',
                        'ChooseFromMostUsed'           => 'Escolher dos mais utilizados',
                        'MostUsed'                     => 'Mais utilizado',
                        'NoTerms'                      => 'Nenhum termo',
                        'NameFieldDescription'         => 'Descrição do campo Nome no ecrã de etiquetas.',
                        'SlugFieldDescription'         => 'Descrição do campo Slug no ecrã de etiquetas.',
                        'DescriptionFieldDescription'  => 'Descrição do campo Descrição no ecrã de etiquetas.',
                        'BackToItems'                  => 'Voltar aos itens',
                        'ItemLinkDescriptionTax'       => 'Descrição do link da taxonomia no editor',

                        // Visibilidade
                        'TaxShowInUIDesc'                => 'Permite gerir termos na área de administração.',
                        'TaxShowInAdminMenuDesc'        => 'Mostra a taxonomia no menu lateral de administração.',
                        'MetaBox'                       => 'Meta-box',
                        'TagsMetaBox'                   => 'Meta-box de etiquetas',
                        'AppearanceMenusSupportDesc'    => 'Permite adicionar termos aos menus (Aparência > Menus).',
                        'TagCloud'                      => 'Nuvem de etiquetas',
                        'TagCloudDesc'                  => 'Mostra a taxonomia no widget de nuvem de etiquetas.',
                        'QuickEdit'                     => 'Edição rápida',
                        'QuickEditDesc'                 => 'Mostra a taxonomia na edição rápida/em massa.',
                        'ShowAdminColumn'               => 'Mostrar coluna na administração',
                        'ShowAdminColumnDesc'           => 'Adiciona coluna da taxonomia na lista de publicações.',

                        // URLs
                        'PermalinkRewriteDesc'          => 'Selecione o tipo de permalink a usar para esta taxonomia. Ex: {slug}.',
                        'FrontURLPrefixDesc'            => 'Altera a estrutura de permalink usando `WP_Rewrite::$front` prefix.',
                        'TaxHierarchicalURLDesc'        => 'Mostrar termos pai-filho nas URLs.',
                        'PubliclyQueryableDesc'         => 'Permite aceder a URLs de termos via query string.',
                        'QueryVariableSupportDesc'      => 'Permite aceder a termos com URLs não amigáveis, ex: {query_var}={term_slug}.',

                        // Permissões
                        'ManageTermsCapability'         => 'Permissão para gerir termos',
                        'ManageTermsCapabilityDesc'     => 'Capacidade utilizada para gerir termos nesta taxonomia. Ex: manage_categories',
                        'EditTermsCapability'           => 'Permissão para editar termos',
                        'EditTermsCapabilityDesc'       => 'Capacidade utilizada para editar termos nesta taxonomia. Ex: manage_categories',
                        'DeleteTermsCapability'         => 'Permissão para eliminar termos',
                        'DeleteTermsCapabilityDesc'     => 'Capacidade utilizada para eliminar termos nesta taxonomia. Ex: manage_categories',
                        'AssignTermsCapability'         => 'Permissão para atribuir termos',
                        'AssignTermsCapabilityDesc'     => 'Capacidade utilizada para atribuir termos nesta taxonomia. Ex: edit_posts',

                        /*** Importar/Exportar */
                        'IMPORT'                        => 'IMPORTAR',
                        'EXPORT'                        => 'EXPORTAR',
                        'ImportFieldGroups'            => 'Importar grupos de campos',
                        'ChooseFile'                   => 'Escolher ficheiro',
                        'NoFileChosen'                 => 'Nenhum ficheiro escolhido',
                        'Import'                       => 'Importar',
                        'Export'                       => 'Exportar',
                        'SelectFieldGroupsToExport'   => 'Selecione os grupos de campos para exportar',
                );

                return $response;
        }
}
