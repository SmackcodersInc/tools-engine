import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import axios from 'axios';
// import editor from '@wordpress/editor'

export default class WysiwygComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props); 
        this.state = { 
            siwygData: '<b>chand</b>',     
        }    
    }

    componentDidMount() {
       // this.siwygFunction();
    }

    async siwygFunction() {
       
        var formData = new FormData();
        formData.set('action', 'test_function');
     
        try {
            const response = await axios({
                method: 'post',
                url: ajaxurl,
                data: formData,
                config: { headers: { 'Content-Type': 'multipart/form-data' } }
            });

            if(response.status === 200) {
                console.log('data', response.data);
                this.setState({siwygData: response.data.data})
                
                // <div>{response.data.data}</div>
               // this.setState({siwygData: response.data});
              
            }
        }
        catch(e) {
            console.log("Exception",e)
        }
    }

    



        
        // console.log(window.wp.editor);
        // tinyMCE.init({
        //         mode : "none",
        //         statusbar: false,
        //         setup: function (editor) {
        //             editor.on('change', function () {
        //                 editor.save();
        //             });
        //         },
        //     });
        //     tinyMCE.execCommand('mceAddEditor', false, 'test');
        displayWpEditor(editor_id) {
            console.log("WP Editor", wp.editor);
            wp.editor.initialize(
                editor_id,
                {
                tinymce: {
                    wpautop: true,
                    plugins : 'charmap colorpicker compat3x directionality fullscreen hr image lists media paste tabfocus textcolor wordpress wpautoresize wpdialogs wpeditimage wpemoji wpgallery wplink wptextpattern wpview',
                    toolbar1: 'bold italic underline strikethrough | bullist numlist | blockquote hr wp_more | alignleft aligncenter alignright | link unlink | fullscreen | wp_adv',
                    toolbar2: 'formatselect alignjustify forecolor | pastetext removeformat charmap | outdent indent | undo redo | wp_help'
                },
                quicktags: true,
                mediaButtons: true,
                }
            );
            // Save id for removal later on
            // active_editors.push(editor_id);

    }

    // returnHtml(){
    //     return <p dangerouslySetInnerHTML={{__html: this.state.messageFieldData.field_value}}></p>;
    // }


    // returnHtml1(data){
    //     console.log('data 2', data);
    //     return <p dangerouslySetInnerHTML={{__html: data}}></p>;
    // }


    render() {
        {console.log("Inside wysiwyg Field")}
        return(
            // <div className="tools-engine" id="wysiwyg">
            //    <p dangerouslySetInnerHTML={{__html: this.state.siwygData}}/>
            // </div>  
            <div>
                <textarea id="test"></textarea>               
                <button type="button" class="btn btn-primary" onClick={(event) => { this.displayWpEditor("test"); }}>Primary </button>
            </div>
        )
    }
}