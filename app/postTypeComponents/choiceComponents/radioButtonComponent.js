import React, { Component } from 'react';
import { AppContext } from '../../context.js';


export default class RadioButtonComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            radioButtonFieldData: JSON.parse(this.props.radioButtonFieldParams),                
        }    
        
    }

    componentDidUpdate(prevProps){
        if (prevProps.radioButtonFieldParams !== this.props.radioButtonFieldParams) {
            this.setState({radioButtonFieldData: JSON.parse(this.props.radioButtonFieldParams)})
        }
    }

    checkSelectedOptions(field,index) {
        if(this.state.radioButtonFieldData.field_value != '') {
          if(field === this.state.radioButtonFieldData.field_value) {
                return true;
          }else{
                return false;
            }
        }
        if(this.state.radioButtonFieldData.field_value == '' && this.state.radioButtonFieldData.checked == 'Yes'){
            if(field === this.state.radioButtonFieldData.field_value) {
                return true;
          }else{
                return false;
            }
        }
        if(this.state.radioButtonFieldData.field_value == '' && this.state.radioButtonFieldData.checked == 'No')
        {
            if(index == 0) {
                return true;
            }
        }
    }

    render() {
        return(
            (this.state.radioButtonFieldData.field_pagetype === "post") ?
            <div className="tools-engine mb-3" id="radioButton">
                <label style={{fontWeight: "bold"}} for="radioButton">{this.state.radioButtonFieldData.field_label}</label><br></br>                
                {(this.state.radioButtonFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.radioButtonFieldData.field_instructions}</p> : ""}
                <div className={`${(this.state.radioButtonFieldData.field_layout) == "true" ? "d-flex" : "radiobutton-layout"}`}>
                    {this.state.radioButtonFieldData.field_params.map(
                        (field, index) => {
                            
                            return (
                                <div>
                                    <input
                                        type='radio'
                                        id='radioButton'
                                        style= {{marginLeft: (this.state.radioButtonFieldData.field_layout) ? "10px": ""}}  
                                        name={this.state.radioButtonFieldData.field_name}
                                        value={this.state.radioButtonFieldData.field_value}  
                                        onClick={(event)=>{this.state.radioButtonFieldData.field_value = field; this.setState({radioButtonFieldData: this.state.radioButtonFieldData}); }} 
                                        checked = {this.checkSelectedOptions(field,index)} 
                                    />
                                    <label>{field}</label>
                                </div>
                            );
                        })
                    }
                </div>
            </div>
            :
            (this.state.radioButtonFieldData.field_pagetype === "user") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="radioButton">{this.state.radioButtonFieldData.field_label}</th>                
                    {(this.state.radioButtonFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.radioButtonFieldData.field_instructions}</p> : ""}
                    <td>
                        <div className={`${(this.state.radioButtonFieldData.field_layout) == "true" ? "d-flex" : "radiobutton-layout"}`}>
                            {this.state.radioButtonFieldData.field_params.map(
                                (field, index) => {
                                    
                                    return (
                                        <div>
                                            <input
                                                type='radio'
                                                id='radioButton'
                                                style= {{marginLeft: (this.state.radioButtonFieldData.field_layout) ? "10px": ""}}  
                                                name={this.state.radioButtonFieldData.field_name}
                                                value={this.state.radioButtonFieldData.field_value}  
                                                onChange={(event)=>{this.state.radioButtonFieldData.field_value = field; this.setState({radioButtonFieldData: this.state.radioButtonFieldData}); }} 
                                                checked = {this.checkSelectedOptions(field,index)} 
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
            (this.state.radioButtonFieldData.field_pagetype === "taxonomy") ?
            <div className="tools-engine mb-3" id="radioButton">
                <label style={{fontWeight: "bold"}} for="radioButton">{this.state.radioButtonFieldData.field_label}</label>                
                {(this.state.radioButtonFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.radioButtonFieldData.field_instructions}</p> : ""}
                <div className={`${(this.state.radioButtonFieldData.field_layout) == "true" ? "d-flex" : "radiobutton-layout"}`}>
                    {this.state.radioButtonFieldData.field_params.map(
                        (field, index) => {
                            
                            return (
                                <div>
                                    <input
                                        type='radio'
                                        id='radioButton'
                                        style= {{marginLeft: (this.state.radioButtonFieldData.field_layout) ? "10px": ""}}  
                                        name={this.state.radioButtonFieldData.field_name}
                                        value={this.state.radioButtonFieldData.field_value} 
                                        onClick={(event)=>{this.state.radioButtonFieldData.field_value = field; this.setState({radioButtonFieldData: this.state.radioButtonFieldData}); }} 
                                        checked = {this.checkSelectedOptions(field,index)} 
                                    />
                                    <label>{field}</label>
                                </div>
                            );
                        })
                    }
                </div>
            </div>
            :
            (this.state.radioButtonFieldData.field_pagetype === "taxonomy-edit") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="radioButton">{this.state.radioButtonFieldData.field_label}</th>                
                    {(this.state.radioButtonFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.radioButtonFieldData.field_instructions}</p> : ""}
                    <td>
                        <div className={`${(this.state.radioButtonFieldData.field_layout) == "true" ? "d-flex" : "radiobutton-layout"}`}>
                            {this.state.radioButtonFieldData.field_params.map(
                                (field, index) => {
                                    
                                    return (
                                        <div>
                                            <input
                                                type='radio'
                                                id='radioButton'
                                                style= {{marginLeft: (this.state.radioButtonFieldData.field_layout) ? "10px": ""}}  
                                                name={this.state.radioButtonFieldData.field_name}
                                                value={this.state.radioButtonFieldData.field_value}                                                
                                                onClick={(event)=>{this.state.radioButtonFieldData.field_value = field; this.setState({radioButtonFieldData: this.state.radioButtonFieldData}); }} 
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