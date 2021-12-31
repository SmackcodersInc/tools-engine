import React, { useState, Component } from 'react';
import { AppContext } from '../../context.js';
import Select from "react-select";

export default class PostObjectComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
	    	this.state = {
                postobjectFieldData: JSON.parse(this.props.postobjectFieldParams),
            }
    }

    render() {   
        return(
          (this.state.postobjectFieldData.field_pagetype === "post") ?
          <div className='form-group mb-3'>
           <label style={{fontWeight: "bold"}} for="postobject">{this.state.postobjectFieldData.field_label}{(this.state.postobjectFieldData.field_required) === true ? <span style={{color: "red"}}> *</span> : ""}</label><br></br>         
               {(this.state.postobjectFieldData.field_required_alert) === true ? <div style={{borderLeft: '6px solid red',padding: '10px',backgroundColor: '#FDEDEC', /* Red */color: 'red',marginBottom: '15px',}}>{this.state.postobjectFieldData.field_label} value is required</div> : ""}
            {(this.state.postobjectFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.postobjectFieldData.field_instructions}</p> : ""}
            <input type="hidden" id="postobject-hidden" name={this.state.postobjectFieldData.field_name}  value={JSON.stringify(this.state.postobjectFieldData.field_value)}></input>   
            <Select
                // onChange={(value) => {this.setState({selectedOption: value})}}
                onChange={(value) => {this.state.postobjectFieldData.field_value = value; this.setState({postobjectFieldData: this.state.postobjectFieldData});}}
              
                // defaultValue={this.state.postobjectField}
                isMulti = {this.state.postobjectFieldData.field_multiple}
               // name={this.state.postobjectFieldData.field_name}
                options={this.state.postobjectFieldData.field_params}
                value = {this.state.postobjectFieldData.field_value}
                className="basic-multi-select"
                classNamePrefix="select"
            />
          </div> 
          :
          (this.state.postobjectFieldData.field_pagetype === "user") ?
          <table className="form-table">
            <tr>
              <th style={{fontWeight: "bold"}} for="postobject">{this.state.postobjectFieldData.field_label}</th>
              {(this.state.postobjectFieldData.field_instructions) !== "" ? <td className="user_group_table_td"><p style={{color: "gray"}}>{this.state.postobjectFieldData.field_instructions}</p></td> : ""}
              <td>
                <input type="hidden" id="postobject-hidden" name={this.state.postobjectFieldData.field_name}  value={JSON.stringify(this.state.postobjectFieldData.field_value)}></input>   
                <Select
                    //onChange={(value) => {this.setState({selectedOption: value})}}
                    onChange={(value) => {this.state.postobjectFieldData.field_value = value; this.setState({postobjectFieldData: this.state.postobjectFieldData});}}
              
                    // defaultValue={this.state.postobjectField}
                    isMulti = {this.state.postobjectFieldData.field_multiple}
                  // name={this.state.postobjectFieldData.field_name}
                    options={this.state.postobjectFieldData.field_params}
                    value = {this.state.postobjectFieldData.field_value}
                    className="basic-multi-select regular-text"
                    classNamePrefix="select"
                />
              </td>
            </tr>
          </table>
          :
          (this.state.postobjectFieldData.field_pagetype === "taxonomy") ?
          <div className='form-group mb-3'>
            <label style={{fontWeight: "bold"}} for="postobject">{this.state.postobjectFieldData.field_label}</label>
            {(this.state.postobjectFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.postobjectFieldData.field_instructions}</p> : ""}
            <input type="hidden" id="postobject-hidden" name={this.state.postobjectFieldData.field_name}  value={JSON.stringify(this.state.postobjectFieldData.field_value)}></input>   
            <Select
                //onChange={(value) => {this.setState({selectedOption: value})}}
                onChange={(value) => {this.state.postobjectFieldData.field_value = value; this.setState({postobjectFieldData: this.state.postobjectFieldData});}}
              
                // defaultValue={this.state.postobjectField}
                isMulti = {this.state.postobjectFieldData.field_multiple}
               // name={this.state.postobjectFieldData.field_name}
                options={this.state.postobjectFieldData.field_params}
                value = {this.state.postobjectFieldData.field_value}
                className="basic-multi-select"
                classNamePrefix="select"
            />
          </div> 
          :
          (this.state.postobjectFieldData.field_pagetype === "taxonomy-edit") ?
          <table className="form-table">
            <tr>
              <th style={{fontWeight: "bold"}} for="postobject">{this.state.postobjectFieldData.field_label}</th>
              {(this.state.postobjectFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.postobjectFieldData.field_instructions}</p> : ""}
              <td>
                <input type="hidden" id="postobject-hidden" name={this.state.postobjectFieldData.field_name}  value={JSON.stringify(this.state.postobjectFieldData.field_value)}></input>   
                <Select
                    //onChange={(value) => {this.setState({selectedOption: value})}}
                    onChange={(value) => {this.state.postobjectFieldData.field_value = value; this.setState({postobjectFieldData: this.state.postobjectFieldData});}}
              
                    // defaultValue={this.state.postobjectField}
                    isMulti = {this.state.postobjectFieldData.field_multiple}
                  // name={this.state.postobjectFieldData.field_name}
                    options={this.state.postobjectFieldData.field_params}
                    value = {this.state.postobjectFieldData.field_value}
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