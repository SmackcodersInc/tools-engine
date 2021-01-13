import React, { useState, Component } from 'react';
import { AppContext } from '../../context.js';
import Select from "react-select";

export default class UserComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
	    	this.state = {
                selectedOption: JSON.parse(this.props.userFieldValue),
                userField: JSON.parse(this.props.userFieldOptions),
                userFieldName: this.props.userFieldName,
                userFieldLabel: this.props.userFieldLabel,
                userFieldInstructions: this.props.userFieldInstructions, 
                userFieldPageType: this.props.userFieldPageType, 
            }
    }

    render() {
        {console.log("Inside User Field", this.state.selectedOption)}
    
        return(
          (this.state.userFieldPageType === "post") ?
          <div className='form-group mb-3'>
            <label style={{fontWeight: "bold"}} for="user">{this.state.userFieldLabel}</label><br></br>
            {(this.state.userFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.userFieldInstructions}</p> : ""}
            <input type="hidden" id="user-hidden" name={this.state.userFieldName}  value={JSON.stringify(this.state.selectedOption)}></input>   
            <Select
                onChange={(value) => {this.setState({selectedOption: value})}}
                isMulti = {true}
                //name={this.state.userFieldName}
                options={this.state.userField}
                value = {this.state.selectedOption}
                className="basic-multi-select"
                classNamePrefix="select"
            />
          </div> 
          :
          (this.state.userFieldPageType === "user") ?
          <table className="form-table">
                <tr>
                  <th style={{fontWeight: "bold"}} for="user">{this.state.userFieldLabel}</th>
                  {(this.state.userFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.userFieldInstructions}</p> : ""}
                  <td>
                    <input type="hidden" id="user-hidden" name={this.state.userFieldName}  value={JSON.stringify(this.state.selectedOption)}></input>   
                    <Select
                        onChange={(value) => {this.setState({selectedOption: value})}}
                        isMulti = {true}
                        //name={this.state.userFieldName}
                        options={this.state.userField}
                        value = {this.state.selectedOption}
                        className="basic-multi-select regular-text"
                        classNamePrefix="select"
                    />
                  </td>
                </tr>
          </table>
          :
          (this.state.userFieldPageType === "taxonomy") ?
          <div className='form-group mb-3'>
            <label style={{fontWeight: "bold"}} for="user">{this.state.userFieldLabel}</label>
            {(this.state.userFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.userFieldInstructions}</p> : ""}
            <input type="hidden" id="user-hidden" name={this.state.userFieldName}  value={JSON.stringify(this.state.selectedOption)}></input>   
            <Select
                onChange={(value) => {this.setState({selectedOption: value})}}
                isMulti = {true}
                //name={this.state.userFieldName}
                options={this.state.userField}
                value = {this.state.selectedOption}
                className="basic-multi-select"
                classNamePrefix="select"
            />
          </div> 
          :
          (this.state.userFieldPageType === "taxonomy-edit") ?
          <table className="form-table">
            <tr>
              <th style={{fontWeight: "bold"}} for="user">{this.state.userFieldLabel}</th>
              {(this.state.userFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.userFieldInstructions}</p> : ""}
              <td>
                <input type="hidden" id="user-hidden" name={this.state.userFieldName}  value={JSON.stringify(this.state.selectedOption)}></input>   
                <Select
                    onChange={(value) => {this.setState({selectedOption: value})}}
                    isMulti = {true}
                    //name={this.state.userFieldName}
                    options={this.state.userField}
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