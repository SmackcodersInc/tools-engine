import React, { useState, Component } from 'react';
import { AppContext } from '../../context.js';
import DatePicker from "react-datepicker"; 


export default class DatePickerComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            selectedDate: new Date(),
        }
        this.handleDateChange = this.handleDateChange.bind(this);
    }

    handleDateChange(selectedDate) {
        this.setState({ selectedDate: selectedDate });
    }

    render() {
        return(
            <div className="wp-ultimate-custom-fields" id="datepicker">
                <label style={{fontWeight: "bold"}} for="datepicker">datepicker</label><br></br>
                <DatePicker
                    id="selected-date"
                    className='form-control'
                    selected={this.state.selectedDate}
                    onChange={this.handleDateChange} //when day is clicked
                />
            </div>
        )
    }
}