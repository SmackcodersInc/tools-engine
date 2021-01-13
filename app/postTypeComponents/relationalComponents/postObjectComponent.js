import React, { useState, Component } from 'react';
import { AppContext } from '../../context.js';
import Select from "react-select";

export default class PostObjectComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
	    	this.state = {
                // selectedOption: "",
                selectedOption: JSON.parse(this.props.postobjectFieldValue),
                postobjectField: JSON.parse(this.props.postobjectFieldOptions),
                postobjectFieldName: this.props.postobjectFieldName,
                postobjectFieldLabel: this.props.postobjectFieldLabel,
                postobjectFieldInstructions: this.props.postobjectFieldInstructions, 
                postobjectFieldPageType: this.props.postobjectFieldPageType, 
            }
    }

    render() {
        {console.log("Inside postobject Field", this.state.selectedOption)}
    
        return(
          (this.state.postobjectFieldPageType === "post") ?
          <div className='form-group mb-3'>
            <label style={{fontWeight: "bold"}} for="postobject">{this.state.postobjectFieldLabel}</label><br></br>
            {(this.state.postobjectFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.postobjectFieldInstructions}</p> : ""}
            <input type="hidden" id="postobject-hidden" name={this.state.postobjectFieldName}  value={JSON.stringify(this.state.selectedOption)}></input>   
            <Select
                onChange={(value) => {this.setState({selectedOption: value})}}
                // defaultValue={this.state.postobjectField}
                isMulti = {true}
               // name={this.state.postobjectFieldName}
                options={this.state.postobjectField}
                value = {this.state.selectedOption}
                className="basic-multi-select"
                classNamePrefix="select"
            />
          </div> 
          :
          (this.state.postobjectFieldPageType === "user") ?
          <table className="form-table">
            <tr>
              <th style={{fontWeight: "bold"}} for="postobject">{this.state.postobjectFieldLabel}</th>
              {(this.state.postobjectFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.postobjectFieldInstructions}</p> : ""}
              <td>
                <input type="hidden" id="postobject-hidden" name={this.state.postobjectFieldName}  value={JSON.stringify(this.state.selectedOption)}></input>   
                <Select
                    onChange={(value) => {this.setState({selectedOption: value})}}
                    // defaultValue={this.state.postobjectField}
                    isMulti = {true}
                  // name={this.state.postobjectFieldName}
                    options={this.state.postobjectField}
                    value = {this.state.selectedOption}
                    className="basic-multi-select regular-text"
                    classNamePrefix="select"
                />
              </td>
            </tr>
          </table>
          :
          (this.state.postobjectFieldPageType === "taxonomy") ?
          <div className='form-group mb-3'>
            <label style={{fontWeight: "bold"}} for="postobject">{this.state.postobjectFieldLabel}</label>
            {(this.state.postobjectFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.postobjectFieldInstructions}</p> : ""}
            <input type="hidden" id="postobject-hidden" name={this.state.postobjectFieldName}  value={JSON.stringify(this.state.selectedOption)}></input>   
            <Select
                onChange={(value) => {this.setState({selectedOption: value})}}
                // defaultValue={this.state.postobjectField}
                isMulti = {true}
               // name={this.state.postobjectFieldName}
                options={this.state.postobjectField}
                value = {this.state.selectedOption}
                className="basic-multi-select"
                classNamePrefix="select"
            />
          </div> 
          :
          (this.state.postobjectFieldPageType === "taxonomy-edit") ?
          <table className="form-table">
            <tr>
              <th style={{fontWeight: "bold"}} for="postobject">{this.state.postobjectFieldLabel}</th>
              {(this.state.postobjectFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.postobjectFieldInstructions}</p> : ""}
              <td>
                <input type="hidden" id="postobject-hidden" name={this.state.postobjectFieldName}  value={JSON.stringify(this.state.selectedOption)}></input>   
                <Select
                    onChange={(value) => {this.setState({selectedOption: value})}}
                    // defaultValue={this.state.postobjectField}
                    isMulti = {true}
                  // name={this.state.postobjectFieldName}
                    options={this.state.postobjectField}
                    value = {this.state.selectedOption}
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