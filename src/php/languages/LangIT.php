<?php

namespace Smackcoders\TOOLSENGINE;

if (! defined('ABSPATH'))
	exit; // Exit if accessed directly


class LangIT
{
	private static $italy_instance = null, $media_instance;

	public static function getInstance()
	{
		if (LangIT::$italy_instance == null) {
			LangIT::$italy_instance = new LangIT;
			return LangIT::$italy_instance;
		}
		return LangIT::$italy_instance;
	}

	public static function contents()
	{
		$response = array(

			/*** Field Group type related */

			'Title'            => 'Titolo',
			'EnterTitleHere'   => 'Inserisci il titolo qui',
			'AddField'         => 'Aggiungi campo',
			'FieldLabel'       => 'Etichetta del campo',
			'FieldName'        => 'Nome del campo',
			'FieldType'        => 'Tipo di campo',
			'Label'            => 'Etichetta',
			'Name'             => 'Nome',
			'Instructions'     => 'Istruzioni',
			'Condition'        => 'Condizione',
			'EnableCondition'  => 'Abilita condizione',
			'Settings'         => 'Impostazioni',
			'Save'             => 'Salva',
			'PostType'         => 'Tipo di post',
			'IsEqualTo'        => 'è uguale a',
			'Post'             => 'Articolo',
			'AddRuleGroup'     => 'Aggiungi gruppo di regole',
			'NoLabel'          => '(nessuna etichetta)',
			'NoName'           => '(nessun nome)',
			'Actions'          => 'Azioni',
			'Or'               => 'o',
			'And'              => 'e',
			'Select'           => 'Seleziona',
			'EnterValue'       => 'Inserisci valore',
			'GroupField'        => 'Campo gruppo',
			'RepeaterField'     => 'Campo ripetitore',
			'Level'             => 'Livello',
			'AddGroupField'     => 'Aggiungi campo gruppo',
			'DeleteGroupField'  => 'Elimina campo gruppo',
			'AddSubField'       => 'Aggiungi sotto campo',
			'Field'             => 'Campo',
			'DeleteField'       => 'Elimina campo',
			'Layout'            => 'Layout',
			'AddLayout'         => 'Aggiungi layout',
			'DeleteLayout'      => 'Elimina layout',

			/*** Custom Post type related */

			// Post Type Configuration
			'PluralLabel'                  => 'Etichetta plurale',
			'SingularLabel'                => 'Etichetta singolare',
			'PostTypeKey'                  => 'Chiave del tipo di post',
			'Taxonomies'                   => 'Tassonomie',
			'Public'                       => 'Pubblico',
			'VisibleFrontendAdmin'        => 'Visibile nel frontend e nell’area admin',
			'Hierarchical'                => 'Gerarchico',
			'HierarchicalDescription'     => 'I tipi gerarchici possono avere figli (come le pagine).',
			'AdvancedConfiguration'       => 'Configurazione avanzata',

			// General
			'General'                     => 'Generale',
			'TitlePlaceholder'            => 'Inserisci il titolo qui',
			'Author'                      => 'Autore',
			'Comments'                    => 'Commenti',
			'Trackbacks'                  => 'Trackback',
			'Editor'                      => 'Editor',
			'Excerpt'                     => 'Estratto',
			'PageAttributes'              => 'Attributi della pagina',
			'FeaturedImage'               => 'Immagine in evidenza',
			'CustomFields'                => 'Campi personalizzati',
			'PostFormats'                 => 'Formati del post',

			// Labels
			'Labels'                      => 'Etichette',
			'MenuName'                    => 'Nome del menu',
			'AllItems'                    => 'Tutti gli elementi',
			'EditItem'                    => 'Modifica elemento',
			'ViewItem'                    => 'Visualizza elemento',
			'ViewItems'                   => 'Visualizza elementi',
			'AddNewItem'                  => 'Aggiungi nuovo elemento',
			'AddNew'                      => 'Aggiungi nuovo',
			'NewItem'                     => 'Nuovo elemento',
			'ParentItemPrefix'            => 'Elemento genitore:',
			'SearchItems'                 => 'Cerca elementi',
			'NoItemsFound'                => 'Nessun elemento trovato',
			'NoItemsFoundInTrash'         => 'Nessun elemento trovato nel cestino',
			'ArchivesNavMenu'             => 'Archivio',
			'AttributesMetaBox'           => 'Meta box attributi',
			'FeaturedImageMetaBox'        => 'Meta box immagine in evidenza',
			'SetFeaturedImage'            => 'Imposta immagine in evidenza',
			'RemoveFeaturedImage'         => 'Rimuovi immagine in evidenza',
			'UseFeaturedImage'            => 'Usa come immagine in evidenza',
			'InsertIntoMediaButton'       => 'Inserisci nell’elemento',
			'UploadToThisItem'            => 'Carica in questo elemento',
			'FilterItemsList'             => 'Filtra elenco elementi',
			'FilterItemsByDate'           => 'Filtra per data',
			'ItemsListNavigation'         => 'Navigazione elenco elementi',
			'ItemsList'                   => 'Elenco elementi',
			'ItemPublished'               => 'Elemento pubblicato',
			'ItemPublishedPrivately'      => 'Elemento pubblicato privatamente',
			'ItemRevertedToDraft'         => 'Elemento riportato in bozza',
			'ItemScheduled'               => 'Elemento programmato',
			'ItemUpload'                  => 'Caricamento elemento',
			'ItemLink'                    => 'Link elemento',
			'ItemLinkDescription'         => 'Descrizione del link dell’elemento',

			// UI Toggles
			'Description'                 => 'Descrizione',
			'Active'                      => 'Attivo',
			'Visibility'                  => 'Visibilità',
			'ShowInUI'                    => 'Mostra nell’interfaccia utente',
			'ShowInAdminMenu'             => 'Mostra nel menu di amministrazione',
			'AdminMenuParent'             => 'Menu admin padre',
			'MenuPosition'                => 'Posizione menu',
			'MenuIcon'                    => 'Icona del menu',
			'CustomMetaBoxCallback'       => 'Callback metabox personalizzato',
			'ShowInAdminBar'              => 'Mostra nella barra di amministrazione',
			'AppearanceMenusSupport'      => 'Supporta i menu (Aspetto > Menu)',
			'ExcludeFromSearch'           => 'Escludi dalla ricerca',

			// URLs
			'URLs'                        => 'URL',
			'PermalinkRewrite'            => 'Riscrittura permalink',
			'FrontURLPrefix'              => 'Prefisso URL frontale',
			'FeedURL'                     => 'URL feed',
			'Pagination'                  => 'Paginazione',
			'Archive'                     => 'Archivio',
			'PubliclyQueryable'           => 'Interrogabile pubblicamente',
			'QueryVariableSupport'        => 'Supporto variabile di query',

			// Permissions
			'Permissions'                 => 'Permessi',
			'RenameCapabilities'          => 'Rinomina capacità',
			'CanExport'                   => 'Può esportare',
			'DeleteWithUser'              => 'Elimina con l’utente',

			/*** Custom Taxonomy related */

			'TaxonomyKey'                   => 'Chiave tassonomia',
			'TaxonomyKeyNote'               => 'Solo lettere minuscole, trattini o underscore. Max 32 caratteri.',
			'PostTypes'                     => 'Tipi di contenuto',
			'PostTypesNote'                 => 'Tipi di post associabili a questa tassonomia.',
			'TaxPublicNote'                 => 'Rende la tassonomia visibile nel sito e nel pannello admin.',
			'TaxHierarchicalNote'          => 'Le tassonomie gerarchiche possono avere termini figli (come le categorie).',
			'TaxAdvancedConfigurationNote' => 'So cosa sto facendo. Mostra tutte le opzioni.',

			'SortTerms'                    => 'Ordina termini',
			'SortTermsNote'                => 'Ordinare i termini secondo `wp_set_object_terms()`?',
			'DefaultTerm'                  => 'Termine predefinito',
			'DefaultTermNote'              => 'Termine permanente non eliminabile. Non selezionato di default.',
			'TaxDescriptionNote'           => 'Fornisci una descrizione per questa tassonomia.',
			'TaxActiveNote'                => 'Le tassonomie attive sono registrate in WordPress.',

			// Labels
			'MenuLabel'                    => 'Etichetta del menu',
			'UpdateItem'                   => 'Aggiorna elemento',
			'NewItemName'                  => 'Nome del nuovo elemento',
			'PopularItems'                 => 'Elementi popolari',
			'SeparateItemsWithCommas'      => 'Separa gli elementi con virgole',
			'AddOrRemoveItems'             => 'Aggiungi o rimuovi elementi',
			'ChooseFromMostUsed'           => 'Scegli tra i più usati',
			'MostUsed'                     => 'Più usati',
			'NoTerms'                      => 'Nessun termine',
			'NameFieldDescription'         => 'Descrizione del campo Nome nella schermata tag.',
			'SlugFieldDescription'         => 'Descrizione del campo Slug nella schermata tag.',
			'DescriptionFieldDescription'  => 'Descrizione del campo Descrizione nella schermata tag.',
			'BackToItems'                  => 'Torna agli elementi',
			'ItemLinkDescriptionTax'       => 'Descrizione del link al termine mostrato nell’editor',

			// Visibility
			'TaxShowInUIDesc'                => 'Permette la gestione dei termini dal pannello admin.',
			'TaxShowInAdminMenuDesc'        => 'Mostra la tassonomia nel menu di amministrazione.',
			'MetaBox'                       => 'Meta box',
			'TagsMetaBox'                   => 'Meta box dei tag',
			'AppearanceMenusSupportDesc'    => 'Permette di usare termini nei menu (Aspetto > Menu).',
			'TagCloud'                      => 'Nuvola tag',
			'TagCloudDesc'                  => 'Mostra la tassonomia nel widget tag cloud.',
			'QuickEdit'                     => 'Modifica veloce',
			'QuickEditDesc'                 => 'Abilita modifica rapida/multipla per la tassonomia.',
			'ShowAdminColumn'               => 'Mostra colonna admin',
			'ShowAdminColumnDesc'           => 'Aggiunge una colonna con la tassonomia nella lista dei post.',

			// URLs
			'PermalinkRewriteDesc'          => 'Scegli il tipo di permalink per la tassonomia, es. {slug}.',
			'FrontURLPrefixDesc'            => 'Aggiungi il prefisso `WP_Rewrite::$front` all’URL.',
			'TaxHierarchicalURLDesc'        => 'Mostra termini genitore e figlio nell’URL.',
			'PubliclyQueryableDesc'         => 'Abilita l’accesso all’URL dei termini.',
			'QueryVariableSupportDesc'      => 'Permette accesso ai termini via query string, es. {query_var}={term_slug}.',

			// Permissions
			'ManageTermsCapability'         => 'Permesso per gestire termini',
			'ManageTermsCapabilityDesc'     => 'Nome del permesso per gestire termini, es. manage_categories',
			'EditTermsCapability'           => 'Permesso per modificare termini',
			'EditTermsCapabilityDesc'       => 'Nome del permesso per modificare termini, es. manage_categories',
			'DeleteTermsCapability'         => 'Permesso per eliminare termini',
			'DeleteTermsCapabilityDesc'     => 'Nome del permesso per eliminare termini, es. manage_categories',
			'AssignTermsCapability'         => 'Permesso per assegnare termini',
			'AssignTermsCapabilityDesc'     => 'Nome del permesso per assegnare termini, es. edit_posts',

			/*** Import/Export */
			'IMPORT'                        => 'IMPORTA',
			'EXPORT'                        => 'ESPORTA',
			'ImportFieldGroups'            => 'Importa gruppi di campi',
			'ChooseFile'                   => 'Scegli file',
			'NoFileChosen'                 => 'Nessun file selezionato',
			'Import'                       => 'Importa',
			'Export'                       => 'Esporta',
			'SelectFieldGroupsToExport'   => 'Seleziona i gruppi di campi da esportare',
		);

		return $response;
	}
}
