import React, { Component } from 'react';
import { AppContext } from '../../context.js';


export default class TextAreaComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            textareaFieldLabel: this.props.textareaFieldLabel,
            textareaFieldName: this.props.textareaFieldName,
            textareaFieldValue: this.props.textareaFieldValue,
            textareaFieldPlaceholder: this.props.textareaFieldPlaceholder,
            textareaFieldInstructions: this.props.textareaFieldInstructions,                  
        }    
    }

    render() {
        {console.log("Inside Textarea Field", this.state.textareaFieldValue)}
        return(
            <div className="wp-ultimate-custom-fields" id="textarea">
                <label style={{fontWeight: "bold"}} for="textarea">{this.props.textareaFieldLabel}</label><br></br>                
                {(this.state.textareaFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.textareaFieldInstructions}</p> : ""}
                <textarea 
                    className="form-control" 
                    rows="10" 
                    cols="50"  
                    id="textarea" 
                    name={this.state.textareaFieldName} 
                    value={this.state.textareaFieldValue} 
                    placeholder={this.state.textareaFieldPlaceholder}
                    onChange={(event)=>{this.setState({textareaFieldValue: event.target.value}); }} 
                />                
            </div>
        )
    }
}