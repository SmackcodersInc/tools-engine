<?php
namespace Smackcoders\ULTIMATECF;

if ( ! defined( 'ABSPATH' ) ) {
	die;
}
class SmackFieldtype{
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
        add_action('save_post',array(self::$instance, 'savePost'), 10, 2);
        add_action('deleted_post',array(self::$instance, 'deletePost'), 10, 2);
        add_action('trashed_post',array(self::$instance, 'trashPost'));
        add_action('untrashed_post',array(self::$instance, 'untrashPost'));
        add_action('wp_ajax_getPostTaxonomies', array(self::$instance,'getPostTaxonomies'));
    }

    public function deletePost( $post_id ) {
		if( get_post_type($post_id) != 'ultimate-field-group' ) {
			return;
		}
    
        global $wpdb;
        $check_for_fields = $wpdb->get_results("SELECT * FROM {$wpdb->prefix}posts WHERE post_parent = $post_id AND post_type = 'smack-field' ", ARRAY_A);
        if(!empty($check_for_fields)){
            foreach($check_for_fields as $fields){
                wp_delete_post($fields['ID']);
            }
        }

        // check for groups with status - Auto Draft
        $check_draft_groups = $wpdb->get_results("SELECT ID FROM {$wpdb->prefix}posts WHERE post_type = 'ultimate-field-group' AND post_status = 'auto-draft' ", ARRAY_A);
        if(!empty($check_draft_groups)){
            foreach($check_draft_groups as $drafts){
                wp_delete_post($drafts['ID']);
            }
        }
    }
    
    public function trashPost($post_id){
        if( get_post_type($post_id) != 'ultimate-field-group' ) {
			return;
        }

        global $wpdb;
        $check_for_fields = $wpdb->get_results("SELECT * FROM {$wpdb->prefix}posts WHERE post_parent = $post_id AND post_type = 'smack-field' ", ARRAY_A);
        if(!empty($check_for_fields)){
            foreach($check_for_fields as $fields){
                wp_trash_post($fields['ID']);
            }
        }
    }

    public function untrashPost($post_id){
        if( get_post_type($post_id) != 'ultimate-field-group' ) {
			return;
        }

        global $wpdb;
        $check_for_fields = $wpdb->get_results("SELECT * FROM {$wpdb->prefix}posts WHERE post_parent = $post_id AND post_type = 'smack-field' ", ARRAY_A);
        if(!empty($check_for_fields)){
            foreach($check_for_fields as $fields){
                wp_untrash_post($fields['ID']);
            }
        }
    }

    public static function renderField( $field ) {
        $field = self::$fieldInst->validateField( $field );
        $field = self::$postInst->prepareField( $field );
        
        if( !$field ) {
            return;
        }
        if($field['type']=='Text'){
            self::$instance->render_field1($field);
        }
        if($field['type']=='Text Area')
        { 
            self::$instance->render_field2($field);
        }
        /*if($field['type']=='Number'){
            self::$instance->render_field3($field);
        }*/
        do_action( "smack/render_field", $field );
        self::$instance->smack_add_action_variations( 'smack/render_field', array('type', 'name', 'key'), 0 );
    }
    
   
    public static function smack_add_action_variations( $action = '', $variations = array(), $index = 0 ) {
	
        // Store replacement data.
        self::$instance->smack_get_store('hook-variations')->set( $action, array(
            'type'			=> 'action',
            'variations' 	=> $variations,
            'index' 		=> $index,
        ));
        
        // Add generic handler.
        // Use a priotiry of 10, and accepted args of 10 (ignored by WP).
        add_action( $action, '_smack_apply_hook_variations', 10, 10 );
    }

    public static function render_field1( $field ) {
        $html = '';
        // Prepend text.
        if( $field['prepend'] !== '' ) {
            $field['class'] .= ' prepended';
            $html .= '<div class="input-prepend">' .self::$instance-> smack_esc_html($field['prepend']) . '</div>';
        }
        
        // Append text.
        if( $field['append'] !== '' ) {
            $field['class'] .= ' appended';
            $html .= '<div class="input-append">' . self::$instance->smack_esc_html($field['append']) . '</div>';
        }
        
        // Input.
        $input_attrs = array();
        foreach( array( 'type', 'id', 'class', 'name', 'value', 'placeholder', 'maxlength', 'pattern', 'readonly', 'disabled', 'required' ) as $k ) {
            if( isset($field[ $k ]) ) {
                $input_attrs[ $k ] = $field[ $k ];
            }
        }
     
        $html .= '<div class="input-wrap">' .self::$instance-> smack_get_text_input( self::$instance->filterAttrs($input_attrs) ) . '</div>';
     
        // Display.
        echo $html;
    }
   
    public static function filterAttrs( $attrs ) {
      
        $filtered = array_filter( $attrs, self::$instance->smack_not_empty);
      
        foreach( array('required', 'readonly', 'disabled', 'multiple') as $key ) {
            unset($filtered[ $key ]);
            if( !empty($attrs[ $key ]) ) {
                $filtered[ $key ] = $key;
            }
        }
      
        return $filtered;
    }
    public static function smack_not_empty( $var ) {
    
        return ( $var || is_numeric($var) );
    }
    public static function smack_get_text_input( $attrs = array() ) {
        $attrs = wp_parse_args($attrs, array(
            'type' => 'text'
        ));
     
        return sprintf( '<input %s/>',self::$instance-> escAttrs($attrs) );
    }

    public static function smack_filter_attrs( $attrs ) {
	
        // Filter out empty attrs but allow "0" values.
        $filtered = array_filter( $attrs, 'smack_not_empty' );
        
        // Correct specific attributes (required="required").
        foreach( array('required', 'readonly', 'disabled', 'multiple') as $key ) {
            unset($filtered[ $key ]);
            if( !empty($attrs[ $key ]) ) {
                $filtered[ $key ] = $key;
            }
        }
        return $filtered;
    }
    public static function escAttrs( $attrs ) {
        $html = '';
        
        // Loop over attrs and validate data types.
        foreach( $attrs as $k => $v ) {
            
            // String (but don't trim value).
            if( is_string($v) && ($k !== 'value') ) {
                $v = trim($v);
                
            // Boolean	
            } elseif( is_bool($v) ) {
                $v = $v ? 1 : 0;
                
            // Object
            } elseif( is_array($v) || is_object($v) ) {
                $v = json_encode($v);
            }
            
            // Generate HTML.
            $html .= sprintf( ' %s="%s"', esc_attr($k), esc_attr($v) );
        }
        
        // Return trimmed.
        return trim( $html );
    }
    public static function smack_esc_html( $string = '' ) {
        $string = strval($string);
        
        
        if( strpos($string, '<script') !== false ) {
            $string = str_replace('<script', htmlspecialchars('<script'), $string);
            $string = str_replace('</script', htmlspecialchars('</script'), $string);
        }
        return $string;
    }

    public static function render_field2( $field ) {
		//die('90');
		// vars
		$atts = array();
		$keys = array( 'id', 'class', 'name', 'value', 'placeholder', 'rows', 'maxlength' );
		$keys2 = array( 'readonly', 'disabled', 'required' );
		
		
		// rows
		if( !$field['rows'] ) {
			$field['rows'] = 8;
		}
		
		
		// atts (value="123")
		foreach( $keys as $k ) {
			if( isset($field[ $k ]) ) $atts[ $k ] = $field[ $k ];
		}
		
		
		// atts2 (disabled="disabled")
		foreach( $keys2 as $k ) {
			if( !empty($field[ $k ]) ) $atts[ $k ] = $k;
		}
	
		$atts = self::$instance->filterAttrs( $atts );
	
		$arr=self::$instance->smack_get_textarea_input( $atts );
		
    }
    public static function smack_get_textarea_input( $attrs = array() ) {
        $value = '';
        if( isset($attrs['value']) ) {
            $value = $attrs['value'];
            unset( $attrs['value'] );
        }
        return sprintf( '<textarea %s>%s</textarea>', self::$instance->escAttrs($attrs), esc_textarea($value) );
    }
 public static 	function render_field( $field ) {
		
    // vars
    $atts = array();
    $keys = array( 'type', 'id', 'class', 'name', 'value', 'placeholder', 'pattern' );
    $keys2 = array( 'readonly', 'disabled', 'required', 'multiple' );
    $html = '';
    
    
    // prepend
    if( $field['prepend'] !== '' ) {
    
        $field['class'] .= ' smack-is-prepended';
        $html .= '<div class="smack-input-prepend">' . smack_esc_html($field['prepend']) . '</div>';
        
    }
    
    
    // append
    if( $field['append'] !== '' ) {
    
        $field['class'] .= ' smack-is-appended';
        $html .= '<div class="smack-input-append">' . smack_esc_html($field['append']) . '</div>';
        
    }
    
    
    // atts (value="123")
    foreach( $keys as $k ) {
        if( isset($field[ $k ]) ) $atts[ $k ] = $field[ $k ];
    }
    
    
    // atts2 (disabled="disabled")
    foreach( $keys2 as $k ) {
        if( !empty($field[ $k ]) ) $atts[ $k ] = $k;
    }
    
    
    // remove empty atts
    $atts = smack_clean_atts( $atts );
    
    
    // render
    $html .= '<div class="smack-input-wrap">' . smack_get_text_input( $atts ) . '</div>';
    
    
    // return
    echo $html;
    
}
   public static function smackSavePost( $post_id = 0, $values = null ) {
    	
        if( $values !== null ) {
            $_POST['ultimate_smack_fields'] = $values;
        }
                // Bail early if no data to save.
        if( empty($_POST['ultimate_smack_fields']) ) {
            return false;
        }
        
        // Set form data (useful in various filters/actions).
        self::$instance->setFormData( 'post_id', $post_id );
        
        // Filter $_POST data for users without the 'unfiltered_html' capability.
        if( !self::$instance->smack_allow_unfiltered_html() ) {
            $_POST['ultimate_smack_field'] = wp_kses_post_deep( $_POST['ultimate_smack_field'] );
        }
        
        // Do generic action.
        do_action( 'smack/save_post', $post_id );
        
        // Return true.
        return true;
    }
    public static function smack_allow_unfiltered_html() {
	
        // Check capability.
        $allow_unfiltered_html = current_user_can('unfiltered_html');
        
        return apply_filters( 'smack/allow_unfiltered_html', $allow_unfiltered_html );
    }

    public static function smack_get_store( $name = '' ) {
        global $smack_stores;
        return isset( $smack_stores[ $name ] ) ? $smack_stores[ $name ] : false;
    }

    public static function setFormData( $name = '', $data = false ) {
        return self::$instance->smack_get_store( 'form' )->set( $name, $data );
    }
    public static function validateSavePost() {
		
		// bail early if no $_POST
		if( empty($_POST['ultimate_smack_field']) ) return;
		
		
		// validate
		self::$instance->smack_validate_values( $_POST['ultimate_smack_field'], 'smack-field' );
				
	}
	
    public static function smack_validate_values( $values, $input_prefix = '' ) {
	
        // bail early if empty
        if( empty($values) ) return;
        
        
        // loop
        foreach( $values as $key => $value ) {
            
            // vars
            $field = self::$fieldInst->getField( $key );
            $input = $input_prefix . '[' . $key . ']';
            
            
            // bail early if not found
            if( !$field ) continue;
            
            
            // validate
          self::$instance->  smack_validate_value( $value, $field, $input );
            
        }
        
    }
    public static function smack_validate_value( $value, $field, $input ) {
	
        // vars
        $valid = true;
        $message = sprintf( __( '%s value is required', 'smack' ), $field['label'] );
        
        
        // valid
        if( $field['required'] ) {
            
            // valid is set to false if the value is empty, but allow 0 as a valid value
            if( empty($value) && !is_numeric($value) ) {
                
                $valid = false;
                
            }
            
        }
        
    
        $valid = apply_filters( "smack/validate_value/type={$field['type']}",		$valid, $value, $field, $input );
        $valid = apply_filters( "smack/validate_value/name={$field['_name']}", 	$valid, $value, $field, $input );
        $valid = apply_filters( "smack/validate_value/key={$field['key']}", 		$valid, $value, $field, $input );
        $valid = apply_filters( "smack/validate_value", 							$valid, $value, $field, $input );
        
        
        // allow $valid to be a custom error message
        if( !empty($valid) && is_string($valid) ) {
            
            $message = $valid;
            $valid = false;
            
        }
        
        
        if( !$valid ) {
            
          
            return false;
            
        }
        
        
        // return
        return true;
        
    }
    public static function savePost( $post_id, $post ) {
       
	
		if( !self::$instance->allowSavePost($post) ) {
			return $post_id;
		}
     
		if( $post->post_status == 'publish' ) {
           
			if( !self::$instance->validateSavePost() ) {
				return;
			}
		}
	
		
		self::$instance->smackSavePost( $post_id );
	
		if( post_type_supports($post->post_type, 'revisions') ) {

			self::$instance->savePostRevision( $post_id );
		}
		
		// return
		return $post_id;
    }
    
    public static function allowSavePost( $post ) {
		
		// vars
		$allow = true;
    
		$restrict = array( 'auto-draft', 'revision', 'smack-field', 'ultimate-field-group' );
		if( in_array($post->post_type, $restrict) ) {
			$allow = false;
		}

       
		$form_post_id = (int) self::$instance->maybeGetPOST('post_ID');
		if( $form_post_id && $form_post_id !== $post->ID ) {
			$allow = false;
		}
        
       
		if( $post->post_type == 'revision' ) {
			
		
			if( self::$instance->maybeGetPOST('wp-preview') == 'dopreview' && $form_post_id === $post->post_parent) {
				$allow = true;
			}
		}
		
		// return
		return $allow;
    }
    public static function maybeGetPOST( $key = '', $default = null ) {
	
        return isset( $_POST[$key] ) ? $_POST[$key] : $default;
        
    }
    public static function savePostRevision( $post_id = 0 ) {
	
        // get latest revision
        $revision = self::$instance->getPostLatestRevision( $post_id );
     
        
        // save
        if( $revision ) {
            
           self::$instance-> copyMetadata( $post_id, $revision->ID );
            
        }
        
    }
    public static function getPostLatestRevision( $post_id ) {
        $revisions = wp_get_post_revisions( $post_id );
        
        // shift off and return first revision (will return null if no revisions)
        $revision = array_shift($revisions);
        return $revision;		
    }

    public static function copyMetadata( $from_post_id = 0, $to_post_id = 0 ) {
	
        // Get all postmeta.
        $meta = self::$instance->smack_get_meta( $from_post_id );

        // Check meta.
        if( $meta ) {
            
            // Slash data. WP expects all data to be slashed and will unslash it (fixes '\' character issues).
            $meta = wp_slash( $meta );
            
            // Loop over meta.
            foreach( $meta as $name => $value ) {
                self::$instance->updateMetadata( $to_post_id, $name, $value );	
            }
        }
    }

    public static function updateMetadata( $post_id = 0, $name = '', $value = '', $hidden = false ) {
	
        // Allow filter to short-circuit logic.
        $pre = apply_filters( "smack/pre_update_metadata", null, $post_id, $name, $value, $hidden );
        if( $pre !== null ) {
            return $pre;
        }
        
        extract( self::$instance->decodePostid($post_id) );
        
        // Hidden meta uses an underscore prefix.
        $prefix = $hidden ? '_' : '';
        if( !$id ) {
            return false;
        }
        
        // Update option.
        if( $type === 'option' ) {
        
            $value = wp_unslash( $value );
            $autoload = (bool) self::$fieldInst-> smackGetSetting('autoload');
            return update_option( "{$prefix}{$id}_{$name}", $value, $autoload );
            
        // Update meta.
        } else {
            return update_metadata( $type, $id, "{$prefix}{$name}", $value );
        }
    }

    public static function decodePostid( $post_id = 0 ) {
	
        // Default data
        $data = array(
            'type'	=> 'post',
            'id'	=> 0
        );
        
        // Check if is numeric.
        if( is_numeric($post_id) ) {
            $data['id'] = (int) $post_id;
        
        // Check if is string.
        } elseif( is_string($post_id) ) {
            
            $bits = explode( '_', $post_id );
            $id = array_pop( $bits );
            $type = implode( '_', $bits );
            
            if( function_exists("get_{$type}_meta") && is_numeric($id) ) {
                $data['type'] = $type;
                $data['id'] = (int) $id;
         
            } elseif( taxonomy_exists($type) && is_numeric($id) ) {
                $data['type'] = 'term';
                $data['id'] = (int) $id;
                
            // Otherwise, default to option.
            } else {
                $data['type'] = 'option';
                $data['id'] = $post_id;
            }
        }
        return($data);
    }

    public static function smack_get_meta( $post_id = 0 ) {
        $null = apply_filters( "smack/pre_load_meta", null, $post_id );
        if( $null !== null ) {
            return ( $null === '__return_null' ) ? null : $null;
        }
      
        extract(self::$instance-> decodePostid($post_id) );
        
        if( function_exists("get_{$type}_meta") ) {
            $allmeta = call_user_func("get_{$type}_meta", $id, '');
            
       
        } else {
            $allmeta =self::$instance-> getOptionmeta( $id );
        }
        
        // Loop over meta and check that a reference exists for each value.
        $meta = array();
        if( $allmeta ) {
            foreach( $allmeta as $key => $value ) {
                
               
                if( isset($allmeta["_$key"]) ) {
                    $meta[ $key ] = $allmeta[ $key ][0];
                    $meta[ "_$key" ] = $allmeta[ "_$key" ][0];
                }
            }
        }
        
        $meta = array_map('maybe_unserialize', $meta);
    }

    public static function getOptionmeta( $prefix = '' ) {
        global $wpdb;
        
        $meta = array();
        $search = "{$prefix}_%";
        $_search = "_{$prefix}_%";
        
        // Escape underscores for LIKE.
        $search = str_replace('_', '\_', $search);
        $_search = str_replace('_', '\_', $_search);
        
        // Query database for results.
        $rows = $wpdb->get_results($wpdb->prepare(
            "SELECT * 
            FROM $wpdb->options 
            WHERE option_name LIKE %s 
            OR option_name LIKE %s",
            $search,
            $_search 
        ), ARRAY_A);
        
        // Loop over results and append meta (removing the $prefix from the option name).
        $len = strlen("{$prefix}_");
        foreach( $rows as $row ) {
            $meta[ substr($row['option_name'], $len) ][] = $row['option_value'];
        }
        
        // Return results.
        return $meta;
    }

    public function getPostTaxonomies(){
        $taxo = get_taxonomies();
        $unset_tax = array('nav_menu', 'link_category');
        $temp = 0;
        $get_related_terms = [];
        foreach($taxo as $tax){ 
            if(!in_array($tax, $unset_tax)){
                $get_related_terms[$temp]['label'] = $tax;
                $get_related_terms[$temp]['value'] = $tax;
                $temp++;
            }
        }
        
        $taxo_arr[0]['label'] = 'taxonomies';
        $taxo_arr[0]['options'] = $get_related_terms;
            
        echo wp_json_encode($taxo_arr);
        wp_die();
    }

}