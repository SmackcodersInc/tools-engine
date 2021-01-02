import React, { Component } from 'react';
import Select from 'react-select';
import { AppContext } from '../../context.js';

export default class DateTimePickerComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showDateTimePickerComponentFields: false,
            showSmartView: false,
            showAdvancedView: false,
            toggleDisplay: "no",
            showCloseField: false
        },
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
            <div className="border rounded mx-auto my-auto" id="text" style={{boxShadow: "5px 10px #888888"}}>
                <div className="float-left">
                    <label className="px-2 py-2 mx-1 my-1" for="datetimepicker"><b>Date Time Picker</b></label><br></br>
                </div>
                <div className="float-right d-flex flex-row-reverse">
                    {(!this.state.showSmartView) ?
                        <i class="fa fa-caret-down fa-lg px-2 py-2 mx-1 my-1"
                            aria-hidden="true" 
                            onClick={(event) => {
                                                    this.setState({showSmartView: true});
                                                }
                                    }
                        ></i> :
                        (this.state.showSmartView) ?
                        <i class="fa fa-caret-up fa-lg px-2 py-2 mx-1 my-1"
                            aria-hidden="true" 
                            onClick={(event) => {
                                                this.setState({showSmartView: false, showAdvancedView: false});
                                                }
                                    }
                        ></i>
                    : "" }
                    <i className="fa fa-times-circle float-right fa-lg px-2 py-2 mx-1 my-1"  
                        aria-hidden="true" 
                        onClick={(event) => {
                                            this.context.displayComponents.splice(this.props.dateTimePickerIndex, 1); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                }
                    ></i>
                    {/* <i className="fa fa-pencil-square fa-lg float-right px-2 py-2 mx-1 my-1" 
                        aria-hidden="true" 
                        onClick={(event) => { 
                                            if(this.state.showCloseField) { 
                                                this.setState({showCloseField: false}); 
                                            } 
                                            else { 
                                                this.setState({showCloseField: true}); 
                                            } 
                                            (this.state.showDateTimePickerComponentFields) ? 
                                                this.setState({showDateTimePickerComponentFields: false}) : 
                                                this.setState({showDateTimePickerComponentFields: true})
                                        }
                                } 
                    ></i> */}
                    <i className="fa fa-clone float-right fa-lg px-2 py-2 mx-1 my-1" 
                        onClick={(event) => {
                                            this.context.displayComponents.splice(this.props.dateTimePickerIndex, 0, {"field_name": "datetimepicker"}); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                }
                    ></i>
                </div>
                {/* <input 
                    className="form-control" 
                    type="text" 
                    id="datetimepicker" 
                    name="datetimepicker" 
                    style={{display: (this.state.showDateTimePickerComponentFields) ? "none" : "block"}} 
                />
                
                {(this.state.showDateTimePickerComponentFields) ? */}
                <div className="container bg-light mt-5 pt-3">
                    <div className="row justify-content-md-center">
                        <div className="col-md-12 text-center">
                        {(this.state.showSmartView) ?
                            <>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="datetimepickerlabel"><b>Field Label</b></label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="datetimepickerlabel" 
                                    placeholder="Field Label"
                                    name="datetimepickerlabel" 
                                    value={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerLabel"]}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerLabel"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="datetimepickername"><b>Field Name</b></label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="datetimepickername" 
                                    name="datetimepickername" 
                                    placeholder="Field Name"
                                    value={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerName"]}
                                    onClick = {(event) => {
                                        console.log("Text Name", this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerName"]);
                                        if(this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerName"] === "" || this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerName"] === undefined) {
                                            this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerName"] = this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerLabel"].toLowerCase().replace(/ /g,"_");
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                    }}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerName"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="datetimepickerrequired"><b>Required</b></label>
                                <input 
                                    className="form-control" 
                                    type="checkbox" 
                                    id="datetimepickerrequired" 
                                    name="datetimepickerrequired" 
                                    value={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerRequired"]}
                                    onClick={(event)=>{ 
                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerRequired"] = event.target.checked; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents);
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="datetimepickerinstructions" className="col-md-4 text-left ml-3 my-auto"><b>Instructions</b></label>
                                <textarea 
                                    className="form-control text-center" 
                                    id="datetimepickerinstructions" 
                                    name="datetimepickerinstructions" rows="4" cols="25"
                                    value={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerInstructions"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div> 
                            <span>------------------Advanced </span>
                                {(!this.state.showAdvancedView) ?
                                    <i className="fa fa-caret-down fa-lg px-2 py-2 mx-1 my-1" onClick={(event)=>{ this.setState({showAdvancedView: true}); }}></i>
                                : (this.state.showAdvancedView) ?
                                    <i className="fa fa-caret-up fa-lg px-2 py-2 mx-1 my-1" onClick={(event)=>{ this.setState({showAdvancedView: false}); }}></i>
                                : ""}
                                <span>--------------------</span>
                                    
                            </> 
                            : "" }
                                {(this.state.showAdvancedView) ? 
                            <>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Display Format</b></label>
                                <div className="col-md-8"> 
                                    <div className="d-flex">
                                        <input 
                                            type="radio" 
                                            className="mt-1"
                                            id="datetimepickerdmydisplayformat" 
                                            value="datetimepickerdmydisplayformat"
                                            checked={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedDateMonthYearDisplayFormat"]} 
                                            onClick={(event)=>{ 
                                                                if(event.target.checked) {
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] = "d/m/y g:i a"; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedDateMonthYearDisplayFormat"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedMonthDateYearDisplayFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearDisplayFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedYearMonthDateDisplayFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearDisplayFormat"] = false;
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        />
                                        <label className="mr-1 ml-1" for="datetimepickerdmydisplayformat">21/03/2020 1:51 pm</label>
                                        <input type="text" size="10" id="datemonthyeardatetimepickerdisplayformat" value="d/m/y g:i a" disabled={true} />
                                    </div>
                                    <div className="d-flex mt-1">
                                        <input 
                                            type="radio" 
                                            className="mt-1"
                                            id="datetimepickermdydisplayformat" 
                                            value="datetimepickermdydisplayformat"
                                            checked={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedMonthDateYearDisplayFormat"]} 
                                            onClick={(event)=>{ 
                                                                if(event.target.checked) {  
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] = "m/d/y g:i a"; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedMonthDateYearDisplayFormat"] = event.target.checked; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedDateMonthYearDisplayFormat"] = false;
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearDisplayFormat"] = false; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedYearMonthDateDisplayFormat"] = false; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearDisplayFormat"] = false;
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        />
                                        <label className="mr-1 ml-1" for="datetimepickermdydisplayformat">03/21/2020 1:51pm</label>
                                        <input type="text" size="10" id="monthdateyeardatetimepickerdisplayformat" value="m/d/y g:i a" disabled={true} />
                                    </div>
                                    <div className="d-flex mt-1">
                                        <input 
                                            type="radio" 
                                            className="mt-1"
                                            id="datetimepickerfjydisplayformat" 
                                            value="datetimepickerfjydisplayformat"
                                            checked={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearDisplayFormat"]} 
                                            onClick={(event)=>{ 
                                                                if(event.target.checked) {
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] = "F j, Y g:i a"; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearDisplayFormat"] = event.target.checked;
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedDateMonthYearDisplayFormat"] = false; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedMonthDateYearDisplayFormat"] = false; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedYearMonthDateDisplayFormat"] = false; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearDisplayFormat"] = false;
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        />
                                        <label className="mr-1 ml-1" for="datetimepickerfjydisplayformat">March 21, 2020 1:51pm</label>
                                        <input type="text" size="10" id="fullmonthdayyeardatetimepickerdisplayformat" value="F j, Y g:i a" disabled={true} />
                                    </div>
                                    <div className="d-flex mt-1">
                                        <input 
                                            type="radio" 
                                            className="mt-1"
                                            id="datetimepickerymddisplayformat" 
                                            value="datetimepickerymddisplayformat"
                                            checked={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedYearMonthDateDisplayFormat"]} 
                                            onClick={(event)=>{ 
                                                                if(event.target.checked) { 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] = "Y-m-d H:i s";  
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedYearMonthDateDisplayFormat"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedDateMonthYearDisplayFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedMonthDateYearDisplayFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearDisplayFormat"] = false;
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearDisplayFormat"] = false;
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        />
                                        <label className="mr-1 ml-1" for="datetimepickerymddisplayformat">2020-03-21 13:51:48</label>
                                        <input type="text" size="10" id="yearmonthdaydatetimepickerdisplayformat" value="Y-m-d H:i s" disabled={true} />
                                    </div>
                                    <div className="d-flex mt-1">
                                        <input 
                                            type="radio" 
                                            className="mt-1"
                                            id="datetimepickercustomdisplayformat" 
                                            value="datetimepickercustomdisplayformat"
                                            checked={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearDisplayFormat"]} 
                                            onClick={(event)=>{ 
                                                                if(event.target.checked) {  
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearDisplayFormat"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedYearMonthDateDisplayFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedDateMonthYearDisplayFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedMonthDateYearDisplayFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearDisplayFormat"] = false;
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        />
                                        <label className="mr-1 ml-1" for="datetimepickercustomdisplayformat">custom</label>
                                        <input 
                                            type="text" 
                                            id="datemonthyearcustomdisplayformat" 
                                            size="15"
                                            placeholder={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"]} 
                                            value={(this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearDisplayFormat"]) ? this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] : ""} 
                                            onChange={(event) => { 
                                                                if(this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearDisplayFormat"]) { 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] = event.target.value; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents); 
                                                                } 
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                } 
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Return Format</b></label>
                                <div className="col-md-8">
                                    <div className="d-flex">
                                        <input 
                                            type="radio" 
                                            className="mt-1"
                                            id="datetimepickerdmyreturnformat" 
                                            value="datetimepickerdmyreturnformat"
                                            checked={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedDateMonthYearReturnFormat"]} 
                                            onClick={(event)=>{ 
                                                                if(event.target.checked) {
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] = "d/m/y g:i a"; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedDateMonthYearReturnFormat"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedMonthDateYearReturnFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearReturnFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedYearMonthDateReturnFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearReturnFormat"] = false;
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        />
                                        <label className="mr-1 ml-1" for="datetimepickerdmyreturnformat">21/03/2020 1:51 pm</label>
                                        <input type="text" size="10" id="datemonthyeardatetimepickereturnformat" value="d/m/y g:i a" disabled={true} />
                                    </div>
                                    <div className="d-flex mt-1">
                                        <input 
                                            type="radio" 
                                            className="mt-1"
                                            id="datetimepickermdyreturnformat" 
                                            value="datetimepickermdyreturnformat"
                                            checked={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedMonthDateYearReturnFormat"]} 
                                            onClick={(event)=>{ 
                                                                if(event.target.checked) {  
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] = "m/d/y g:i a"; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedMonthDateYearReturnFormat"] = event.target.checked; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedDateMonthYearReturnFormat"] = false;
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearReturnFormat"] = false; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedYearMonthDateReturnFormat"] = false; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearReturnFormat"] = false;
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        />
                                        <label className="ml-1 mr-1" for="datetimepickermdyreturnformat">03/21/2020 1:51pm</label>
                                        <input type="text" size="10" id="monthdateyeardatetimepickerreturnformat" value="m/d/y g:i a" disabled={true} />
                                    </div>
                                    <div className="d-flex mt-1">
                                        <input 
                                            type="radio" 
                                            className="mt-1"
                                            id="datetimepickerfjyreturnformat" 
                                            value="datetimepickerfjyreturnformat"
                                            checked={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearReturnFormat"]} 
                                            onClick={(event)=>{ 
                                                                if(event.target.checked) {
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] = "F j, Y g:i a"; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearReturnFormat"] = event.target.checked;
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedDateMonthYearReturnFormat"] = false; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedMonthDateYearReturnFormat"] = false; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedYearMonthDateReturnFormat"] = false; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearReturnFormat"] = false;
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        />
                                        <label className="ml-1 mr-1" for="datetimepickerfjyreturnformat">March 21, 2020 1:51pm</label>
                                        <input type="text" size="10" id="fullmonthdayyeardatetimepickerreturnformat" value="F j, Y g:i a" disabled={true} />
                                    </div>
                                    <div className="d-flex mt-1">
                                        <input 
                                            type="radio" 
                                            className="mt-1"
                                            id="datetimepickerymdreturnformat" 
                                            value="datetimepickerymdreturnformat"
                                            checked={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedYearMonthDateReturnFormat"]} 
                                            onClick={(event)=>{ 
                                                                if(event.target.checked) { 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] = "Y-m-d H:i s";  
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedYearMonthDateReturnFormat"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedDateMonthYearReturnFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedMonthDateYearReturnFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearReturnFormat"] = false;
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearReturnFormat"] = false;
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        />
                                        <label className="ml-1 mr-1" for="datetimepickerymdreturnformat">2020-03-21 13:51:48</label>
                                        <input type="text" size="10" id="yearmonthdaydatetimepickerreturnformat" value="Y-m-d H:i s" disabled={true} />
                                    </div>
                                    <div className="d-flex mt-1">
                                        <input 
                                            type="radio" 
                                            className="mt-1"
                                            id="datetimepickercustomreturnformat" 
                                            value="datetimepickercustomreturnformat"
                                            checked={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearReturnFormat"]} 
                                            onClick={(event)=>{ 
                                                                if(event.target.checked) {  
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearReturnFormat"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedYearMonthDateReturnFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedDateMonthYearReturnFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedMonthDateYearReturnFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearReturnFormat"] = false;
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        />
                                        <label className="ml-1 mr-1" for="datetimepickercustomreturnformat">custom</label>
                                        <input 
                                            type="text" 
                                            id="datemonthyearcustomreturnformat" 
                                            size="15"
                                            placeholder={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"]} 
                                            value={(this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearReturnFormat"]) ? this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] : ""} 
                                            onChange={(event) => { 
                                                                if(this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearReturnFormat"]) { 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] = event.target.value; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents); 
                                                                } 
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                } 
                                        />
                                    </div>
                                </div>
                            </div>
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Week Starts On</b></label>
                                <Select 
                                    className="col-md-8"
                                    value={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerWeekStartsOn"]} 
                                    options={this.optionsWeeks} 
                                    onChange={ (value) => { 
                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerWeekStartsOn"] = value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents);
                                                        }
                                            }>
                                </Select>   
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="datetimepickerconditional"><b>Conditional Logic</b></label><br></br>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch" for="datetimepickerconditionallogic">
                                    <input 
                                        type="checkbox" 
                                        id="datetimepickerconditionallogic" 
                                        name="datetimepickerconditionallogic" 
                                        value={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerConditionalLogic"]}
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerConditionalLogic"] = event.target.checked;  
                                                            console.log("Display Components", this.context.displayComponents);
                                                            if(event.target.checked) { 
                                                                this.setState({toggleDisplay: "yes"}); 
                                                            } 
                                                            else {
                                                                this.setState({toggleDisplay: "no"}); 
                                                            }
                                                        }
                                                }
                                    />
                                    <span className="slider" style={{textAlign: (this.state.toggleDisplay == "yes") ? "left" : "right"}}>{this.state.toggleDisplay}</span>                                
                                    </label>
                                </div>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0"> 
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Wrapper Attributes</b></label><br></br>
                                <div className="col-md-8 d-flex">
                                    <div className="ml-2">
                                        <label className="border mb-0">width</label>
                                        <input 
                                            className="form-control" 
                                            type="number" 
                                            id="datetimepickerwrapperattributeswidth" 
                                            name="datetimepickerwrapperattributeswidth" 
                                            value={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerWrapperAttributesWidth"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerWrapperAttributesWidth"] =event.target.value; 
                                                                this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerWrapperAttiributes"] =  [   
                                                                    {"width": this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerWrapperAttributesWidth"]},
                                                                    {"class": this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerWrapperAttributesClass"]},
                                                                    {"id": this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerWrapperAttributesId"]}
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        >
                                        </input>
                                        <label className="border mb-0 ">%</label><br></br>
                                    </div>
                                    <div className="ml-2">
                                        <label className="border mb-0">class</label>
                                        <input 
                                            className="form-control" 
                                            type="text" 
                                            id="datetimepickerwrapperattributesclass" 
                                            name="datetimepickerwrapperattributesclass" 
                                            value={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerWrapperAttributesClass"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerWrapperAttributesClass"] = event.target.value; 
                                                                this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerWrapperAttiributes"] =  [   
                                                                    {"width": this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerWrapperAttributesWidth"]},
                                                                    {"class": this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerWrapperAttributesClass"]},
                                                                    {"id": this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerWrapperAttributesId"]}
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        >
                                        </input><br></br>
                                    </div>
                                    <div className="ml-2">
                                        <label className="border mb-0">id</label>
                                        <input 
                                            className="form-control" 
                                            type="text" 
                                            id="datetimepickerwrapperattributesid" 
                                            name="datetimepickerwrapperattributesid" 
                                            value={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerWrapperAttributesId"]}
                                            onChange={(event)=>{    
                                                                this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerWrapperAttributesId"] =event.target.value; 
                                                                this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerWrapperAttiributes"] =  [   
                                                                    {"width": this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerWrapperAttributesWidth"]},
                                                                    {"class": this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerWrapperAttributesClass"]},
                                                                    {"id": this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerWrapperAttributesId"]}
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        >
                                        </input>
                                    </div>
                                </div>
                            </div> */}
                            <button 
                                type="button" 
                                className="btn btn-light btn-sm border float-right text-center" 
                                style={{backgroundColor: "#00a699",color: "white"}}
                                onClick={(event)=>{ 
                                                    this.setState({ showCloseField: false}); 
                                                    (this.state.showDateTimePickerComponentFields) ? 
                                                        this.setState({showDateTimePickerComponentFields: false}) : 
                                                        this.setState({showDateTimePickerComponentFields: true}); 
                                                }
                                        } 
                            >
                                Close Field
                            </button>
                            </> : "" }  
                        </div>
                    </div>
                </div>  
            </div> 
        );
    }
}