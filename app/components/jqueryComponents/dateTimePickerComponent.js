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
            deletedCustomFieldStatus: false,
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
                }        
                catch(e) {
                    console.log("Exception", e);
                }
            }
        }
    }

    async deleteSubGroupCustomFields(deletedFieldIndex, fieldName, groupIndex) {
        this.context.groupFields.map(
            (fields, index) => {
                if(fields.type === 'group' && groupIndex == index) {
                    fields.sub_fields.map((subfields, subfieldsIndex) => {
                        if(subfields.field_index === deletedFieldIndex) {
                            this.state.deletedCustomFieldStatus = true;
                            this.setState({deletedCustomFieldStatus: this.state.deletedCustomFieldStatus});
                        }
                    })
                }
            })

        if(this.state.deletedCustomFieldStatus) {
            var formData = new FormData();
            formData.set('action', 'smack_delete_sub_field');
            formData.set('parent_group_name', this.context.addNewFieldGroupName);
            formData.set('group_name', this.context.groupFields[groupIndex].name);
            formData.set('field_name', fieldName);
            try {
                const response = await axios({
                    method: 'post',
                    url: ajaxurl,
                    data: formData,
                    config: { headers: { 'Content-Type': 'multipart/form-data' } }
                });
            }        
            catch(e) {
                console.log("Exception", e);
            }
        }
    }

    async deleteSubRepeaterCustomFields(deletedFieldIndex, fieldName, repeaterIndex) {
        this.context.groupFields.map(
            (fields, index) => {
                if(fields.type === 'repeater' && repeaterIndex == index) {
                    fields.sub_fields.map((subfields, subfieldsIndex) => {
                        if(subfields.field_index === deletedFieldIndex) {
                            this.state.deletedCustomFieldStatus = true;
                            this.setState({deletedCustomFieldStatus: this.state.deletedCustomFieldStatus});
                        }
                    })
                }
            })
        if(this.state.deletedCustomFieldStatus) {
            var formData = new FormData();
            formData.set('action', 'smack_delete_sub_field');
            formData.set('parent_group_name', this.context.addNewFieldGroupName);
            formData.set('group_name', this.context.groupFields[repeaterIndex].name);
            formData.set('field_name', fieldName);
            try {
                const response = await axios({
                    method: 'post',
                    url: ajaxurl,
                    data: formData,
                    config: { headers: { 'Content-Type': 'multipart/form-data' } }
                });
            }        
            catch(e) {
                console.log("Exception", e);
            }
        }
    }

    componentDidMount(){
        if(this.context.displayComponents[this.props.dateTimePickerIndex] !== undefined) {
            if(this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDisplayType"] == undefined){
                this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDisplayType"] = [ 
                    {"date": false},
                    {"time": false},
                    {"both": true}
                ];
            }
            if(this.context.displayComponents[this.props.dateTimePickerIndex]["flagDateTimePicker"] == undefined){
                this.context.displayComponents[this.props.dateTimePickerIndex]["flagDateTimePicker"] = true;
                this.context.displayComponents[this.props.dateTimePickerIndex]["flagDatePicker"] = false;
                this.context.displayComponents[this.props.dateTimePickerIndex]["flagTimePicker"] = false;
            }
            this.context.setDisplayComponents(this.context.displayComponents);
        }
        else if(this.context.displayComponents[this.props.groupFieldIndex] !== undefined && this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"] !== undefined && this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].length > 0) {
            if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerDisplayType"] == undefined){
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerDisplayType"] = [ 
                    {"date": false},
                    {"time": false},
                    {"both": true}
                ]; 
            }
            if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["flagDateTimePicker"] == undefined){
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["flagDateTimePicker"] = true;
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["flagDatePicker"] = false;
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["flagTimePicker"] = false;
            }
            this.context.setDisplayComponents(this.context.displayComponents);
        }
        else if(this.context.displayComponents[this.props.repeaterFieldIndex] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"] !== undefined && 
        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].length > 0) {
            if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimeValueBoth"] == undefined){
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerDisplayType"] = [ 
                    {"date": false}, 
                    {"time": false},
                    {"both": true} 
                ]; 
            }
            if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["flagDateTimePicker"] == undefined){
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["flagDateTimePicker"] = true;
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["flagDatePicker"] = false;
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["flagTimePicker"] = false;
            }
            this.context.setDisplayComponents(this.context.displayComponents);
        }       
    }
    makeid(length) {
        var result           = '';
        var characters       = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        var charactersLength = characters.length;
        for ( var i = 0; i < length; i++ ) {
           result += characters.charAt(Math.floor(Math.random() * charactersLength));
        }
        return result;
    }


    render() {
        return(
            (this.context.displayComponents[this.props.dateTimePickerIndex] !== undefined)  ?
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
                    <b><label className="nopadding" for="datetimepicker"><i className="fa fa-clock-o float-left ml-3 mr-3" aria-hidden="true"></i>Date Time Picker: {(this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerLabel"] !== undefined) ? this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerLabel"] : ""}</label></b><br></br>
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
                                            this.deleteCustomFields(this.context.displayComponents[this.props.dateTimePickerIndex].field_index, this.context.displayComponents[this.props.dateTimePickerIndex].dateTimePickerName);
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
                    {(this.props.pageType === "Home") ?
                    <i className="fa fa-clone float-right px-2"
                        style={{cursor: "pointer"}} 
                        onClick={(event) => {
                                                var setlabelname = false;
                                                var alterlabel;
                                                var labeltext = this.context.displayComponents[this.props.dateTimePickerIndex].dateTimePickerLabel;
                                                if(this.context.displayComponents[this.props.dateTimePickerIndex].dateTimePickertLabel !== undefined){
                                                    if(this.context.displayComponents[this.props.dateTimePickerIndex].dateTimePickerLabel.indexOf('copy') != -1){
                                                        setlabelname = true;
                                                        alterlabel = labeltext.replace(labeltext.slice(labeltext.indexOf('copy'),labeltext.length),'');
                                                    }
                                                    else{
                                                        setlabelname = false;
                                                    }
                                                }
                                                this.context.displayComponents.splice(this.props.dateTimePickerIndex + 1, 0, {"field_name": "datetimepicker",
                                                "field_index" : `datetimepicker${this.props.dateTimePickerIndex+1}-${this.makeid(5)}`,
                                                "cloneIndex" : this.context.displayComponents[this.props.dateTimePickerIndex].cloneIndex + 1 ,
                                                "flagclone" : true,
                                                "dateTimePickerLabel" : setlabelname ? 
                                                    alterlabel + 'copy' + this.context.displayComponents[this.props.dateTimePickerIndex].cloneIndex
                                                : this.context.displayComponents[this.props.dateTimePickerIndex].dateTimePickerLabel+'copy'+ this.context.displayComponents[this.props.dateTimePickerIndex].cloneIndex,
                                                "dateTimePickerName" : this.context.displayComponents[this.props.dateTimePickerIndex].dateTimePickerName,
                                                "dateTimePickerInstructions": this.context.displayComponents[this.props.dateTimePickerIndex].dateTimePickerInstructions,
                                                "dateTimePickerRequired" : this.context.displayComponents[this.props.dateTimePickerIndex].dateTimePickerRequired,
                                                "dateTimePickerDisplayType" : this.context.displayComponents[this.props.dateTimePickerIndex].dateTimePickerDisplayType,
                                                "dateTimePickerDateMonthYearDisplayFormat" : this.context.displayComponents[this.props.dateTimePickerIndex].dateTimePickerDateMonthYearDisplayFormat,
                                                "dateTimePickerDateMonthYearReturnFormat" : this.context.displayComponents[this.props.dateTimePickerIndex].dateTimePickerDateMonthYearReturnFormat,
                                                "datePickerCheckedDateMonthYearDisplayFormat":this.context.displayComponents[this.props.dateTimePickerIndex].datePickerCheckedDateMonthYearDisplayFormat,
                                                "datePickerCheckedDateMonthYearReturnFormat" : this.context.displayComponents[this.props.dateTimePickerIndex].datePickerCheckedDateMonthYearReturnFormat,
                                                "datePickerCheckedFullMonthDayYearDisplayFormat" : this.context.displayComponents[this.props.dateTimePickerIndex].datePickerCheckedFullMonthDayYearDisplayFormat,
                                                "datePickerCheckedFullMonthDayYearReturnFormat" : this.context.displayComponents[this.props.dateTimePickerIndex].datePickerCheckedFullMonthDayYearReturnFormat,
                                                "datePickerCheckedMonthDateYearDisplayFormat" : this.context.displayComponents[this.props.dateTimePickerIndex].datePickerCheckedMonthDateYearDisplayFormat,
                                                "datePickerCheckedMonthDateYearReturnFormat" : this.context.displayComponents[this.props.dateTimePickerIndex].datePickerCheckedMonthDateYearReturnFormat,
                                                "datePickerCheckedYearMonthDateReturnFormat" : this.context.displayComponents[this.props.dateTimePickerIndex].datePickerCheckedYearMonthDateReturnFormat,
                                                "datePickerCheckedCustomDateMonthYearDisplayFormat" : this.context.displayComponents[this.props.dateTimePickerIndex].datePickerCheckedCustomDateMonthYearDisplayFormat,
                                                "datePickerCheckedCustomDateMonthYearReturnFormat" : this.context.displayComponents[this.props.dateTimePickerIndex].datePickerCheckedCustomDateMonthYearReturnFormat,
                                                "flagDatePicker" : this.context.displayComponents[this.props.dateTimePickerIndex].flagDatePicker,
                                                "flagTimePicker" : this.context.displayComponents[this.props.dateTimePickerIndex].flagTimePicker,
                                                "flagDateTimePicker" : this.context.displayComponents[this.props.dateTimePickerIndex].flagDateTimePicker,
                                                "dateTimeValueBoth" : this.context.displayComponents[this.props.dateTimePickerIndex].dateTimeValueBoth,
                                                "dateTimeValueDate" : this.context.displayComponents[this.props.dateTimePickerIndex].dateTimeValueDate,
                                                "dateTimeValueTime" : this.context.displayComponents[this.props.dateTimePickerIndex].dateTimeValueTime,
                                            }); 
                                            this.context.displayComponents[this.props.dateTimePickerIndex].cloneIndex++ ;
                                                this.context.setDisplayComponents(this.context.displayComponents); 
                                            }
                                }
                    ></i>
                    :
                        ""}
                    <i class="fa fa-arrows px-2" 
                        style={{cursor:"pointer"}}
                        aria-hidden="true"
                    ></i>
                </div>
                <br></br>
                {/* <input 
                    className="form-control" 
                    type="text" 
                    id="datetimepicker" 
                    name="datetimepicker" 
                    style={{display: (this.state.showDateTimePickerComponentFields) ? "none" : "block"}} 
                />
                
                {(this.state.showDateTimePickerComponentFields) ? */}
                {(this.state.showSmartView) ?
                <div className="container bg-light justify-content-md-center mt-2 pt-3">
                    <div className="text-center">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="datetimepickerlabel">Field Label</label>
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
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="datetimepickername">Field Name</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="datetimepickername" 
                                name="datetimepickername" 
                                placeholder="Field Name"
                                value={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerName"]}
                                onClick = {(event) => {
                                    if(this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerName"] === "" || this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerName"] === undefined) {
                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerName"] = this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerName"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="datetimepickerrequired">Mandatory</label>
                            <input 
                                className="form-control" 
                                type="checkbox" 
                                id="datetimepickerrequired" 
                                name="datetimepickerrequired" 
                                checked={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerRequired"] = event.target.checked; 
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                }
                                        } 
                            /><br></br>
                        </div>
                        <span>  
                            {(!this.state.showAdvancedView) ?
                                <span className="Advance_expand" onClick={(event)=>{ this.setState({showAdvancedView: true}); }}>&nbsp;<i className="fa fa-caret-down fa-lg my-1 pb-3"></i> &nbsp;&nbsp;&nbsp;Advanced</span>
                            : (this.state.showAdvancedView) ?
                            <span className="Advance_expand" onClick={(event)=>{ this.setState({showAdvancedView: false}); }}>&nbsp;<i className="fa fa-caret-up fa-lg my-1 pb-3"></i> &nbsp;&nbsp;&nbsp;Advanced</span>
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
                                <label for="datetimepickerinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                <textarea 
                                    className="form-control col-md-8" 
                                    id="datetimepickerinstructions" 
                                    name="datetimepickerinstructions" rows="4" cols="25"
                                    value={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerInstructions"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div> 
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Display Type</label><br></br>
                                
                                    <input 
                                        type="radio" 
                                        className="my-auto"
                                        id="datetypevalue" 
                                        value="dateidtypevalue"
                                        checked={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimeValueDate"]} 
                                        onClick={(event) => { 
                                                            if(event.target.checked){
                                                                this.context.displayComponents[this.props.dateTimePickerIndex]["flagDateTimePicker"] = false;
                                                                this.context.displayComponents[this.props.dateTimePickerIndex]["flagDatePicker"] = true;
                                                                this.context.displayComponents[this.props.dateTimePickerIndex]["flagTimePicker"] = false;

                                                                this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimeValueDate"] = event.target.checked;
                                                                this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimeValueTime"] = false;
                                                                this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimeValueBoth"] = false; 
                                                                
                                                                this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDisplayType"] = [ 
                                                                    {"date": this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimeValueDate"]}, 
                                                                    {"time": this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimeValueTime"]},
                                                                    {"both": this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimeValueBoth"]} 
                                                                ]; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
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
                                    checked={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimeValueTime"]}
                                    onClick={(event) => { 
                                                        if(event.target.checked) { 
                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["flagDateTimePicker"] = false;
                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["flagDatePicker"] = false;
                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["flagTimePicker"] = true;

                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimeValueTime"] = event.target.checked;
                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimeValueDate"] = false;
                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimeValueBoth"] = false;  

                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDisplayType"] = [ 
                                                                {"date": this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimeValueDate"]}, 
                                                                {"time": this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimeValueTime"]},
                                                                {"both": this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimeValueBoth"]} 
                                                            ]; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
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
                                    checked={(this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimeValueBoth"] == undefined) ? true : this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimeValueBoth"] } 
                                    onClick={(event) => { 
                                                        if(event.target.checked){
                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["flagDateTimePicker"] = true;
                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["flagDatePicker"] = false;
                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["flagTimePicker"] = false;

                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimeValueBoth"] = event.target.checked;
                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimeValueDate"] = false;
                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimeValueTime"] = false;  

                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDisplayType"] = [ 
                                                                {"date": this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimeValueDate"]}, 
                                                                {"time": this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimeValueTime"]},
                                                                {"both": this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimeValueBoth"]} 
                                                            ]; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                        }
                                                    }
                                            } 
                                />
                                <label className="my-auto ml-2" for="datetimetypevalue">Date Time</label>
                            </div>


                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Display Format</label>
                                <div className="col-md-8 nopadding"> 
                                {(this.context.displayComponents[this.props.dateTimePickerIndex]["flagDateTimePicker"]) ?
                                    <>
                                        <div className="d-flex">
                                            <input 
                                                type="radio" 
                                                className="mx-auto my-auto"
                                                id="datetimepickerdmydisplayformat" 
                                                value="datetimepickerdmydisplayformat"
                                                checked={(this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedDateMonthYearDisplayFormat"]) || (this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] === "d/m/y g:i a")}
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
                                                checked={(this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedMonthDateYearDisplayFormat"]) || (this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] === "m/d/y g:i a")}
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
                                                checked={(this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearDisplayFormat"]) || (this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] === "F j, Y g:i a")}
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
                                                checked={(this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedYearMonthDateDisplayFormat"]) || (this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] === "Y-m-d H:i s")}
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
                                                                }
                                                        }
                                            />
                                            <label className="mx-auto my-auto" for="datetimepickerymddisplayformat">2020-03-21 13:51:48</label>
                                            <input type="text" size="12" id="yearmonthdaydatetimepickerdisplayformat" value="Y-m-d H:i s" disabled={true} />
                                        </div>
                                        {/* <div className="d-flex mt-1">
                                            <input 
                                                type="radio" 
                                                className="mt-1 ml-5"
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
                                            <label className="mr-1 ml-2" for="datetimepickercustomdisplayformat">custom</label>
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
                                        </div> */}
                                    </>

                                    :
                                    (this.context.displayComponents[this.props.dateTimePickerIndex]["flagDatePicker"]) ?
                                    
                                        <>
                                            <div className="d-flex">
                                                <input 
                                                    type="radio" 
                                                    className="my-auto"
                                                    id="datepickerdmydisplayformat" 
                                                    value="datepickerdmydisplayformat"
                                                    //checked={this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedDateMonthYearDisplayFormat"]} 
                                                    checked={(this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedDateMonthYearDisplayFormat"]) || (this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] === "d/m/y")}
                                                    onClick={(event)=>{ 
                                                                        if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] = "d/m/y"; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedDateMonthYearDisplayFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedYearMonthDateDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedMonthDateYearDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedFullMonthDayYearDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedCustomDateMonthYearDisplayFormat"] = false; 
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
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
                                                    checked={(this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedMonthDateYearDisplayFormat"]) || (this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] === "m/d/y")}
                                                    onClick={(event)=>{
                                                                        if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] = "m/d/y"; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedMonthDateYearDisplayFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedYearMonthDateDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedFullMonthDayYearDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedDateMonthYearDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedCustomDateMonthYearDisplayFormat"] = false; 
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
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
                                                    checked={(this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedFullMonthDayYearDisplayFormat"]) || (this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] === "F j, Y")}
                                                    onClick={(event)=>{
                                                                        if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] = "F j, Y"; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedFullMonthDayYearDisplayFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedYearMonthDateDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedDateMonthYearDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedMonthDateYearDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedCustomDateMonthYearDisplayFormat"] = false; 
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
                                                                    }
                                                            }
                                                />
                                                <label className="ml-2 mr-2 my-auto" for="other">March 21, 2020</label>
                                                <input type="text" size="12" id="fullmonthdayyeardisplayformat" value="F j, Y" disabled={true}/>
                                            </div>
                                            <div className="d-flex mt-1">
                                                <input 
                                                    type="radio" 
                                                    className="my-auto"
                                                    id="datepickerymddisplayformat" 
                                                    value="datepickerymddisplayformat"
                                                    checked={(this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedYearMonthDateDisplayFormat"]) || (this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] === "Ymd")} 
                                                    onClick={(event)=>{ 
                                                                        if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] = "Ymd"; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedYearMonthDateDisplayFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedDateMonthYearDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedMonthDateYearDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedFullMonthDayYearDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedCustomDateMonthYearDisplayFormat"] = false; 
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
                                                                    }
                                                            }
                                                />
                                                <label className="ml-2 mr-2 my-auto" for="datepickerymddisplayformat">2020/03/21</label>
                                                <input type="text" size="15" id="yearmonthdatedisplayformat" value="Ymd" disabled={true} />
                                            </div>
                                            {/* <div className="d-flex mt-1">
                                                <input 
                                                    type="radio" 
                                                    className="mt-1 ml-5"
                                                    id="datepickercustomdisplayformat" 
                                                    value="datepickercustomdisplayformat"
                                                    checked={this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedCustomDateMonthYearDisplayFormat"]} 
                                                    onClick={(event)=>{ 
                                                                        if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedCustomDateMonthYearDisplayFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedDateMonthYearDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedMonthDateYearDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedFullMonthDayYearDisplayFormat"] = false; 
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                    }
                                                            }
                                                />
                                                <label className="mr-1 ml-2" for="datepickercustomdisplayformat">Custom</label>
                                                <input 
                                                    type="text" 
                                                    size="15"
                                                    id="datemonthyearcustomdisplayformat" 
                                                    placeholder={this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerDateMonthYearDisplayFormat"]} 
                                                    value={(this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedCustomDateMonthYearDisplayFormat"]) ? this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerDateMonthYearDisplayFormat"] : ""} 
                                                    onChange={(event) => { 
                                                                            if(this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedCustomDateMonthYearDisplayFormat"]) { 
                                                                                this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerDateMonthYearDisplayFormat"] = event.target.value; 
                                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                            } 
                                                                            console.log("Display Components", this.context.displayComponents);
                                                                        }
                                                            } 
                                                    />
                                            </div> */}
                                        </>
                                    : 
                                    
                                    (this.context.displayComponents[this.props.dateTimePickerIndex]["flagTimePicker"]) ?
                                        <>
                                            <div className="d-flex">
                                                <input 
                                                    type="radio" 
                                                    className="my-auto"
                                                    id="timepickergiadisplayformat" 
                                                    value="timepickergiadisplayformat"
                                                   // checked={this.context.displayComponents[this.props.dateTimePickerIndex]["timePickerCheckedgiaDisplayFormat"]} 
                                                    checked={(this.context.displayComponents[this.props.dateTimePickerIndex]["timePickerCheckedgiaDisplayFormat"]) || (this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] === "g:i a")}
                                                    onClick={(event)=>{ 
                                                                        if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] = "g:i a"; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["timePickerCheckedgiaDisplayFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["timePickerCheckedhisDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["timePickerCheckedCustomHourMinuteDisplayFormat"] = false;
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
                                                                    }
                                                            }
                                                />
                                                <label className="ml-2 mr-2 my-auto" for="timepickergiadisplayformat">4:27 pm</label>
                                                <input type="text" size="12" id="hourminutetimepickerdisplayformat" value="g:i a" disabled={true} />
                                            </div>
                                            <div className="d-flex mt-1">
                                                <input 
                                                    type="radio" 
                                                    className="my-auto"
                                                    id="timepickerhisdisplayformat" 
                                                    value="timepickerhisdisplayformat"
                                                    //checked={this.context.displayComponents[this.props.dateTimePickerIndex]["timePickerCheckedhisDisplayFormat"]} 
                                                    checked={(this.context.displayComponents[this.props.dateTimePickerIndex]["timePickerCheckedhisDisplayFormat"]) || (this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] === "H:i:s")}
                                                    onClick={(event)=>{ 
                                                                        if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] = "H:i:s"; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["timePickerCheckedhisDisplayFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["timePickerCheckedgiaDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["timePickerCheckedCustomHourMinuteDisplayFormat"] = false;
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
                                                                    }
                                                            }
                                                />
                                                <label className="ml-2 mr-2 my-auto" for="timepickerhisdisplayformat">16:27:21</label>
                                                <input type="text" size="12" id="hourminutesecondtimepickerdisplayformat" value="H:i:s" disabled={true} />
                                            </div>
                                            {/* <div className="d-flex mt-1">
                                                <input 
                                                    type="radio" 
                                                    className="mt-1 ml-5"
                                                    id="timepickercustomdisplayformat" 
                                                    value="timepickercustomdisplayformat"
                                                    checked={this.context.displayComponents[this.props.dateTimePickerIndex]["timePickerCheckedCustomHourMinuteDisplayFormat"]} 
                                                    onClick={(event)=>{ 
                                                                        if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["timePickerCheckedCustomHourMinuteDisplayFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["timePickerCheckedhisDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["timePickerCheckedgiaDisplayFormat"] = false;
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                    }
                                                            }
                                                />
                                                <label className="ml-1 mr-2" for="timepickercustomdisplayformat">Custom</label>
                                                <input 
                                                    type="text" 
                                                    size="15"
                                                    id="hourminutecustomdisplayformat" 
                                                    placeholder={this.context.displayComponents[this.props.dateTimePickerIndex]["timePickerHourMinuteDisplayFormat"]} 
                                                    value={(this.context.displayComponents[this.props.dateTimePickerIndex]["timePickerCheckedCustomHourMinuteDisplayFormat"]) ? this.context.displayComponents[this.props.dateTimePickerIndex]["timePickerHourMinuteDisplayFormat"] : ""} 
                                                    onChange={(event) => { 
                                                                        if(this.context.displayComponents[this.props.dateTimePickerIndex]["timePickerCheckedCustomHourMinuteDisplayFormat"]) { 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["timePickerHourMinuteDisplayFormat"] = event.target.value; 
                                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                                        } 
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                    }
                                                        } 
                                                />
                                            </div> */}
                                        </>    
                                    :"" 
                                    }
                                </div>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Return Format</label>
                                <div className="col-md-8 nopadding">
                                    {(this.context.displayComponents[this.props.dateTimePickerIndex]["flagDateTimePicker"])  ?
                                        <>

                                            <div className="d-flex">
                                                <input 
                                                    type="radio" 
                                                    className="mx-auto my-auto"
                                                    id="datetimepickerdmyreturnformat" 
                                                    value="datetimepickerdmyreturnformat"
                                                    //checked={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedDateMonthYearReturnFormat"]} 
                                                    checked={(this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedDateMonthYearReturnFormat"]) || (this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] === "d/m/y g:i a")}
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
                                                                    }
                                                            }
                                                />
                                                <label className="mx-auto my-auto" for="datetimepickerdmyreturnformat">21/03/2020 1:51 pm</label>
                                                <input type="text" size="12" id="datemonthyeardatetimepickereturnformat" value="d/m/y g:i a" disabled={true} />
                                            </div>
                                            <div className="d-flex mt-1">
                                                <input 
                                                    type="radio" 
                                                    className="mx-auto my-auto"
                                                    id="datetimepickermdyreturnformat" 
                                                    value="datetimepickermdyreturnformat"
                                                    //checked={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedMonthDateYearReturnFormat"]} 
                                                    checked={(this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedMonthDateYearReturnFormat"]) || (this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] === "m/d/y g:i a")}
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
                                                                    }
                                                            }
                                                />
                                                <label className="mx-auto my-auto" for="datetimepickermdyreturnformat">03/21/2020 1:51pm</label>
                                                <input type="text" size="12" id="monthdateyeardatetimepickerreturnformat" value="m/d/y g:i a" disabled={true} />
                                            </div>
                                            <div className="d-flex mt-1">
                                                <input 
                                                    type="radio" 
                                                    className="mx-auto my-auto" 
                                                    id="datetimepickerfjyreturnformat" 
                                                    value="datetimepickerfjyreturnformat"
                                                    //checked={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearReturnFormat"]} 
                                                    checked={(this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearReturnFormat"]) || (this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] === "F j, Y g:i a")}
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
                                                                    }
                                                            }
                                                />
                                                <label className="mx-auto my-auto" for="datetimepickerfjyreturnformat">March 21, 2020 1:51pm</label>
                                                <input type="text" size="9" id="fullmonthdayyeardatetimepickerreturnformat" value="F j, Y g:i a" disabled={true} />
                                            </div>
                                            <div className="d-flex mt-1">
                                                <input 
                                                    type="radio" 
                                                    className="mx-auto my-auto"
                                                    id="datetimepickerymdreturnformat" 
                                                    value="datetimepickerymdreturnformat"
                                                    //checked={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedYearMonthDateReturnFormat"]} 
                                                    checked={(this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedYearMonthDateReturnFormat"]) || (this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] === "Y-m-d H:i s")}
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
                                                                    }
                                                            }
                                                />
                                                <label className="mx-auto my-auto" for="datetimepickerymdreturnformat">2020-03-21 13:51:48</label>
                                                <input type="text" size="12" id="yearmonthdaydatetimepickerreturnformat" value="Y-m-d H:i s" disabled={true} />
                                            </div>
                                            {/* <div className="d-flex mt-1">
                                                <input 
                                                    type="radio" 
                                                    className="mt-1 ml-5"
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
                                                <label className="ml-1 mr-2" for="datetimepickercustomreturnformat">custom</label>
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
                                            </div> */}
                                        </>
                                    :
                                    (this.context.displayComponents[this.props.dateTimePickerIndex]["flagDatePicker"])  ?
                                        <>
                                            <div className="d-flex">
                                                <input 
                                                    type="radio" 
                                                    className="my-auto"
                                                    id="datepickerdmyreturnformat" 
                                                    value="datepickerdmyreturnformat"
                                                   // checked={this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedDateMonthYearReturnFormat"]} 
                                                   checked={(this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedDateMonthYearReturnFormat"]) || (this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] === "d/m/y")} 
                                                   onClick={(event)=>{ 
                                                                        if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] = "d/m/y";  
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedDateMonthYearReturnFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedMonthDateYearReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedFullMonthDayYearReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedYearMonthDateReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedCustomDateMonthYearReturnFormat"] = false; 
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
                                                                }   
                                                            }
                                                />
                                                <label className="ml-2 mr-2 my-auto" for="datepickerdmyreturnformat">21/03/2020</label>
                                                <input type="text" size="15" id="datemonthyearreturnformat" value="d/m/y" disabled={true} />
                                            </div>
                                            <div className="d-flex mt-1">
                                                <input 
                                                    type="radio" 
                                                    className="my-auto"
                                                    id="datepickermdyreturnformat" 
                                                    value="datepickermdyreturnformat"
                                                    //checked={this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedMonthDateYearReturnFormat"]} 
                                                    checked={(this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedMonthDateYearReturnFormat"]) || (this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] === "m/d/y")} 
                                                    onClick={(event)=>{ 
                                                                        if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] = "m/d/y";  
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedMonthDateYearReturnFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedFullMonthDayYearReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedYearMonthDateReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedDateMonthYearReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedCustomDateMonthYearReturnFormat"] = false; 
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
                                                                    }
                                                            }
                                                />
                                                <label className="mr-2 ml-2 my-auto" for="datepickermdyreturnformat">03/21/2020</label>
                                                <input type="text" size="15" id="monthdateyearreturnformat" value="m/d/y" disabled={true} />
                                            </div>
                                            <div className="d-flex mt-1">
                                                <input 
                                                    type="radio" 
                                                    className="my-auto"
                                                    id="datepickerfjyreturnformat" 
                                                    value="datepickerfjyreturnformat"
                                                    //checked={this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedFullMonthDayYearReturnFormat"]} 
                                                    checked={(this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedFullMonthDayYearReturnFormat"]) || (this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] === "F j, Y")} 
                                                    onClick={(event)=>{ 
                                                                        if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] = "F j, Y"; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedFullMonthDayYearReturnFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedYearMonthDateReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedDateMonthYearReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedMonthDateYearReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedCustomDateMonthYearReturnFormat"] = false; 
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
                                                                    }
                                                            }
                                                />
                                                <label className="ml-2 mr-2 my-auto" for="datepickerfjyreturnformat">March 21, 2020</label>
                                                <input type="text" size="12" id="fullmonthdayyearreturnformat" value="F j, Y" disabled={true} />
                                            </div>
                                            <div className="d-flex mt-1">
                                                <input 
                                                    type="radio" 
                                                    className="my-auto"
                                                    id="datepickerymdreturnformat" 
                                                    value="datepickerymdreturnformat"
                                                    //checked={this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedYearMonthDateReturnFormat"]} 
                                                    checked={(this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedYearMonthDateReturnFormat"]) || (this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] === "Ymd")} 
                                                    onClick={(event)=>{ 
                                                                        if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] = "Ymd"; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedYearMonthDateReturnFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedDateMonthYearReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedMonthDateYearReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedFullMonthDayYearReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedCustomDateMonthYearReturnFormat"] = false; 
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
                                                                    }
                                                            }
                                                />
                                                <label className="ml-2 mr-2 my-auto" for="datepickerymdreturnformat">2020/03/21</label>
                                                <input type="text" size="15" id="yearmonthdatereturnformat" value="Ymd" disabled={true} />
                                            </div>
                                            {/* <div className="d-flex mt-1">
                                                <input 
                                                    type="radio" 
                                                    className="mt-1 ml-5"
                                                    id="datepickercustomreturnformat" 
                                                    value="datepickercustomreturnformat"
                                                    checked={this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedCustomDateMonthYearReturnFormat"]} 
                                                    onClick={(event)=>{ 
                                                                        if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedCustomDateMonthYearReturnFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedDateMonthYearReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedMonthDateYearReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedFullMonthDayYearReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedYearMonthDateReturnFormat"] = false; 
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                    }
                                                            }
                                                />
                                                <label className="mr-1 ml-2" for="datepickercustomreturnformat">Custom</label>
                                                <input 
                                                    type="text" 
                                                    size="15"
                                                    id="datemonthyearcustomreturnformat" 
                                                    placeholder={ this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerDateMonthYearReturnFormat"] } 
                                                    value={ (this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedCustomDateMonthYearReturnFormat"]) ? this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerDateMonthYearReturnFormat"] : ""} 
                                                    onChange={ (event) => { 
                                                                            if(this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerCheckedCustomDateMonthYearReturnFormat"]) { 
                                                                                this.context.displayComponents[this.props.dateTimePickerIndex]["datePickerDateMonthYearReturnFormat"] = event.target.value; 
                                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                            } 
                                                                            console.log("Display Components", this.context.displayComponents);
                                                                        }
                                                            }
                                                />
                                            </div> */}
                                        </>

                                    :

                                    (this.context.displayComponents[this.props.dateTimePickerIndex]["flagTimePicker"])  ?
                                        <>
                                            <div className="d-flex">
                                                <input 
                                                    type="radio" 
                                                    className="my-auto"
                                                    id="timepickergiareturnformat" 
                                                    value="timepickergiareturnformat"
                                                    //checked={this.context.displayComponents[this.props.dateTimePickerIndex]["timePickerCheckedgiaReturnFormat"]} 
                                                    checked={(this.context.displayComponents[this.props.dateTimePickerIndex]["timePickerCheckedgiaReturnFormat"]) || (this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] === "g:i a")} 
                                                    onClick={(event)=>{ 
                                                                        if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] = "g:i a"; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["timePickerCheckedgiaReturnFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["timePickerCheckedhisReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["timePickerCheckedCustomHourMinuteReturnFormat"] = false;
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
                                                                    }
                                                            }
                                                />
                                                <label className="ml-2 mr-2 my-auto" for="timepickergiareturnformat">4:27 pm</label>
                                                <input type="text" size="12" id="hourminutetimepickerdisplayformat" value="g:i a" disabled={true} />
                                            </div>
                                            <div className="d-flex mt-1">
                                                <input 
                                                    type="radio" 
                                                    className="my-auto"
                                                    id="timepickerhisreturnformat" 
                                                    value="timepickerhisreturnformat"
                                                    //checked={this.context.displayComponents[this.props.dateTimePickerIndex]["timePickerCheckedhisReturnFormat"]} 
                                                    checked={(this.context.displayComponents[this.props.dateTimePickerIndex]["timePickerCheckedhisReturnFormat"]) || (this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] === "H:i:s")} 
                                                    onClick={(event)=>{ 
                                                                        if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] = "H:i:s"; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["timePickerCheckedhisReturnFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["timePickerCheckedgiaReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["timePickerCheckedCustomHourMinuteReturnFormat"] = false;
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
                                                                    }
                                                            }
                                                />
                                                <label className="ml-2 mr-2 my-auto" for="timepickerhisreturnformat">16:27:21</label>
                                                <input type="text" size="12" id="hourminutesecondtimepickerreturnformat" value="H:i:s" disabled={true} />
                                            </div>
                                            {/* <div className="d-flex mt-1">
                                                <input 
                                                    type="radio" 
                                                    className="mt-1 ml-5"
                                                    id="timepickercustomreturnformat" 
                                                    value="timepickercustomreturnformat"
                                                    checked={this.context.displayComponents[this.props.dateTimePickerIndex]["timePickerCheckedCustomHourMinuteReturnFormat"]} 
                                                    onClick={(event)=>{ 
                                                                        if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["timePickerCheckedCustomHourMinuteReturnFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["timePickerCheckedhisReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["timePickerCheckedgiaReturnFormat"] = false;
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                    }
                                                            }
                                                />
                                                <label className="ml-1 mr-2" for="timepickercustomreturnformat">Custom</label>
                                                <input 
                                                    type="text" 
                                                    id="hourminutecustomreturnformat" 
                                                    size="15"
                                                    placeholder={this.context.displayComponents[this.props.dateTimePickerIndex]["timePickerHourMinuteReturnFormat"]} 
                                                    value={(this.context.displayComponents[this.props.dateTimePickerIndex]["timePickerCheckedCustomHourMinuteReturnFormat"]) ? this.context.displayComponents[this.props.dateTimePickerIndex]["timePickerHourMinuteReturnFormat"] : ""} 
                                                    onChange={(event) => { 
                                                                        if(this.context.displayComponents[this.props.dateTimePickerIndex]["timePickerCheckedCustomHourMinuteReturnFormat"]) { 
                                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["timePickerHourMinuteReturnFormat"] = event.target.value; 
                                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                                        } 
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                    }
                                                        } 
                                                />
                                            </div> */}
                                        </>
                                    :
                                    ""
                                    }
                                </div>
                            </div>
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Week Starts On</label>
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
                                <label className="col-md-4 text-left ml-3 my-auto" for="datetimepickerconditional">Conditional Logic</label><br></br>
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
                                <label className="col-md-4 text-left ml-3 my-auto">Wrapper Attributes</label><br></br>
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
                            {/* <button 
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
                            </button> */}
                        </div>
                    </div>
                </div>
                : "" }  
            </div>
            : 
            (this.context.displayComponents[this.props.groupFieldIndex] !== undefined && this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"] !== undefined && this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].length > 0) ?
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
                    <label className="nopadding" for="datetimepicker"><i className="fa fa-clock-o float-left ml-3 mr-3" aria-hidden="true"></i>Date Time Picker: {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerLabel"] !== undefined) ? this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerLabel"] : ""}</label><br></br>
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
                                            this.deleteSubGroupCustomFields(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex].field_index, this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex].dateTimePickerName, this.props.groupFieldIndex);
                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupDateTimePickerIndex, 1); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                }
                    ></i>
                    {(this.props.pageType === "Home") ?
                    <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                            var setlabelname = false;
                            var alterlabel;
                            var labeltext = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex].dateTimePickerLabel;
                            if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex].dateTimePickertLabel !== undefined){
                                if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex].dateTimePickerLabel.indexOf('copy') != -1){
                                    setlabelname = true;
                                    alterlabel = labeltext.replace(labeltext.slice(labeltext.indexOf('copy'),labeltext.length),'');
                                }
                                else{
                                    setlabelname = false;
                                }
                            }
                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupDateTimePickerIndex + 1, 0, {"field_name": "datetimepicker",
                                            "field_index" : `datetimepicker${this.props.dateTimePickerIndex+1}-${this.makeid(5)}`,
                                            "cloneIndex" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex].cloneIndex + 1 ,
                                            "flagclone" : true,
                                            "dateTimePickerLabel" : setlabelname ? 
                                                alterlabel + 'copy' + this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex].cloneIndex
                                            : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex].dateTimePickerLabel+'copy'+ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex].cloneIndex,
                                            "dateTimePickerName" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex].dateTimePickerName,
                                            "dateTimePickerInstructions": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex].dateTimePickerInstructions,
                                            "dateTimePickerDisplayType" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex].dateTimePickerDisplayType,

                                            "dateTimePickerDateMonthYearDisplayFormat" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex].dateTimePickerDateMonthYearDisplayFormat,                                    
                                            "datePickerCheckedCustomDateMonthYearDisplayFormat":this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex].datePickerCheckedCustomDateMonthYearDisplayFormat,                                    
                                            "datePickerCheckedDateMonthYearDisplayFormat":this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex].datePickerCheckedDateMonthYearDisplayFormat,
                                            "datePickerCheckedFullMonthDayYearDisplayFormat" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex].datePickerCheckedFullMonthDayYearDisplayFormat,
                                            "datePickerCheckedMonthDateYearDisplayFormat" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex].datePickerCheckedMonthDateYearDisplayFormat,

                                            "datePickerCheckedMonthDateYearReturnFormat" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex].datePickerCheckedMonthDateYearReturnFormat,
                                            "datePickerCheckedYearMonthDateReturnFormat" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex].datePickerCheckedYearMonthDateReturnFormat,
                                            "datePickerCheckedFullMonthDayYearReturnFormat" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex].datePickerCheckedFullMonthDayYearReturnFormat,
                                            "datePickerCheckedDateMonthYearReturnFormat" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex].datePickerCheckedDateMonthYearReturnFormat,
                                            "dateTimePickerDateMonthYearReturnFormat" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex].dateTimePickerDateMonthYearReturnFormat,
                                            "dateTimeValueBoth" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex].dateTimeValueBoth,
                                            "dateTimeValueDate" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex].dateTimeValueDate,
                                            "dateTimeValueTime" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex].dateTimeValueTime,

                                            "flagDatePicker" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex].flagDatePicker,
                                            "flagTimePicker" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex].flagTimePicker,
                                            "flagDateTimePicker" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex].flagDateTimePicker,
                                            }); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex].cloneIndex++ ;
                                        }
                                }
                    ></i>
                    :
                    ""}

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
                            <label className="col-md-4 text-left ml-3 my-auto" for="datetimepickerlabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="datetimepickerlabel" 
                                placeholder="Field Label"
                                name="datetimepickerlabel" 
                                value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerLabel"]}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerLabel"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="datetimepickername">Field Name</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="datetimepickername" 
                                name="datetimepickername" 
                                placeholder="Field Name"
                                value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerName"]}
                                onClick = {(event) => {
                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerName"] === "" || this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerName"] === undefined) {
                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerName"] = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerName"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="datetimepickerrequired">Mandatory</label>
                            <input 
                                className="form-control" 
                                type="checkbox" 
                                id="datetimepickerrequired" 
                                name="datetimepickerrequired" 
                                value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerRequired"] = event.target.checked; 
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                }
                                        } 
                            /><br></br>
                        </div>
                        <span>  
                            {(!this.state.showAdvancedView) ?
                                <span className="Advance_expand" onClick={(event)=>{ this.setState({showAdvancedView: true}); }}>&nbsp;<i className="fa fa-caret-down fa-lg my-1 pb-3"></i> &nbsp;&nbsp;&nbsp;Advanced</span>
                            : (this.state.showAdvancedView) ?
                            <span className="Advance_expand" onClick={(event)=>{ this.setState({showAdvancedView: false}); }}>&nbsp;<i className="fa fa-caret-up fa-lg my-1 pb-3"></i> &nbsp;&nbsp;&nbsp;Advanced</span>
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
                                <label for="datetimepickerinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                <textarea 
                                    className="form-control col-md-8" 
                                    id="datetimepickerinstructions" 
                                    name="datetimepickerinstructions" rows="4" cols="25"
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerInstructions"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div> 
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Display Type</label><br></br>
                                
                                    <input 
                                        type="radio" 
                                        className="my-auto"
                                        id="datetypevalue" 
                                        value="dateidtypevalue"
                                        checked={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimeValueDate"]} 
                                        onClick={(event) => { 
                                                            if(event.target.checked){
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["flagDateTimePicker"] = false;
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["flagDatePicker"] = true;
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["flagTimePicker"] = false;

                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimeValueDate"] = event.target.checked;
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimeValueTime"] = false;
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimeValueBoth"] = false; 
                                                                
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerDisplayType"] = [ 
                                                                    {"date": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimeValueDate"]}, 
                                                                    {"time": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimeValueTime"]},
                                                                    {"both": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimeValueBoth"]} 
                                                                ]; 
                                                            }
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                        }
                                                }
                                    />
                                <label className="my-auto ml-2 mr-2" for="datetypevalue">Date</label>
                                
                                <input 
                                    type="radio" 
                                    className="my-auto"
                                    id="timetypevalue" 
                                    value="timeidtypevalue" 
                                    checked={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimeValueTime"]}
                                    onClick={(event) => { 
                                                        if(event.target.checked) { 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["flagDateTimePicker"] = false;
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["flagDatePicker"] = false;
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["flagTimePicker"] = true;

                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimeValueTime"] = event.target.checked;
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimeValueDate"] = false;
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimeValueBoth"] = false;  

                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerDisplayType"] = [ 
                                                                {"date": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimeValueDate"]}, 
                                                                {"time": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimeValueTime"]},
                                                                {"both": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimeValueBoth"]} 
                                                            ]; 
                                                        }
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                    }
                                            } 
                                />
                                <label className="my-auto ml-2 mr-2" for="timetypevalue">Time</label>
                            
                                <input 
                                    type="radio" 
                                    className="my-auto"
                                    id="datetimetypevalue" 
                                    value="datetimeidtypevalue"
                                    checked={(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimeValueBoth"] == undefined) ? true : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimeValueBoth"] } 
                                    onClick={(event) => { 
                                                        if(event.target.checked){
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["flagDateTimePicker"] = true;
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["flagDatePicker"] = false;
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["flagTimePicker"] = false;

                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimeValueBoth"] = event.target.checked;
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimeValueDate"] = false;
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimeValueTime"] = false;  

                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerDisplayType"] = [ 
                                                                {"date": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimeValueDate"]}, 
                                                                {"time": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimeValueTime"]},
                                                                {"both": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimeValueBoth"]} 
                                                            ]; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                        }
                                                    }
                                            } 
                                />
                                <label className="my-auto ml-2" for="datetimetypevalue">Date Time</label>
                            </div>


                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Display Format</label>
                                <div className="col-md-8 nopadding"> 
                                {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["flagDateTimePicker"])  ?
                                    <>
                                        <div className="d-flex">
                                            <input 
                                                type="radio" 
                                                className="mx-auto my-auto"
                                                id="datetimepickerdmydisplayformat" 
                                                value="datetimepickerdmydisplayformat"
                                                checked={(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedDateMonthYearDisplayFormat"]) || (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] === "d/m/y g:i a")}
                                                onClick={(event)=>{ 
                                                                    if(event.target.checked) {
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] = "d/m/y g:i a"; 
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedDateMonthYearDisplayFormat"] = event.target.checked; 
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedMonthDateYearDisplayFormat"] = false; 
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearDisplayFormat"] = false; 
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedYearMonthDateDisplayFormat"] = false; 
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearDisplayFormat"] = false;
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                    }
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
                                                checked={(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedMonthDateYearDisplayFormat"]) || (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] === "m/d/y g:i a")}
                                                onClick={(event)=>{ 
                                                                    if(event.target.checked) {  
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] = "m/d/y g:i a"; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedMonthDateYearDisplayFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedDateMonthYearDisplayFormat"] = false;
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedYearMonthDateDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearDisplayFormat"] = false;
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                    }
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
                                                checked={(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearDisplayFormat"]) || (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] === "F j, Y g:i a")}
                                                onClick={(event)=>{ 
                                                                    if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] = "F j, Y g:i a"; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearDisplayFormat"] = event.target.checked;
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedDateMonthYearDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedMonthDateYearDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedYearMonthDateDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearDisplayFormat"] = false;
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                    }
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
                                                checked={(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedYearMonthDateDisplayFormat"]) || (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] === "Y-m-d H:i s")}
                                                onClick={(event)=>{ 
                                                                    if(event.target.checked) { 
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] = "Y-m-d H:i s";  
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedYearMonthDateDisplayFormat"] = event.target.checked; 
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedDateMonthYearDisplayFormat"] = false; 
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedMonthDateYearDisplayFormat"] = false; 
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearDisplayFormat"] = false;
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearDisplayFormat"] = false;
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                    }
                                                                }
                                                        }
                                            />
                                            <label className="mx-auto my-auto" for="datetimepickerymddisplayformat">2020-03-21 13:51:48</label>
                                            <input type="text" size="12" id="yearmonthdaydatetimepickerdisplayformat" value="Y-m-d H:i s" disabled={true} />
                                        </div>
                                        </>

                                    :
                                    (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["flagDatePicker"]) ?
                                        <>
                                            <div className="d-flex">
                                                <input 
                                                    type="radio" 
                                                    className="my-auto"
                                                    id="datepickerdmydisplayformat" 
                                                    value="datepickerdmydisplayformat"
                                                    checked={(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedDateMonthYearDisplayFormat"]) || (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] === "d/m/y")}
                                                    onClick={(event)=>{ 
                                                                        if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] = "d/m/y"; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedDateMonthYearDisplayFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedYearMonthDateDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedMonthDateYearDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedFullMonthDayYearDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedCustomDateMonthYearDisplayFormat"] = false; 
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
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
                                                    checked={(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedMonthDateYearDisplayFormat"]) || (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] === "m/d/y")}
                                                    onClick={(event)=>{
                                                                        if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] = "m/d/y"; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedMonthDateYearDisplayFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedYearMonthDateDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedFullMonthDayYearDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedDateMonthYearDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedCustomDateMonthYearDisplayFormat"] = false; 
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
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
                                                    checked={(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedFullMonthDayYearDisplayFormat"]) || (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] === "F j, Y")}
                                                    onClick={(event)=>{
                                                                        if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] = "F j, Y"; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedFullMonthDayYearDisplayFormat"] = event.target.checked;
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedYearMonthDateDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedDateMonthYearDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedMonthDateYearDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedCustomDateMonthYearDisplayFormat"] = false; 
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
                                                                    }
                                                            }
                                                />
                                                <label className="ml-2 mr-2 my-auto" for="other">March 21, 2020</label>
                                                <input type="text" size="12" id="fullmonthdayyeardisplayformat" value="F j, Y" disabled={true}/>
                                            </div>
                                            <div className="d-flex mt-1">
                                                <input 
                                                    type="radio" 
                                                    className="my-auto"
                                                    id="datepickerymddisplayformat" 
                                                    value="datepickerymddisplayformat"
                                                    checked={(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedYearMonthDateDisplayFormat"]) || (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] === "Ymd")} 
                                                    onClick={(event)=>{ 
                                                                        if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] = "Ymd"; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedYearMonthDateDisplayFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedDateMonthYearDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedMonthDateYearDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedFullMonthDayYearDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedCustomDateMonthYearDisplayFormat"] = false; 
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
                                                                    }
                                                            }
                                                />
                                                <label className="ml-2 mr-2 my-auto" for="datepickerymddisplayformat">2020/03/21</label>
                                                <input type="text" size="15" id="yearmonthdatedisplayformat" value="Ymd" disabled={true} />
                                            </div>
                                            </>
                                            :
                                            (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["flagTimePicker"]) ?
                                            <>
                                                <div className="d-flex">
                                                    <input 
                                                        type="radio" 
                                                        className="my-auto"
                                                        id="timepickergiadisplayformat" 
                                                        value="timepickergiadisplayformat"
                                                        checked={(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["timePickerCheckedgiaDisplayFormat"])
                                                         || (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] === "g:i a")}
                                                        onClick={(event)=>{ 
                                                                            if(event.target.checked) {
                                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] = "g:i a"; 
                                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["timePickerCheckedgiaDisplayFormat"] = event.target.checked; 
                                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["timePickerCheckedhisDisplayFormat"] = false; 
                                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["timePickerCheckedCustomHourMinuteDisplayFormat"] = false;
                                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                            }
                                                                        }
                                                                }
                                                    />
                                                    <label className="ml-2 mr-2 my-auto" for="timepickergiadisplayformat">4:27 pm</label>
                                                    <input type="text" size="12" id="hourminutetimepickerdisplayformat" value="g:i a" disabled={true} />
                                                </div>
                                                <div className="d-flex mt-1">
                                                    <input 
                                                        type="radio" 
                                                        className="my-auto"
                                                        id="timepickerhisdisplayformat" 
                                                        value="timepickerhisdisplayformat"
                                                        checked={(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["timePickerCheckedhisDisplayFormat"]) || 
                                                        (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] === "H:i:s")}
                                                        onClick={(event)=>{ 
                                                                            if(event.target.checked) {
                                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] = "H:i:s"; 
                                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["timePickerCheckedhisDisplayFormat"] = event.target.checked; 
                                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["timePickerCheckedgiaDisplayFormat"] = false; 
                                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["timePickerCheckedCustomHourMinuteDisplayFormat"] = false;
                                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                            }
                                                                        }
                                                                }
                                                    />
                                                    <label className="ml-2 mr-2 my-auto" for="timepickerhisdisplayformat">16:27:21</label>
                                                    <input type="text" size="12" id="hourminutesecondtimepickerdisplayformat" value="H:i:s" disabled={true} />
                                                </div>
                                                </>
                                    :
                                    ""
                                    }
                                </div>
                            </div>




                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Return Format</label>
                                <div className="col-md-8 nopadding">
                                    {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["flagDateTimePicker"])  ?
                                        <>

                                            <div className="d-flex">
                                                <input 
                                                    type="radio" 
                                                    className="mx-auto my-auto"
                                                    id="datetimepickerdmyreturnformat" 
                                                    value="datetimepickerdmyreturnformat"
                                                    checked={(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedDateMonthYearReturnFormat"]) || 
                                                    (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] === "d/m/y g:i a")}
                                                    onClick={(event)=>{ 
                                                                        if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] = "d/m/y g:i a"; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedDateMonthYearReturnFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedMonthDateYearReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedYearMonthDateReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearReturnFormat"] = false;
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
                                                                    }
                                                            }
                                                />
                                                <label className="mx-auto my-auto" for="datetimepickerdmyreturnformat">21/03/2020 1:51 pm</label>
                                                <input type="text" size="12" id="datemonthyeardatetimepickereturnformat" value="d/m/y g:i a" disabled={true} />
                                            </div>
                                            <div className="d-flex mt-1">
                                                <input 
                                                    type="radio" 
                                                    className="mx-auto my-auto"
                                                    id="datetimepickermdyreturnformat" 
                                                    value="datetimepickermdyreturnformat"
                                                    checked={(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedMonthDateYearReturnFormat"]) || 
                                                    (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] === "m/d/y g:i a")}
                                                    onClick={(event)=>{ 
                                                                        if(event.target.checked) {  
                                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] = "m/d/y g:i a"; 
                                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedMonthDateYearReturnFormat"] = event.target.checked; 
                                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedDateMonthYearReturnFormat"] = false;
                                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearReturnFormat"] = false; 
                                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedYearMonthDateReturnFormat"] = false; 
                                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearReturnFormat"] = false;
                                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
                                                                    }
                                                            }
                                                />
                                                <label className="mx-auto my-auto" for="datetimepickermdyreturnformat">03/21/2020 1:51pm</label>
                                                <input type="text" size="12" id="monthdateyeardatetimepickerreturnformat" value="m/d/y g:i a" disabled={true} />
                                            </div>
                                            <div className="d-flex mt-1">
                                                <input 
                                                    type="radio" 
                                                    className="mx-auto my-auto" 
                                                    id="datetimepickerfjyreturnformat" 
                                                    value="datetimepickerfjyreturnformat"
                                                    checked={(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearReturnFormat"]) || 
                                                    (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] === "F j, Y g:i a")}
                                                    onClick={(event)=>{ 
                                                                        if(event.target.checked) {
                                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] = "F j, Y g:i a"; 
                                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearReturnFormat"] = event.target.checked;
                                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedDateMonthYearReturnFormat"] = false; 
                                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedMonthDateYearReturnFormat"] = false; 
                                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedYearMonthDateReturnFormat"] = false; 
                                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearReturnFormat"] = false;
                                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
                                                                    }
                                                            }
                                                />
                                                <label className="mx-auto my-auto" for="datetimepickerfjyreturnformat">March 21, 2020 1:51pm</label>
                                                <input type="text" size="9" id="fullmonthdayyeardatetimepickerreturnformat" value="F j, Y g:i a" disabled={true} />
                                            </div>
                                            <div className="d-flex mt-1">
                                                <input 
                                                    type="radio" 
                                                    className="mx-auto my-auto"
                                                    id="datetimepickerymdreturnformat" 
                                                    value="datetimepickerymdreturnformat"
                                                    checked={(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedYearMonthDateReturnFormat"]) ||
                                                     (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] === "Y-m-d H:i s")}
                                                    onClick={(event)=>{ 
                                                                        if(event.target.checked) { 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] = "Y-m-d H:i s";  
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedYearMonthDateReturnFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedDateMonthYearReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedMonthDateYearReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearReturnFormat"] = false;
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearReturnFormat"] = false;
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
                                                                    }
                                                            }
                                                />
                                                <label className="mx-auto my-auto" for="datetimepickerymdreturnformat">2020-03-21 13:51:48</label>
                                                <input type="text" size="12" id="yearmonthdaydatetimepickerreturnformat" value="Y-m-d H:i s" disabled={true} />
                                            </div>
                                        </>
                                    :
                                    (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["flagDatePicker"])  ?
                                        <>
                                            <div className="d-flex">
                                                <input 
                                                    type="radio" 
                                                    className="my-auto"
                                                    id="datepickerdmyreturnformat" 
                                                    value="datepickerdmyreturnformat"
                                                   checked={(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedDateMonthYearReturnFormat"]) || 
                                                   (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] === "d/m/y")} 
                                                   onClick={(event)=>{ 
                                                                        if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] = "d/m/y";  
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedDateMonthYearReturnFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedMonthDateYearReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedFullMonthDayYearReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedYearMonthDateReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedCustomDateMonthYearReturnFormat"] = false; 
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
                                                                }   
                                                            }
                                                />
                                                <label className="ml-2 mr-2 my-auto" for="datepickerdmyreturnformat">21/03/2020</label>
                                                <input type="text" size="15" id="datemonthyearreturnformat" value="d/m/y" disabled={true} />
                                            </div>
                                            <div className="d-flex mt-1">
                                                <input 
                                                    type="radio" 
                                                    className="my-auto"
                                                    id="datepickermdyreturnformat" 
                                                    value="datepickermdyreturnformat"
                                                    checked={(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedMonthDateYearReturnFormat"]) || 
                                                    (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] === "m/d/y")} 
                                                    onClick={(event)=>{ 
                                                                        if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] = "m/d/y";  
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedMonthDateYearReturnFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedFullMonthDayYearReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedYearMonthDateReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedDateMonthYearReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedCustomDateMonthYearReturnFormat"] = false; 
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
                                                                    }
                                                            }
                                                />
                                                <label className="mr-2 ml-2 my-auto" for="datepickermdyreturnformat">03/21/2020</label>
                                                <input type="text" size="15" id="monthdateyearreturnformat" value="m/d/y" disabled={true} />
                                            </div>
                                            <div className="d-flex mt-1">
                                                <input 
                                                    type="radio" 
                                                    className="my-auto"
                                                    id="datepickerfjyreturnformat" 
                                                    value="datepickerfjyreturnformat"
                                                    checked={(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedFullMonthDayYearReturnFormat"]) ||
                                                     (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] === "F j, Y")} 
                                                    onClick={(event)=>{ 
                                                                        if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] = "F j, Y"; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedFullMonthDayYearReturnFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedYearMonthDateReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedDateMonthYearReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedMonthDateYearReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedCustomDateMonthYearReturnFormat"] = false; 
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
                                                                    }
                                                            }
                                                />
                                                <label className="ml-2 mr-2 my-auto" for="datepickerfjyreturnformat">March 21, 2020</label>
                                                <input type="text" size="12" id="fullmonthdayyearreturnformat" value="F j, Y" disabled={true} />
                                            </div>
                                            <div className="d-flex mt-1">
                                                <input 
                                                    type="radio" 
                                                    className="my-auto"
                                                    id="datepickerymdreturnformat" 
                                                    value="datepickerymdreturnformat"
                                                    checked={(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedYearMonthDateReturnFormat"]) || 
                                                    (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] === "Ymd")} 
                                                    onClick={(event)=>{ 
                                                                        if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] = "Ymd"; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedYearMonthDateReturnFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedDateMonthYearReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedMonthDateYearReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedFullMonthDayYearReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["datePickerCheckedCustomDateMonthYearReturnFormat"] = false; 
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
                                                                    }
                                                            }
                                                />
                                                <label className="ml-2 mr-2 my-auto" for="datepickerymdreturnformat">2020/03/21</label>
                                                <input type="text" size="15" id="yearmonthdatereturnformat" value="Ymd" disabled={true} />
                                            </div>
                                        </>

                                    :

                                    (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["flagTimePicker"])  ?
                                        <>
                                            <div className="d-flex">
                                                <input 
                                                    type="radio" 
                                                    className="my-auto"
                                                    id="timepickergiareturnformat" 
                                                    value="timepickergiareturnformat"
                                                    checked={(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["timePickerCheckedgiaReturnFormat"]) ||
                                                     (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] === "g:i a")} 
                                                    onClick={(event)=>{ 
                                                                        if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] = "g:i a"; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["timePickerCheckedgiaReturnFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["timePickerCheckedhisReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["timePickerCheckedCustomHourMinuteReturnFormat"] = false;
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
                                                                    }
                                                            }
                                                />
                                                <label className="ml-2 mr-2 my-auto" for="timepickergiareturnformat">4:27 pm</label>
                                                <input type="text" size="12" id="hourminutetimepickerdisplayformat" value="g:i a" disabled={true} />
                                            </div>
                                            <div className="d-flex mt-1">
                                                <input 
                                                    type="radio" 
                                                    className="my-auto"
                                                    id="timepickerhisreturnformat" 
                                                    value="timepickerhisreturnformat"
                                                    checked={(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["timePickerCheckedhisReturnFormat"]) || 
                                                    (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] === "H:i:s")} 
                                                    onClick={(event)=>{ 
                                                                        if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] = "H:i:s"; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["timePickerCheckedhisReturnFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["timePickerCheckedgiaReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupDateTimePickerIndex]["timePickerCheckedCustomHourMinuteReturnFormat"] = false;
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
                                                                    }
                                                            }
                                                />
                                                <label className="ml-2 mr-2 my-auto" for="timepickerhisreturnformat">16:27:21</label>
                                                <input type="text" size="12" id="hourminutesecondtimepickerreturnformat" value="H:i:s" disabled={true} />
                                            </div>
                                            
                                        </>
                                    :
                                    ""
                                    }
                                </div>
                            </div>
                            {/* ---------------*/}
                        </div>
                    </div>
                </div>
                : "" }  
            </div>
            
            
            : 
            (this.context.displayComponents[this.props.repeaterFieldIndex] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].length > 0) ?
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
                    <label className="nopadding" for="datetimepicker"><i className="fa fa-clock-o float-left ml-3 mr-3" aria-hidden="true"></i>Date Time Picker: {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerLabel"] !== undefined) ? this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerLabel"] : ""}</label><br></br>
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
                                            this.deleteSubRepeaterCustomFields(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex].field_index, this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex].dateTimePickerName, this.props.repeaterFieldIndex);
                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterDateTimePickerIndex, 1); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                }
                    ></i>
                     {(this.props.pageType === "Home")
                    ?
                    <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex].splice(this.props.repeaterDateTimePickerIndex, 0, {"field_name": "datetimepicker"}); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                }
                    ></i>
                    : ""
                    }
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
                            <label className="col-md-4 text-left ml-3 my-auto" for="datetimepickerlabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="datetimepickerlabel" 
                                placeholder="Field Label"
                                name="datetimepickerlabel" 
                                value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerLabel"]}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerLabel"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="datetimepickername">Field Name</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="datetimepickername" 
                                name="datetimepickername" 
                                placeholder="Field Name"
                                value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerName"]}
                                onClick = {(event) => {
                                    if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerName"] === "" || this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerName"] === undefined) {
                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerName"] = this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerName"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="datetimepickerrequired">Mandatory</label>
                            <input 
                                className="form-control" 
                                type="checkbox" 
                                id="datetimepickerrequired" 
                                name="datetimepickerrequired" 
                                checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerRequired"] = event.target.checked; 
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                }
                                        } 
                            /><br></br>
                        </div>
                        <span>  
                            {(!this.state.showAdvancedView) ?
                                <span className="Advance_expand" onClick={(event)=>{ this.setState({showAdvancedView: true}); }}>&nbsp;<i className="fa fa-caret-down fa-lg my-1 pb-3"></i> &nbsp;&nbsp;&nbsp;Advanced</span>
                            : (this.state.showAdvancedView) ?
                            <span className="Advance_expand" onClick={(event)=>{ this.setState({showAdvancedView: false}); }}>&nbsp;<i className="fa fa-caret-up fa-lg my-1 pb-3"></i> &nbsp;&nbsp;&nbsp;Advanced</span>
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
                                <label for="datetimepickerinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                <textarea 
                                    className="form-control col-md-8" 
                                    id="datetimepickerinstructions" 
                                    name="datetimepickerinstructions" rows="4" cols="25"
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerInstructions"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div> 
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Display Type</label><br></br>
                                
                                    <input 
                                        type="radio" 
                                        className="my-auto"
                                        id="datetypevalue" 
                                        value="dateidtypevalue"
                                        checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimeValueDate"]} 
                                        onClick={(event) => { 
                                                            if(event.target.checked){
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["flagDateTimePicker"] = false;
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["flagDatePicker"] = true;
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["flagTimePicker"] = false;

                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimeValueDate"] = event.target.checked;
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimeValueTime"] = false;
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimeValueBoth"] = false; 
                                                                
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerDisplayType"] = [ 
                                                                    {"date": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimeValueDate"]}, 
                                                                    {"time": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimeValueTime"]},
                                                                    {"both": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimeValueBoth"]} 
                                                                ]; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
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
                                    checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimeValueTime"]}
                                    onClick={(event) => { 
                                                        if(event.target.checked) { 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["flagDateTimePicker"] = false;
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["flagDatePicker"] = false;
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["flagTimePicker"] = true;

                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimeValueTime"] = event.target.checked;
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimeValueDate"] = false;
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimeValueBoth"] = false;  

                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerDisplayType"] = [ 
                                                                {"date": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimeValueDate"]}, 
                                                                {"time": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimeValueTime"]},
                                                                {"both": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimeValueBoth"]} 
                                                            ]; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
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
                                    checked={(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimeValueBoth"] == undefined) ? true : this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimeValueBoth"] } 
                                    onClick={(event) => { 
                                                        if(event.target.checked){
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["flagDateTimePicker"] = true;
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["flagDatePicker"] = false;
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["flagTimePicker"] = false;

                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimeValueBoth"] = event.target.checked;
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimeValueDate"] = false;
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimeValueTime"] = false;  

                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerDisplayType"] = [ 
                                                                {"date": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimeValueDate"]}, 
                                                                {"time": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimeValueTime"]},
                                                                {"both": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimeValueBoth"]} 
                                                            ]; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                        }
                                                        
                                                    }
                                            } 
                                />
                                <label className="my-auto ml-2" for="datetimetypevalue">Date Time</label>
                            </div>


                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Display Format</label>
                                <div className="col-md-8 nopadding"> 
                                {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["flagDateTimePicker"]) ?
                                    <>
                                        <div className="d-flex">
                                            <input 
                                                type="radio" 
                                                className="mx-auto my-auto"
                                                id="datetimepickerdmydisplayformat" 
                                                value="datetimepickerdmydisplayformat"
                                                checked={(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedDateMonthYearDisplayFormat"]) || (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] === "d/m/y g:i a")}
                                                onClick={(event)=>{ 
                                                                    if(event.target.checked) {
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] = "d/m/y g:i a"; 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedDateMonthYearDisplayFormat"] = event.target.checked; 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedMonthDateYearDisplayFormat"] = false; 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearDisplayFormat"] = false; 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedYearMonthDateDisplayFormat"] = false; 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearDisplayFormat"] = false;
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                    }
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
                                                checked={(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedMonthDateYearDisplayFormat"]) || (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] === "m/d/y g:i a")}
                                                onClick={(event)=>{ 
                                                                    if(event.target.checked) {  
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] = "m/d/y g:i a"; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedMonthDateYearDisplayFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedDateMonthYearDisplayFormat"] = false;
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedYearMonthDateDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearDisplayFormat"] = false;
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                    }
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
                                                checked={(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearDisplayFormat"]) || (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] === "F j, Y g:i a")}
                                                onClick={(event)=>{ 
                                                                    if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] = "F j, Y g:i a"; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearDisplayFormat"] = event.target.checked;
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedDateMonthYearDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedMonthDateYearDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedYearMonthDateDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearDisplayFormat"] = false;
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                    }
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
                                                checked={(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedYearMonthDateDisplayFormat"]) || (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] === "Y-m-d H:i s")}
                                                onClick={(event)=>{ 
                                                                    if(event.target.checked) { 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] = "Y-m-d H:i s";  
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedYearMonthDateDisplayFormat"] = event.target.checked; 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedDateMonthYearDisplayFormat"] = false; 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedMonthDateYearDisplayFormat"] = false; 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearDisplayFormat"] = false;
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearDisplayFormat"] = false;
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                    }
                                                                }
                                                        }
                                            />
                                            <label className="mx-auto my-auto" for="datetimepickerymddisplayformat">2020-03-21 13:51:48</label>
                                            <input type="text" size="12" id="yearmonthdaydatetimepickerdisplayformat" value="Y-m-d H:i s" disabled={true} />
                                        </div>
                                        </>

                                    :
                                    (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["flagDatePicker"]) ?
                                        <>
                                            <div className="d-flex">
                                                <input 
                                                    type="radio" 
                                                    className="my-auto"
                                                    id="datepickerdmydisplayformat" 
                                                    value="datepickerdmydisplayformat"
                                                    checked={(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedDateMonthYearDisplayFormat"]) || (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] === "d/m/y")}
                                                    onClick={(event)=>{ 
                                                                        if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] = "d/m/y"; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedDateMonthYearDisplayFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedYearMonthDateDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedMonthDateYearDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedFullMonthDayYearDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedCustomDateMonthYearDisplayFormat"] = false; 
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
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
                                                    checked={(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedMonthDateYearDisplayFormat"]) || (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] === "m/d/y")}
                                                    onClick={(event)=>{
                                                                        if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] = "m/d/y"; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedMonthDateYearDisplayFormat"] = event.target.checked;
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedYearMonthDateDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedFullMonthDayYearDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedDateMonthYearDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedCustomDateMonthYearDisplayFormat"] = false; 
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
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
                                                    checked={(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedFullMonthDayYearDisplayFormat"]) || (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] === "F j, Y")}
                                                    onClick={(event)=>{
                                                                        if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] = "F j, Y"; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedFullMonthDayYearDisplayFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedYearMonthDateDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedDateMonthYearDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedMonthDateYearDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedCustomDateMonthYearDisplayFormat"] = false; 
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
                                                                    }
                                                            }
                                                />
                                                <label className="ml-2 mr-2 my-auto" for="other">March 21, 2020</label>
                                                <input type="text" size="12" id="fullmonthdayyeardisplayformat" value="F j, Y" disabled={true}/>
                                            </div>
                                            <div className="d-flex mt-1">
                                                <input 
                                                    type="radio" 
                                                    className="my-auto"
                                                    id="datepickerymddisplayformat" 
                                                    value="datepickerymddisplayformat"
                                                    checked={(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedYearMonthDateDisplayFormat"]) || (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] === "Ymd")} 
                                                    onClick={(event)=>{ 
                                                                        if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] = "Ymd"; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedYearMonthDateDisplayFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedDateMonthYearDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedMonthDateYearDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedFullMonthDayYearDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedCustomDateMonthYearDisplayFormat"] = false; 
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
                                                                    }
                                                            }
                                                />
                                                <label className="ml-2 mr-2 my-auto" for="datepickerymddisplayformat">2020/03/21</label>
                                                <input type="text" size="15" id="yearmonthdatedisplayformat" value="Ymd" disabled={true} />
                                            </div>
                                            </>
                                    :
                                    (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["flagTimePicker"]) ?
                                        <>
                                            <div className="d-flex">
                                                <input 
                                                    type="radio" 
                                                    className="my-auto"
                                                    id="timepickergiadisplayformat" 
                                                    value="timepickergiadisplayformat"
                                                    checked={(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["timePickerCheckedgiaDisplayFormat"]) ||
                                                     (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] === "g:i a")}
                                                    onClick={(event)=>{ 
                                                                        if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] = "g:i a"; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["timePickerCheckedgiaDisplayFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["timePickerCheckedhisDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["timePickerCheckedCustomHourMinuteDisplayFormat"] = false;
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
                                                                    }
                                                            }
                                                />
                                                <label className="ml-2 mr-2 my-auto" for="timepickergiadisplayformat">4:27 pm</label>
                                                <input type="text" size="12" id="hourminutetimepickerdisplayformat" value="g:i a" disabled={true} />
                                            </div>
                                            <div className="d-flex mt-1">
                                                <input 
                                                    type="radio" 
                                                    className="my-auto"
                                                    id="timepickerhisdisplayformat" 
                                                    value="timepickerhisdisplayformat"
                                                    checked={(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["timePickerCheckedhisDisplayFormat"]) || 
                                                    (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] === "H:i:s")}
                                                    onClick={(event)=>{ 
                                                                        if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] = "H:i:s"; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["timePickerCheckedhisDisplayFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["timePickerCheckedgiaDisplayFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["timePickerCheckedCustomHourMinuteDisplayFormat"] = false;
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
                                                                    }
                                                            }
                                                />
                                                <label className="ml-2 mr-2 my-auto" for="timepickerhisdisplayformat">16:27:21</label>
                                                <input type="text" size="12" id="hourminutesecondtimepickerdisplayformat" value="H:i:s" disabled={true} />
                                            </div>
                                            </>
                                    :
                                    ""
                                    }
                                </div>
                            </div>



                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Return Format</label>
                                <div className="col-md-8 nopadding">
                                    {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["flagDateTimePicker"])  ?
                                        <>

                                            <div className="d-flex">
                                                <input 
                                                    type="radio" 
                                                    className="mx-auto my-auto"
                                                    id="datetimepickerdmyreturnformat" 
                                                    value="datetimepickerdmyreturnformat"
                                                    checked={(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedDateMonthYearReturnFormat"]) ||
                                                     (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] === "d/m/y g:i a")}
                                                    onClick={(event)=>{ 
                                                                        if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] = "d/m/y g:i a"; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedDateMonthYearReturnFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedMonthDateYearReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedYearMonthDateReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearReturnFormat"] = false;
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
                                                                    }
                                                            }
                                                />
                                                <label className="mx-auto my-auto" for="datetimepickerdmyreturnformat">21/03/2020 1:51 pm</label>
                                                <input type="text" size="12" id="datemonthyeardatetimepickereturnformat" value="d/m/y g:i a" disabled={true} />
                                            </div>
                                            <div className="d-flex mt-1">
                                                <input 
                                                    type="radio" 
                                                    className="mx-auto my-auto"
                                                    id="datetimepickermdyreturnformat" 
                                                    value="datetimepickermdyreturnformat"
                                                    checked={(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedMonthDateYearReturnFormat"]) || (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] === "m/d/y g:i a")}
                                                    onClick={(event)=>{ 
                                                                        if(event.target.checked) {  
                                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] = "m/d/y g:i a"; 
                                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedMonthDateYearReturnFormat"] = event.target.checked; 
                                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedDateMonthYearReturnFormat"] = false;
                                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearReturnFormat"] = false; 
                                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedYearMonthDateReturnFormat"] = false; 
                                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearReturnFormat"] = false;
                                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
                                                                    }
                                                            }
                                                />
                                                <label className="mx-auto my-auto" for="datetimepickermdyreturnformat">03/21/2020 1:51pm</label>
                                                <input type="text" size="12" id="monthdateyeardatetimepickerreturnformat" value="m/d/y g:i a" disabled={true} />
                                            </div>
                                            <div className="d-flex mt-1">
                                                <input 
                                                    type="radio" 
                                                    className="mx-auto my-auto" 
                                                    id="datetimepickerfjyreturnformat" 
                                                    value="datetimepickerfjyreturnformat"
                                                    checked={(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearReturnFormat"]) || (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] === "F j, Y g:i a")}
                                                    onClick={(event)=>{ 
                                                                        if(event.target.checked) {
                                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] = "F j, Y g:i a"; 
                                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearReturnFormat"] = event.target.checked;
                                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedDateMonthYearReturnFormat"] = false; 
                                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedMonthDateYearReturnFormat"] = false; 
                                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedYearMonthDateReturnFormat"] = false; 
                                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearReturnFormat"] = false;
                                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
                                                                    }
                                                            }
                                                />
                                                <label className="mx-auto my-auto" for="datetimepickerfjyreturnformat">March 21, 2020 1:51pm</label>
                                                <input type="text" size="9" id="fullmonthdayyeardatetimepickerreturnformat" value="F j, Y g:i a" disabled={true} />
                                            </div>
                                            <div className="d-flex mt-1">
                                                <input 
                                                    type="radio" 
                                                    className="mx-auto my-auto"
                                                    id="datetimepickerymdreturnformat" 
                                                    value="datetimepickerymdreturnformat"
                                                    checked={(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedYearMonthDateReturnFormat"]) || (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] === "Y-m-d H:i s")}
                                                    onClick={(event)=>{ 
                                                                        if(event.target.checked) { 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] = "Y-m-d H:i s";  
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedYearMonthDateReturnFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedDateMonthYearReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedMonthDateYearReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearReturnFormat"] = false;
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearReturnFormat"] = false;
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
                                                                    }
                                                            }
                                                />
                                                <label className="mx-auto my-auto" for="datetimepickerymdreturnformat">2020-03-21 13:51:48</label>
                                                <input type="text" size="12" id="yearmonthdaydatetimepickerreturnformat" value="Y-m-d H:i s" disabled={true} />
                                            </div>
                                        </>
                                    :
                                    (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["flagDatePicker"])  ?
                                        <>
                                            <div className="d-flex">
                                                <input 
                                                    type="radio" 
                                                    className="my-auto"
                                                    id="datepickerdmyreturnformat" 
                                                    value="datepickerdmyreturnformat"
                                                   checked={(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedDateMonthYearReturnFormat"]) || (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] === "d/m/y")} 
                                                   onClick={(event)=>{ 
                                                                        if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] = "d/m/y";  
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedDateMonthYearReturnFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedMonthDateYearReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedFullMonthDayYearReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedYearMonthDateReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedCustomDateMonthYearReturnFormat"] = false; 
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
                                                                }   
                                                            }
                                                />
                                                <label className="ml-2 mr-2 my-auto" for="datepickerdmyreturnformat">21/03/2020</label>
                                                <input type="text" size="15" id="datemonthyearreturnformat" value="d/m/y" disabled={true} />
                                            </div>
                                            <div className="d-flex mt-1">
                                                <input 
                                                    type="radio" 
                                                    className="my-auto"
                                                    id="datepickermdyreturnformat" 
                                                    value="datepickermdyreturnformat"
                                                    checked={(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedMonthDateYearReturnFormat"]) || (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] === "m/d/y")} 
                                                    onClick={(event)=>{ 
                                                                        if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] = "m/d/y";  
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedMonthDateYearReturnFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedFullMonthDayYearReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedYearMonthDateReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedDateMonthYearReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedCustomDateMonthYearReturnFormat"] = false; 
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
                                                                    }
                                                            }
                                                />
                                                <label className="mr-2 ml-2 my-auto" for="datepickermdyreturnformat">03/21/2020</label>
                                                <input type="text" size="15" id="monthdateyearreturnformat" value="m/d/y" disabled={true} />
                                            </div>
                                            <div className="d-flex mt-1">
                                                <input 
                                                    type="radio" 
                                                    className="my-auto"
                                                    id="datepickerfjyreturnformat" 
                                                    value="datepickerfjyreturnformat"
                                                    checked={(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedFullMonthDayYearReturnFormat"]) || (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] === "F j, Y")} 
                                                    onClick={(event)=>{ 
                                                                        if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] = "F j, Y"; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedFullMonthDayYearReturnFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedYearMonthDateReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedDateMonthYearReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedMonthDateYearReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedCustomDateMonthYearReturnFormat"] = false; 
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
                                                                    }
                                                            }
                                                />
                                                <label className="ml-2 mr-2 my-auto" for="datepickerfjyreturnformat">March 21, 2020</label>
                                                <input type="text" size="12" id="fullmonthdayyearreturnformat" value="F j, Y" disabled={true} />
                                            </div>
                                            <div className="d-flex mt-1">
                                                <input 
                                                    type="radio" 
                                                    className="my-auto"
                                                    id="datepickerymdreturnformat" 
                                                    value="datepickerymdreturnformat"
                                                    checked={(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedYearMonthDateReturnFormat"]) || (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] === "Ymd")} 
                                                    onClick={(event)=>{ 
                                                                        if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] = "Ymd"; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedYearMonthDateReturnFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedDateMonthYearReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedMonthDateYearReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedFullMonthDayYearReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["datePickerCheckedCustomDateMonthYearReturnFormat"] = false; 
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
                                                                    }
                                                            }
                                                />
                                                <label className="ml-2 mr-2 my-auto" for="datepickerymdreturnformat">2020/03/21</label>
                                                <input type="text" size="15" id="yearmonthdatereturnformat" value="Ymd" disabled={true} />
                                            </div>
                                        </>

                                    :

                                    (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["flagTimePicker"])  ?
                                        <>
                                            <div className="d-flex">
                                                <input 
                                                    type="radio" 
                                                    className="my-auto"
                                                    id="timepickergiareturnformat" 
                                                    value="timepickergiareturnformat"
                                                    checked={(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["timePickerCheckedgiaReturnFormat"]) || (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] === "g:i a")} 
                                                    onClick={(event)=>{ 
                                                                        if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] = "g:i a"; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["timePickerCheckedgiaReturnFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["timePickerCheckedhisReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["timePickerCheckedCustomHourMinuteReturnFormat"] = false;
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
                                                                    }
                                                            }
                                                />
                                                <label className="ml-2 mr-2 my-auto" for="timepickergiareturnformat">4:27 pm</label>
                                                <input type="text" size="12" id="hourminutetimepickerdisplayformat" value="g:i a" disabled={true} />
                                            </div>
                                            <div className="d-flex mt-1">
                                                <input 
                                                    type="radio" 
                                                    className="my-auto"
                                                    id="timepickerhisreturnformat" 
                                                    value="timepickerhisreturnformat"
                                                    checked={(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["timePickerCheckedhisReturnFormat"]) || (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] === "H:i:s")} 
                                                    onClick={(event)=>{ 
                                                                        if(event.target.checked) {
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] = "H:i:s"; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["timePickerCheckedhisReturnFormat"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["timePickerCheckedgiaReturnFormat"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterDateTimePickerIndex]["timePickerCheckedCustomHourMinuteReturnFormat"] = false;
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
                                                                    }
                                                            }
                                                />
                                                <label className="ml-2 mr-2 my-auto" for="timepickerhisreturnformat">16:27:21</label>
                                                <input type="text" size="12" id="hourminutesecondtimepickerreturnformat" value="H:i:s" disabled={true} />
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