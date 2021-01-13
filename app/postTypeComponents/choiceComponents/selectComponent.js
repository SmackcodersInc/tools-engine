import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import Select from "react-select";

export default class SelectComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            selectFieldLabel: this.props.selectFieldLabel,
            selectFieldName: this.props.selectFieldName,
            selectFieldValue: JSON.parse(this.props.selectFieldValue),
            selectFieldInstructions: this.props.selectFieldInstructions, 
            selectFieldOptions: JSON.parse(this.props.selectFieldOptions),
            selectFieldPageType: this.props.selectFieldPageType,             
        }   
    }

    render() {
        {console.log("Inside select Field")}
        {console.log("select array", this.state.selectFieldOptions)}
        return(
            (this.state.selectFieldPageType === "post") ?
            <div className="wp-ultimate-custom-fields mb-3" id="select">
                <label style={{fontWeight: "bold"}} for="select">{this.state.selectFieldLabel}</label><br></br>                
                {(this.state.selectFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.selectFieldInstructions}</p> : ""}
                <input type="hidden" id="select-hidden" name={this.state.selectFieldName}  value={JSON.stringify(this.state.selectFieldValue)}></input>   
                <Select
                    isMulti = {true}
                    options={this.state.selectFieldOptions}
                    value = {this.state.selectFieldValue}
                    className="basic-multi-select"
                    classNamePrefix="select"
                    onChange={(value) => {this.setState({selectFieldValue: value})}}
                />
            </div>
            :
            (this.state.selectFieldPageType === "user") ?
            <table className="form-table">
                <tr className="float-left">
                    <th style={{fontWeight: "bold"}} for="select">{this.state.selectFieldLabel}</th>                
                    {(this.state.selectFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.selectFieldInstructions}</p> : ""}
                    <td>
                        <input type="hidden" id="select-hidden" name={this.state.selectFieldName}  value={JSON.stringify(this.state.selectFieldValue)}></input>   
                        <Select
                            isMulti = {true}
                            options={this.state.selectFieldOptions}
                            value = {this.state.selectFieldValue}
                            className="basic-multi-select regular-text"
                            classNamePrefix="select"
                            onChange={(value) => {this.setState({selectFieldValue: value})}}
                        />
                    </td>
                </tr>
            </table>
            :
            (this.state.selectFieldPageType === "taxonomy") ?
            <div className="wp-ultimate-custom-fields mb-3" id="select">
                <label style={{fontWeight: "bold"}} for="select">{this.state.selectFieldLabel}</label>               
                {(this.state.selectFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.selectFieldInstructions}</p> : ""}
                <input type="hidden" id="select-hidden" name={this.state.selectFieldName}  value={JSON.stringify(this.state.selectFieldValue)}></input>   
                <Select
                    isMulti = {true}
                    options={this.state.selectFieldOptions}
                    value = {this.state.selectFieldValue}
                    className="basic-multi-select"
                    classNamePrefix="select"
                    onChange={(value) => {this.setState({selectFieldValue: value})}}
                />
            </div>
            :
            (this.state.selectFieldPageType === "taxonomy-edit") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="select">{this.state.selectFieldLabel}</th>                
                    {(this.state.selectFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.selectFieldInstructions}</p> : ""}
                    <td>
                        <input type="hidden" id="select-hidden" name={this.state.selectFieldName}  value={JSON.stringify(this.state.selectFieldValue)}></input>   
                        <Select
                            isMulti = {true}
                            options={this.state.selectFieldOptions}
                            value = {this.state.selectFieldValue}
                            className="basic-multi-select"
                            classNamePrefix="select"
                            onChange={(value) => {this.setState({selectFieldValue: value})}}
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