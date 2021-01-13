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
            dateFieldLabel: this.props.dateFieldLabel,
            dateFieldName: this.props.dateFieldName,
            dateFieldValue: this.props.dateFieldValue,
            dateFieldInstructions: this.props.dateFieldInstructions, 
            dateFieldDisplayFormat: this.props.dateFieldDisplayFormat,
            dateFieldPageType: this.props.dateFieldPageType,                
        }
        this.handleDateChange = this.handleDateChange.bind(this);
    }

    handleDateChange(selectedDate) {
        console.log('selectedDate', selectedDate);
        this.setState({ selectedDate: selectedDate });
        this.setState({ dateFieldValue: selectedDate });
    }

    render() {
        {console.log("Inside datepicker Field", this.state.dateFieldValue)}
       
        return(
            (this.state.dateFieldPageType === "post") ?
            <div className="wp-ultimate-custom-fields mb-3" id="datepicker">
                <label style={{fontWeight: "bold"}} for="datepicker">{this.state.dateFieldLabel}</label><br></br>
                {(this.state.dateFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.dateFieldInstructions}</p> : ""}
                <input type="hidden" id="datepicker-hidden" name={this.state.dateFieldName}  value={moment(this.state.dateFieldValue).format('YYYY/MM/DD')}></input>
                <DatePicker
                    id="datepicker"
                    className='form-control'
                    selected={this.state.selectedDate}
                    //name={this.state.dateFieldName} 
                    value={this.state.dateFieldValue}
                    dateFormat={this.state.dateFieldDisplayFormat}
                    onChange={this.handleDateChange} //when day is clicked
                />
            </div>
            :
            (this.state.dateFieldPageType === "user") ?
            <table className="form-table">
                <tr>
                <th style={{fontWeight: "bold"}} for="datepicker">{this.state.dateFieldLabel}</th>
                {(this.state.dateFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.dateFieldInstructions}</p> : ""}
                <td>
                    <input type="hidden" id="datepicker-hidden" name={this.state.dateFieldName}  value={moment(this.state.dateFieldValue).format('YYYY/MM/DD')}></input>
                    <DatePicker
                        id="datepicker"
                        className='regular-text'
                        selected={this.state.selectedDate}
                        //name={this.state.dateFieldName} 
                        value={this.state.dateFieldValue}
                        dateFormat={this.state.dateFieldDisplayFormat}
                        onChange={this.handleDateChange} //when day is clicked
                    />
                </td>
                </tr>
            </table>
            :
            (this.state.dateFieldPageType === "taxonomy") ?
            <div className="wp-ultimate-custom-fields mb-3" id="datepicker">
                <label style={{fontWeight: "bold"}} for="datepicker">{this.state.dateFieldLabel}</label>
                {(this.state.dateFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.dateFieldInstructions}</p> : ""}
                <input type="hidden" id="datepicker-hidden" name={this.state.dateFieldName}  value={moment(this.state.dateFieldValue).format('YYYY/MM/DD')}></input>
                <DatePicker
                    id="datepicker"
                    className='form-control'
                    selected={this.state.selectedDate}
                    //name={this.state.dateFieldName} 
                    value={this.state.dateFieldValue}
                    dateFormat={this.state.dateFieldDisplayFormat}
                    onChange={this.handleDateChange} //when day is clicked
                />
            </div>
            :
            (this.state.dateFieldPageType === "taxonomy-edit") ?
            <table className="form-table">
                <tr>
                <th style={{fontWeight: "bold"}} for="datepicker">{this.state.dateFieldLabel}</th>
                {(this.state.dateFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.dateFieldInstructions}</p> : ""}
                <td>
                    <input type="hidden" id="datepicker-hidden" name={this.state.dateFieldName}  value={moment(this.state.dateFieldValue).format('YYYY/MM/DD')}></input>
                    <DatePicker
                        id="datepicker"
                        className="w-100"
                        selected={this.state.selectedDate}
                        //name={this.state.dateFieldName} 
                        value={this.state.dateFieldValue}
                        dateFormat={this.state.dateFieldDisplayFormat}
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