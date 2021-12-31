import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import axios from 'axios';
// import editor from '@wordpress/editor'

export default class WysiwygComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props); 
        this.state = { 
            wysiwygFieldData: JSON.parse(this.props.wysiwygFieldParams),
        }   
    }

    componentDidMount() {
        this.displayWpEditor(this.state.wysiwygFieldData.field_name,this.state.wysiwygFieldData.media_buttons);
    }

           
    displayWpEditor(editor_id,show_media) {
        console.log("WP Editor sam", wp.editor);
        wp.oldEditor.initialize(
            editor_id,
            {
            tinymce: {
                wpautop: true,
                plugins : 'charmap colorpicker compat3x directionality fullscreen hr image lists media paste tabfocus textcolor wordpress wpautoresize wpdialogs wpeditimage wpemoji wpgallery wplink wptextpattern wpview',
                toolbar1: 'bold italic underline strikethrough | bullist numlist | blockquote hr wp_more | alignleft aligncenter alignright | link unlink | fullscreen | wp_adv',
                toolbar2: 'formatselect alignjustify forecolor | pastetext removeformat charmap | outdent indent | undo redo | wp_help'
            },
            quicktags: true,
            mediaButtons: show_media,
            }
        );

        // console.log("Window Editor", window.wp.editor);
        // tinyMCE.init({
        //     mode : "none",
        //     statusbar: false,
        //     setup: function (editor) {
        //         editor.on('change', function () {
        //             editor.save();
        //         });
        //     },
        // });
        // tinyMCE.execCommand('mceAddEditor', false, 'test');
        // Save id for removal later on
        // active_editors.push(editor_id);

    }

    render() {
        {console.log("Inside wysiwyg Field", this.state.wysiwygFieldData)}
        return(
            (this.state.wysiwygFieldData.field_pagetype === "post") ?
                <div className=""> 
                    <div className="tools-engine mb-3" id="textarea">
                            <label className="mb-4 mt-1" style={{fontWeight: "bold"}} for={this.state.wysiwygFieldData.field_name}>{this.state.wysiwygFieldData.field_label}{(this.state.wysiwygFieldData.field_required) === true ? <span style={{color: "red"}}> *</span> : ""}</label><br></br>         
               {(this.state.wysiwygFieldData.field_required_alert) === true ? <div style={{borderLeft: '6px solid red',padding: '10px',backgroundColor: '#FDEDEC', /* Red */color: 'red',marginBottom: '15px',}}>{this.state.wysiwygFieldData.field_label} value is required</div> : ""}   
               {(this.state.wysiwygFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.wysiwygFieldData.field_instructions}</p> : ""}
                            <textarea 
                                className="form-control" 
                                id={this.state.wysiwygFieldData.field_name} 
                                name={this.state.wysiwygFieldData.field_name} 
                                value={this.state.wysiwygFieldData.field_value} 
                                onChange={(event)=>{this.state.wysiwygFieldData.field_value = event.target.value; this.setState({wysiwygFieldData: this.state.wysiwygFieldData}); }}  
                            />                
                    </div>
                </div>
                : 
                (this.state.wysiwygFieldData.field_pagetype === "user") ?
                <div className="">
                    <div className="tools-engine mb-3 row" id="textarea">
                            <label className="mb-4 col-2" style={{fontWeight: "bold"}} for="textarea">{this.state.wysiwygFieldData.field_label}</label><br></br>                
                            {(this.state.wysiwygFieldData.field_instructions) !== "" ? <td className="user_group_table_td wysiwyg_td"><p style={{color: "gray"}}>{this.state.wysiwygFieldData.field_instructions}</p></td> : ""}
                            <td className="wysiwyg_align_md_scr"><textarea 
                                className="form-control" 
                                id={this.state.wysiwygFieldData.field_name} 
                                name={this.state.wysiwygFieldData.field_name} 
                                value={this.state.wysiwygFieldData.field_value} 
                                onChange={(event)=>{this.state.wysiwygFieldData.field_value = event.target.value; this.setState({wysiwygFieldData: this.state.wysiwygFieldData}); }}  
                            />   </td>             
                    </div>
                </div> 
                : 
                (this.state.wysiwygFieldData.field_pagetype === "taxonomy") ?
                <div className="categories_taxonomy"> 
                    <div className="tools-engine mb-3" id="textarea">
                            <label className="mb-4 mt-1" style={{fontWeight: "bold"}} for="textarea">{this.state.wysiwygFieldData.field_label}</label><br></br>                
                            {(this.state.wysiwygFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.wysiwygFieldData.field_instructions}</p> : ""}
                            <textarea 
                                className="form-control" 
                                id={this.state.wysiwygFieldData.field_name} 
                                name={this.state.wysiwygFieldData.field_name} 
                                value={this.state.wysiwygFieldData.field_value} 
                                onChange={(event)=>{this.state.wysiwygFieldData.field_value = event.target.value; this.setState({wysiwygFieldData: this.state.wysiwygFieldData}); }}  
                            />                
                    </div>
                </div>
                : (this.state.wysiwygFieldData.field_pagetype === "taxonomy-edit") ?
                <table className="form-table">
                <tr className="float-left">
                <div className="tools-engine mb-3" id="textarea">
                            <label className="mb-4 mt-1" style={{fontWeight: "bold"}} for="textarea">{this.state.wysiwygFieldData.field_label}</label><br></br>                
                            {(this.state.wysiwygFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.wysiwygFieldData.field_instructions}</p> : ""}
                            <textarea 
                                className="form-control" 
                                id={this.state.wysiwygFieldData.field_name} 
                                name={this.state.wysiwygFieldData.field_name} 
                                value={this.state.wysiwygFieldData.field_value} 
                                onChange={(event)=>{this.state.wysiwygFieldData.field_value = event.target.value; this.setState({wysiwygFieldData: this.state.wysiwygFieldData}); }}  
                            />                
                    </div>
                </tr>
                </table>
                : ""
            )
    }
}