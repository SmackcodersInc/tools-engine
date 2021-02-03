import React, { Component } from 'react';
import { AppContext } from '../../context.js';


export default class ButtonGroupComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            buttonGroupFieldData: JSON.parse(this.props.buttonGroupFieldParams),
            // buttonGroupFieldLabel: this.props.buttonGroupFieldLabel,
            // buttonGroupFieldName: this.props.buttonGroupFieldName,
            // buttonGroupFieldValue: this.props.buttonGroupFieldValue,
            // buttonGroupFieldOptions: JSON.parse(this.props.buttonGroupFieldOptions),
            // buttonGroupFieldInstructions: this.props.buttonGroupFieldInstructions, 
            // buttonGroupFieldPageType: this.props.buttonGroupFieldPageType,          
        }   
    }

    setSelectedButton(field, index) {
        {console.log("indexx", field)}
        this.state.buttonGroupFieldData.field_value = field.label;
        this.setState({buttonGroupFieldData: this.state.buttonGroupFieldData});
       // this.setState({buttonGroupFieldValue: field.label});
        for(var i=0; i<this.state.buttonGroupFieldData.field_params.length; i++) {
            if(index == i) {
                this.state.buttonGroupFieldData.field_params[i].selected = true;
               
                this.setState({buttonGroupFieldData: this.state.buttonGroupFieldData});
                // this.setState({buttonGroupFieldOptions: this.state.buttonGroupFieldData.field_params});
            }
            else {
                this.state.buttonGroupFieldData.field_params[i].selected = false;

                this.setState({buttonGroupFieldData: this.state.buttonGroupFieldData});
                //this.setState({buttonGroupFieldOptions: this.state.buttonGroupFieldData.field_params});
            }
        }
    }
    
    render() {
        {console.log("Inside buttonGroup Field", this.state.buttonGroupFieldData.field_params)}

        return(
            (this.state.buttonGroupFieldData.field_pagetype === "post") ?
            <div className="tools-engine mb-3">
                <label style={{fontWeight: "bold"}} for="checkbox">{this.state.buttonGroupFieldData.field_label}</label><br></br>                
                {(this.state.buttonGroupFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.buttonGroupFieldData.field_instructions}</p> : ""}
                <input type="hidden" id="button-group-hidden" name={this.state.buttonGroupFieldData.field_name}  value={this.state.buttonGroupFieldData.field_value}/>
                    
                <div class="btn-group">    
                    {this.state.buttonGroupFieldData.field_params.map(
                        (field, index) => { 
                            return (
                                <button
                                    type='button'
                                    className={`btn btn-${(this.state.buttonGroupFieldData.field_params[index].selected) ? "primary" : ""}`}
                                    id='button-group'         
                                    onClick={(event)=>{ this.setSelectedButton(field, index) }}
                                >
                                    {field.label}
                                </button>
                            );
                        })
                    }  
                </div>
            </div>
            :
            (this.state.buttonGroupFieldData.field_pagetype === "user") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="checkbox">{this.state.buttonGroupFieldData.field_label}</th><br></br>                
                    {(this.state.buttonGroupFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.buttonGroupFieldData.field_instructions}</p> : ""}
                    <td>
                        <input type="hidden" id="button-group-hidden" name={this.state.buttonGroupFieldData.field_name}  value={this.state.buttonGroupFieldData.field_value}/>   
                        <div class="btn-group ml-2">    
                            {this.state.buttonGroupFieldData.field_params.map(
                                (field, index) => { 
                                    return (
                                        <button
                                            type='button'
                                            className={`btn btn-${(this.state.buttonGroupFieldData.field_params[index].selected) ? "primary" : ""}`}
                                            id='button-group'         
                                            onClick={(event)=>{ this.setSelectedButton(field, index) }}
                                        >
                                            {field.label}
                                        </button>
                                    );
                                })
                            }  
                        </div>
                    </td>
                </tr>
            </table>
            :
            (this.state.buttonGroupFieldData.field_pagetype === "taxonomy") ?
            <div className="tools-engine mb-3">
                <label style={{fontWeight: "bold"}} for="checkbox">{this.state.buttonGroupFieldData.field_label}</label>                
                {(this.state.buttonGroupFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.buttonGroupFieldData.field_instructions}</p> : ""}
                <input type="hidden" id="button-group-hidden" name={this.state.buttonGroupFieldData.field_name}  value={this.state.buttonGroupFieldData.field_value}/>
                    
                <div class="btn-group">    
                    {this.state.buttonGroupFieldData.field_params.map(
                        (field, index) => { 
                            return (
                                <button
                                    type='button'
                                    className={`btn btn-${(this.state.buttonGroupFieldData.field_params[index].selected) ? "primary" : ""}`}
                                    style= {{marginLeft:"10px"}}  
                                    id='button-group'         
                                    onClick={(event)=>{ this.setSelectedButton(field, index) }}
                                >
                                    {field.label}
                                </button>
                            );
                        })
                    }  
                </div>
            </div>
            :
            (this.state.buttonGroupFieldData.field_pagetype === "taxonomy-edit") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="checkbox">{this.state.buttonGroupFieldData.field_label}</th><br></br>                
                    {(this.state.buttonGroupFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.buttonGroupFieldData.field_instructions}</p> : ""}
                    <td>
                        <input type="hidden" id="button-group-hidden" name={this.state.buttonGroupFieldData.field_name}  value={this.state.buttonGroupFieldData.field_value}/>   
                        <div class="btn-group ml-2">    
                            {this.state.buttonGroupFieldData.field_params.map(
                                (field, index) => { 
                                    return (
                                        <button
                                            type='button'
                                            className={`btn btn-${(this.state.buttonGroupFieldData.field_params[index].selected) ? "primary" : ""}`}
                                            id='button-group'         
                                            onClick={(event)=>{ this.setSelectedButton(field, index) }}
                                        >
                                            {field.label}
                                        </button>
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