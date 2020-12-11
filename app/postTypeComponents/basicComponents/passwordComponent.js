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
            postType:"user"              
        }    
    }

    render() {
        {console.log("Inside Password Field")}
        return(
            (this.state.postType === "post") ?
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
            :
            <table className="form-table">
                <tr className="float-left">
                    <th style={{fontWeight: "bold"}} for="password">{this.state.passwordFieldLabel}</th>                
                    {(this.state.passwordFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.passwordFieldInstructions}</p> : ""}
                    <td>
                        <input 
                            className="regular-text" 
                            type="password" 
                            id="password" 
                            name={this.state.passwordFieldName} 
                            value={this.state.passwordFieldValue} 
                            placeholder={this.state.passwordFieldPlaceholder} 
                            onChange={(event)=>{this.setState({passwordFieldValue: event.target.value}); }} 
                        />        
                    </td>
                </tr>
            </table>
        )
    }
}