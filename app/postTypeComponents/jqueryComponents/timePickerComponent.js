import 'rc-time-picker/assets/index.css';

import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import TimePicker from 'rc-time-picker';

export default class TimePickerComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            timeFieldLabel: this.props.timeFieldLabel,
            timeFieldName: this.props.timeFieldName,
            timeFieldValue: this.props.timeFieldValue,
            time: '10:00',            
        }   
    }

    onChange(time) {
        console.log('time', time);
        this.setState({ timeFieldName: time });
    }

    render() {
        {console.log("Inside TimePicker Field")}
        return(
            <div className="wp-ultimate-custom-fields" id="Timepicker">
                <label style={{fontWeight: "bold"}} for="Timepicker">{this.state.timeFieldLabel}</label><br></br>                
                <TimePicker
                    id="Timepicker"
                    className='form-control time-width'
                    //selected={this.state.selectedDate}
                    name={this.state.timeFieldName} 
                    value={this.state.timeFieldValue}
                    onChange={this.onChange}
                />
            </div>
        )
    }
}