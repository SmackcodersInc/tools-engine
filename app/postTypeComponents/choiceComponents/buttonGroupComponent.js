import React, { Component } from 'react';
import { AppContext } from '../../context.js';


export default class ButtonGroupComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            buttonGroupFieldData: JSON.parse(this.props.buttonGroupFieldParams),         
        }   
    }

    componentDidUpdate(prevProps){
        if (prevProps.buttonGroupFieldParams !== this.props.buttonGroupFieldParams) {
            this.setState({buttonGroupFieldData: JSON.parse(this.props.buttonGroupFieldParams)})
        }
    }

    setSelectedButton(field, index) {
        this.state.buttonGroupFieldData.field_value = field.label;
        this.setState({buttonGroupFieldData: this.state.buttonGroupFieldData});
      
        for(var i=0; i<this.state.buttonGroupFieldData.field_params.length; i++) {
            if(index == i) {
                this.state.buttonGroupFieldData.field_params[i].selected = true;
                this.setState({buttonGroupFieldData: this.state.buttonGroupFieldData});
            }
            else {
                this.state.buttonGroupFieldData.field_params[i].selected = false;
                this.setState({buttonGroupFieldData: this.state.buttonGroupFieldData});
            }
        }
    }
    
    render() {
        return(
            (this.state.buttonGroupFieldData.field_pagetype === "post") ?
            <div className="tools-engine mb-3">
               <label style={{fontWeight: "bold"}} for="checkbox">{this.state.buttonGroupFieldData.field_label}{(this.state.buttonGroupFieldData.field_required) === true ? <span style={{color: "red"}}> *</span> : ""}</label><br></br>         
               {(this.state.buttonGroupFieldData.field_required_alert) === true ? <div style={{borderLeft: '6px solid red',padding: '10px',backgroundColor: '#FDEDEC', /* Red */color: 'red',marginBottom: '15px',}}>{this.state.buttonGroupFieldData.field_label} value is required</div> : ""}               
                {(this.state.buttonGroupFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.buttonGroupFieldData.field_instructions}</p> : ""}
                <input type="hidden" id="button-group-hidden" name={this.state.buttonGroupFieldData.field_name}  value={this.state.buttonGroupFieldData.field_value}/>
                    
                <div className= {`${(this.state.buttonGroupFieldData.field_layout) == "true" ? "btn-group" : "btn-group btn-vertical"}`}>
                    {this.state.buttonGroupFieldData.field_params.map(
                        (field, index) => { 
                            return (                                
                                (field['label'] !== '') ?
                                <button
                                    type='button'
                                    className={`btn btn-${(this.state.buttonGroupFieldData.field_params[index].selected) ? "primary tools_engine_color" : ""}`}
                                    id='button-group'         
                                    onClick={(event)=>{ this.setSelectedButton(field, index) }}
                                >
                                    {field.label}
                                </button>
                                :''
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
                    {(this.state.buttonGroupFieldData.field_instructions) !== "" ? <td className="user_group_table_td"><p style={{color: "gray"}}>{this.state.buttonGroupFieldData.field_instructions}</p></td> : ""}
                    <td>
                        <input type="hidden" id="button-group-hidden" name={this.state.buttonGroupFieldData.field_name}  value={this.state.buttonGroupFieldData.field_value}/>   
                        <div className= {`${(this.state.buttonGroupFieldData.field_layout) == "true" ? "btn-group ml-2" : "btn-group ml-2 btn-vertical"}`}>    
                            {this.state.buttonGroupFieldData.field_params.map(
                                (field, index) => { 
                                    return (
                                        (field['label'] !== '') ?
                                        <button
                                            type='button'
                                            className={`btn btn-${(this.state.buttonGroupFieldData.field_params[index].selected) ? "primary tools_engine_color" : ""}`}
                                            id='button-group'         
                                            onClick={(event)=>{ this.setSelectedButton(field, index) }}
                                        >
                                            {field.label}
                                        </button>
                                        : ''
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
                    
                <div className= {`${(this.state.buttonGroupFieldData.field_layout) == "true" ? "btn-group" : "btn-group btn-vertical"}`}>    
                    {this.state.buttonGroupFieldData.field_params.map(
                        (field, index) => { 
                            return (
                                (field['label'] !== '') ?
                                <button
                                    type='button'
                                    className={`btn btn-${(this.state.buttonGroupFieldData.field_params[index].selected) ? "primary tools_engine_color" : ""}`}
                                    style= {{marginLeft:"10px"}}  
                                    id='button-group'         
                                    onClick={(event)=>{ this.setSelectedButton(field, index) }}
                                >
                                    {field.label}
                                </button>
                                : ''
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
                        <div className= {`${(this.state.buttonGroupFieldData.field_layout) == "true" ? "btn-group ml-2" : "btn-group ml-2 btn-vertical"}`}>    
                            {this.state.buttonGroupFieldData.field_params.map(
                                (field, index) => { 
                                    return (
                                        (field['label'] !== '') ?
                                        <button
                                            type='button'
                                            className={`btn btn-${(this.state.buttonGroupFieldData.field_params[index].selected) ? "primary tools_engine_color" : ""}`}
                                            id='button-group'         
                                            onClick={(event)=>{ this.setSelectedButton(field, index) }}
                                        >
                                            {field.label}
                                        </button>
                                        : ''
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