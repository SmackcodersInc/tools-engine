import React, { Component } from 'react';
import { AppContext } from '../../context.js';


export default class PasswordComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            passwordFieldLabel: this.props.passwordFieldLabel,
            passwordFieldName: this.props.passwordFieldName,
            passwordFieldValue: this.props.passwordFieldValue,
            passwordFieldPlaceholder: this.props.passwordFieldPlaceholder,
            passwordFieldInstructions: this.props.passwordFieldInstructions,               
        }    
    }

    render() {
        {console.log("Inside Password Field")}
        return(
            <div className="wp-ultimate-custom-fields" id="password">
                <label style={{fontWeight: "bold"}} for="password">{this.state.passwordFieldLabel}</label><br></br>                
                {(this.state.passwordFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.passwordFieldInstructions}</p> : ""}
                <input 
                    className="form-control" 
                    type="password" 
                    id="password" 
                    name={this.state.passwordFieldName} 
                    value={this.state.passwordFieldValue} 
                    placeholder={this.state.passwordFieldPlaceholder} 
                    onChange={(event)=>{this.setState({passwordFieldValue: event.target.value}); }} 
                />                
            </div>
        )
    }
}