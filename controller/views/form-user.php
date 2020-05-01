<?php
namespace Smackcoders\ULTIMATECF;

if ( ! defined( 'ABSPATH' ) ) {
	die;
}
class Users{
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
            self::$helperInst = UltimateHelper::getInstance();
            self::$fieldInst=UltimateFields::getInstance();
			self::$postInst=PostView::getInstance();
			self::$instance->doHooks();
		}
		return self::$instance;
    }
    public static function doHooks(){ 
        add_action( 'admin_enqueue_scripts',array( self::$instance, 'adminEnqueueScripts' ) );
        add_action('login_form_register', 			array(self::$instance, 'login_form_register'));
		
		// render
		add_action('show_user_profile', 			array(self::$instance, 'render_edit'));
		add_action('edit_user_profile',				array(self::$instance, 'render_edit'));
		add_action('user_new_form',					array(self::$instance, 'render_new'));
		add_action('register_form',					array(self::$instance, 'render_register'));
		
		// save
		add_action('user_register',					array(self::$instance, 'save_user'));
		add_action('profile_update',				array(self::$instance, 'save_user'));
       // add_action('create_term',			array($this, 'save_term'), 10, 3);
		//add_action('edit_term',				array($this, 'save_term'), 10, 3);
    }

    public static function validatePage() {
		
		// global
		global $pagenow;
		
		
		// validate page
		if( $pagenow !=='profile.php' || $pagenow !=='user-edit.php' ){
			
			return true;
			
		}
		
		
		// return
		return false;		
	}
	public static function adminEnqueueScripts() {
		if( !self::$instance->acf_is_screen(array('profile', 'user', 'user-edit')) ) {
			return;
		}
		// validate page
		if( !self::$instance->validatePage() ) {
		
			return;
			
		}
		
       
		// vars
       /* $screen = get_current_screen();
        error_log(print_r(['screen'=>$screen],true),3,'/var/log/err1.log');
        //die('900');
		$taxonomy = $screen->taxonomy;*/
		
		
        add_action('edit_user_profile',array(self::$instance,'edit_profile'),10,2);
        
		
		// actions
		//add_action('admin_footer',					array($this, 'admin_footer'), 10, 1);
		//add_action("{$taxonomy}_add_form_fields", 	array(self::$instance, 'add_term'), 10, 1);
		//add_action("{$taxonomy}_edit_form", 		array(self::$instance, 'editTerm'), 10, 2);
        
    }
    public static function acf_is_screen( $id = '' ) {
	
        // bail early if not defined
        if( !function_exists('get_current_screen') ) {
            return false;
        }
        
        // vars
        $current_screen = get_current_screen();
        
        // no screen
        if( !$current_screen ) {
            return false;
        
        // array
        } elseif( is_array($id) ) {
            return in_array($current_screen->id, $id);
        
        // string
        } else {
            return ($id === $current_screen->id);
        }
    }
    
  public static function edit_profile(){ die('90');
    self::$instance->render(array(
        'user_id'	=> 0,
        'view'		=> 'register',
        'el'		=> 'div'
    ));
    /*$fieldGroups = self::$groupInst->getFieldGroupsView(array(
        'post_id'	=> $post->ID, 
        'post_type'	=> $post_type
    ));
    //print_r($fieldGroups);
    if( $fieldGroups ) {
        foreach( $fieldGroups as $fieldGroup ) {	
              
            $id = "ultimate-{$fieldGroup['key']}";			
            $title = $fieldGroup['title'];				
            $context = $fieldGroup['position'];		
            $priority = 'high';	
            //error_log(print_r(['$locations'=>$fieldGroup['location']],true),3,'/var/log/err1.log');
            $posttypes=$fieldGroup['location']['group_0'][0]['rule_0'][0]['param'];
            //error_log(print_r(['$posttypes'=>$posttypes],true),3,'/var/log/err1.log');
            $operator=$fieldGroup['location']['group_0'][0]['rule_0'][1]['operator'];
            //error_log(print_r(['$operator'=>$operator],true),3,'/var/log/err1.log');
            $posttype=$fieldGroup['location']['group_0'][0]['rule_0'][2]['value']; 
            //error_log(print_r(['location'=>$posttype],true),3,'/var/log/err1.log');
            $postarray[]=$posttypes;
            if($context=='Normal (after content)'){
                $context='normal';
            }
    if($posttypes=='User Form'){
        echo '<h2>' . $fieldGroup['title'] . '</h2>';
						echo '<table>';
						$fields =self::$fieldInst-> acf_get_fields( $fieldGroup );
						echo self::$postInst->acf_render_fields( $fields, $post_id, 'tr', 'field' );
					echo '</table>';
    }
  }  

}*/
  }
public static function render_edit( $user ) {
		
    // add compatibility with front-end user profile edit forms such as bbPress
   
    // render
    self::$instance->render(array(
        'user_id'	=> $user->ID,
        'view'		=> 'edit',
        'el'		=> 'tr'
    ));
}
public static function render_new() {
		
    // Multisite uses a different 'user-new.php' form. Don't render fields here
    
    // render
    self::$instance->render(array(
        'user_id'	=> 0,
        'view'		=> 'add',
        'el'		=> 'tr'
    ));
}
public static function render( $args = array() ) {
		
    // Allow $_POST data to persist across form submission attempts.
    
    
    // defaults
    $args = wp_parse_args($args, array(
        'user_id'	=> 0,
        'view'		=> 'edit',
        'el'		=> 'tr',
    ));
    
    // vars
    $post_id = 'user_' . $args['user_id'];
    
    // get field groups
    $field_groups = self::$groupInst->getFieldGroups(array(
        'user_id'	=> $args['user_id'] ? $args['user_id'] : 'new',
        'user_form'	=> $args['view']
    ));
    
    // bail early if no field groups
    if( empty($field_groups) ) {
        return;
    }
    
    // form data
   /* acf_form_data(array(
        'screen'		=> 'user',
        'post_id'		=> $post_id,
        'validation'	=> ($args['view'] == 'register') ? 0 : 1
    ));*/
    
    // elements
    $before = '<table class="form-table"><tbody>';
    $after = '</tbody></table>';
            
    if( $args['el'] == 'div') {
        $before = '<div class="acf-user-' . $args['view'] . '-fields acf-fields -clear">';
        $after = '</div>';
    }
    
    // loop
    foreach( $field_groups as $field_group ) {
        
        // vars
        $fields = self::$fieldInst->getFields( $field_group );
       if($field_group['style']=='Standard (WP metabox)') {
           $field_group['style']='default';
       }
        // title
        if( $field_group['style'] === 'default' ) {
            echo '<h2>' . $field_group['title'] . '</h2>';
        }
        
        // render
        echo $before;
       self::$postInst-> acf_render_fields( $fields, $post_id, $args['el'], $field_group['instruction_placement'] );
        echo $after;
    }
            
    // actions
  //  add_action('acf/input/admin_footer', array($this, 'admin_footer'), 10, 1);
}


}