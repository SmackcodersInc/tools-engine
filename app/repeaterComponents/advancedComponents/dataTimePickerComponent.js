import React, { Component } from 'react';
import Select from 'react-select';
import { AppContext } from '../../context.js';
import axios from 'axios';

export default class DateTimePickerComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showDateTimePickerComponentFields: false,
            showSmartView: false,
            showAdvancedView: false,
            toggleDisplay: "no",
            showCloseField: false,
            deletedCustomSubFieldStatus: false,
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

    async deleteCustomSubFields(deletedFieldIndex, fieldName){
        this.context.groupFields.map(
            (fields, index) => {
                if(fields.field_index === deletedFieldIndex) {
                    this.state.deletedCustomSubFieldStatus = true;
                    this.setState({deletedCustomSubFieldStatus: this.state.deletedCustomSubFieldStatus});
                }
            }
        )
        if(this.state.deletedCustomSubFieldStatus) {
            var formData = new FormData();
            formData.set('action', 'smack_delete_sub_field');
            formData.set('group_name', this.context.addNewFieldGroupName);
            formData.set('field_name', fieldName);
            formData.set('type', 'group');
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

    componentDidMount(){
        if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"].length > 0) {
            if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimeValueBoth"] == undefined){
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimeValueBoth"] = true;
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimeValueDate"] = false;
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimeValueTime"] = false;  
        
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerDisplayType"] = [ 
                    {"date": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimeValueDate"]}, 
                    {"time": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimeValueTime"]},
                    {"both": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimeValueBoth"]} 
                ]; 
                this.context.setDisplayComponents(this.context.displayComponents);
            }
        }       
    }

    render() {
        return(
            (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"].length > 0) ?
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
                    <label className="nopadding" for="datetimepicker"><i className="fa fa-clock-o float-left ml-3 mr-3" aria-hidden="true"></i><b>Date Time Picker: {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerLabel"] !== undefined) ? this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerLabel"] : ""}</b></label><br></br>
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
                                            this.deleteSubRepeaterCustomFields(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex].field_index, this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex].dateTimePickerName, this.props.repeaterRepeaterFieldIndex);
                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"].splice(this.props.repeaterRepeaterDateTimePickerIndex, 1); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                }
                    ></i>
                    <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex].splice(this.props.repeaterRepeaterDateTimePickerIndex, 0, {"field_name": "datetimepicker"}); 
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
                {(this.state.showSmartView) ?
                <div className="container bg-light justify-content-md-center mt-2 pt-3">
                    <div className="text-center">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="datetimepickerlabel"><b>Field Label</b></label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="datetimepickerlabel" 
                                placeholder="Field Label"
                                name="datetimepickerlabel" 
                                value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerLabel"]}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerLabel"] = event.target.value; 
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
                                value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerName"]}
                                onClick = {(event) => {
                                    console.log("Text Name", this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerName"]);
                                    if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerName"] === "" || this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerName"] === undefined) {
                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerName"] = this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerName"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="datetimepickerrequired"><b>Mandatory</b></label>
                            <input 
                                className="form-control" 
                                type="checkbox" 
                                id="datetimepickerrequired" 
                                name="datetimepickerrequired" 
                                checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerRequired"] = event.target.checked; 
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
                        <div className="col-md-12 text-center ">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="datetimepickerinstructions" className="col-md-4 text-left ml-3 my-auto"><b>Instructions</b></label>
                                <textarea 
                                    className="form-control col-md-8" 
                                    id="datetimepickerinstructions" 
                                    name="datetimepickerinstructions" rows="4" cols="25"
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerInstructions"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div> 
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Display Type</b></label><br></br>
                                
                                    <input 
                                        type="radio" 
                                        className="my-auto"
                                        id="datetypevalue" 
                                        value="dateidtypevalue"
                                        checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimeValueDate"]} 
                                        onClick={(event) => { 
                                                            if(event.target.checked){
                                                                this.context.setDatePicker(true);
                                                                this.context.setTimePicker(false);
                                                                this.context.setDateTimePicker(false);

                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimeValueDate"] = event.target.checked;
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimeValueTime"] = false;
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimeValueBoth"] = false; 
                                                                
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerDisplayType"] = [ 
                                                                    {"date": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimeValueDate"]}, 
                                                                    {"time": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimeValueTime"]},
                                                                    {"both": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimeValueBoth"]} 
                                                                ]; 
                                                            }
                                                    
                                                        }
                                                }
                                    />
                                <label className="my-auto ml-2 mr-2" for="datetypevalue">Date</label>
                                
                                <input 
                                    type="radio" 
                                    className="my-auto"
                                    id="timetypevalue" 
                                    value="timeidtypevalue" 
                                    checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimeValueTime"]}
                                    onClick={(event) => { 
                                                        if(event.target.checked) { 
                                                            this.context.setTimePicker(true);
                                                            this.context.setDatePicker(false);
                                                            this.context.setDateTimePicker(false);

                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimeValueTime"] = event.target.checked;
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimeValueDate"] = false;
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimeValueBoth"] = false;  

                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerDisplayType"] = [ 
                                                                {"date": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimeValueDate"]}, 
                                                                {"time": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimeValueTime"]},
                                                                {"both": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimeValueBoth"]} 
                                                            ]; 
                                                        }
                                                        
                                                    }
                                            } 
                                />
                                <label className="my-auto ml-2 mr-2" for="timetypevalue">Time</label>
                            
                                <input 
                                    type="radio" 
                                    className="my-auto"
                                    id="datetimetypevalue" 
                                    value="datetimeidtypevalue"
                                    //checked={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimeValueBoth"]} 
                                    checked={(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimeValueBoth"] == undefined) ? true : this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimeValueBoth"] } 
                                    onClick={(event) => { 
                                                        if(event.target.checked){
                                                            this.context.setDateTimePicker(true);
                                                            this.context.setDatePicker(false);
                                                            this.context.setTimePicker(false);

                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimeValueBoth"] = event.target.checked;
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimeValueDate"] = false;
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimeValueTime"] = false;  

                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerDisplayType"] = [ 
                                                                {"date": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimeValueDate"]}, 
                                                                {"time": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimeValueTime"]},
                                                                {"both": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimeValueBoth"]} 
                                                            ]; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                        }
                                                        
                                                    }
                                            } 
                                />
                                <label className="my-auto ml-2" for="datetimetypevalue">Date Time</label>
                            </div>


                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Display Format</b></label>
                                <div className="col-md-8 nopadding"> 
                                {(this.context.showDateTimePicker) ?
                                    <>
                                        <div className="d-flex">
                                            <input 
                                                type="radio" 
                                                className="mx-auto my-auto"
                                                id="datetimepickerdmydisplayformat" 
                                                value="datetimepickerdmydisplayformat"
                                                //checked={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedDateMonthYearDisplayFormat"]} 
                                                checked={(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerCheckedDateMonthYearDisplayFormat"]) || (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] === "d/m/y g:i a")}
                                                onClick={(event)=>{ 
                                                                    if(event.target.checked) {
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] = "d/m/y g:i a"; 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerCheckedDateMonthYearDisplayFormat"] = event.target.checked; 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerCheckedMonthDateYearDisplayFormat"] = false; 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearDisplayFormat"] = false; 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerCheckedYearMonthDateDisplayFormat"] = false; 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearDisplayFormat"] = false;
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                    }
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                }
                                                        }
                                            />
                                            <label className="mx-auto my-auto" for="datetimepickerdmydisplayformat">21/03/2020 1:51 pm</label>
                                            <input type="text" size="12" id="datemonthyeardatetimepickerdisplayformat" value="d/m/y g:i a" disabled={true} />
                                        </div>
                                        <div className="d-flex mt-1">
                                            <input 
                                                type="radio" 
                                                className="mx-auto my-auto"
                                                id="datetimepickermdydisplayformat" 
                                                value="datetimepickermdydisplayformat"
                                                //checked={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedMonthDateYearDisplayFormat"]} 
                                                checked={(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerCheckedMonthDateYearDisplayFormat"]) || (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] === "m/d/y g:i a")}
                                                onClick={(event)=>{ 
                                                                    if(event.target.checked) {  
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] = "m/d/y g:i a"; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerCheckedMonthDateYearDisplayFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerCheckedDateMonthYearDisplayFormat"] = false;
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerCheckedYearMonthDateDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearDisplayFormat"] = false;
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                    }
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                }
                                                        }
                                            />
                                            <label className="mx-auto my-auto" for="datetimepickermdydisplayformat">03/21/2020 1:51pm</label>
                                            <input type="text" size="12" id="monthdateyeardatetimepickerdisplayformat" value="m/d/y g:i a" disabled={true} />
                                        </div>
                                        <div className="d-flex mt-1">
                                            <input 
                                                type="radio" 
                                                className="mx-auto my-auto"
                                                id="datetimepickerfjydisplayformat" 
                                                value="datetimepickerfjydisplayformat"
                                               // checked={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearDisplayFormat"]} 
                                                checked={(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearDisplayFormat"]) || (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] === "F j, Y g:i a")}
                                                onClick={(event)=>{ 
                                                                    if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] = "F j, Y g:i a"; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearDisplayFormat"] = event.target.checked;
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerCheckedDateMonthYearDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerCheckedMonthDateYearDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerCheckedYearMonthDateDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearDisplayFormat"] = false;
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                    }
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                }
                                                        }
                                            />
                                            <label className="mx-auto my-auto" for="datetimepickerfjydisplayformat">March 21, 2020 1:51pm</label>
                                            <input type="text" size="9" id="fullmonthdayyeardatetimepickerdisplayformat" value="F j, Y g:i a" disabled={true} />
                                        </div>
                                        <div className="d-flex mt-1">
                                            <input 
                                                type="radio" 
                                                className="mx-auto my-auto"
                                                id="datetimepickerymddisplayformat" 
                                                value="datetimepickerymddisplayformat"
                                                //checked={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedYearMonthDateDisplayFormat"]} 
                                                checked={(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerCheckedYearMonthDateDisplayFormat"]) || (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] === "Y-m-d H:i s")}
                                                onClick={(event)=>{ 
                                                                    if(event.target.checked) { 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] = "Y-m-d H:i s";  
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerCheckedYearMonthDateDisplayFormat"] = event.target.checked; 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerCheckedDateMonthYearDisplayFormat"] = false; 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerCheckedMonthDateYearDisplayFormat"] = false; 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearDisplayFormat"] = false;
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearDisplayFormat"] = false;
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                    }
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                }
                                                        }
                                            />
                                            <label className="mx-auto my-auto" for="datetimepickerymddisplayformat">2020-03-21 13:51:48</label>
                                            <input type="text" size="12" id="yearmonthdaydatetimepickerdisplayformat" value="Y-m-d H:i s" disabled={true} />
                                        </div>
                                        </>

                                    :
                                    (this.context.showDatePicker) ?
                                        <>
                                            <div className="d-flex">
                                                <input 
                                                    type="radio" 
                                                    className="my-auto"
                                                    id="datepickerdmydisplayformat" 
                                                    value="datepickerdmydisplayformat"
                                                    //checked={this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedDateMonthYearDisplayFormat"]} 
                                                    checked={(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["datePickerCheckedDateMonthYearDisplayFormat"]) || (this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] === "d/m/y")}
                                                    onClick={(event)=>{ 
                                                                        if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] = "d/m/y"; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["datePickerCheckedDateMonthYearDisplayFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["datePickerCheckedMonthDateYearDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["datePickerCheckedFullMonthDayYearDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["datePickerCheckedCustomDateMonthYearDisplayFormat"] = false; 
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                    }               
                                                            }
                                                />
                                                <label className="ml-2 mr-2 my-auto" for="datepickerdmy">21/03/2020</label>
                                                <input type="text" size="15" id="datemonthyeardisplayformat" value="d/m/y" disabled={true}/>
                                            </div>
                                            <div className="d-flex mt-1">
                                                <input 
                                                    type="radio" 
                                                    className="my-auto"
                                                    id="datepickermdydisplayformat" 
                                                    value="datepickermdydisplayformat"
                                                    //checked={this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedMonthDateYearDisplayFormat"]} 
                                                    checked={(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["datePickerCheckedMonthDateYearDisplayFormat"]) || (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] === "m/d/y")}
                                                    onClick={(event)=>{
                                                                        if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] = "m/d/y"; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["datePickerCheckedMonthDateYearDisplayFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["datePickerCheckedFullMonthDayYearDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["datePickerCheckedDateMonthYearDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["datePickerCheckedCustomDateMonthYearDisplayFormat"] = false; 
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                    }
                                                            }
                                                />
                                                <label className="ml-2 mr-2 my-auto" for="female">03/21/2020</label>
                                                <input type="text" size="15" id="monthdateyeardisplayformat" value="m/d/y" disabled={true}/>
                                            </div>
                                            <div className="d-flex mt-1">
                                                <input 
                                                    type="radio" 
                                                    className="my-auto"
                                                    id="datepickerfjydisplayformat" 
                                                    value="datepickerfjydisplayformat"
                                                    //checked={(this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedFullMonthDayYearDisplayFormat"]) || (this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerDateMonthYearDisplayFormat"] === "F j, Y")} 
                                                    checked={(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["datePickerCheckedFullMonthDayYearDisplayFormat"]) || (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] === "F j, Y")}
                                                    onClick={(event)=>{
                                                                        if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] = "F j, Y"; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["datePickerCheckedFullMonthDayYearDisplayFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["datePickerCheckedDateMonthYearDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["datePickerCheckedMonthDateYearDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterDateTimePickerIndex]["datePickerCheckedCustomDateMonthYearDisplayFormat"] = false; 
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                    }
                                                            }
                                                />
                                                <label className="ml-2 mr-2 my-auto" for="other">March 21, 2020</label>
                                                <input type="text" size="12" id="fullmonthdayyeardisplayformat" value="F j, Y" disabled={true}/>
                                            </div>
                                            </>
                                    :
                                    ""
                                    }
                                </div>
                            </div>
                            </div>
                    </div>
                </div>
                : "" }  
            </div>
            : ""       
        );
    }
}