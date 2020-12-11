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
            postType: "user"          
        }    
    }
     
    render() {
        {console.log("Inside Text Field")}
        return(
            (this.state.postType === "post") ?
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
            :
            (this.state.postType === "user") ?
            <table className="form-table">
                <tr className="float-left">
                    <th style={{fontWeight: "bold"}} for="text">{this.props.textFieldLabel}</th>                
                    {(this.state.textFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.textFieldInstructions}</p> : ""}
                    <td>
                        <input 
                            className="regular-text" 
                            type="text" 
                            id="text" 
                            name={this.state.textFieldName} 
                            value={this.state.textFieldValue} 
                            placeholder={this.state.textFieldPlaceholder} 
                            onChange={(event)=>{this.setState({textFieldValue: event.target.value}); }} 
                        />   
                    </td>
                </tr>
            </table>
            :
            (this.state.postType === "category,tag edit") ?
            <table className="form-table">
                <tr>
                <th style={{fontWeight: "bold"}} for="text">{this.props.textFieldLabel}</th> 
                {(this.state.textFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.textFieldInstructions}</p> : ""}
                    <td>
                        <input 
                            size="65"
                            type="text" 
                            id="text" 
                            name={this.state.textFieldName} 
                            value={this.state.textFieldValue} 
                            placeholder={this.state.textFieldPlaceholder} 
                            onChange={(event)=>{this.setState({textFieldValue: event.target.value}); }} 
                        /> 
                    </td>
                </tr>
            </table>
            :
            (this.state.postType === "category") ?
            <div className="wp-ultimate-custom-fields" id="text">
                <label style={{fontWeight: "bold"}} for="text">{this.props.textFieldLabel}</label>               
                {(this.state.textFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.textFieldInstructions}</p> : ""}
                <input 
                    size="35" 
                    className="mb-2"
                    type="text" 
                    id="text" 
                    name={this.state.textFieldName} 
                    value={this.state.textFieldValue} 
                    placeholder={this.state.textFieldPlaceholder} 
                    onChange={(event)=>{this.setState({textFieldValue: event.target.value}); }} 
                />                
            </div>
            :
            <table className="form-table">
                <tr>
                <th style={{fontWeight: "bold"}} for="text">{this.props.textFieldLabel}</th> 
                {(this.state.textFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.textFieldInstructions}</p> : ""}
                    <td>
                        <input 
                            size="65"
                            type="text" 
                            id="text" 
                            name={this.state.textFieldName} 
                            value={this.state.textFieldValue} 
                            placeholder={this.state.textFieldPlaceholder} 
                            onChange={(event)=>{this.setState({textFieldValue: event.target.value}); }} 
                        /> 
                    </td>
                </tr>
            </table>
        )
    }
}