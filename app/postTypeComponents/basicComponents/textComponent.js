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
            //textFieldRequired: this.props.textFieldRequired,
            //textFieldRequiredAlert: this.props.textFieldRequiredAlert,               
        }    
    }

    render() {
        {console.log("Inside Text Field")}
        return(
            <div className="wp-ultimate-custom-fields" id="text">
                <label style={{fontWeight: "bold"}} for="text">{this.props.textFieldLabel}{(this.state.textFieldRequired) === 'true' ? <span style={{color: "red"}}> *</span> : ""}</label><br></br>                
                {/* {(this.state.textFieldRequiredAlert) === "true" ? <div style={{color: "red"}}>This field is required</div> : ""} */}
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