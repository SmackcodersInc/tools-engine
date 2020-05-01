<?php
namespace Smackcoders\ULTIMATECF;

if ( ! defined( 'ABSPATH' ) ) {
	die;
}
class Taxmenu{
   //var $view = 'add';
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
            self::$fieldInst=UltimateFields::getInstance();
			self::$groupInst = FieldGroup::getInstance();
			self::$helperInst = UltimateHelper::getInstance();
			self::$postInst=PostView::getInstance();
			self::$instance->doHooks();
		}
		return self::$instance;
    }
    public static function doHooks() { 
		
		// actions
        add_action('admin_enqueue_scripts',		array(self::$instance, 'adminEnqueueScripts'));
       add_action('wp_update_nav_menu',		array(self::$instance, 'update_nav_menu'));
		//add_action('acf/validate_save_post',	array(self::$instance, 'acf_validate_save_post'), 5);
		//add_action('wp_nav_menu_item_custom_fields',	array(self::$instance, 'wp_nav_menu_item_custom_fields'), 10, 5);
		//add_action('admin_footer', array(self::$instance, 'admin_footer'), 1);
		// filters
		add_filter('wp_get_nav_menu_items',		array(self::$instance, 'wp_get_nav_menu_items'), 10, 3);
		//add_filter('wp_edit_nav_menu_walker',	array(self::$instance, 'wp_edit_nav_menu_walker'), 10, 2);
    }
   
    public static function wp_get_nav_menu_items( $items, $menu, $args ) {
		self::$instance->set_data('nav_menu_id', $menu->term_id);
		return $items;
    }
    public static function set_data( $name, $value ) {
		self::$instance->data[ $name ] = $value;
	}
    public static function adminEnqueueScripts() {
		
		// validate screen
        if( !self::$instance->isScreen('nav-menus') ) return;
       
		add_action('admin_footer', array(self::$instance, 'adminFooter'), 1);
    }
   
    public static function acf_maybe_get_POST( $key = '', $default = null ) {
	
        return isset( $_POST[$key] ) ? $_POST[$key] : $default;
        
    }
    public static function wp_nav_menu_item_custom_fields( $item_id, $item, $depth, $args, $id = '' ) {
		
		// vars
		$prefix = "menu-item-acf[$item_id]";
		
		// get field groups
		$fieldGroups = self::$groupInst->getFieldGroupsView(array(
			'nav_menu_item' 		=> $item->type,
			'nav_menu_item_id'		=> $item_id,
			'nav_menu_item_depth'	=> $depth
		));
		
		// render
		if( !empty($fieldGroups) ) {
			
			// open
			echo '<div class="acf-menu-item-fields acf-fields -clear">';
			
			// loop
			foreach( $fieldGroups as $fieldGroup ) {
				
				// load fields
				//$fields = acf_get_fields( $field_group );
				
				// bail if not fields
				//if( empty($fields) ) continue;
				
				// change prefix
				//acf_prefix_fields( $fields, $prefix );
				
				// render
				//acf_render_fields( $fields, $item_id, 'div', $field_group['instruction_placement'] );
			}
			
			// close
			echo '</div>';
			
            
            
		}
    }
    public static function update_nav_menu( $menu_id ) {
		
		// vars
		$post_id = self::$instance->getTermPostId( 'nav_menu', $menu_id );
		
		
		// verify and remove nonce
		if( !self::$instance->acf_verify_nonce('nav_menu') ) return $menu_id;
		
			   
	    // validate and show errors
		//self::$instance->acf_validate_save_post( true );
		
		
	    // save
		//acf_save_post( $post_id );
		
		
		// save nav menu items
		self::$instance->update_nav_menu_items( $menu_id );
		
    }
   /* public static function acf_validate_save_post() {
		
		// bail early if no $_POST
		if( empty($_POST['acf']) ) return;
		
		
		// validate
		acf_validate_values( $_POST['acf'], 'acf' );
				
	}*/
	public static function update_nav_menu_items( $menu_id ) {
       
		// bail ealry if not set
		if( empty($_POST['menu-item-acf']) )  return;
		
		
		// loop
		foreach( $_POST['menu-item-acf'] as $post_id => $values ) {
			
			//acf_save_post( $post_id, $values );
				
		}
			
	}
	

    public static function acf_verify_nonce( $value) {
	
        // vars
        $nonce =self::$instance-> acf_maybe_get_POST('_acf_nonce');
        
        
        // bail early nonce does not match (post|user|comment|term)
        if( !$nonce || !wp_verify_nonce($nonce, $value) ) return false;
        
        
        // reset nonce (only allow 1 save)
        $_POST['_acf_nonce'] = false;
        
        
        // return
        return true;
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
    public static function isScreen( $id = '' ) {
        
        // bail early if not defined
        if( !function_exists('get_current_screen') ) {
            return false;
		} 
		
        // vars
        $current_screen = get_current_screen();
        // no screen
        if( !$current_screen ) {
            return false;
        
        
        } elseif( is_array($id) ) { 
            return in_array($current_screen->id, $id);
        
        // string
        } else {
            $id === $current_screen->id;
           
           
            return ($id === $current_screen->id);
        }
    }
    public static function getData($name){ 
        return isset(self::$instance->data[ $name ]) ? self::$instance->data[ $name ] : null;
    }
    
    
     public static function adminFooter() {
		
        // vars
       
		$nav_menu_id = self::$instance->getData('nav_menu_id');
		$post_id = self::$instance-> getTermPostId( 'nav_menu', $nav_menu_id );
		
		
		// get field groups
		$fieldGroups = self::$postInst->getFieldGroupsView(array(
			'nav_menu' => $nav_menu_id
        ));
      

    
        if( !empty($fieldGroups) ) {
		 
            // loop
            foreach( $fieldGroups as $fieldGroup ) {
                
                $fields = self::$fieldInst->acf_get_fields( $fieldGroup );
                
                echo '<div class="acf-menu-settings -'.$fieldGroup['style'].'">';
                
                    echo '<h2>' . $fieldGroup['title'] . '</h2>';
                
                    echo '<div class="acf-fields -left -clear">';
                
                     self:: $postInst-> acf_render_fields( $fields, $post_id, 'div', 'label' );
                
                    echo '</div>';
                
                echo '</div>';
                
            }
            
        }
       //do_action('admin_footer') ;
    
   
    }
   
	
}
//new Taxmenu();
?>