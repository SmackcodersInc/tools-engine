import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import Select from 'react-select';
import axios from 'axios';

export default class DatePickerComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showDatePickerComponentFields: false,
            showSmartView: false,
            showAdvancedView: false,
            toggleDisplay: "no",
            showCloseField: false,
            deletedCustomFieldStatus: false,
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

    async deleteCustomFields(deletedFieldIndex, fieldName){
        if(this.context.groupFields !== null) {
            this.context.groupFields.map(
                (fields, index) => {
                    if(fields.field_index === deletedFieldIndex) {
                        this.state.deletedCustomFieldStatus = true;
                        this.setState({deletedCustomFieldStatus: this.state.deletedCustomFieldStatus});
                    }
                }
            )
            if(this.state.deletedCustomFieldStatus) {
                var formData = new FormData();
                formData.set('action', 'smack_delete_field');
                formData.set('group_name', this.context.addNewFieldGroupPostName);
                formData.set('field_name', fieldName);
                try {
                    const response = await axios({
                        method: 'post',
                        url: ajaxurl,
                        data: formData,
                        config: { headers: { 'Content-Type': 'multipart/form-data' } }
                    });
                    console.log("Delete Field Response", response);
                }        
                catch(e) {
                    console.log("Exception", e);
                }
            }
        }
    }


    render() {
        return(
            <div className="row border rounded mx-auto my-auto" id="text">
                <div className="col-md-10 float-left nopadding"
                    style={{cursor: "pointer"}}
                    onClick={(event)=>{ 
                        if(this.state.showSmartView) {
                            this.setState({showSmartView: false})
                            this.setState({showAdvancedView: false})
                        }
                        else {
                            this.setState({showSmartView: true})
                        }
                    }
                }>
                    <label className="nopadding" for="datepicker"><i className="fa fa-calendar float-left ml-3 mr-3" aria-hidden="true"></i><b>Date Picker: {(this.context.displayComponents[this.props.datePickerIndex]["datePickerLabel"] !== undefined) ? this.context.displayComponents[this.props.datePickerIndex]["datePickerLabel"] : ""}</b></label><br></br>
                </div>
                <div className="col-md-2 float-right d-flex flex-row-reverse nopadding">
                    {(!this.state.showSmartView) ?
                        <i class="fa fa-caret-down px-2"
                            aria-hidden="true" 
                            style={{cursor: "pointer"}}
                            onClick={(event) => {
                                                    this.setState({showSmartView: true});
                                                }
                                    }
                        ></i> :
                        (this.state.showSmartView) ?
                        <i class="fa fa-caret-up px-2"
                            aria-hidden="true" 
                            style={{cursor: "pointer"}}
                            onClick={(event) => {
                                                this.setState({showSmartView: false, showAdvancedView: false});
                                                }
                                    }
                        ></i>
                    : "" }
                    <i className="fa fa-times-circle px-2"  
                        aria-hidden="true" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                                            this.deleteCustomFields(this.context.displayComponents[this.props.datePickerIndex].field_index, this.context.displayComponents[this.props.datePickerIndex].datePickerName);
                                            this.context.displayComponents.splice(this.props.datePickerIndex, 1); 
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
                                            (this.state.showDatePickerComponentFields) ? 
                                                this.setState({showDatePickerComponentFields: false}) : 
                                                this.setState({showDatePickerComponentFields: true})
                                        }
                                } 
                    ></i> */}
                    <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                                            this.context.displayComponents.splice(this.props.datePickerIndex, 0, {"field_name": "datepicker"}); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                }
                    ></i>
                    <i class="fa fa-arrows px-2" 
                        style={{cursor:"pointer"}}
                        aria-hidden="true"
                    ></i>
                </div>
                <br></br>
                {/* <input 
                    type="text" 
                    className="form-control" 
                    id="datepicker" 
                    name="datepicker" 
                    style={{display: (this.state.showDatePickerComponentFields) ? "none" : "block"}} 
                />
                {(this.state.showDatePickerComponentFields) ? */}
                {(this.state.showSmartView) ?
                <div className="container bg-light justify-content-md-center mt-3 pt-3">
                    <div className="text-center">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="datepickerlabel"><b>Field Label</b></label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="datepickerlabel" 
                                placeholder="Field Label"
                                name="datepickerlabel" 
                                value={this.context.displayComponents[this.props.datePickerIndex]["datePickerLabel"]}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.datePickerIndex]["datePickerLabel"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="datepickername"><b>Field Name</b></label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="datepickername" 
                                placeholder="Field Name"
                                name="datepickername" 
                                value={this.context.displayComponents[this.props.datePickerIndex]["datePickerName"]}
                                onClick = {(event) => {
                                    console.log("Text Name", this.context.displayComponents[this.props.datePickerIndex]["datePickerName"]);
                                    if(this.context.displayComponents[this.props.datePickerIndex]["datePickerName"] === "" || this.context.displayComponents[this.props.datePickerIndex]["datePickerName"] === undefined) {
                                        this.context.displayComponents[this.props.datePickerIndex]["datePickerName"] = this.context.displayComponents[this.props.datePickerIndex]["datePickerLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.datePickerIndex]["datePickerName"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label for="datepickerrequired" className="col-md-4 text-left ml-3 my-auto"><b>Mandatory</b></label>
                            <input 
                                className="form-control" 
                                type="checkbox" 
                                id="datepickerrequired" 
                                name="datepickerrequired" 
                                checked={this.context.displayComponents[this.props.datePickerIndex]["datePickerRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerRequired"] = event.target.checked; 
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                    console.log("Display Components", this.context.displayComponents);
                                                }
                                        } 
                            /><br></br>
                        </div>
                        <span>  
                            {(!this.state.showAdvancedView) ?
                                <span className="Advance_expand" onClick={(event)=>{ this.setState({showAdvancedView: true}); }}>Advanced<i className="fa fa-angle-double-down fa-lg px-2 py-2 mx-1 my-1" ></i></span>
                            : (this.state.showAdvancedView) ?
                            <span className="Advance_expand" onClick={(event)=>{ this.setState({showAdvancedView: false}); }}>Advanced<i className="fa fa-angle-double-up fa-lg px-2 py-2 mx-1 my-1" ></i></span>
                            : ""}
                            </span>
                    </div>
                </div>
                : "" }
                {(this.state.showAdvancedView) ? 
                <div className="container bg-light">
                    <div className="row justify-content-md-center">
                        <div className="col-md-12 text-center">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="datepickerinstructions" className="col-md-4 text-left ml-3 my-auto"><b>Instructions</b></label>
                                <textarea 
                                    className="form-control text-center" 
                                    id="datepickerinstructions" 
                                    name="datepickerinstructions" rows="4" cols="25" 
                                    value={this.context.displayComponents[this.props.datePickerIndex]["datePickerInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.datePickerIndex]["datePickerInstructions"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Display Format</b></label>
                                <div className="col-md-8">
                                    <div className="d-flex">
                                        <input 
                                            type="radio" 
                                            className="mt-1"
                                            id="datepickerdmydisplayformat" 
                                            value="datepickerdmydisplayformat"
                                            checked={this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedDateMonthYearDisplayFormat"]} 
                                            onClick={(event)=>{ 
                                                                if(event.target.checked) {
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerDateMonthYearDisplayFormat"] = "d/m/y"; 
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedDateMonthYearDisplayFormat"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedMonthDateYearDisplayFormat"] = false; 
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedFullMonthDayYearDisplayFormat"] = false; 
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedCustomDateMonthYearDisplayFormat"] = false; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }               
                                                    }
                                        />
                                        <label className="mr-1 ml-1" for="datepickerdmy">21/03/2020</label>
                                        <input type="text" size="10" id="datemonthyeardisplayformat" value="d/m/y" disabled={true}/>
                                    </div>
                                    <div className="d-flex mt-1">
                                        <input 
                                            type="radio" 
                                            className="mt-1"
                                            id="datepickermdydisplayformat" 
                                            value="datepickermdydisplayformat"
                                            checked={this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedMonthDateYearDisplayFormat"]} 
                                            onClick={(event)=>{
                                                                if(event.target.checked) {
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerDateMonthYearDisplayFormat"] = "m/d/y"; 
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedMonthDateYearDisplayFormat"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedFullMonthDayYearDisplayFormat"] = false; 
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedDateMonthYearDisplayFormat"] = false; 
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedCustomDateMonthYearDisplayFormat"] = false; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        />
                                        <label className="mr-1 ml-1" for="female">03/21/2020</label>
                                        <input type="text" size="10" id="monthdateyeardisplayformat" value="m/d/y" disabled={true}/>
                                    </div>
                                    <div className="d-flex mt-1">
                                        <input 
                                            type="radio" 
                                            className="mt-1"
                                            id="datepickerfjydisplayformat" 
                                            value="datepickerfjydisplayformat"
                                            checked={this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedFullMonthDayYearDisplayFormat"]} 
                                            onClick={(event)=>{
                                                                if(event.target.checked) {
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerDateMonthYearDisplayFormat"] = "F j, Y"; 
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedFullMonthDayYearDisplayFormat"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedDateMonthYearDisplayFormat"] = false; 
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedMonthDateYearDisplayFormat"] = false; 
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedCustomDateMonthYearDisplayFormat"] = false; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        />
                                        <label className="mr-1 ml-1" for="other">March 21, 2020</label>
                                        <input type="text" size="10" id="fullmonthdayyeardisplayformat" value="F j, Y" disabled={true}/>
                                    </div>
                                    <div className="d-flex mt-1">
                                        <input 
                                            type="radio" 
                                            className="mt-1"
                                            id="datepickercustomdisplayformat" 
                                            value="datepickercustomdisplayformat"
                                            checked={this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedCustomDateMonthYearDisplayFormat"]} 
                                            onClick={(event)=>{ 
                                                                if(event.target.checked) {
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedCustomDateMonthYearDisplayFormat"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedDateMonthYearDisplayFormat"] = false; 
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedMonthDateYearDisplayFormat"] = false; 
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedFullMonthDayYearDisplayFormat"] = false; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        />
                                        <label className="mr-1 ml-1" for="datepickercustomdisplayformat">Custom</label>
                                        <input 
                                            type="text" 
                                            size="15"
                                            id="datemonthyearcustomdisplayformat" 
                                            placeholder={this.context.displayComponents[this.props.datePickerIndex]["datePickerDateMonthYearDisplayFormat"]} 
                                            value={(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedCustomDateMonthYearDisplayFormat"]) ? this.context.displayComponents[this.props.datePickerIndex]["datePickerDateMonthYearDisplayFormat"] : ""} 
                                            onChange={(event) => { 
                                                                    if(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedCustomDateMonthYearDisplayFormat"]) { 
                                                                        this.context.displayComponents[this.props.datePickerIndex]["datePickerDateMonthYearDisplayFormat"] = event.target.value; 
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
                                            id="datepickerdmyreturnformat" 
                                            value="datepickerdmyreturnformat"
                                            checked={this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedDateMonthYearReturnFormat"]} 
                                            onClick={(event)=>{ 
                                                                if(event.target.checked) {
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerDateMonthYearReturnFormat"] = "d/m/y";  
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedDateMonthYearReturnFormat"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedMonthDateYearReturnFormat"] = false; 
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedFullMonthDayYearReturnFormat"] = false; 
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedYearMonthDateReturnFormat"] = false; 
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedCustomDateMonthYearReturnFormat"] = false; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                                console.log("Display Components", this.context.displayComponents);
                                                        }   
                                                    }
                                        />
                                        <label className="mr-1 ml-1" for="datepickerdmyreturnformat">21/03/2020</label>
                                        <input type="text" size="10" id="datemonthyearreturnformat" value="d/m/y" disabled={true} />
                                    </div>
                                    <div className="d-flex mt-1">
                                        <input 
                                            type="radio" 
                                            className="mt-1"
                                            id="datepickermdyreturnformat" 
                                            value="datepickermdyreturnformat"
                                            checked={this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedMonthDateYearReturnFormat"]} 
                                            onClick={(event)=>{ 
                                                                if(event.target.checked) {
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerDateMonthYearReturnFormat"] = "m/d/y";  
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedMonthDateYearReturnFormat"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedFullMonthDayYearReturnFormat"] = false; 
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedYearMonthDateReturnFormat"] = false; 
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedDateMonthYearReturnFormat"] = false; 
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedCustomDateMonthYearReturnFormat"] = false; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        />
                                        <label className="mr-1 ml-1" for="datepickermdyreturnformat">03/21/2020</label>
                                        <input type="text" size="10" id="monthdateyearreturnformat" value="m/d/y" disabled={true} />
                                    </div>
                                    <div className="d-flex mt-1">
                                        <input 
                                            type="radio" 
                                            className="mt-1"
                                            id="datepickerfjyreturnformat" 
                                            value="datepickerfjyreturnformat"
                                            checked={this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedFullMonthDayYearReturnFormat"]} 
                                            onClick={(event)=>{ 
                                                                if(event.target.checked) {
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerDateMonthYearReturnFormat"] = "F j, Y"; 
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedFullMonthDayYearReturnFormat"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedYearMonthDateReturnFormat"] = false; 
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedDateMonthYearReturnFormat"] = false; 
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedMonthDateYearReturnFormat"] = false; 
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedCustomDateMonthYearReturnFormat"] = false; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        />
                                        <label className="mr-1 ml-1" for="datepickerfjyreturnformat">March 21, 2020</label>
                                        <input type="text" size="10" id="fullmonthdayyearreturnformat" value="F j, Y" disabled={true} />
                                    </div>
                                    <div className="d-flex mt-1">
                                        <input 
                                            type="radio" 
                                            className="mt-1"
                                            id="datepickerymdreturnformat" 
                                            value="datepickerymdreturnformat"
                                            checked={this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedYearMonthDateReturnFormat"]} 
                                            onClick={(event)=>{ 
                                                                if(event.target.checked) {
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerDateMonthYearReturnFormat"] = "Ymd"; 
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedYearMonthDateReturnFormat"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedDateMonthYearReturnFormat"] = false; 
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedMonthDateYearReturnFormat"] = false; 
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedFullMonthDayYearReturnFormat"] = false; 
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedCustomDateMonthYearReturnFormat"] = false; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        />
                                        <label className="mr-1 ml-1" for="datepickerymdreturnformat">20200321</label>
                                        <input type="text" size="10" id="yearmonthdatereturnformat" value="Ymd" disabled={true} />
                                    </div>
                                    <div className="d-flex mt-1">
                                        <input 
                                            type="radio" 
                                            className="mt-1"
                                            id="datepickercustomreturnformat" 
                                            value="datepickercustomreturnformat"
                                            checked={this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedCustomDateMonthYearReturnFormat"]} 
                                            onClick={(event)=>{ 
                                                                if(event.target.checked) {
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedCustomDateMonthYearReturnFormat"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedDateMonthYearReturnFormat"] = false; 
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedMonthDateYearReturnFormat"] = false; 
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedFullMonthDayYearReturnFormat"] = false; 
                                                                    this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedYearMonthDateReturnFormat"] = false; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        />
                                        <label className="mr-1 ml-1" for="datepickercustomreturnformat">Custom</label>
                                        <input 
                                            type="text" 
                                            size="15"
                                            id="datemonthyearcustomreturnformat" 
                                            placeholder={ this.context.displayComponents[this.props.datePickerIndex]["datePickerDateMonthYearReturnFormat"] } 
                                            value={ (this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedCustomDateMonthYearReturnFormat"]) ? this.context.displayComponents[this.props.datePickerIndex]["datePickerDateMonthYearReturnFormat"] : ""} 
                                            onChange={ (event) => { 
                                                                    if(this.context.displayComponents[this.props.datePickerIndex]["datePickerCheckedCustomDateMonthYearReturnFormat"]) { 
                                                                        this.context.displayComponents[this.props.datePickerIndex]["datePickerDateMonthYearReturnFormat"] = event.target.value; 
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
                                    value={this.context.displayComponents[this.props.datePickerIndex]["datePickerWeekStartsOn"]} 
                                    options={this.optionsWeeks} 
                                    onChange={ (value) => { 
                                                            this.context.displayComponents[this.props.datePickerIndex]["datePickerWeekStartsOn"] = value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents);
                                                        }
                                            }>
                                </Select>   
                            </div> */}
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="datepickerconditional"><b>Conditional Logic</b></label><br></br>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch" for="datepickerconditionallogic">
                                    <input 
                                        type="checkbox" 
                                        id="datepickerconditionallogic" 
                                        name="datepickerconditionallogic" 
                                        value={this.context.displayComponents[this.props.datePickerIndex]["datePickerConditionalLogic"]}
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.datePickerIndex]["datePickerConditionalLogic"] = event.target.checked;  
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
                                            id="datepickerwrapperattributeswidth" 
                                            name="datepickerwrapperattributeswidth" 
                                            value={this.context.displayComponents[this.props.datePickerIndex]["datePickerWrapperAttributesWidth"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.datePickerIndex]["datePickerWrapperAttributesWidth"] =event.target.value; 
                                                                this.context.displayComponents[this.props.datePickerIndex]["datePickerWrapperAttributes"] =  [   
                                                                    {"width": this.context.displayComponents[this.props.datePickerIndex]["datePickerWrapperAttributesWidth"]},
                                                                    {"class": this.context.displayComponents[this.props.datePickerIndex]["datePickerWrapperAttributesClass"]},
                                                                    {"id": this.context.displayComponents[this.props.datePickerIndex]["datePickerWrapperAttributesId"]}
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }>
                                        </input>
                                        <label className="border mb-0 ">%</label><br></br>
                                    </div>
                                    <div className="ml-2">
                                        <label className="border mb-0">class</label>
                                        <input 
                                            className="form-control" 
                                            type="text" 
                                            id="datepickerwrapperattributesclass" 
                                            name="datepickerwrapperattributesclass" 
                                            value={this.context.displayComponents[this.props.datePickerIndex]["datePickerWrapperAttributesClass"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.datePickerIndex]["datePickerWrapperAttributesClass"] = event.target.value; 
                                                                this.context.displayComponents[this.props.datePickerIndex]["datePickerWrapperAttributes"] =  [   
                                                                    {"width": this.context.displayComponents[this.props.datePickerIndex]["datePickerWrapperAttributesWidth"]},
                                                                    {"class": this.context.displayComponents[this.props.datePickerIndex]["datePickerWrapperAttributesClass"]},
                                                                    {"id": this.context.displayComponents[this.props.datePickerIndex]["datePickerWrapperAttributesId"]}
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
                                            id="datepickerwrapperattributesid" 
                                            name="datepickerwrapperattributesid" 
                                            value={this.context.displayComponents[this.props.datePickerIndex]["datePickerWrapperAttributesId"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.datePickerIndex]["datePickerWrapperAttributesId"] =event.target.value; 
                                                                this.context.displayComponents[this.props.datePickerIndex]["datePickerWrapperAttributes"] =  [   
                                                                    {"width": this.context.displayComponents[this.props.datePickerIndex]["datePickerWrapperAttributesWidth"]},
                                                                    {"class": this.context.displayComponents[this.props.datePickerIndex]["datePickerWrapperAttributesClass"]},
                                                                    {"id": this.context.displayComponents[this.props.datePickerIndex]["datePickerWrapperAttributesId"]}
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
                            {/* <button 
                                type="button" 
                                className="btn btn-light btn-sm border float-right text-center" 
                                style={{backgroundColor: "#00a699",color: "white"}}
                                onClick={(event)=>{ 
                                                    this.setState({ showCloseField: false}); 
                                                    (this.state.showDatePickerComponentFields) ? 
                                                        this.setState({showDatePickerComponentFields: false}) : 
                                                        this.setState({showDatePickerComponentFields: true}); 
                                                }
                                        } 
                            >
                                Close Field
                            </button> */}
                        </div>
                    </div>
                </div>
                : "" }  
            </div>
        );
    }
}