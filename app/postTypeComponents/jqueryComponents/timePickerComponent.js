import 'rc-time-picker/assets/index.css';

import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import TimePicker from 'rc-time-picker';
import moment from 'moment';

export default class TimePickerComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            timeFieldValue: moment(), 
            timeFieldData: JSON.parse(this.props.timeFieldParams),            
        }  
        this.onChange = this.onChange.bind(this);    
    }

    componentDidUpdate(prevProps){
        if (prevProps.timeFieldParams !== this.props.timeFieldParams) {
            this.setState({timeFieldData: JSON.parse(this.props.timeFieldParams)})
        }
    }

    onChange(time) {
        console.log('time', time);
        //this.setState({ timeFieldValue: time });
        this.state.timeFieldData.field_value = time;
        this.setState({ timeFieldData: this.state.timeFieldData });
    }

    render() {
        {console.log("Inside TimePicker Field", this.state.timeFieldData.field_value)}
        return(
            (this.state.timeFieldData.field_pagetype === "post") ?
            <div className="tools-engine mb-3" id="Timepicker">
               <label style={{fontWeight: "bold"}} for="Timepicker">{this.state.timeFieldData.field_label}{(this.state.timeFieldData.field_required) === true ? <span style={{color: "red"}}> *</span> : ""}</label><br></br>         
               {(this.state.timeFieldData.field_required_alert) === true ? <div style={{borderLeft: '6px solid red',padding: '10px',backgroundColor: '#FDEDEC', /* Red */color: 'red',marginBottom: '15px',}}>{this.state.timeFieldData.field_label} value is required</div> : ""}              
                {(this.state.timeFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.timeFieldData.field_instructions}</p> : ""}
                <TimePicker
                    id="Timepicker"
                    className='time-width'
                    selected={this.state.timeFieldData.field_value}
                    name={this.state.timeFieldData.field_name} 
                   // value={this.state.timeFieldData.field_value}
                    onChange={this.onChange}
                    defaultValue={moment(this.state.timeFieldData.field_value, this.state.timeFieldData.field_display_format)}
                    format={this.state.timeFieldData.field_display_format}
                    //showSecond={false}
                    //use12Hours
                />
            </div>
            :
            (this.state.timeFieldData.field_pagetype === "user") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="Timepicker">{this.state.timeFieldData.field_label}</th>               
                    {(this.state.timeFieldData.field_instructions) !== "" ? <td className="user_group_table_td"><p style={{color: "gray"}}>{this.state.timeFieldData.field_instructions}</p></td> : ""}
                    <td>
                        <TimePicker
                            id="Timepicker"
                            className='regular-text'
                            selected={this.state.timeFieldData.field_value}
                            name={this.state.timeFieldData.field_name} 
                        // value={this.state.timeFieldData.field_value}
                            onChange={this.onChange}
                            defaultValue={moment(this.state.timeFieldData.field_value, this.state.timeFieldData.field_display_format)}
                            format={this.state.timeFieldData.field_display_format}
                            //showSecond={false}
                            //use12Hours
                        />
                    </td>
                </tr>
            </table>
            :
            (this.state.timeFieldData.field_pagetype === "taxonomy") ?
            <div className="tools-engine mb-3" id="Timepicker">
                <label style={{fontWeight: "bold"}} for="Timepicker">{this.state.timeFieldData.field_label}</label>             
                {(this.state.timeFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.timeFieldData.field_instructions}</p> : ""}
                <TimePicker
                    id="Timepicker"
                    className='regular-text'
                    style={{width:"23em"}}
                    selected={this.state.timeFieldData.field_value}
                    name={this.state.timeFieldData.field_name} 
                // value={this.state.timeFieldData.field_value}
                    onChange={this.onChange}
                    defaultValue={moment(this.state.timeFieldData.field_value, this.state.timeFieldData.field_display_format)}
                    format={this.state.timeFieldData.field_display_format}
                    //showSecond={false}
                    //use12Hours
                />
            </div>
            :
            (this.state.timeFieldData.field_pagetype === "taxonomy-edit") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="Timepicker">{this.state.timeFieldData.field_label}</th>               
                    {(this.state.timeFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.timeFieldData.field_instructions}</p> : ""}
                    <td>
                        <TimePicker
                            id="Timepicker"
                            className='regular-text'
                            style={{width:"39em"}}
                            selected={this.state.timeFieldData.field_value}
                            name={this.state.timeFieldData.field_name} 
                        // value={this.state.timeFieldData.field_value}
                            onChange={this.onChange}
                            defaultValue={moment(this.state.timeFieldData.field_value, this.state.timeFieldData.field_display_format)}
                            format={this.state.timeFieldData.field_display_format}
                            //showSecond={false}
                            //use12Hours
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