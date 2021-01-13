import React, { Component } from 'react';
import { AppContext } from '../../context.js';
// import { CKEditor } from '@ckeditor/ckeditor5-react';
// import ClassicEditor from '@ckeditor/ckeditor5-build-classic';

export default class WysiwygComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            wysiwygFieldLabel: this.props.wysiwygFieldLabel,
            wysiwygFieldName: this.props.wysiwygFieldName,
            wysiwygFieldValue: this.props.wysiwygFieldValue,
            wysiwygFieldInstructions: this.props.wysiwygFieldInstructions,              
        }    
    }

    render() {
        {console.log("Inside wysiwyg Field")}
        return(
            <div className="wp-ultimate-custom-fields" id="wysiwyg">
                <label style={{fontWeight: "bold"}} for="wysiwyg">{this.state.wysiwygFieldLabel}</label><br></br>                
                {(this.state.wysiwygFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.wysiwygFieldInstructions}</p> : ""}
                <CKEditor
                    editor={ ClassicEditor }
                    data={this.state.wysiwygFieldValue}
                    // onReady={ editor => {
                    //     // You can store the "editor" and use when it is needed.
                    //     console.log( 'Editor is ready to use!', editor );
                    // } }
                    onChange={ ( event, editor ) => {
                        const data = editor.getData();
                        console.log( 'editor', data );
                        //console.log( { event, editor, data } );
                        this.setState({ wysiwygFieldValue: data });
                    } }
                    // onBlur={ ( event, editor ) => {
                    //     console.log( 'Blur.', editor );
                    // } }
                    // onFocus={ ( event, editor ) => {
                    //     console.log( 'Focus.', editor );
                    // } }
                />
                 <input type="hidden" id="wysiwyg-hidden" name={this.state.wysiwygFieldName}  value={this.state.wysiwygFieldValue}></input>
            </div>  
        )
    }
}