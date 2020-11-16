<?php
namespace Smackcoders\ULTIMATECF;

if ( ! defined( 'ABSPATH' ) ) {
	die;
}
class Users{
	var $view = 'add';
    protected static $instance = null,$plugin,$helperInst,$groupInst,$postInst,$fieldInst;
	
	public function __construct()
	{

	}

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
		global $pagenow;
		
		// validate page
		if( $pagenow !=='profile.php' || $pagenow !=='user-edit.php' ){	
			return true;
		}
		return false;		
    }

	public static function adminEnqueueScripts() {
		if( !self::$instance->isScreen(array('profile', 'user', 'user-edit')) ) {
			return;
		}
		// validate page
		if( !self::$instance->validatePage() ) {
			return;
		}
        //add_action('edit_user_profile',array(self::$instance,'edit_profile'),10,2);   
    }

    public static function isScreen( $id = '' ) {
        if( !function_exists('get_current_screen') ) {
            return false;
        }
        
        $current_screen = get_current_screen();
        
        if( !$current_screen ) {
            return false;
        } elseif( is_array($id) ) {
            return in_array($current_screen->id, $id);
        } else {
            return ($id === $current_screen->id);
        }
    }

    public function save_user( $user_id ) {
		
		// verify nonce
		// if( !acf_verify_nonce('user') ) {
		// 	return $user_id;
		// }
		
	    // // save
	    // if( acf_validate_save_post(true) ) {
		// 	acf_save_post( "user_$user_id" );
        // }
        
        $get_array_keys = array_keys($_POST);
		foreach($get_array_keys as $all_user_values){
			if (strpos($all_user_values, 'wp-smack-') !== false) {

				if(!is_array($_POST[$all_user_values])){

					if ((strpos($_POST[$all_user_values], '[\"') !== false) || (strpos($_POST[$all_user_values], '[{\"url\":\"') !== false)) {
						$result_array =  str_replace("\\" , '' , $_POST[$all_user_values]);
						$result_array = json_decode($result_array, True);
						update_user_meta( $user_id, $all_user_values, $result_array  );
					}
					elseif(strpos($_POST[$all_user_values], '[{\"label\":\"') !== false) {
						$result_array =  str_replace("\\" , '' , $_POST[$all_user_values]);
						$result_array = json_decode($result_array, True);
					
						if($result_array[0]['value']){
							$get_ids = array_column($result_array, 'value');
						}
						elseif($result_array[0]['id']){
							$get_ids = array_column($result_array, 'id');
						}
						
						update_user_meta( $user_id, $all_user_values, $get_ids  );
					}
					else{
						update_user_meta( $user_id, $all_user_values, sanitize_text_field( $_POST[$all_user_values] ) );
					}
					
				}
				else{ 
					update_user_meta( $user_id, $all_user_values, $_POST[$all_user_values]  );
				}
			}
		}
	}
    
    public static function edit_profile(){ 
        self::$instance->render(array(
            'user_id'	=> 0,
            'view'		=> 'register',
            'el'		=> 'div'
        ));
    }

    public static function render_edit( $user ) {    
        self::$instance->render(array(
            'user_id'	=> $user->ID,
            'view'		=> 'edit',
            'el'		=> 'tr'
        ));
    }

    public static function render_new() {     
        self::$instance->render(array(
            'user_id'	=> 0,
            'view'		=> 'add',
            'el'		=> 'tr'
        ));
    }

    public static function render( $args = array() ) {

        $args = wp_parse_args($args, array(
            'user_id'	=> 0,
            'view'		=> 'edit',
            'el'		=> 'tr',
        ));
        
        // vars
        $post_id = 'user_' . $args['user_id'];
        
        // get field groups
        $field_groups = self::$groupInst->getFieldGroupsView(array(
            'user_id'	=> $args['user_id'] ? $args['user_id'] : 'new',
            'user_form'	=> $args['view']
        ));
        
        // bail early if no field groups
        if( empty($field_groups) ) {
            return;
        }
        
        $before = '<table class="form-table"><tbody>';
        $after = '</tbody></table>';
                
        if( $args['el'] == 'div') {
            $before = '<div class="acf-user-' . $args['view'] . '-fields acf-fields -clear">';
            $after = '</div>';
        }
        
        foreach( $field_groups as $fieldGroup ) {
            
            $fields = self::$fieldInst->getFields( $fieldGroup );
            if($fieldGroup['style']=='Standard (WP metabox)') {
                $fieldGroup['style']='default';
            }
            $posttypes=$fieldGroup['location']['group_0'][0]['rule_0'][0]['param'];
            $operator=$fieldGroup['location']['group_0'][0]['rule_0'][1]['operator'];
            $posttype=$fieldGroup['location']['group_0'][0]['rule_0'][2]['value'];
            if($operator=='is equal to') {
                if($posttypes=='Current User'){
                    if($posttype=='logged_in'){
                        if(is_user_logged_in()){
                            if( $fieldGroup['style'] === 'default' ) {
                                echo '<h2>' . $fieldGroup['title'] . '</h2>';
                            }
                            
                            // render
                            echo $before;
                            self::$postInst-> renderFields( $fields, $post_id, $args['el'],'label' );
                            echo $after;	
                        }
                    }
                    
                    else if($posttype=='viewing_front'){
                        
                        if(!is_admin()){
                            if( $fieldGroup['style'] === 'default' ) {
                                echo '<h2>' . $fieldGroup['title'] . '</h2>';
                            }
                            
                            // render
                            echo $before;
                        self::$postInst-> renderFields( $fields, $post_id, $args['el'],'label' );
                            echo $after;
                        }
            
                    }
                    else if($posttype=='viewing_back'){
                        
                        if(is_admin()){   
                            if( $fieldGroup['style'] === 'default' ) {
                                echo '<h2>' . $fieldGroup['title'] . '</h2>';
                            }
                            
                            // render
                            echo $before;
                            self::$postInst-> renderFields( $fields, $post_id, $args['el'],'label' );
                            echo $after;
                        }
                    }
                }
                if($posttypes=='Current User Role'){
                    if($posttype=='Administrator'){
                        if(current_user_can('administrator')) {
                            if( $fieldGroup['style'] === 'default' ) {
                                echo '<h2>' . $fieldGroup['title'] . '</h2>';
                            }
                            
                            // render
                            echo $before;
                        self::$postInst-> renderFields( $fields, $post_id, $args['el'],'label' );
                            echo $after;
                        }
                    }
                    else if($posttype=='Editor'){	
                        if(current_user_can('editor')){
                            
                            if( $fieldGroup['style'] === 'default' ) {
                                echo '<h2>' . $fieldGroup['title'] . '</h2>';
                            }
                            
                            // render
                            echo $before;
                        self::$postInst-> renderFields( $fields, $post_id, $args['el'],'label' );
                            echo $after;
                        }
                    }
                    else if($posttype=='Author'){
                        
                        if( current_user_can('author') ) {
                            if( $fieldGroup['style'] === 'default' ) {
                                echo '<h2>' . $fieldGroup['title'] . '</h2>';
                            }
                            
                            // render
                            echo $before;
                        self::$postInst-> renderFields( $fields, $post_id, $args['el'],'label' );
                            echo $after;
                        }
                    }
                    else if($posttype=='Contributor'){
                        
                        if( current_user_can('contributor')){
                            if( $fieldGroup['style'] === 'default' ) {
                                echo '<h2>' . $fieldGroup['title'] . '</h2>';
                            }
                            
                            // render
                            echo $before;
                        self::$postInst-> renderFields( $fields, $post_id, $args['el'],'label' );
                            echo $after;
                        }
                    }
                    else if($posttype=='Subcriber'){
                        if( current_user_can('subscriber')){
                            if( $fieldGroup['style'] === 'default' ) {
                                echo '<h2>' . $fieldGroup['title'] . '</h2>';
                            }
                            
                            // render
                            echo $before;
                        self::$postInst-> renderFields( $fields, $post_id, $args['el'],'label' );
                            echo $after;
                        }
                    }
                }
                if($posttypes=='User Role'){
                    if($posttype=='all'){ 
                        
                        if( is_user_logged_in() ) {
                            $user = wp_get_current_user();
                            $roles = ( array ) $user->roles;
                            
                            if($roles){
                                if( $fieldGroup['style'] === 'default' ) {
                                    echo '<h2>' . $fieldGroup['title'] . '</h2>';
                                }
                                
                                // render
                                echo $before;
                            self::$postInst-> renderFields( $fields, $post_id, $args['el'],'label' );
                                echo $after;
                            }
                        }
                    }
                    else if($posttype=='Administrator'){ 
                        if( is_user_logged_in() ) {
                            $user = wp_get_current_user();
                            $roles = ( array ) $user->roles;
                            
                            if(in_array( 'administrator', $roles, true )){
                                if( $fieldGroup['style'] === 'default' ) {
                                    echo '<h2>' . $fieldGroup['title'] . '</h2>';
                                }
                                
                                // render
                                echo $before;
                            self::$postInst-> renderFields( $fields, $post_id, $args['el'],'label' );
                                echo $after;
                            }
                        }
                    }
                    else if($posttype=='Editor'){ 
                        if( is_user_logged_in() ) {
                            $user = wp_get_current_user();
                            $roles = ( array ) $user->roles;
                            
                            if(in_array( 'editor', $roles, true )){
                                if( $fieldGroup['style'] === 'default' ) {
                                    echo '<h2>' . $fieldGroup['title'] . '</h2>';
                                }
                                
                                // render
                                echo $before;
                                self::$postInst->renderFields( $fields, $post_id, $args['el'],'label' );
                                echo $after;
                            }
                        }
                    }
                    else if($posttype=='Author'){
                        if( is_user_logged_in() ) {
                            $user = wp_get_current_user();
                            $roles = ( array ) $user->roles;
                            
                            if(in_array( 'author', $roles, true )){
                                if( $fieldGroup['style'] === 'default' ) {
                                    echo '<h2>' . $fieldGroup['title'] . '</h2>';
                                }
                                
                                // render
                                echo $before;
                                self::$postInst-> renderFields( $fields, $post_id, $args['el'],'label' );
                                echo $after;
                            }
                        }
                    }
                    else if($posttype=='Contributor'){
                        if( is_user_logged_in() ) {
                            $user = wp_get_current_user();
                            $roles = ( array ) $user->roles;
                            
                            if(in_array( 'contributor', $roles, true )){
                                if( $fieldGroup['style'] === 'default' ) {
                                    echo '<h2>' . $fieldGroup['title'] . '</h2>';
                                }
                                
                                // render
                                echo $before;
                                self::$postInst-> renderFields( $fields, $post_id, $args['el'],'label' );
                                echo $after;
                            }
                        }
                    }
                    else if($posttype=='Subscriber'){
                        if( is_user_logged_in() ) {
                            $user = wp_get_current_user();
                            $roles = ( array ) $user->roles;
                            
                            if(in_array( 'subscriber', $roles, true )){
                                if( $fieldGroup['style'] === 'default' ) {
                                    echo '<h2>' . $fieldGroup['title'] . '</h2>';
                                }
                                
                                // render
                                echo $before;
                                self::$postInst-> renderFields( $fields, $post_id, $args['el'],'label' );
                                echo $after;
                            }
                        }
                    }
                }
                if($posttypes=='User Form'){
                    if($posttype=='all'){
                        
                        if( $fieldGroup['style'] === 'default' ) {
                            echo '<h2>' . $fieldGroup['title'] . '</h2>';
                        }
                        
                        // render
                        echo $before;
                        self::$postInst-> renderFields( $fields, $post_id, $args['el'],'label' );
                        echo $after;
                        
                    }
                    else if($posttype=='add'){
                        
                        if( $fieldGroup['style'] === 'default' ) {
                            echo '<h2>' . $fieldGroup['title'] . '</h2>';
                        }
                        
                        // render
                        echo $before;
                        self::$postInst-> renderFields( $fields, $post_id, $args['el'],'label' );
                        echo $after;
                        
                    }
                    else if($posttype=='add/edit'){
                        
                        if( $fieldGroup['style'] === 'default' ) {
                            echo '<h2>' . $fieldGroup['title'] . '</h2>';
                        }
                        
                        // render
                        echo $before;
                        self::$postInst-> renderFields( $fields, $post_id, $args['el'],'label' );
                        echo $after;
                        
                    }
                    else if($posttype=='register'){
                        
                        if( $fieldGroup['style'] === 'default' ) {
                            echo '<h2>' . $fieldGroup['title'] . '</h2>';
                        }
                        
                        // render
                        echo $before;
                        self::$postInst-> renderFields( $fields, $post_id, $args['el'],'label' );
                        echo $after;
                        
                    }
                }
            }
            else{

                if($posttypes=='Current User'){
                    if($posttype=='logged_in'){
                        if(!is_user_logged_in()){
                            if( $fieldGroup['style'] === 'default' ) {
                                echo '<h2>' . $fieldGroup['title'] . '</h2>';
                            }
                            
                            // render
                            echo $before;
                            self::$postInst-> renderFields( $fields, $post_id, $args['el'],'label' );
                            echo $after;	
                        }
                    }
                    
                    else if($posttype=='viewing_front'){
                        
                        if(is_admin()){
                            if( $fieldGroup['style'] === 'default' ) {
                                echo '<h2>' . $fieldGroup['title'] . '</h2>';
                            }
                            
                            // render
                            echo $before;
                            self::$postInst-> renderFields( $fields, $post_id, $args['el'],'label' );
                            echo $after;
                        }
            
                    }
                    else if($posttype=='viewing_back'){
                        if(!is_admin()){
                            
                            if( $fieldGroup['style'] === 'default' ) {
                                echo '<h2>' . $fieldGroup['title'] . '</h2>';
                            }
                            
                            // render
                            echo $before;
                            self::$postInst-> renderFields( $fields, $post_id, $args['el'],'label' );
                            echo $after;
                        }
                    }
                }
                if($posttypes=='Current User Role'){
                    if($posttype=='Administrator'){
                        if(!current_user_can('administrator')) {
                            if( $fieldGroup['style'] === 'default' ) {
                                echo '<h2>' . $fieldGroup['title'] . '</h2>';
                            }
                            
                            // render
                            echo $before;
                        self::$postInst-> renderFields( $fields, $post_id, $args['el'],'label' );
                            echo $after;
                        }
                    }
                    else if($posttype=='Editor'){	
                        if(!current_user_can('editor')){
                            
                            if( $fieldGroup['style'] === 'default' ) {
                                echo '<h2>' . $fieldGroup['title'] . '</h2>';
                            }
                            
                            // render
                            echo $before;
                        self::$postInst-> renderFields( $fields, $post_id, $args['el'],'label' );
                            echo $after;
                        }
                    }
                    else if($posttype=='Author'){
                        
                        if(! current_user_can('author') ) {
                            if( $fieldGroup['style'] === 'default' ) {
                                echo '<h2>' . $fieldGroup['title'] . '</h2>';
                            }
                            
                            // render
                            echo $before;
                        self::$postInst-> renderFields( $fields, $post_id, $args['el'],'label' );
                            echo $after;
                        }
                    }
                    else if($posttype=='Contributor'){
                        
                        if( !current_user_can('contributor')){
                            if( $fieldGroup['style'] === 'default' ) {
                                echo '<h2>' . $fieldGroup['title'] . '</h2>';
                            }
                            
                            // render
                            echo $before;
                        self::$postInst-> renderFields( $fields, $post_id, $args['el'],'label' );
                            echo $after;
                        }
                    }
                    else if($posttype=='Subcriber'){
                        if( !current_user_can('subscriber')){
                            if( $fieldGroup['style'] === 'default' ) {
                                echo '<h2>' . $fieldGroup['title'] . '</h2>';
                            }
                            
                            // render
                            echo $before;
                        self::$postInst-> renderFields( $fields, $post_id, $args['el'],'label' );
                            echo $after;
                        }
                    }
                }
                if($posttypes=='User Role'){
                    if($posttype=='all'){ 
                        
                        if( is_user_logged_in() ) {
                            $user = wp_get_current_user();
                            $roles = ( array ) $user->roles;
                            
                            if(!$roles){
                                if( $fieldGroup['style'] === 'default' ) {
                                    echo '<h2>' . $fieldGroup['title'] . '</h2>';
                                }
                                
                                // render
                                echo $before;
                            self::$postInst-> renderFields( $fields, $post_id, $args['el'],'label' );
                                echo $after;
                            }
                        }
                    }
                    else if($posttype=='Administrator'){ 
                        if( is_user_logged_in() ) {
                            $user = wp_get_current_user();
                            $roles = ( array ) $user->roles;
                            
                            if(!in_array( 'administrator', $roles, true )){
                                if( $fieldGroup['style'] === 'default' ) {
                                    echo '<h2>' . $fieldGroup['title'] . '</h2>';
                                }
                                
                                // render
                                echo $before;
                            self::$postInst-> renderFields( $fields, $post_id, $args['el'],'label' );
                                echo $after;
                            }
                        }
                    }
                    else if($posttype=='Editor'){ 
                        if( is_user_logged_in() ) {
                            $user = wp_get_current_user();
                            $roles = ( array ) $user->roles;
                            
                            if(!in_array( 'editor', $roles, true )){
                                if( $fieldGroup['style'] === 'default' ) {
                                    echo '<h2>' . $fieldGroup['title'] . '</h2>';
                                }
                                
                                // render
                                echo $before;
                                self::$postInst->renderFields( $fields, $post_id, $args['el'],'label' );
                                echo $after;
                            }
                        }
                    }
                    else if($posttype=='Author'){
                        if( is_user_logged_in() ) {
                            $user = wp_get_current_user();
                            $roles = ( array ) $user->roles;
                            
                            if(!in_array( 'author', $roles, true )){
                                if( $fieldGroup['style'] === 'default' ) {
                                    echo '<h2>' . $fieldGroup['title'] . '</h2>';
                                }
                                
                                // render
                                echo $before;
                                self::$postInst-> renderFields( $fields, $post_id, $args['el'],'label' );
                                echo $after;
                    
                            }
                        }
                    }
                    else if($posttype=='Contributor'){
                        if( is_user_logged_in() ) {
                            $user = wp_get_current_user();
                            $roles = ( array ) $user->roles;
                            
                            if(!in_array( 'contributor', $roles, true )){
                                if( $fieldGroup['style'] === 'default' ) {
                                    echo '<h2>' . $fieldGroup['title'] . '</h2>';
                                }
                                
                                // render
                                echo $before;
                                self::$postInst-> renderFields( $fields, $post_id, $args['el'],'label' );
                                echo $after;
                            }
                        }
                    }
                    else if($posttype=='Subscriber'){
                        if( is_user_logged_in() ) {
                            $user = wp_get_current_user();
                            $roles = ( array ) $user->roles;
                            
                            if(in_array( 'subscriber', $roles, true )){
                                if( $fieldGroup['style'] === 'default' ) {
                                    echo '<h2>' . $fieldGroup['title'] . '</h2>';
                                }
                                
                                // render
                                echo $before;
                                self::$postInst-> renderFields( $fields, $post_id, $args['el'],'label' );
                                echo $after;
                            }
                        }
                    }
                }
                if($posttypes=='User Form'){
                    if($posttype=='all'){
                        
                        if( $fieldGroup['style'] === 'default' ) {
                            echo '<h2>' . $fieldGroup['title'] . '</h2>';
                        }
                        
                        // render
                        echo $before;
                        self::$postInst-> renderFields( $fields, $post_id, $args['el'],'label' );
                        echo $after;
                        
                    }
                    else if($posttype=='add'){
                        
                        if( $fieldGroup['style'] === 'default' ) {
                            echo '<h2>' . $fieldGroup['title'] . '</h2>';
                        }
                        
                        // render
                        echo $before;
                        self::$postInst-> renderFields( $fields, $post_id, $args['el'],'label' );
                        echo $after;
                        
                    }
                    else if($posttype=='add/edit'){
                        
                        if( $fieldGroup['style'] === 'default' ) {
                            echo '<h2>' . $fieldGroup['title'] . '</h2>';
                        }
                        
                        // render
                        echo $before;
                        self::$postInst-> renderFields( $fields, $post_id, $args['el'],'label' );
                        echo $after;
                        
                    }
                    else if($posttype=='register'){
                          
                        if( $fieldGroup['style'] === 'default' ) {
                            echo '<h2>' . $fieldGroup['title'] . '</h2>';
                        }
                        
                        // render
                        echo $before;
                        self::$postInst-> renderFields( $fields, $post_id, $args['el'],'label' );
                        echo $after;
   
                    }
                }
            }     
        }   
    }
}