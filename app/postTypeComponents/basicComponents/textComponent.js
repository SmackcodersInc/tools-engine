import React, { Component } from 'react';
import { AppContext } from '../../context.js';


export default class TextComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            textFieldLabel: this.props.textFieldLabel,
            textFieldName: this.props.textFieldName,
            textFieldValue: this.props.textFieldValue, 
            textFieldPlaceholder: this.props.textFieldPlaceholder,
            textFieldInstructions: this.props.textFieldInstructions,              
        }    
    }

    render() {
        {console.log("Inside Text Field")}
        return(
            <div className="wp-ultimate-custom-fields" id="text">
                <label style={{fontWeight: "bold"}} for="text">{this.props.textFieldLabel}</label><br></br>                
                {(this.state.textFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.textFieldInstructions}</p> : ""}
                <input 
                    className="form-control" 
                    type="text" 
                    id="text" 
                    name={this.state.textFieldName} 
                    value={this.state.textFieldValue} 
                    placeholder={this.state.textFieldPlaceholder} 
                    onChange={(event)=>{this.setState({textFieldValue: event.target.value}); }} 
                />                
            </div>
        )
    }
}