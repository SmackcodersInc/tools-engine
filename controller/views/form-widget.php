<?php
namespace Smackcoders\ULTIMATECF;

if ( ! defined( 'ABSPATH' ) ) {
	die;
}
class Widgets {
	var $view = 'add';
    protected static $instance = null,$plugin,$helperInst,$groupInst,$postInst,$fieldInst,$userInst;

	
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
            self::$userInst=Users::getInstance();
			self::$instance->doHooks();
		}
		return self::$instance;
    }
    public static function doHooks(){
        add_action('admin_enqueue_scripts',		array(self::$instance, 'admin_enqueue_scripts'));
		add_action('in_widget_form', 			array(self::$instance, 'edit_widget'), 10, 3);
    //	add_action('acf/validate_save_post',	array($this, 'acf_validate_save_post'), 5);
    add_filter('widget_update_callback', 	array(self::$instance, 'save_widget'), 10, 4);
		
    }

    public static function admin_enqueue_scripts() {
		
		// validate screen
		if( self::$userInst->acf_is_screen('widgets') || self::$userInst->acf_is_screen('customize') ) {
		
			// valid
			
		} else {
			
			return;
			
        }

	}
    function edit_widget( $widget, $return, $instance ) {
		
		// vars
		$post_id = 0;
		$prefix = 'widget-' . $widget->id_base . '[' . $widget->number . '][acf]';
		
		
		// get id
		if( $widget->number !== '__i__' ) {
		
			$post_id = "widget_{$widget->id}";
			
		}
		
		
		// get field groups
		$field_groups = self::$groupInst->getFieldGroupsView(array(
			'widget' => $widget->id_base
		));
		
		
		// render
		if( !empty($field_groups) ) {
			
			// render post data
		/*	acf_form_data(array( 
				'screen'		=> 'widget',
				'post_id'		=> $post_id,
				'widget_id'		=> 'widget-' . $widget->id_base,
				'widget_number'	=> $widget->number,
				'widget_prefix'	=> $prefix
			));*/
			
			
			// wrap
			echo '<div class="acf-widget-fields acf-fields -clear">';
			
			// loop
			foreach( $field_groups as $field_group ) {
                
                $posttypes=$field_group['location']['group_0'][0]['rule_0'][0]['param'];
				
				$operator=$field_group['location']['group_0'][0]['rule_0'][1]['operator'];
				
				$posttype=$field_group['location']['group_0'][0]['rule_0'][2]['value']; 
				
				// load fields
				$fields = self::$fieldInst->getFields( $field_group );
				if($posttypes=='Widget'){

                
				
			
				if( empty($fields) ) continue;
				
		
            
				
				// render
                self::$postInst->acf_render_fields( $fields, $post_id, 'div', 'label' );
               
				
            }
        }
            echo '</div>';
            if( $widget->updated ): ?>
                <script type="text/javascript">
                (function($) {
                    
                    acf.doAction('append', $('[id^="widget"][id$="<?php echo $widget->id; ?>"]') );
                    
                })(jQuery);	
                </script>
                <?php endif;
                
        }



    }
    public static function save_widget( $instance, $new_instance, $old_instance, $widget ) {
		
		// bail ealry if not valid (!customize + acf values + nonce)
		if( isset($_POST['wp_customize']) || !isset($new_instance['acf'])  ) return $instance;
		
		
		// save
		//acf_save_post( "widget_{$widget->id}", $new_instance['acf'] );
		
		
		// return
		return $instance;
		
	}
}