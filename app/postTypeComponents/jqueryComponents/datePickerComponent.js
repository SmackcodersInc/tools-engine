import React, { useState, Component } from 'react';
import { AppContext } from '../../context.js';
import DatePicker from "react-datepicker"; 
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
            dateFieldDisplayFormat: this.props.dateFieldDisplayFormat             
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
            <div className="wp-ultimate-custom-fields" id="datepicker">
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
        )
    }
}