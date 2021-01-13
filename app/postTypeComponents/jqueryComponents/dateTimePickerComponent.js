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
            dateTimeFieldLabel: this.props.dateTimeFieldLabel,
            dateTimeFieldName: this.props.dateTimeFieldName,     
            dateTimeFieldValue: this.props.dateTimeFieldValue,
            dateTimeFieldDisplayDate: this.props.dateTimeFieldDisplayDate,
            dateTimeFieldInstructions: this.props.dateTimeFieldInstructions, 
            dateTimeFieldDisplayTime: this.props.dateTimeFieldDisplayTime,
            dateTimeFieldPageType: this.props.dateTimeFieldPageType,            
        }
        this.handleDateChange = this.handleDateChange.bind(this);
    }

    handleDateChange(selectedDate) {
        this.setState({ dateTimeFieldValue: selectedDate });
    }

    render() {
        {console.log("Inside datetimepicker Field", this.state.dateTimeFieldValue)}
        {console.log("Inside datetimepicker display Field", this.state.dateTimeFieldDisplayDate)}
       
        return(
            (this.state.dateTimeFieldPageType === "post") ?
            <div className="wp-ultimate-custom-fields mb-3" id="datetimepicker">
                <label style={{fontWeight: "bold"}} for="datetimepicker">{this.state.dateTimeFieldLabel}</label><br></br>
                {(this.state.dateTimeFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.dateTimeFieldInstructions}</p> : ""}
                <input type="hidden" id="datetimepicker-hidden" name={this.state.dateTimeFieldName}  value={moment(this.state.dateTimeFieldValue).format('MM/DD/YYYY h:mm A')}></input>
                <Datetime
                    id="datetimepicker"
                    //className='form-control'
                    // timeFormat={true}
                    // closeOnSelect={true}
                    selected={this.state.dateTimeFieldValue}
                    name={this.state.dateTimeFieldName} 
                    value={this.state.dateTimeFieldValue}
                    dateFormat={this.state.dateTimeFieldDisplayDate}
                    timeFormat={this.state.dateTimeFieldDisplayTime}
                    onChange={this.handleDateChange} //when day is clicked
                />
            </div>
            :
            (this.state.dateTimeFieldPageType === "user") ?
            <table className="form-table">
                <tr>
                <th style={{fontWeight: "bold"}} for="datetimepicker">{this.state.dateTimeFieldLabel}</th>
                {(this.state.dateTimeFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.dateTimeFieldInstructions}</p> : ""}
                    <td>
                        <input type="hidden" id="datetimepicker-hidden" name={this.state.dateTimeFieldName}  value={moment(this.state.dateTimeFieldValue).format('MM/DD/YYYY h:mm A')}></input>
                        <Datetime
                            id="datetimepicker"
                            className='regular-text'
                            // timeFormat={true}
                            // closeOnSelect={true}
                            selected={this.state.dateTimeFieldValue}
                            name={this.state.dateTimeFieldName} 
                            value={this.state.dateTimeFieldValue}
                            dateFormat={this.state.dateTimeFieldDisplayDate}
                            timeFormat={this.state.dateTimeFieldDisplayTime}
                            onChange={this.handleDateChange} //when day is clicked
                        />
                    </td>
                </tr>
            </table>
            :
            (this.state.dateTimeFieldPageType === "taxonomy") ?
            <div className="wp-ultimate-custom-fields mb-3" id="datetimepicker">
                <label style={{fontWeight: "bold"}} for="datetimepicker">{this.state.dateTimeFieldLabel}</label>
                {(this.state.dateTimeFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.dateTimeFieldInstructions}</p> : ""}
                <input type="hidden" id="datetimepicker-hidden" name={this.state.dateTimeFieldName}  value={moment(this.state.dateTimeFieldValue).format('MM/DD/YYYY h:mm A')}></input>
                <Datetime
                    id="datetimepicker"
                    //className='form-control'
                    // timeFormat={true}
                    // closeOnSelect={true}
                    selected={this.state.dateTimeFieldValue}
                    name={this.state.dateTimeFieldName} 
                    value={this.state.dateTimeFieldValue}
                    dateFormat={this.state.dateTimeFieldDisplayDate}
                    timeFormat={this.state.dateTimeFieldDisplayTime}
                    onChange={this.handleDateChange} //when day is clicked
                />
            </div>
            :
            (this.state.dateTimeFieldPageType === "taxonomy-edit") ?
            <table className="form-table">
                <tr>
                <th style={{fontWeight: "bold"}} for="datetimepicker">{this.state.dateTimeFieldLabel}</th>
                {(this.state.dateTimeFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.dateTimeFieldInstructions}</p> : ""}
                    <input type="hidden" id="datetimepicker-hidden" name={this.state.dateTimeFieldName}  value={moment(this.state.dateTimeFieldValue).format('MM/DD/YYYY h:mm A')}></input>
                    <td>
                        <Datetime
                            id="datetimepicker"
                            className="w-100"
                            // timeFormat={true}
                            // closeOnSelect={true}
                            selected={this.state.dateTimeFieldValue}
                            name={this.state.dateTimeFieldName} 
                            value={this.state.dateTimeFieldValue}
                            dateFormat={this.state.dateTimeFieldDisplayDate}
                            timeFormat={this.state.dateTimeFieldDisplayTime}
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