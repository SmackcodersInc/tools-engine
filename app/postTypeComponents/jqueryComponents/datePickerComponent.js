import React, { useState, Component } from 'react';
import { AppContext } from '../../context.js';
import DatePicker from "react-datepicker"; 

export default class DatePickerComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            selectedDate: new Date(),
            dateFieldLabel: this.props.dateFieldLabel,
            dateFieldName: this.props.dateFieldName,
            dateFieldValue: this.props.dateFieldValue             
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
                <DatePicker
                    id="datepicker"
                    className='form-control'
                    selected={this.state.selectedDate}
                    name={this.state.dateFieldName} 
                    value={this.state.dateFieldValue}
                    onChange={this.handleDateChange} //when day is clicked
                />
            </div>
        )
    }
}