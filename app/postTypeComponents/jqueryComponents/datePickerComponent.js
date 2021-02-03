import React, { useState, Component } from 'react';
import { AppContext } from '../../context.js';
import DatePicker from "react-datepicker"; 
import 'react-datepicker/dist/react-datepicker-cssmodules.css';
import moment from 'moment';

export default class DatePickerComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            selectedDate: new Date(),
            // dateFieldLabel: this.props.dateFieldLabel,
            // dateFieldName: this.props.dateFieldName,
            // dateFieldValue: this.props.dateFieldValue,
            // dateFieldInstructions: this.props.dateFieldInstructions, 
            // dateFieldDisplayFormat: this.props.dateFieldDisplayFormat,
            // dateFieldPageType: this.props.dateFieldPageType, 
            dateFieldData: JSON.parse(this.props.dateFieldParams),               
        }
        this.handleDateChange = this.handleDateChange.bind(this);
    }

    handleDateChange(selectedDate) {
        console.log('selectedDate', selectedDate);
        this.setState({ selectedDate: selectedDate });
        //this.setState({ dateFieldValue: selectedDate });
        this.state.dateFieldData.field_value = selectedDate;
        this.setState({ dateFieldData: this.state.dateFieldData });
    }

    render() {
        {console.log("Inside datepicker Field", this.state.dateFieldData.field_value)}
       
        return(
            (this.state.dateFieldData.field_pagetype === "post") ?
            <div className="tools-engine mb-3" id="datepicker">
                <label style={{fontWeight: "bold"}} for="datepicker">{this.state.dateFieldData.field_label}</label><br></br>
                {(this.state.dateFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.dateFieldData.field_instructions}</p> : ""}
                <input type="hidden" id="datepicker-hidden" name={this.state.dateFieldData.field_name}  value={moment(this.state.dateFieldData.field_value).format('YYYY/MM/DD')}></input>
                <DatePicker
                    id="datepicker"
                    className='form-control'
                    selected={this.state.selectedDate}
                    //name={this.state.dateFieldData.field_name} 
                    value={this.state.dateFieldData.field_value}
                    dateFormat={this.state.dateFieldData.field_display_format}
                    onChange={this.handleDateChange} //when day is clicked
                />
            </div>
            :
            (this.state.dateFieldData.field_pagetype === "user") ?
            <table className="form-table">
                <tr>
                <th style={{fontWeight: "bold"}} for="datepicker">{this.state.dateFieldData.field_label}</th>
                {(this.state.dateFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.dateFieldData.field_instructions}</p> : ""}
                <td>
                    <input type="hidden" id="datepicker-hidden" name={this.state.dateFieldData.field_name}  value={moment(this.state.dateFieldData.field_value).format('YYYY/MM/DD')}></input>
                    <DatePicker
                        id="datepicker"
                        className='regular-text'
                        selected={this.state.selectedDate}
                        //name={this.state.dateFieldData.field_name} 
                        value={this.state.dateFieldData.field_value}
                        dateFormat={this.state.dateFieldData.field_display_format}
                        onChange={this.handleDateChange} //when day is clicked
                    />
                </td>
                </tr>
            </table>
            :
            (this.state.dateFieldData.field_pagetype === "taxonomy") ?
            <div className="tools-engine mb-3" id="datepicker">
                <label style={{fontWeight: "bold"}} for="datepicker">{this.state.dateFieldData.field_label}</label>
                {(this.state.dateFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.dateFieldData.field_instructions}</p> : ""}
                <input type="hidden" id="datepicker-hidden" name={this.state.dateFieldData.field_name}  value={moment(this.state.dateFieldData.field_value).format('YYYY/MM/DD')}></input>
                <DatePicker
                    id="datepicker"
                    className='form-control'
                    selected={this.state.selectedDate}
                    //name={this.state.dateFieldData.field_name} 
                    value={this.state.dateFieldData.field_value}
                    dateFormat={this.state.dateFieldData.field_display_format}
                    onChange={this.handleDateChange} //when day is clicked
                />
            </div>
            :
            (this.state.dateFieldData.field_pagetype === "taxonomy-edit") ?
            <table className="form-table">
                <tr>
                <th style={{fontWeight: "bold"}} for="datepicker">{this.state.dateFieldData.field_label}</th>
                {(this.state.dateFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.dateFieldData.field_instructions}</p> : ""}
                <td>
                    <input type="hidden" id="datepicker-hidden" name={this.state.dateFieldData.field_name}  value={moment(this.state.dateFieldData.field_value).format('YYYY/MM/DD')}></input>
                    <DatePicker
                        id="datepicker"
                        className="w-100"
                        selected={this.state.selectedDate}
                        //name={this.state.dateFieldData.field_name} 
                        value={this.state.dateFieldData.field_value}
                        dateFormat={this.state.dateFieldData.field_display_format}
                        onChange={this.handleDateChange} //when day is clicked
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