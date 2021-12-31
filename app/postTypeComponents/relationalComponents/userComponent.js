import React, { useState, Component } from 'react';
import { AppContext } from '../../context.js';
import Select from "react-select";

export default class UserComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
	    	this.state = {
                userFieldData: JSON.parse(this.props.userFieldParams),
            }
    }

    render() {
        {console.log("Inside User Field", this.state.userFieldData.field_value)}
    
        return(
          (this.state.userFieldData.field_pagetype === "post") ?
          <div className='form-group mb-3'>
           <label style={{fontWeight: "bold"}} for="user">{this.state.userFieldData.field_label}{(this.state.userFieldData.field_required) === true ? <span style={{color: "red"}}> *</span> : ""}</label><br></br>         
               {(this.state.userFieldData.field_required_alert) === true ? <div style={{borderLeft: '6px solid red',padding: '10px',backgroundColor: '#FDEDEC', /* Red */color: 'red',marginBottom: '15px',}}>{this.state.userFieldData.field_label} value is required</div> : ""}
            {(this.state.userFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.userFieldData.field_instructions}</p> : ""}
            <input type="hidden" id="user-hidden" name={this.state.userFieldData.field_name}  value={JSON.stringify(this.state.userFieldData.field_value)}></input>   
            <Select
                onChange={(value) => {this.state.userFieldData.field_value = value; this.setState({userFieldData: this.state.userFieldData}); }}
                isMulti = {this.state.userFieldData.field_multiple}
                //name={this.state.userFieldData.field_name}
                options={this.state.userFieldData.field_params}
                value = {this.state.userFieldData.field_value}
                className="basic-multi-select"
                classNamePrefix="select"
            />
          </div> 
          :
          (this.state.userFieldData.field_pagetype === "user") ?
          <table className="form-table ">
                <tr>
                  <th style={{fontWeight: "bold"}} for="user">{this.state.userFieldData.field_label}</th>
                  {(this.state.userFieldData.field_instructions) !== "" ? <td className="user_group_table_td"><p style={{color: "gray"}}>{this.state.userFieldData.field_instructions}</p></td> : ""}
                  <td>
                    <input type="hidden" id="user-hidden" name={this.state.userFieldData.field_name}  value={JSON.stringify(this.state.userFieldData.field_value)}></input>   
                    <Select
                        onChange={(value) => {this.state.userFieldData.field_value = value; this.setState({userFieldData: this.state.userFieldData}); }}
                        isMulti = {this.state.userFieldData.field_multiple}
                        //name={this.state.userFieldData.field_name}
                        options={this.state.userFieldData.field_params}
                        value = {this.state.userFieldData.field_value}
                        className="basic-multi-select regular-text"
                        classNamePrefix="select"
                    />
                  </td>
                </tr>
          </table>
          :
          (this.state.userFieldData.field_pagetype === "taxonomy") ?
          <div className='form-group mb-3'>
            <label style={{fontWeight: "bold"}} for="user">{this.state.userFieldData.field_label}</label>
            {(this.state.userFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.userFieldData.field_instructions}</p> : ""}
            <input type="hidden" id="user-hidden" name={this.state.userFieldData.field_name}  value={JSON.stringify(this.state.userFieldData.field_value)}></input>   
            <Select
                onChange={(value) => {this.state.userFieldData.field_value = value; this.setState({userFieldData: this.state.userFieldData}); }}
                isMulti = {this.state.userFieldData.field_multiple}
                //name={this.state.userFieldData.field_name}
                options={this.state.userFieldData.field_params}
                value = {this.state.userFieldData.field_value}
                className="basic-multi-select"
                classNamePrefix="select"
            />
          </div> 
          :
          (this.state.userFieldData.field_pagetype === "taxonomy-edit") ?
          <table className="form-table">
            <tr>
              <th style={{fontWeight: "bold"}} for="user">{this.state.userFieldData.field_label}</th>
              {(this.state.userFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.userFieldData.field_instructions}</p> : ""}
              <td>
                <input type="hidden" id="user-hidden" name={this.state.userFieldData.field_name}  value={JSON.stringify(this.state.userFieldData.field_value)}></input>   
                <Select
                    onChange={(value) => {this.state.userFieldData.field_value = value; this.setState({userFieldData: this.state.userFieldData}); }}
                    isMulti = {this.state.userFieldData.field_multiple}
                    //name={this.state.userFieldData.field_name}
                    options={this.state.userFieldData.field_params}
                    value = {this.state.userFieldData.field_value}
                    className="basic-multi-select"
                    classNamePrefix="select"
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