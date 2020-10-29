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
            // dateFieldValue: this.props.dateFieldValue  
            dateFieldValue: moment(this.props.dateFieldValue).format('MM/DD/YYYY')           
        }
        this.handleDateChange = this.handleDateChange.bind(this);
    }

    handleDateChange(selectedDate) {
        console.log('selectedDate', selectedDate);
        this.setState({ dateFieldValue: selectedDate });
    }

    render() {
        console.log('chand', this.state.dateFieldValue);
        return(
            <div className="wp-ultimate-custom-fields" id="datepicker">
                <label style={{fontWeight: "bold"}} for="datepicker">{this.state.dateFieldLabel}</label><br></br>
                <DatePicker
                    dateFormat="MM/DD/YYYY"
                    id="datepicker"
                    className='form-control'
                    selected={this.state.dateFieldValue}
                    name={this.state.dateFieldName} 
                    onChange={this.handleDateChange} //when day is clicked
                   // onChange={(event)=>{this.setState({dateFieldValue: event.target.value}); }}
                />
            </div>
        )
    }
}