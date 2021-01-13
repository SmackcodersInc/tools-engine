import React, { Component } from 'react';
import { AppContext } from '../../context.js';


export default class ButtonGroupComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            buttonGroupFieldLabel: this.props.buttonGroupFieldLabel,
            buttonGroupFieldName: this.props.buttonGroupFieldName,
            buttonGroupFieldValue: this.props.buttonGroupFieldValue,
            buttonGroupFieldOptions: JSON.parse(this.props.buttonGroupFieldOptions),
            buttonGroupFieldInstructions: this.props.buttonGroupFieldInstructions, 
            buttonGroupFieldPageType: this.props.buttonGroupFieldPageType,          
        }   
    }

    setSelectedButton(field, index) {
        {console.log("indexx", field)}
        this.setState({buttonGroupFieldValue: field.label});
        for(var i=0; i<this.state.buttonGroupFieldOptions.length; i++) {
            if(index == i) {
                this.state.buttonGroupFieldOptions[i].selected = true;
                this.setState({buttonGroupFieldOptions: this.state.buttonGroupFieldOptions});
            }
            else {
                this.state.buttonGroupFieldOptions[i].selected = false;
                this.setState({buttonGroupFieldOptions: this.state.buttonGroupFieldOptions});
            }
        }
    }
    
    render() {
        {console.log("Inside buttonGroup Field", this.state.buttonGroupFieldOptions)}

        return(
            (this.state.buttonGroupFieldPageType === "post") ?
            <div className="wp-ultimate-custom-fields mb-3">
                <label style={{fontWeight: "bold"}} for="checkbox">{this.state.buttonGroupFieldLabel}</label><br></br>                
                {(this.state.buttonGroupFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.buttonGroupFieldInstructions}</p> : ""}
                <input type="hidden" id="button-group-hidden" name={this.state.buttonGroupFieldName}  value={this.state.buttonGroupFieldValue}/>
                    
                <div class="btn-group">    
                    {this.state.buttonGroupFieldOptions.map(
                        (field, index) => { 
                            return (
                                <button
                                    type='button'
                                    className={`btn btn-${(this.state.buttonGroupFieldOptions[index].selected) ? "primary" : ""}`}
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
            (this.state.buttonGroupFieldPageType === "user") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="checkbox">{this.state.buttonGroupFieldLabel}</th><br></br>                
                    {(this.state.buttonGroupFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.buttonGroupFieldInstructions}</p> : ""}
                    <td>
                        <input type="hidden" id="button-group-hidden" name={this.state.buttonGroupFieldName}  value={this.state.buttonGroupFieldValue}/>   
                        <div class="btn-group ml-2">    
                            {this.state.buttonGroupFieldOptions.map(
                                (field, index) => { 
                                    return (
                                        <button
                                            type='button'
                                            className={`btn btn-${(this.state.buttonGroupFieldOptions[index].selected) ? "primary" : ""}`}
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
            (this.state.buttonGroupFieldPageType === "taxonomy") ?
            <div className="wp-ultimate-custom-fields mb-3">
                <label style={{fontWeight: "bold"}} for="checkbox">{this.state.buttonGroupFieldLabel}</label>                
                {(this.state.buttonGroupFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.buttonGroupFieldInstructions}</p> : ""}
                <input type="hidden" id="button-group-hidden" name={this.state.buttonGroupFieldName}  value={this.state.buttonGroupFieldValue}/>
                    
                <div class="btn-group">    
                    {this.state.buttonGroupFieldOptions.map(
                        (field, index) => { 
                            return (
                                <button
                                    type='button'
                                    className={`btn btn-${(this.state.buttonGroupFieldOptions[index].selected) ? "primary" : ""}`}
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
            (this.state.buttonGroupFieldPageType === "taxonomy-edit") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="checkbox">{this.state.buttonGroupFieldLabel}</th><br></br>                
                    {(this.state.buttonGroupFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.buttonGroupFieldInstructions}</p> : ""}
                    <td>
                        <input type="hidden" id="button-group-hidden" name={this.state.buttonGroupFieldName}  value={this.state.buttonGroupFieldValue}/>   
                        <div class="btn-group ml-2">    
                            {this.state.buttonGroupFieldOptions.map(
                                (field, index) => { 
                                    return (
                                        <button
                                            type='button'
                                            className={`btn btn-${(this.state.buttonGroupFieldOptions[index].selected) ? "primary" : ""}`}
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