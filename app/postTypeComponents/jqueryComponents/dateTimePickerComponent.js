import React, { useState, Component } from 'react';
import { AppContext } from '../../context.js';
import DateTimePicker from "react-datetime"; 

export default class DateTimePickerComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            selectedDate: new Date(),
            dateTimeFieldLabel: this.props.dateTimeFieldLabel,
            dateTimeFieldName: this.props.dateTimeFieldName,
            dateTimeFieldValue: this.props.dateTimeFieldValue             
        }
        this.handleDateChange = this.handleDateChange.bind(this);
    }

    handleDateChange(selectedDate) {
        console.log('selectedDate', selectedDate);
        this.setState({ selectedDate: selectedDate });
        this.setState({ dateTimeFieldValue: selectedDate });
    }

    render() {
        {console.log("Inside datetimepicker Field", this.state.dateTimeFieldValue)}
    
        return(
            <div className="wp-ultimate-custom-fields" id="datetimepicker">
                <label style={{fontWeight: "bold"}} for="datetimepicker">{this.state.dateTimeFieldLabel}</label><br></br>
                <DateTimePicker
                    id="datetimepicker"
                    className='form-control'
                    selected={this.state.selectedDate}
                    name={this.state.dateTimeFieldName} 
                    value={this.state.dateTimeFieldValue}
                    onChange={this.handleDateChange} //when day is clicked
                />
            </div>
        )
    }
}