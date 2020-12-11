import React, { Component } from 'react';
import { AppContext } from '../../context.js';


export default class NumberComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            numberFieldLabel: this.props.numberFieldLabel,
            numberFieldName: this.props.numberFieldName,
            numberFieldValue: this.props.numberFieldValue,
            numberFieldPlaceholder: this.props.numberFieldPlaceholder,
            numberFieldInstructions: this.props.numberFieldInstructions,  
            postType: "user"             
        }    
    }

    render() {
        {console.log("Inside Number Field")}
        return(
            (this.state.postType === "post") ?
            <div className="wp-ultimate-custom-fields" id="number">
                <label style={{fontWeight: "bold"}} for="number">{this.state.numberFieldLabel}</label><br></br>                
                {(this.state.numberFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.numberFieldInstructions}</p> : ""} 
                <input 
                    className="form-control" 
                    type="number" 
                    id="number" 
                    name={this.state.numberFieldName} 
                    value={this.state.numberFieldValue} 
                    placeholder={this.state.numberFieldPlaceholder} 
                    onChange={(event)=>{this.setState({numberFieldValue: event.target.value}); }} 
                />                
            </div>
            :
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="number">{this.state.numberFieldLabel}</th><br></br>                
                    {(this.state.numberFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.numberFieldInstructions}</p> : ""} 
                    <td>
                        <input
                            size="40" 
                            type="number" 
                            id="number" 
                            name={this.state.numberFieldName} 
                            value={this.state.numberFieldValue} 
                            placeholder={this.state.numberFieldPlaceholder} 
                            onChange={(event)=>{this.setState({numberFieldValue: event.target.value}); }} 
                        />    
                    </td>
                </tr>
            </table>
        )
    }
}