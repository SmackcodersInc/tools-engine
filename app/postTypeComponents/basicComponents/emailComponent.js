import React, { Component } from 'react';
import { AppContext } from '../../context.js';


export default class EmailComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            emailFieldLabel: this.props.emailFieldLabel,
            emailFieldName: this.props.emailFieldName,
            emailFieldValue: this.props.emailFieldValue,
            emailFieldPlaceholder: this.props.emailFieldPlaceholder,
            emailFieldInstructions: this.props.emailFieldInstructions, 
            postType:"user"            
        }    
    }

    render() {
        {console.log("Inside Email Field")}
        return(
            (this.state.postType === "post") ?
            <div className="wp-ultimate-custom-fields" id="email">
                <label style={{fontWeight: "bold"}} for="email">{this.state.emailFieldLabel}</label><br></br>                
                {(this.state.emailFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.emailFieldInstructions}</p> : ""}
                <input 
                    className="form-control" 
                    type="email" 
                    id="email" 
                    name={this.state.emailFieldName} 
                    value={this.state.emailFieldValue} 
                    placeholder={this.state.emailFieldPlaceholder} 
                    onChange={(event)=>{this.setState({emailFieldValue: event.target.value}); }} 
                />                
            </div>
            :
            <table className="form-table">
                <tr className="float-left">
                    <th style={{fontWeight: "bold"}} for="email">{this.state.emailFieldLabel}</th>                
                    {(this.state.emailFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.emailFieldInstructions}</p> : ""}
                    <td>
                        <input 
                            className="regular-text" 
                            type="email" 
                            id="email" 
                            name={this.state.emailFieldName} 
                            value={this.state.emailFieldValue} 
                            placeholder={this.state.emailFieldPlaceholder} 
                            onChange={(event)=>{this.setState({emailFieldValue: event.target.value}); }} 
                        />        
                    </td>
                </tr>
            </table>
        )
    }
}