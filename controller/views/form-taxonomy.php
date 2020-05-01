<?php
namespace Smackcoders\ULTIMATECF;

if ( ! defined( 'ABSPATH' ) ) {
	die;
}
class Taxonomy{
	var $view = 'add';
    protected static $instance = null,$plugin,$helperInst,$groupInst,$postInst,$fieldInst;

	/**
	 * PostView constructor.
	 */
	public function __construct()
	{

	}

	/**
	 * PostView Instances
	 */
	public static function getInstance() {
		if ( null == self::$instance ) {
			self::$instance = new self;
			self::$plugin = Plugin::getInstance();
			self::$groupInst = FieldGroup::getInstance();
			self::$fieldInst=UltimateFields::getInstance();
			self::$helperInst = UltimateHelper::getInstance();
			self::$postInst=PostView::getInstance();
			self::$instance->doHooks();
		}
		return self::$instance;
    }
    public static function doHooks(){ 
        add_action( 'admin_enqueue_scripts',array( self::$instance, 'adminEnqueueScripts' ) );
       // add_action('create_term',			array($this, 'save_term'), 10, 3);
		//add_action('edit_term',				array($this, 'save_term'), 10, 3);
    }

    public static function validatePage() {
		
		// global
		global $pagenow;
		
		
		// validate page
		if( $pagenow === 'edit-tags.php' || $pagenow === 'term.php' ) {
			
			return true;
			
		}
		
		
		// return
		return false;		
	}
	public static function adminEnqueueScripts() {
		
		// validate page
		if( !self::$instance->validatePage() ) {
			
			return;
			
		}
		
		
		// vars
		$screen = get_current_screen();
		$taxonomy = $screen->taxonomy;
		error_log(print_r(['screen'=>$taxonomy],true),3,'/var/log/err1.log');
		
		
		
		// actions
		//add_action('admin_footer',					array($this, 'admin_footer'), 10, 1);
		//add_action("{$taxonomy}_add_form_fields", 	array(self::$instance, 'add_term'), 10, 1);
		add_action("{$taxonomy}_edit_form", 		array(self::$instance, 'editTerm'), 10, 2);
		
	}
	public static function editTerm( $term, $taxonomy ) {
		
		// vars
		$post_id = self::$instance->getTermPostId( $term->taxonomy, $term->term_id );
		
		
		
		// update vars
		self::$instance->view = 'edit';
		
		
		// get field groups
		$fieldGroups = self::$groupInst->getFieldGroupsView(array(
			'taxonomy' => $taxonomy
		));
		
		
		
		// render
	if( !empty($fieldGroups) ) { 
		//$posttypes=$fieldGroups['location'][0][0]['param'];
		$posttypes=$fieldGroups['location']['group_0'][0]['rule_0'][0]['param'];
			
			foreach( $fieldGroups as $fieldGroup ) {
				
				// title
				if( $taxonomy=='post_tag' ) {
					if($posttype=$fieldGroup['location']['group_0'][0]['rule_0'][2]['value']=='tag'  ){
						echo '<h2>' . $fieldGroup['title'] . '</h2>';
						echo '<table>';
						$fields =self::$fieldInst-> acf_get_fields( $fieldGroup );
						echo self::$postInst->acf_render_fields( $fields, $post_id, 'tr', 'field' );
					echo '</table>';
				}
			}
			else if ($taxonomy=='category'){
				if($posttype=$fieldGroup['location']['group_0'][0]['rule_0'][2]['value']=='category'  ){
					echo '<h2>' . $fieldGroup['title'] . '</h2>';
					echo '<table class="form-table">';
					$fields =self::$fieldInst-> acf_get_fields( $fieldGroup );
					self::$postInst->acf_render_fields( $fields, $post_id, 'tr', 'field' );
				echo '</table>';
			}

			}
				 
				
				// fields
				echo '<table class="form-table">';
					//$fields = acf_get_fields( $field_group );
					//acf_render_fields( $fields, $post_id, 'tr', 'field' );
				echo '</table>';
				
			}
			
		}
		
	}
	
	/*public static function add_term( $taxonomy ) {
		
		// vars
		$post_id = acf_get_term_post_id( $taxonomy, 0 );
		
		
		// update vars
		self::$instance->view = 'add';
		
		
		// get field groups
		$fieldGroups = self::$groupInst->getFieldGroupView(array(
			'taxonomy' => $taxonomy
		));
		
		
		// render
		if( !empty($fieldGroups) ) {
			

			// data
			acf_form_data(array( 
				'screen'	=> 'taxonomy',
				'post_id'	=> $post_id, 
			));
			
			// wrap
			echo '<div id="acf-term-fields" class="acf-fields -clear">';
			add_meta_box( self::$postInst->$id, self::$postInst->$title, array($this, 'renderMetaBox'),self::$postInst->$post_type, self::$postInst->$context, self::$postInst->$priority );
			// loop
			/*foreach( $fieldGroups as $field_group ) {
				$fields = acf_get_fields( $field_group );
				acf_render_fields( $fields, $post_id, 'div', 'field' );
			}*/
			
			// wrap
			//echo '</div>';
			
		//}*/
		public static function formData( $data = array() ) {
			
			// Apply defaults.
			$data = wp_parse_args($data, array(
				
				/** @type string The current screen (post, user, taxonomy, etc). */
				'screen' => 'post',
				
				/** @type int|string The ID of current post being edited. */
				'post_id' => 0,
				
				/** @type bool Enables AJAX validation. */
				'validation' => true,
			));
			
			// Create nonce using screen.
			$data['nonce'] = wp_create_nonce( $data['screen'] );
			
			// Append "changed" input used within "_wp_post_revision_fields" action.
			$data['changed'] = 0;
			
			
			// Set data.
			self::$instance->setFormData( $data );
			
			// Render HTML
				
		}
		/**
		 * acf_save_post
		 *
		 * Saves the $_POST data.
		 *
		 * @date	15/10/13
		 * @since	5.0.0
		 *
		 * @param	int|string $post_id The post id.
		 * @param	array $values An array of values to override $_POST.
		 * @return	bool True if save was successful.
		 */
		/*function acf_save_post( $post_id = 0, $values = null ) {
			
			// Override $_POST data with $values.
			if( $values !== null ) {
				$_POST['ultimate-field-group'] = $values;
			}
			
			// Bail early if no data to save.
			if( empty($_POST['ultimate-field-group']) ) {
				return false;
			}
			
			// Set form data (useful in various filters/actions).
			acf_set_form_data( 'post_id', $post_id );
			
			// Filter $_POST data for users without the 'unfiltered_html' capability.
		/*	if( !acf_allow_unfiltered_html() ) {
				$_POST['acf'] = wp_kses_post_deep( $_POST['acf'] );
			}*/
			
			// Do generic action.
			//do_action( 'acf/save_post', $post_id );
			
			// Return true.
			//return true;
		//}
		public static function setFormData( $name = '', $data = false ) {
			return self::$instance->getStore( 'form' )->set( $name, $data );
		}
		public static function getStore( $name = '' ) {
			global $acf_stores;
			return isset( $acf_stores[ $name ] ) ? $acf_stores[ $name ] : false; 
			
		}
		
		public static function getTermPostId( $taxonomy, $term_id ) {
	        
			// WP < 4.4
			if( !self::$instance->issetTermmeta() ) {
				
				return $taxonomy . '_' . $term_id;
				
			}
			
			
			// return
			return 'term_' . $term_id;
			
		}
		public static function issetTermmeta( $taxonomy = '' ) {
	
			// bail ealry if no table
		//	if( get_option('db_version') < 34370 ) return false;
			
			
			// check taxonomy
			if( $taxonomy && !taxonomy_exists($taxonomy) ) return false;
			
			
			// return
			return true;
				
		}		
		
	
	}


?>