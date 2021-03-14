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

    displayWpEditor(editor, element) {
        console.log("editor", editor);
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
    
            var el = element.createElement,
                BlockControls = editor.BlockControls,
                AlignmentToolbar = editor.AlignmentToolbar;
        
            function edit( props ) {
                return [
                    // Controls: (only visible when block is selected)
                    el( BlockControls, { key: 'controls' },
                        el( AlignmentToolbar, {
                            value: props.align,
                            onChange: function( nextAlign ) {
                                props.setAttributes( { align: nextAlign } )
                            }
                        } )
                    ),
        
                    // Block content: (with alignment as attribute)
                    el( 'p', { key: 'text', style: { textAlign: props.align } },
                        'Hello World!'
                    ),
                ];
            }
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
                {/* <textarea id="test"></textarea> */}
                <p></p>
                <button type="button" class="btn btn-primary" onClick={(event) => { this.displayWpEditor(window.wp.editor, window.wp.element); }}>Primary </button>
            </div>
        )
    }
}