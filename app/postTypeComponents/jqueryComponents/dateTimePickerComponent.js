import React, { useState, Component } from 'react';
import { AppContext } from '../../context.js';
import Datetime from "react-datetime"; 
import 'react-datetime/css/react-datetime.css';
import moment from 'moment';

export default class DateTimePickerComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            dateTimeFieldValue: new Date(),
            // dateTimeFieldLabel: this.props.dateTimeFieldLabel,
            // dateTimeFieldName: this.props.dateTimeFieldName,     
            // dateTimeFieldValue: this.props.dateTimeFieldValue,
            // dateTimeFieldDisplayDate: this.props.dateTimeFieldDisplayDate,
            // dateTimeFieldInstructions: this.props.dateTimeFieldInstructions, 
            // dateTimeFieldDisplayTime: this.props.dateTimeFieldDisplayTime,
            // dateTimeFieldPageType: this.props.dateTimeFieldPageType,  
            dateTimeFieldData: JSON.parse(this.props.dateTimeFieldParams),               
        }
        this.handleDateChange = this.handleDateChange.bind(this);
    }

    handleDateChange(selectedDate) {
        // this.setState({ dateTimeFieldValue: selectedDate });
        this.state.dateTimeFieldData.field_value = selectedDate;
        this.setState({ dateTimeFieldData: this.state.dateTimeFieldData });
    }

    render() {
        {console.log("Inside datetimepicker Field", this.state.dateTimeFieldData.field_value)}
        {console.log("Inside datetimepicker display Field", this.state.dateTimeFieldData.field_display_date)}
       
        return(
            (this.state.dateTimeFieldData.field_pagetype === "post") ?
            <div className="tools-engine mb-3" id="datetimepicker">
                <label style={{fontWeight: "bold"}} for="datetimepicker">{this.state.dateTimeFieldData.field_label}</label><br></br>
                {(this.state.dateTimeFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.dateTimeFieldData.field_instructions}</p> : ""}
                <input type="hidden" id="datetimepicker-hidden" name={this.state.dateTimeFieldData.field_name}  value={moment(this.state.dateTimeFieldData.field_value).format('MM/DD/YYYY h:mm A')}></input>
                <Datetime
                    id="datetimepicker"
                    //className='form-control'
                    // timeFormat={true}
                    // closeOnSelect={true}
                    selected={this.state.dateTimeFieldData.field_value}
                    name={this.state.dateTimeFieldData.field_name} 
                    value={this.state.dateTimeFieldData.field_value}
                    dateFormat={this.state.dateTimeFieldData.field_display_date}
                    timeFormat={this.state.dateTimeFieldData.field_display_time}
                    onChange={this.handleDateChange} //when day is clicked
                />
            </div>
            :
            (this.state.dateTimeFieldData.field_pagetype === "user") ?
            <table className="form-table">
                <tr>
                <th style={{fontWeight: "bold"}} for="datetimepicker">{this.state.dateTimeFieldData.field_label}</th>
                {(this.state.dateTimeFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.dateTimeFieldData.field_instructions}</p> : ""}
                    <td>
                        <input type="hidden" id="datetimepicker-hidden" name={this.state.dateTimeFieldData.field_name}  value={moment(this.state.dateTimeFieldData.field_value).format('MM/DD/YYYY h:mm A')}></input>
                        <Datetime
                            id="datetimepicker"
                            className='regular-text'
                            // timeFormat={true}
                            // closeOnSelect={true}
                            selected={this.state.dateTimeFieldData.field_value}
                            name={this.state.dateTimeFieldData.field_name} 
                            value={this.state.dateTimeFieldData.field_value}
                            dateFormat={this.state.dateTimeFieldData.field_display_date}
                            timeFormat={this.state.dateTimeFieldData.field_display_time}
                            onChange={this.handleDateChange} //when day is clicked
                        />
                    </td>
                </tr>
            </table>
            :
            (this.state.dateTimeFieldData.field_pagetype === "taxonomy") ?
            <div className="tools-engine mb-3" id="datetimepicker">
                <label style={{fontWeight: "bold"}} for="datetimepicker">{this.state.dateTimeFieldData.field_label}</label>
                {(this.state.dateTimeFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.dateTimeFieldData.field_instructions}</p> : ""}
                <input type="hidden" id="datetimepicker-hidden" name={this.state.dateTimeFieldData.field_name}  value={moment(this.state.dateTimeFieldData.field_value).format('MM/DD/YYYY h:mm A')}></input>
                <Datetime
                    id="datetimepicker"
                    //className='form-control'
                    // timeFormat={true}
                    // closeOnSelect={true}
                    selected={this.state.dateTimeFieldData.field_value}
                    name={this.state.dateTimeFieldData.field_name} 
                    value={this.state.dateTimeFieldData.field_value}
                    dateFormat={this.state.dateTimeFieldData.field_display_date}
                    timeFormat={this.state.dateTimeFieldData.field_display_time}
                    onChange={this.handleDateChange} //when day is clicked
                />
            </div>
            :
            (this.state.dateTimeFieldData.field_pagetype === "taxonomy-edit") ?
            <table className="form-table">
                <tr>
                <th style={{fontWeight: "bold"}} for="datetimepicker">{this.state.dateTimeFieldData.field_label}</th>
                {(this.state.dateTimeFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.dateTimeFieldData.field_instructions}</p> : ""}
                    <input type="hidden" id="datetimepicker-hidden" name={this.state.dateTimeFieldData.field_name}  value={moment(this.state.dateTimeFieldData.field_value).format('MM/DD/YYYY h:mm A')}></input>
                    <td>
                        <Datetime
                            id="datetimepicker"
                            className="w-100"
                            // timeFormat={true}
                            // closeOnSelect={true}
                            selected={this.state.dateTimeFieldData.field_value}
                            name={this.state.dateTimeFieldData.field_name} 
                            value={this.state.dateTimeFieldData.field_value}
                            dateFormat={this.state.dateTimeFieldData.field_display_date}
                            timeFormat={this.state.dateTimeFieldData.field_display_time}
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