import React, { Component } from 'react';
import { AppContext } from '../../context.js';


export default class RadioButtonComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            radioButtonFieldLabel: this.props.radioButtonFieldLabel,
            radioButtonFieldName: this.props.radioButtonFieldName,
            radioButtonFieldValue: this.props.radioButtonFieldValue,
            radioButtonFieldInstructions: this.props.radioButtonFieldInstructions,
            radioButtonFieldLayout: this.props.radioButtonFieldLayout, 
            radioButtonFieldOptions: JSON.parse(this.props.radioButtonFieldOptions),
            radioButtonFieldPageType: this.props.radioButtonFieldPageType,                 
        }    
    }

    checkSelectedOptions(field) {
        if(field === this.state.radioButtonFieldValue) {
            return true;
        }else{
            return false;
        }
    }

    render() {
        {console.log("Inside Radio Field")}
        return(
            (this.state.radioButtonFieldPageType === "post") ?
            <div className="wp-ultimate-custom-fields mb-3" id="radioButton">
                <label style={{fontWeight: "bold"}} for="radioButton">{this.state.radioButtonFieldLabel}</label><br></br>                
                {(this.state.radioButtonFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.radioButtonFieldInstructions}</p> : ""}
                <div className={`${(this.state.radioButtonFieldLayout) == "true" ? "d-flex" : "radiobutton-layout"}`}>
                    {this.state.radioButtonFieldOptions.map(
                        (field, index) => {
                            
                            return (
                                <div>
                                    <input
                                        type='radio'
                                        id='radioButton'
                                        style= {{marginLeft: (this.state.radioButtonFieldLayout) ? "10px": ""}}  
                                        name={this.state.radioButtonFieldName}
                                        value={this.state.radioButtonFieldValue}  
                                        onClick={(event)=>{this.setState({radioButtonFieldValue: field}); }} 
                                        checked = {this.checkSelectedOptions(field)} 
                                    />
                                    <label>{field}</label>
                                </div>
                            );
                        })
                    }
                </div>
            </div>
            :
            (this.state.radioButtonFieldPageType === "user") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="radioButton">{this.state.radioButtonFieldLabel}</th>                
                    {(this.state.radioButtonFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.radioButtonFieldInstructions}</p> : ""}
                    <td>
                        <div className={`${(this.state.radioButtonFieldLayout) == "true" ? "d-flex" : "radiobutton-layout"}`}>
                            {this.state.radioButtonFieldOptions.map(
                                (field, index) => {
                                    
                                    return (
                                        <div>
                                            <input
                                                type='radio'
                                                id='radioButton'
                                                style= {{marginLeft: (this.state.radioButtonFieldLayout) ? "10px": ""}}  
                                                name={this.state.radioButtonFieldName}
                                                value={this.state.radioButtonFieldValue}  
                                                onClick={(event)=>{this.setState({radioButtonFieldValue: field}); }} 
                                                checked = {this.checkSelectedOptions(field)} 
                                            />
                                            <label>{field}</label>
                                        </div>
                                    );
                                })
                            }
                        </div>
                    </td>
                </tr>
            </table>
            :
            (this.state.radioButtonFieldPageType === "taxonomy") ?
            <div className="wp-ultimate-custom-fields mb-3" id="radioButton">
                <label style={{fontWeight: "bold"}} for="radioButton">{this.state.radioButtonFieldLabel}</label>                
                {(this.state.radioButtonFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.radioButtonFieldInstructions}</p> : ""}
                <div className={`${(this.state.radioButtonFieldLayout) == "true" ? "d-flex" : "radiobutton-layout"}`}>
                    {this.state.radioButtonFieldOptions.map(
                        (field, index) => {
                            
                            return (
                                <div>
                                    <input
                                        type='radio'
                                        id='radioButton'
                                        style= {{marginLeft: (this.state.radioButtonFieldLayout) ? "10px": ""}}  
                                        name={this.state.radioButtonFieldName}
                                        value={this.state.radioButtonFieldValue}  
                                        onClick={(event)=>{this.setState({radioButtonFieldValue: field}); }} 
                                        checked = {this.checkSelectedOptions(field)} 
                                    />
                                    <label>{field}</label>
                                </div>
                            );
                        })
                    }
                </div>
            </div>
            :
            (this.state.radioButtonFieldPageType === "taxonomy-edit") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="radioButton">{this.state.radioButtonFieldLabel}</th>                
                    {(this.state.radioButtonFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.radioButtonFieldInstructions}</p> : ""}
                    <td>
                        <div className={`${(this.state.radioButtonFieldLayout) == "true" ? "d-flex" : "radiobutton-layout"}`}>
                            {this.state.radioButtonFieldOptions.map(
                                (field, index) => {
                                    
                                    return (
                                        <div>
                                            <input
                                                type='radio'
                                                id='radioButton'
                                                style= {{marginLeft: (this.state.radioButtonFieldLayout) ? "10px": ""}}  
                                                name={this.state.radioButtonFieldName}
                                                value={this.state.radioButtonFieldValue}  
                                                onClick={(event)=>{this.setState({radioButtonFieldValue: field}); }} 
                                                checked = {this.checkSelectedOptions(field)} 
                                            />
                                            <label>{field}</label>
                                        </div>
                                    );
                                })
                            }
                        </div>
                    </td>
                </tr>
            </table>
            :
            <div>

            </div>
        )
    }
}