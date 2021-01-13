import React, { Component } from 'react';
import { AppContext } from '../../context.js';


export default class UrlComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            urlFieldLabel: this.props.urlFieldLabel,
            urlFieldName: this.props.urlFieldName,
            urlFieldValue: this.props.urlFieldValue,
            urlFieldPlaceholder: this.props.urlFieldPlaceholder,
            urlFieldInstructions: this.props.urlFieldInstructions, 
            urlFieldPageType: this.props.urlFieldPageType,               
        }    
    }

    render() {
        {console.log("Inside URL Field")}
        return(
            (this.state.urlFieldPageType === "post") ?
            <div className="wp-ultimate-custom-fields mb-3" id="url">
                <label style={{fontWeight: "bold"}} for="url">{this.state.urlFieldLabel}</label><br></br>                
                {(this.state.urlFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.urlFieldInstructions}</p> : ""}
                <input 
                    className="form-control" 
                    type="url" 
                    id="url" 
                    name={this.state.urlFieldName} 
                    value={this.state.urlFieldValue} 
                    placeholder={this.state.urlFieldPlaceholder} 
                    onChange={(event)=>{this.setState({urlFieldValue: event.target.value}); }} 
                />                
            </div>
            :
            (this.state.urlFieldPageType === "user") ?
            <table className="form-table">
                <tr className="float-left">
                    <th style={{fontWeight: "bold"}} for="url">{this.state.urlFieldLabel}</th>                
                    {(this.state.urlFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.urlFieldInstructions}</p> : ""}
                    <td>
                        <input 
                            className="regular-text" 
                            type="url" 
                            id="url" 
                            name={this.state.urlFieldName} 
                            value={this.state.urlFieldValue} 
                            onChange={(event)=>{this.setState({urlFieldValue: event.target.value}); }} 
                        />     
                    </td>
                </tr>
            </table>
            :
            (this.state.urlFieldPageType === "taxonomy") ?
            <div className="wp-ultimate-custom-fields mb-3" id="url">
                <label style={{fontWeight: "bold"}} for="url">{this.state.urlFieldLabel}</label>               
                {(this.state.urlFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.urlFieldInstructions}</p> : ""}
                <input 
                    size="35"
                    type="url" 
                    id="url" 
                    name={this.state.urlFieldName} 
                    value={this.state.urlFieldValue} 
                    placeholder={this.state.urlFieldPlaceholder} 
                    onChange={(event)=>{this.setState({urlFieldValue: event.target.value}); }} 
                />                
            </div>
            :
            (this.state.urlFieldPageType === "taxonomy-edit") ?
            <table className="form-table">
                <tr className="float-left">
                    <th style={{fontWeight: "bold"}} for="url">{this.state.urlFieldLabel}</th>                
                    {(this.state.urlFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.urlFieldInstructions}</p> : ""}
                    <td>
                        <input 
                            size="65" 
                            type="url" 
                            id="url" 
                            name={this.state.urlFieldName} 
                            value={this.state.urlFieldValue} 
                            onChange={(event)=>{this.setState({urlFieldValue: event.target.value}); }} 
                        />     
                    </td>
                </tr>
            </table>
            :
            <div>

            </div>
        )
    }
}