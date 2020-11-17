import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import Select from 'react-select';

export default class DatePickerComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showDatePickerComponentFields: false,
            conditionalLogic: "no",
            showCloseField: false,
        }
        this.optionsWeeks = [
            {
                options: [
                    { label: "Sunday", value: "Sunday"},
                    { label: "Monday", value: "Monday"},
                    { label: "Tuesday", value: "Tuesday"},
                    { label: "Wednesday", value: "Wednesday"},
                    { label: "Thursday", value: "Thursday"},
                    { label: "Friday", value: "Friday"}
                ]
            }
        ];
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="datepicker">Date Picker</label><br></br>
                <i class="fa fa-times float-right" aria-hidden="true" onClick={(event) => {this.context.displayComponents.splice(this.props.datePickerIndex, 1); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <i className="fa fa-pencil float-right" aria-hidden="true" onClick={(event) => { if(this.state.showCloseField) { this.setState({showCloseField: false}); } else { this.setState({showCloseField: true}); } (this.state.showDatePickerComponentFields) ? this.setState({showDatePickerComponentFields: false}) : this.setState({showDatePickerComponentFields: true})}} ></i>
                <i class="fa fa-copy float-right" onClick={(event) => {this.context.displayComponents.splice(this.props.datePickerIndex, 0, {"field_name": "datepicker"}); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <input type="text" className="form-control" id="link" name="link" style={{display: (this.state.showDatePickerComponentFields) ? "none" : "block"}} />
                {(this.state.showDatePickerComponentFields) ?
                <div className="container">
                    <div className="row justify-content-md-center">
                        <div className="col-md-12 text-center">
                            <div className="form-group">
                                <label for="datepickerlabel"><b>Field Label</b></label>
                                <input className="form-control" type="text" id="datepickerlabel" name="datepickerlabel" onChange={(event) => {this.context.displayComponents[this.props.datePickerIndex]["datepickerlabel"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                            </div>
                            <div className="form-group">
                                <label for="datepickername"><b>Field Name</b></label>
                                <input className="form-control" type="text" id="datepickername" name="datepickername" onChange={(event) => {this.context.displayComponents[this.props.datePickerIndex]["datepickername"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                            </div>
                            <div class="form-group">
                                <label for="datepickerinstructions" className="mr-2"><b>Instructions</b></label>
                                <textarea className="form-control text-center" id="datepickerinstructions" name="datepickerinstructions" rows="4" cols="25" onClick={(event)=>{ this.context.displayComponents[this.props.datePickerIndex]["datePickerInstructions"] = event.target.value; console.log("Display Components", this.context.displayComponents); }} /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="datepickerrequired" className="mr-2"><b>Required</b></label>
                                <input className="form-control" type="checkbox" id="datepickerrequired" name="datepickerrequired" onClick={(event)=>{ this.context.displayComponents[this.props.datePickerIndex]["datePickerRequired"] = event.target.checked; console.log("Display Components", this.context.displayComponents);}} /><br></br>
                            </div>
                            <div className="form-group">
                                <label><b>Display Format</b></label>
                                <div className="d-flex">
                                    <input 
                                        type="radio" 
                                        id="datepickerdmydisplayformat" 
                                        value="datepickerdmydisplayformat" 
                                        checked={this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedDateMonthYearDisplayFormat"]} 
                                        onClick={(event)=>{ 
                                                            this.context.displayComponents[this.props.datePickerIndex]["datePickerDateMonthYearDisplayFormat"] = "d/m/y"; 
                                                            this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedDateMonthYearDisplayFormat"] = true; 
                                                            this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedMonthDateYearDisplayFormat"] = false; 
                                                            this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedFullMonthDayYearDisplayFormat"] = false; 
                                                            this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedCustomDateMonthYearDisplayFormat"] = false; 
                                                            this.context.setDateMonthYearDisplayFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerDateMonthYearDisplayFormat"]); 
                                                            this.context.setCheckedDateMonthYearDisplayFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedDateMonthYearDisplayFormat"]); 
                                                            this.context.setCheckedMonthDateYearDisplayFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedMonthDateYearDisplayFormat"]); 
                                                            this.context.setCheckedFullMonthDayYearDisplayFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedFullMonthDayYearDisplayFormat"]); 
                                                            this.context.setCheckedCustomDateMonthYearDisplayFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedCustomDateMonthYearDisplayFormat"]); 
                                                        }
                                                }
                                    />
                                    <label for="datepickerdmy">21/03/2020</label>
                                    <input type="text" id="datemonthyeardisplayformat" value="d/m/y" disabled={true}/>
                                </div>
                                <div className="d-flex">
                                    <input 
                                        type="radio" 
                                        id="datepickermdydisplayformat" 
                                        value="datepickermdydisplayformat" 
                                        checked={this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedMonthDateYearDisplayFormat"]} 
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.datePickerIndex]["datePickerDateMonthYearDisplayFormat"] = "m/d/y"; 
                                                            this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedMonthDateYearDisplayFormat"] = true; 
                                                            this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedFullMonthDayYearDisplayFormat"] = false; 
                                                            this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedDateMonthYearDisplayFormat"] = false; 
                                                            this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedCustomDateMonthYearDisplayFormat"] = false; 
                                                            this.context.setDateMonthYearDisplayFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerDateMonthYearDisplayFormat"]); 
                                                            this.context.setCheckedMonthDateYearDisplayFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedMonthDateYearDisplayFormat"]); 
                                                            this.context.setCheckedFullMonthDayYearDisplayFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedFullMonthDayYearDisplayFormat"]); 
                                                            this.context.setCheckedDateMonthYearDisplayFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedDateMonthYearDisplayFormat"]); 
                                                            this.context.setCheckedCustomDateMonthYearDisplayFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedCustomDateMonthYearDisplayFormat"]); 
                                                        }
                                                }
                                    />
                                    <label for="female">03/21/2020</label>
                                    <input type="text" id="monthdateyeardisplayformat" value="m/d/y" disabled={true}/>
                                </div>
                                <div className="d-flex">
                                    <input 
                                        type="radio" 
                                        id="datepickerfjydisplayformat" 
                                        value="datepickerfjydisplayformat" 
                                        checked={this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedFullMonthDayYearDisplayFormat"]} 
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.datePickerIndex]["datePickerDateMonthYearDisplayFormat"] = "F j, Y"; 
                                                            this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedFullMonthDayYearDisplayFormat"] = true; 
                                                            this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedDateMonthYearDisplayFormat"] = false; 
                                                            this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedMonthDateYearDisplayFormat"] = false; 
                                                            this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedCustomDateMonthYearDisplayFormat"] = false; 
                                                            this.context.setDateMonthYearDisplayFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerDateMonthYearDisplayFormat"]); 
                                                            this.context.setCheckedFullMonthDayYearDisplayFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedFullMonthDayYearDisplayFormat"]); 
                                                            this.context.setCheckedDateMonthYearDisplayFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedDateMonthYearDisplayFormat"]); 
                                                            this.context.setCheckedMonthDateYearDisplayFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedMonthDateYearDisplayFormat"]); 
                                                            this.context.setCheckedCustomDateMonthYearDisplayFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedCustomDateMonthYearDisplayFormat"]); 
                                                        }
                                                }
                                    />
                                    <label for="other">March 21, 2020</label>
                                    <input type="text" id="fullmonthdayyeardisplayformat" value="F j, Y" disabled={true}/>
                                </div>
                                <div className="d-flex">
                                    <input 
                                        type="radio" 
                                        id="datepickercustomdisplayformat" 
                                        value="datepickercustomdisplayformat" 
                                        checked={this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedCustomDateMonthYearDisplayFormat"]} 
                                        onClick={(event)=>{ 
                                                            this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedCustomDateMonthYearDisplayFormat"] = event.target.checked; 
                                                            this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedDateMonthYearDisplayFormat"] = false; 
                                                            this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedMonthDateYearDisplayFormat"] = false; 
                                                            this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedFullMonthDayYearDisplayFormat"] = false; 
                                                            this.context.setCheckedCustomDateMonthYearDisplayFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedCustomDateMonthYearDisplayFormat"]); 
                                                            this.context.setCheckedDateMonthYearDisplayFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedDateMonthYearDisplayFormat"]); 
                                                            this.context.setCheckedMonthDateYearDisplayFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedMonthDateYearDisplayFormat"]);
                                                            this.context.setCheckedFullMonthDayYearDisplayFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedFullMonthDayYearDisplayFormat"]); 
                                                        }
                                                }
                                    />
                                    <label for="datepickercustomdisplayformat">Custom</label>
                                    <input 
                                        type="text" 
                                        id="datemonthyearcustomdisplayformat" 
                                        placeholder={this.context.displayComponents[this.props.datePickerIndex]["datePickerDateMonthYearDisplayFormat"]} 
                                        value={(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedCustomDateMonthYearDisplayFormat"]) ? this.context.displayComponents[this.props.datePickerIndex]["datePickerDateMonthYearDisplayFormat"] : ""} 
                                        onChange={(event) => { 
                                                                if(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedCustomDateMonthYearDisplayFormat"]) { 
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerDateMonthYearDisplayFormat"] = event.target.value; 
                                                                    this.context.setDateMonthYearDisplayFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerDateMonthYearDisplayFormat"]); 
                                                                } 
                                                            }
                                                } 
                                        />
                                </div>
                            </div>
                            <div className="form-group">
                                <label><b>Return Format</b></label>
                                    <div className="d-flex">
                                        <input 
                                            type="radio" 
                                            id="datepickerdmyreturnformat" 
                                            value="datepickerdmyreturnformat" 
                                            checked={this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedDateMonthYearReturnFormat"]} 
                                            onClick={(event)=>{ 
                                                                this.context.displayComponents[this.props.datePickerIndex]["datePickerDateMonthYearReturnFormat"] = "d/m/y";  
                                                                this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedDateMonthYearReturnFormat"] = true; 
                                                                this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedMonthDateYearReturnFormat"] = false; 
                                                                this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedFullMonthDayYearReturnFormat"] = false; 
                                                                this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedYearMonthDateReturnFormat"] = false; 
                                                                this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedCustomDateMonthYearReturnFormat"] = false; 
                                                                this.context.setDateMonthYearReturnFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerDateMonthYearReturnFormat"]); 
                                                                this.context.setCheckedDateMonthYearReturnFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedDateMonthYearReturnFormat"]); 
                                                                this.context.setCheckedMonthDateYearReturnFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedMonthDateYearReturnFormat"]); 
                                                                this.context.setCheckedFullMonthDayYearReturnFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedFullMonthDayYearReturnFormat"]); 
                                                                this.context.setCheckedYearMonthDateReturnFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedYearMonthDateReturnFormat"]); 
                                                                this.context.setCheckedCustomDateMonthYearReturnFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedCustomDateMonthYearReturnFormat"]); 
                                                            }
                                                    }
                                        />
                                        <label for="datepickerdmyreturnformat">21/03/2020</label>
                                        <input type="text" id="datemonthyearreturnformat" value="d/m/y" disabled={true} />
                                    </div>
                                    <div className="d-flex">
                                        <input 
                                            type="radio" 
                                            id="datepickermdyreturnformat" 
                                            value="datepickermdyreturnformat" 
                                            checked={this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedMonthDateYearReturnFormat"]} 
                                            onClick={(event)=>{ 
                                                                this.context.displayComponents[this.props.datePickerIndex]["datePickerDateMonthYearReturnFormat"] = "m/d/y";  
                                                                this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedMonthDateYearReturnFormat"] = true; 
                                                                this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedFullMonthDayYearReturnFormat"] = false; 
                                                                this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedYearMonthDateReturnFormat"] = false; 
                                                                this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedDateMonthYearReturnFormat"] = false; 
                                                                this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedCustomDateMonthYearReturnFormat"] = false; 
                                                                this.context.setDateMonthYearReturnFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerDateMonthYearReturnFormat"]); 
                                                                this.context.setCheckedMonthDateYearReturnFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedMonthDateYearReturnFormat"]); 
                                                                this.context.setCheckedFullMonthDayYearReturnFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedFullMonthDayYearReturnFormat"]); 
                                                                this.context.setCheckedYearMonthDateReturnFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedYearMonthDateReturnFormat"]); 
                                                                this.context.setCheckedDateMonthYearReturnFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedDateMonthYearReturnFormat"]); 
                                                                this.context.setCheckedCustomDateMonthYearReturnFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedCustomDateMonthYearReturnFormat"]); 
                                                            }
                                                    }
                                        />
                                        <label for="datepickermdyreturnformat">03/21/2020</label>
                                        <input type="text" id="monthdateyearreturnformat" value="m/d/y" disabled={true} />
                                    </div>
                                    <div className="d-flex">
                                        <input 
                                            type="radio" 
                                            id="datepickerfjyreturnformat" 
                                            value="datepickerfjyreturnformat" 
                                            checked={this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedFullMonthDayYearReturnFormat"]} 
                                            onClick={(event)=>{ 
                                                                this.context.displayComponents[this.props.datePickerIndex]["datePickerDateMonthYearReturnFormat"] = "F j, Y"; 
                                                                this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedFullMonthDayYearReturnFormat"] = true; 
                                                                this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedYearMonthDateReturnFormat"] = false; 
                                                                this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedDateMonthYearReturnFormat"] = false; 
                                                                this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedMonthDateYearReturnFormat"] = false; 
                                                                this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedCustomDateMonthYearReturnFormat"] = false; 
                                                                this.context.setDateMonthYearReturnFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerDateMonthYearReturnFormat"]); 
                                                                this.context.setCheckedFullMonthDayYearReturnFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedFullMonthDayYearReturnFormat"]); 
                                                                this.context.setCheckedYearMonthDateReturnFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedYearMonthDateReturnFormat"]); 
                                                                this.context.setCheckedDateMonthYearReturnFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedDateMonthYearReturnFormat"]); 
                                                                this.context.setCheckedMonthDateYearReturnFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedMonthDateYearReturnFormat"]); 
                                                                this.context.setCheckedCustomDateMonthYearReturnFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedCustomDateMonthYearReturnFormat"]); 
                                                            }
                                                    }
                                        />
                                        <label for="datepickerfjyreturnformat">March 21, 2020</label>
                                        <input type="text" id="fullmonthdayyearreturnformat" value="F j, Y" disabled={true} />
                                    </div>
                                    <div className="d-flex">
                                        <input 
                                            type="radio" 
                                            id="datepickerymdreturnformat" 
                                            value="datepickerymdreturnformat" 
                                            checked={this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedYearMonthDateReturnFormat"]} 
                                            onClick={(event)=>{ 
                                                                this.context.displayComponents[this.props.datePickerIndex]["datePickerDateMonthYearReturnFormat"] = "Ymd"; 
                                                                this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedYearMonthDateReturnFormat"] = true; 
                                                                this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedDateMonthYearReturnFormat"] = false; 
                                                                this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedMonthDateYearReturnFormat"] = false; 
                                                                this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedFullMonthDayYearReturnFormat"] = false; 
                                                                this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedCustomDateMonthYearReturnFormat"] = false; 
                                                                this.context.setDateMonthYearReturnFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerDateMonthYearReturnFormat"]); 
                                                                this.context.setCheckedYearMonthDateReturnFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedYearMonthDateReturnFormat"]); 
                                                                this.context.setCheckedDateMonthYearReturnFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedDateMonthYearReturnFormat"]); 
                                                                this.context.setCheckedMonthDateYearReturnFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedMonthDateYearReturnFormat"]); 
                                                                this.context.setCheckedFullMonthDayYearReturnFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedFullMonthDayYearReturnFormat"]); 
                                                                this.context.setCheckedCustomDateMonthYearReturnFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedCustomDateMonthYearReturnFormat"]); 
                                                            }
                                                    }
                                        />
                                        <label for="datepickerymdreturnformat">20200321</label>
                                        <input type="text" id="yearmonthdatereturnformat" value="Ymd" disabled={true} />
                                    </div>
                                    <div className="d-flex">
                                        <input 
                                            type="radio" 
                                            id="datepickercustomreturnformat" 
                                            value="datepickercustomreturnformat" 
                                            checked={this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedCustomDateMonthYearReturnFormat"]} 
                                            onClick={(event)=>{ 
                                                                this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedCustomDateMonthYearReturnFormat"] = event.target.checked; 
                                                                this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedDateMonthYearReturnFormat"] = false; 
                                                                this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedMonthDateYearReturnFormat"] = false; 
                                                                this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedFullMonthDayYearReturnFormat"] = false; 
                                                                this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedYearMonthDateReturnFormat"] = false; 
                                                                this.context.setCheckedCustomDateMonthYearReturnFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedCustomDateMonthYearReturnFormat"]); 
                                                                this.context.setCheckedDateMonthYearReturnFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedDateMonthYearReturnFormat"]); 
                                                                this.context.setCheckedMonthDateYearReturnFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedMonthDateYearReturnFormat"]); 
                                                                this.context.setCheckedFullMonthDayYearReturnFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedFullMonthDayYearReturnFormat"]); 
                                                                this.context.setCheckedYearMonthDateReturnFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedYearMonthDateReturnFormat"]); 
                                                            }
                                                    }
                                        />
                                        <label for="datepickercustomreturnformat">Custom</label>
                                        <input 
                                            type="text" 
                                            id="datemonthyearcustomreturnformat" 
                                            placeholder={ this.context.displayComponents[this.props.datePickerIndex]["datePickerDateMonthYearReturnFormat"] } 
                                            value={ (this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedCustomDateMonthYearReturnFormat"]) ? this.context.displayComponents[this.props.datePickerIndex]["datePickerDateMonthYearReturnFormat"] : ""} 
                                            onChange={ (event) => { 
                                                                    if(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedCustomDateMonthYearReturnFormat"]) { 
                                                                        this.context.displayComponents[this.props.datePickerIndex]["datePickerDateMonthYearReturnFormat"] = event.target.value; 
                                                                        this.context.setDateMonthYearReturnFormatDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerDateMonthYearReturnFormat"]); 
                                                                    } 
                                                                }
                                                    }
                                        />
                                    </div>
                            </div>
                            <div className="form-group">
                                <label><b>Week Starts On</b></label>
                                <Select 
                                    value={this.context.displayComponents[this.props.datePickerIndex]["datePickerWeekStartsOn"]} 
                                    options={this.optionsWeeks} 
                                    onChange={ (value) => { 
                                                            this.context.displayComponents[this.props.datePickerIndex]["datePickerWeekStartsOn"] = value; 
                                                            this.context.setWeekStartsOnDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerWeekStartsOn"]); 
                                                        }
                                            }>
                                </Select>   
                            </div>
                            <div className="form-group">
                                <label className="mr-2"><b>Conditional Logic</b></label>
                                <label className="switch">
                                    <input 
                                        type="checkbox" 
                                        onClick={(event)=>{
                                                            if(event.target.checked){ 
                                                                this.setState({conditionalLogic: "yes"}); 
                                                                this.context.displayComponents[this.props.datePickerIndex]["datePickerConditionalLogic"] = 1; 
                                                                this.context.setConditionalLogicDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerConditionalLogic"]); 
                                                            } else {
                                                                this.setState({conditionalLogic: "no"}); 
                                                                this.context.displayComponents[this.props.datePickerIndex]["datePickerConditionalLogic"] = 0; 
                                                                this.context.setConditionalLogicDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerConditionalLogic"]); 
                                                            } 
                                                        }
                                                }
                                    />
                                    <span className="slider" style={{textAlign: (this.state.conditionalLogic == "yes") ? "left" : "right"}}>{this.state.conditionalLogic}</span>
                                </label>
                            </div>
                            <div className="form-group">
                            <label><b>Wrapper Attributes</b></label>
                                <div className="d-flex">
                                    <div className="ml-5">
                                        <label className="border mb-0">width</label>
                                            <input 
                                                className="form-control" 
                                                type="number" 
                                                onBlur={(event)=>{
                                                                    if(this.context.displayComponents[this.props.datePickerIndex]["datePickerWrapperAttributesWidth"] == "") { 
                                                                        console.log("width"); 
                                                                        this.context.displayComponents[this.props.datePickerIndex]["datePickerWrapperAttributes"] = [{"width": ""}, {"class": ""}, {"id": ""}]; 
                                                                    } 
                                                                    var width = {"width" : event.target.value}; 
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerWrapperAttributes"][0] = width; 
                                                                    this.context.setWrapperAttributesDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerWrapperAttributes"]); 
                                                                }
                                                        }
                                            ></input>
                                        <label className="border mb-0 ">%</label><br></br>
                                    </div>
                                    <div className="ml-5">
                                        <label className="border mb-0">class</label>
                                        <input 
                                            className="form-control" 
                                            type="text" 
                                            onBlur={(event)=>{ 
                                                                if(this.context.displayComponents[this.props.datePickerIndex]["datePickerWrapperAttributesClass"] == "") { 
                                                                    console.log("class"); 
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerWrapperAttributes"] = [{"width": ""}, {"class": ""}, {"id": ""}]; 
                                                                } 
                                                                var classWrapper = {"class" : event.target.value}; 
                                                                this.context.displayComponents[this.props.datePickerIndex]["datePickerWrapperAttributes"][1] = classWrapper; 
                                                                this.context.setWrapperAttributesDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerWrapperAttributes"]); 
                                                            }
                                                    }>
                                        </input>
                                    </div>
                                    <div className="ml-5">
                                        <label className="border mb-0">id</label>
                                        <input 
                                            className="form-control" 
                                            type="text" 
                                            onBlur={(event)=>{ 
                                                                if(this.context.displayComponents[this.props.datePickerIndex]["datePickerWrapperAttributesId"] == "") { 
                                                                    console.log("id"); this.context.displayComponents[this.props.datePickerIndex]["datePickerWrapperAttributes"] = [{"width": ""}, {"class": ""}, {"id": ""}]; 
                                                                } 
                                                                var id = {"id" : event.target.value}; this.context.displayComponents[this.props.datePickerIndex]["datePickerWrapperAttributes"][2] = id; 
                                                                this.context.setWrapperAttributesDatePickerArray(this.context.displayComponents[this.props.datePickerIndex]["datePickerWrapperAttributes"]); 
                                                            }
                                                    }>
                                        </input>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                : "" }
                {(this.state.showCloseField) ?
                <button type="button" className="btn btn-light btn-sm border float-bottom text-center" onClick={(event)=>{ this.setState({ showCloseField: false}); (this.state.showDatePickerComponentFields) ? this.setState({showDatePickerComponentFields: false}) : this.setState({showDatePickerComponentFields: true}); }} >Close Field</button>
                : "" }
            </div> 
        );
    }
}