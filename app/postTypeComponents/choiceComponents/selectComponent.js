import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import Select from "react-select";

export default class SelectComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            selectFieldData: JSON.parse(this.props.selectFieldParams),
        }   
    }

    componentDidUpdate(prevProps){
        if (prevProps.selectFieldParams !== this.props.selectFieldParams) {
            this.setState({selectFieldData: JSON.parse(this.props.selectFieldParams)})
        }
    }

    render() {      
        return(
            (this.state.selectFieldData.field_pagetype === "post") ?
            <div className="tools-engine mb-3" id="select">
               <label style={{fontWeight: "bold"}} for="select">{this.state.selectFieldData.field_label}{(this.state.selectFieldData.field_required) === true ? <span style={{color: "red"}}> *</span> : ""}</label><br></br>         
               {(this.state.selectFieldData.field_required_alert) === true ? <div style={{borderLeft: '6px solid red',padding: '10px',backgroundColor: '#FDEDEC', /* Red */color: 'red',marginBottom: '15px',}}>{this.state.selectFieldData.field_label} value is required</div> : ""}               
                {(this.state.selectFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.selectFieldData.field_instructions}</p> : ""}
                <input type="hidden" id="select-hidden" name={this.state.selectFieldData.field_name}  value={JSON.stringify(this.state.selectFieldData.field_value)}></input>   
                <Select
                    isMulti = {this.state.selectFieldData.field_multiple}
                    options={this.state.selectFieldData.field_params}
                    value = {this.state.selectFieldData.field_value}
                    className="basic-multi-select"
                    classNamePrefix="select"                  
                    onChange={(value)=>{this.state.selectFieldData.field_value = value; this.setState({selectFieldData: this.state.selectFieldData}); }} 
                />
            </div>
            :
            (this.state.selectFieldData.field_pagetype === "user") ?
            <table className="form-table">
                <tr className="float-left">
                    <th style={{fontWeight: "bold"}} for="select">{this.state.selectFieldData.field_label}</th>                
                    {(this.state.selectFieldData.field_instructions) !== "" ? <td className="user_group_table_td"><p style={{color: "gray"}}>{this.state.selectFieldData.field_instructions}</p></td> : ""}
                    <td>
                        <input type="hidden" id="select-hidden" name={this.state.selectFieldData.field_name}  value={JSON.stringify(this.state.selectFieldData.field_value)}></input>   
                        <Select
                            isMulti = {this.state.selectFieldData.field_multiple}
                            options={this.state.selectFieldData.field_params}
                            value = {this.state.selectFieldData.field_value}
                            className="basic-multi-select regular-text"
                            classNamePrefix="select"                          
                            onChange={(value)=>{this.state.selectFieldData.field_value = value; this.setState({selectFieldData: this.state.selectFieldData}); }} 
                        />
                    </td>
                </tr>
            </table>
            :
            (this.state.selectFieldData.field_pagetype === "taxonomy") ?
            <div className="tools-engine mb-3" id="select">
                <label style={{fontWeight: "bold"}} for="select">{this.state.selectFieldData.field_label}</label>               
                {(this.state.selectFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.selectFieldData.field_instructions}</p> : ""}
                <input type="hidden" id="select-hidden" name={this.state.selectFieldData.field_name}  value={JSON.stringify(this.state.selectFieldData.field_value)}></input>   
                <Select
                    isMulti = {this.state.selectFieldData.field_multiple}
                    options={this.state.selectFieldData.field_params}
                    value = {this.state.selectFieldData.field_value}
                    className="basic-multi-select"
                    classNamePrefix="select"                   
                    onChange={(value)=>{this.state.selectFieldData.field_value = value; this.setState({selectFieldData: this.state.selectFieldData}); }} 
                />
            </div>
            :
            (this.state.selectFieldData.field_pagetype === "taxonomy-edit") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="select">{this.state.selectFieldData.field_label}</th>                
                    {(this.state.selectFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.selectFieldData.field_instructions}</p> : ""}
                    <td>
                        <input type="hidden" id="select-hidden" name={this.state.selectFieldData.field_name}  value={JSON.stringify(this.state.selectFieldData.field_value)}></input>   
                        <Select
                            isMulti = {this.state.selectFieldData.field_multiple}
                            options={this.state.selectFieldData.field_params}
                            value = {this.state.selectFieldData.field_value}
                            className="basic-multi-select"
                            classNamePrefix="select"                           
                            onChange={(value)=>{this.state.selectFieldData.field_value = value; this.setState({selectFieldData: this.state.selectFieldData}); }} 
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