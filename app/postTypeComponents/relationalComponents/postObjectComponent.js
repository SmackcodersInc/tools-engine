import React, { useState, Component } from 'react';
import { AppContext } from '../../context.js';
import Select from "react-select";

export default class PostObjectComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
	    	this.state = {
                // selectedOption: "",
                postobjectFieldData: JSON.parse(this.props.postobjectFieldParams),
                // selectedOption: JSON.parse(this.props.postobjectFieldValue),
                // postobjectField: JSON.parse(this.props.postobjectFieldOptions),
                // postobjectFieldName: this.props.postobjectFieldName,
                // postobjectFieldLabel: this.props.postobjectFieldLabel,
                // postobjectFieldInstructions: this.props.postobjectFieldInstructions, 
                // postobjectFieldPageType: this.props.postobjectFieldPageType, 
            }
    }

    render() {
        {console.log("Inside postobject Field", this.state.postobjectFieldData.field_value)}
    
        return(
          (this.state.postobjectFieldData.field_pagetype === "post") ?
          <div className='form-group mb-3'>
            <label style={{fontWeight: "bold"}} for="postobject">{this.state.postobjectFieldData.field_label}</label><br></br>
            {(this.state.postobjectFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.postobjectFieldData.field_instructions}</p> : ""}
            <input type="hidden" id="postobject-hidden" name={this.state.postobjectFieldData.field_name}  value={JSON.stringify(this.state.postobjectFieldData.field_value)}></input>   
            <Select
                // onChange={(value) => {this.setState({selectedOption: value})}}
                onChange={(value) => {this.state.postobjectFieldData.field_value = value; this.setState({postobjectFieldData: this.state.postobjectFieldData});}}
              
                // defaultValue={this.state.postobjectField}
                isMulti = {true}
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
              {(this.state.postobjectFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.postobjectFieldData.field_instructions}</p> : ""}
              <td>
                <input type="hidden" id="postobject-hidden" name={this.state.postobjectFieldData.field_name}  value={JSON.stringify(this.state.postobjectFieldData.field_value)}></input>   
                <Select
                    //onChange={(value) => {this.setState({selectedOption: value})}}
                    onChange={(value) => {this.state.postobjectFieldData.field_value = value; this.setState({postobjectFieldData: this.state.postobjectFieldData});}}
              
                    // defaultValue={this.state.postobjectField}
                    isMulti = {true}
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
            <input type="hidden" id="postobject-hidden" name={this.state.postobjectFieldData.field_name}  value={JSON.stringify(tthis.state.postobjectFieldData.field_value)}></input>   
            <Select
                //onChange={(value) => {this.setState({selectedOption: value})}}
                onChange={(value) => {this.state.postobjectFieldData.field_value = value; this.setState({postobjectFieldData: this.state.postobjectFieldData});}}
              
                // defaultValue={this.state.postobjectField}
                isMulti = {true}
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
                    isMulti = {true}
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