import React, { useState, Component } from 'react';
import { AppContext } from '../../context.js';
import Select from "react-select";

export default class PageLinkComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
	    	this.state = {
                selectedOption: JSON.parse(this.props.pagelinkFieldValue),
                pagelinkField: JSON.parse(this.props.pagelinkFieldOptions),
                pagelinkFieldName: this.props.pagelinkFieldName,
                pagelinkFieldLabel: this.props.pagelinkFieldLabel,
                pageLinkFieldInstructions: this.props.pageLinkFieldInstructions, 
                pageLinkFieldPageType: this.props.pageLinkFieldPageType, 
            }
    }

    render() {
        {console.log("Inside pagelink Field", this.state.selectedOption)}
    
        return(
            (this.state.pageLinkFieldPageType === "post") ?
            <div className='form-group'>
              <label style={{fontWeight: "bold"}} for="pagelink">{this.state.pagelinkFieldLabel}{(this.state.pagelinkFieldLabel.field_required) === true ? <span style={{color: "red"}}> *</span> : ""}</label><br></br>         
               {(this.state.pagelinkFieldLabel.field_required_alert) === true ? <div style={{borderLeft: '6px solid red',padding: '10px',backgroundColor: '#FDEDEC', /* Red */color: 'red',marginBottom: '15px',}}>{this.state.pagelinkFieldLabel.field_label} value is required</div> : ""}
              {(this.state.pageLinkFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.pageLinkFieldInstructions}</p> : ""}
              <input type="hidden" id="pagelink-hidden" name={this.state.pagelinkFieldName}  value={JSON.stringify(this.state.selectedOption)}></input>   
              <Select
                  onChange={(value) => {this.setState({selectedOption: value})}}
                  isMulti = {true}
                  //name={this.state.pagelinkFieldName}
                  options={this.state.pagelinkField}
                  value = {this.state.selectedOption}
                  className="basic-multi-select"
                  classNamePrefix="select"
              />
            </div>
            :
            (this.state.pageLinkFieldPageType === "user") ?
            <table className="form-table">
                  <tr>
                  <th style={{fontWeight: "bold"}} for="pagelink">{this.state.pagelinkFieldLabel}</th>
                    {(this.state.pageLinkFieldInstructions) !== "" ? <td className="user_group_table_td"><p style={{color: "gray"}}>{this.state.pageLinkFieldInstructions}</p></td> : ""}
                    <td>
                      <input type="hidden" id="pagelink-hidden" name={this.state.pagelinkFieldName}  value={JSON.stringify(this.state.selectedOption)}></input>   
                      <Select
                          onChange={(value) => {this.setState({selectedOption: value})}}
                          isMulti = {true}
                          //name={this.state.pagelinkFieldName}
                          options={this.state.pagelinkField}
                          value = {this.state.selectedOption}
                          className="basic-multi-select regular-text"
                          classNamePrefix="select"
                      />  
                    </td>             
                  </tr>
            </table> 
            :
            (this.state.pageLinkFieldPageType === "taxonomy") ?
            <div className='form-group'>
              <label style={{fontWeight: "bold"}} for="pagelink">{this.state.pagelinkFieldLabel}</label>
              {(this.state.pageLinkFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.pageLinkFieldInstructions}</p> : ""}
              <input type="hidden" id="pagelink-hidden" name={this.state.pagelinkFieldName}  value={JSON.stringify(this.state.selectedOption)}></input>   
              <Select
                  onChange={(value) => {this.setState({selectedOption: value})}}
                  isMulti = {true}
                  //name={this.state.pagelinkFieldName}
                  options={this.state.pagelinkField}
                  value = {this.state.selectedOption}
                  className="basic-multi-select"
                  classNamePrefix="select"
              />
            </div>
            :
            (this.state.pageLinkFieldPageType === "taxonomy-edit") ?
            <table className="form-table">
                  <tr>
                  <th style={{fontWeight: "bold"}} for="pagelink">{this.state.pagelinkFieldLabel}</th>
                    {(this.state.pageLinkFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.pageLinkFieldInstructions}</p> : ""}
                    <td>
                      <input type="hidden" id="pagelink-hidden" name={this.state.pagelinkFieldName}  value={JSON.stringify(this.state.selectedOption)}></input>   
                      <Select
                          onChange={(value) => {this.setState({selectedOption: value})}}
                          isMulti = {true}
                          //name={this.state.pagelinkFieldName}
                          options={this.state.pagelinkField}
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