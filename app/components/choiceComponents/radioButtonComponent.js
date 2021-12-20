import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import axios from 'axios';

export default class RadioButtonComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showRadioButtonComponentFields: false,
            showSmartView: false,
            showAdvancedView: false,
            allowNullRadioButton: "No",
            other: "No",
            conditionalLogic: "No",
            showCloseField: false ,
            deletedCustomFieldStatus: false,
        }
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
                console.log("Delete Field Response", response);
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
                console.log("Delete Field Response", response);
            }        
            catch(e) {
                console.log("Exception", e);
            }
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

    componentDidMount(){
        if(this.context.displayComponents[this.props.radioButtonIndex] !== undefined) { 
            if(this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonVertical"] == undefined){
                this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonVertical"] = true; 
                this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonHorizontal"] = false; 
                this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonLayout"] =  [   
                    {"vertical": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonVertical"]},
                    {"horizontal": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonHorizontal"]},
                ]
                this.context.setDisplayComponents(this.context.displayComponents);
            }
            if(this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnValue"] == undefined &&
            this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnFormat"] == undefined) {
                this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnValue"] = true; 
                this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnLabel"] = false; 
                this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnBoth"] = false;
                this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnFormat"] =  [   
                    {"return_value": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnValue"]},
                    {"return_label": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnLabel"]},
                    {"return_both": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnBoth"]}
                ]
                this.context.setDisplayComponents(this.context.displayComponents);
            }
        }
        else if(this.context.displayComponents[this.props.groupFieldIndex] !== undefined && this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"] !== undefined && this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].length > 0) {
            if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonVertical"] == undefined){
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonVertical"] = true; 
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonHorizontal"] = false; 
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonLayout"] =  [   
                    {"vertical": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonVertical"]},
                    {"horizontal": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonHorizontal"]},
                ]
                this.context.setDisplayComponents(this.context.displayComponents);
            }
            if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonReturnValue"] == undefined &&
            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonReturnFormat"] == undefined) {
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonReturnValue"] = true; 
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonReturnLabel"] = false; 
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonReturnBoth"] = false;
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonReturnFormat"] =  [   
                    {"return_value": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonReturnValue"]},
                    {"return_label": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonReturnLabel"]},
                    {"return_both": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonReturnBoth"]}
                ]
                this.context.setDisplayComponents(this.context.displayComponents);
            }
        }
        else if(this.context.displayComponents[this.props.repeaterFieldIndex] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].length > 0) {
            if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonVertical"] == undefined){
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonVertical"] = true; 
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonHorizontal"] = false; 
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonLayout"] =  [   
                    {"vertical": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonVertical"]},
                    {"horizontal": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonHorizontal"]},
                ]
                this.context.setDisplayComponents(this.context.displayComponents);
            }
            if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonReturnValue"] == undefined &&
            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonReturnFormat"] == undefined) {
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonReturnValue"] = true; 
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonReturnLabel"] = false; 
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonReturnBoth"] = false;
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonReturnFormat"] =  [   
                    {"return_value": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonReturnValue"]},
                    {"return_label": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonReturnLabel"]},
                    {"return_both": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonReturnBoth"]}
                ]
                this.context.setDisplayComponents(this.context.displayComponents);
            }
            
        }
    }

    render() {
        return(
            (this.context.displayComponents[this.props.radioButtonIndex] !== undefined)  ?  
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
                        <b><label className="nopadding" for="radiobutton"> <i className="fa fa-dot-circle-o float-left ml-3 mr-3" aria-hidden="true"></i> Radio Button: {(this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonLabel"] !== undefined) ? this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonLabel"] : ""}</label></b><br></br>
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
                                                    this.deleteCustomFields(this.context.displayComponents[this.props.radioButtonIndex].field_index, this.context.displayComponents[this.props.radioButtonIndex].radiobuttonName);
                                                    this.context.displayComponents.splice(this.props.radioButtonIndex, 1); 
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                }
                                    }
                        />
                        {/* <i className="fa fa-pencil-square fa-lg float-right px-2 py-2 mx-1 my-1"
                            aria-hidden="true" 
                            onClick={(event) => { 
                                                    if(this.state.showCloseField) { 
                                                        this.setState({showCloseField: false}); 
                                                    } 
                                                    else { 
                                                        this.setState({showCloseField: true}); 
                                                    } (this.state.showRadioButtonComponentFields) ? 
                                                            this.setState({showRadioButtonComponentFields: false}) : 
                                                            this.setState({showRadioButtonComponentFields: true})
                                                }
                                    } 
                        /> */}
                        {(this.context.displayComponents[this.props.radioButtonIndex].flagclone === false)  ?
                    <i className="fa fa-clone float-right px-2"
                        style={{cursor: "pointer"}} 
                        onClick={(event) => {
                                                var setlabelname = false;
                                                var alterlabel;
                                                var labeltext = this.context.displayComponents[this.props.radioButtonIndex].radiobuttonLabel;
                                                if(this.context.displayComponents[this.props.radioButtonIndex].radiobuttontLabel !== undefined){
                                                    if(this.context.displayComponents[this.props.radioButtonIndex].radiobuttonLabel.indexOf('copy') != -1){
                                                        setlabelname = true;
                                                        alterlabel = labeltext.replace(labeltext.slice(labeltext.indexOf('copy'),labeltext.length),'');
                                                    }
                                                    else{
                                                        setlabelname = false;
                                                    }
                                                }
                                                this.context.displayComponents.splice(this.props.radioButtonIndex + 1, 0, {"field_name": "radiobutton",
                                                "field_index" : `radiobutton${this.props.radioButtonIndex+1}-${this.makeid(5)}`,
                                                "cloneIndex" : this.context.displayComponents[this.props.radioButtonIndex].cloneIndex + 1 ,
                                                "flagclone" : true,
                                                "radiobuttonLabel" : setlabelname ? 
                                                    alterlabel + 'copy' + this.context.displayComponents[this.props.radioButtonIndex].cloneIndex
                                                : this.context.displayComponents[this.props.radioButtonIndex].radiobuttonLabel+'copy'+ this.context.displayComponents[this.props.radioButtonIndex].cloneIndex,
                                                "radiobuttonName" : this.context.displayComponents[this.props.radioButtonIndex].radiobuttonName,
                                                "radiobuttonInstructions": this.context.displayComponents[this.props.radioButtonIndex].radiobuttonInstructions,
                                                "radiobuttonRequired" : this.context.displayComponents[this.props.radioButtonIndex].radiobuttonRequired,
                                                "radiobuttonChoices" : this.context.displayComponents[this.props.radioButtonIndex].radiobuttonChoices,
                                                "radiobuttonAllownull" : this.context.displayComponents[this.props.radioButtonIndex].radiobuttonAllownull,
                                                "radiobuttonOther" : this.context.displayComponents[this.props.radioButtonIndex].radiobuttonOther,
                                                "radiobuttonDefault": this.context.displayComponents[this.props.radioButtonIndex].radiobuttonDefault,
                                                "radiobuttonLayout" : this.context.displayComponents[this.props.radioButtonIndex].radiobuttonLayout,
                                                "radiobuttonReturnFormat": this.context.displayComponents[this.props.radioButtonIndex].radiobuttonReturnFormat,
                                                "radiobuttonHorizontal" : this.context.displayComponents[this.props.radioButtonIndex].radiobuttonHorizontal,
                                                "radiobuttonVertical" : this.context.displayComponents[this.props.radioButtonIndex].radiobuttonVertical,
                                            }); 
                                            this.context.displayComponents[this.props.radioButtonIndex].cloneIndex++ ;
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
                    {/* <input type="text" 
                            className="form-control" 
                            id="radiobutton" 
                            name="radiobutton" 
                            style={{display: (this.state.showRadioButtonComponentFields) ? "none" : "block"}} 
                    />
                    {(this.state.showRadioButtonComponentFields) ? */}
                    {(this.state.showSmartView) ?
                    <div className="container bg-light justify-content-md-center mt-3 pt-3">
                        <div className="text-center">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="radiobuttonlabel">Field Label</label>
                                <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        type="text" 
                                        id="radiobuttonlabel" 
                                        placeholder="Field Label"
                                        name="radiobuttonlabel"
                                        value={ this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonLabel"] } 
                                        onChange={(event) =>    {
                                                                    this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonLabel"] = event.target.value;
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents); 
                                                                }
                                                }
                                />
                                <br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="radiobuttonname">Field Name</label>
                                <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        type="text" 
                                        id="radiobuttonname" 
                                        placeholder="Field Name"
                                        name="radiobuttonname"
                                        value={ this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonName"] } 
                                        onClick = {(event) => {
                                            console.log("Text Name", this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonName"]);
                                            if(this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonName"] === "" || this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonName"] === undefined) {
                                                this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonName"] = this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonLabel"].toLowerCase().replace(/ /g,"_");
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                        }}
                                        onChange={(event) =>    {
                                                                    this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonName"] = event.target.value; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents); 
                                                                }
                                                }
                                />
                                <br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="radiobuttonrequired">Mandatory</label>
                                <input 
                                        className="mt-1 ml-2"
                                        type="checkbox" 
                                        id="radiobuttonrequired" 
                                        name="radiobuttonrequired" 
                                        checked={ this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonRequired"] }
                                        onClick={(event)=>  { 
                                                                this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonRequired"] = event.target.checked; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                } 
                                />
                                <br></br>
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
                            <div className="col-md-12 text-center">
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label for="radiobuttoninstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                    <textarea className="form-control col-md-8" 
                                                id="radiobuttoninstructions" 
                                                name="radiobuttoninstructions" 
                                                rows="4" 
                                                cols="25"
                                                value={ this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonInstructions"] } 
                                                onChange={(event)=>  { 
                                                                        this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonInstructions"] = event.target.value;
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                    }} 
                                    />
                                    <br></br>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Choices</label>
                                    <textarea 
                                                className="form-control col-md-8"
                                                id="radiobuttonchoices" 
                                                rows="3"
                                                value={ this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonChoices"] } 
                                                placeholder="Enter each choice on a new line."
                                                onChange={(event)=> {
                                                                        this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonChoices"] = event.target.value;
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                    }
                                                        }
                                    />
                                </div>
                                 <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Allow Null?</label>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className="switch">
                                            <input 
                                                    type="checkbox" 
                                                    checked={this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonAllownull"]} 
                                                    onClick={(event)=>  {
                                                                            this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonAllownull"] = event.target.checked; 
                                                                            if(event.target.checked){
                                                                                this.setState({allowNullRadioButton: "Yes"}); 
                                                                            }
                                                                            else {
                                                                                this.setState({allowNullRadioButton: "No"});     
                                                                            } 
                                                                        }
                                                            }
                                            />
                                            <span className="slider" style={{textAlign: (this.state.allowNullRadioButton == "Yes") ? "left" : "right",paddingLeft: (this.state.allowNullRadioButton == "Yes") ? "4px" : "0px",paddingRight: (this.state.allowNullRadioButton == "No") ? "4px" : "0px"}}>{this.state.allowNullRadioButton}</span>
                                        </label>
                                    </div>
                                </div> 
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Create Dynamic Options</label>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className="switch">
                                            <input type="checkbox"
                                                    checked = { this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonOther"] } 
                                                    onClick={(event)=>  {
                                                                            this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonOther"] = event.target.checked; 
                                                                            if(event.target.checked){
                                                                                this.setState({other: "Yes"}); 
                                                                            }
                                                                            else {
                                                                                this.setState({other: "No"});       
                                                                            } 
                                                                        }
                                                            }
                                            />
                                            <span className="slider" style={{textAlign: (this.state.other == "Yes") ? "left" : "right",paddingLeft: (this.state.other == "Yes") ? "4px" : "0px",paddingRight: (this.state.other == "No") ? "4px" : "0px"}}>{this.state.other}</span>
                                        </label>
                                    </div>
                                </div> 
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Default Value</label>
                                    <input 
                                            className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                            type="text" 
                                            id="radiobuttondefaultvalue"
                                            value={ this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonDefault"] } 
                                            onChange={(event) =>    {
                                                                        this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonDefault"] = event.target.value; 
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                    }
                                                    }
                                    />
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Layout</label><br></br>
                                        <input 
                                            type="radio" 
                                            id="verticalradiobutton" 
                                            value="vericalradiobutton" 
                                            className="mr-2 my-auto"
                                            //checked={ this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonVertical"] } 
                                            checked={(this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonVertical"] == undefined) ? true : this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonVertical"] } 
                                            onClick={(event)=>  {
                                                                    if(event.target.checked) { 
                                                                        this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonVertical"] = event.target.checked; 
                                                                        this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonHorizontal"] = false; 
                                                                        this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonLayout"] =  [   
                                                                            {"vertical": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonVertical"]},
                                                                            {"horizontal": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonHorizontal"]},
                                                                        ]
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                        // this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonlayout"] = [ {"vertical": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonvertical"]}, {"horizontal": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonhorizontal"]} ]; 
                                                                    } 
                                                                }
                                                    } 
                                        />
                                        <label className="my-auto" for="verticalradiobutton">Vertical</label>
                                        <input 
                                                type="radio" 
                                                className="mr-2 ml-2 my-auto"
                                                id="horizontalradiobutton" 
                                                value="horizontalradiobutton" 
                                                checked={ this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonHorizontal"] } 
                                                onClick={(event)=>  { 
                                                                        if(event.target.checked){ 
                                                                            this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonHorizontal"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonVertical"] = false; 
                                                                            this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonLayout"] =  [   
                                                                                {"vertical": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonVertical"]},
                                                                                {"horizontal": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonHorizontal"]},
                                                                            ]
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                            console.log("Display Components", this.context.displayComponents);
                                                                            // this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonlayout"] = [ {"vertical": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonvertical"]}, {"horizontal": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonhorizontal"]} ]; this.context.setLayoutRadioButtonArray(this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonlayout"]); 
                                                                        } 
                                                                    }
                                                        } 
                                        />
                                        <label className="my-auto" for="horizontalradiobutton">Horizontal</label>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Return Value</label><br></br>
                                    <input 
                                            type="radio" 
                                            id="valuereturnvalue"  
                                            className="mt-1 ml-2"
                                            value="valuereturnvalue" 
                                            checked={(this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnValue"] == undefined) 
                                            ? ((this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnFormat"] != undefined) ?
                 this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnValue"] = this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnFormat"][0]['return_value']
                 : true)
                 : this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnValue"] }
                                                
                                            onClick={(event) => { 
                                                                    if(event.target.checked){
                                                                        this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnValue"] = event.target.checked; 
                                                                        this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnLabel"] = false; 
                                                                        this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnBoth"] = false;
                                                                        this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnFormat"] =  [   
                                                                            {"return_value": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnValue"]},
                                                                            {"return_label": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnLabel"]},
                                                                            {"return_both": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnBoth"]}
                                                                        ]
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                    } 
                                                                }
                                                    }
                                    />
                                    <label for="valuereturnvalue">Value</label>
                                    <input 
                                            type="radio" 
                                            id="labelreturnvalue"  
                                            className="mt-1 ml-2"
                                            value="labelreturnvalue" 
                                            checked={ 
                                                (this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnLabel"] == undefined) 
                                            ? ((this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnFormat"] != undefined) ?
                 this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnLabel"] = this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnFormat"][1]['return_label']
                 : true)
                 : this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnLabel"]

                                            } 
                                            onClick={(event) => { 
                                                                    if(event.target.checked) { 
                                                                        this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnLabel"] = event.target.checked; 
                                                                        this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnBoth"] = false; 
                                                                        this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnValue"] = false; 
                                                                        this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnFormat"] =  [   
                                                                            {"return_value": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnValue"]},
                                                                            {"return_label": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnLabel"]},
                                                                            {"return_both": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnBoth"]}
                                                                        ]
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                    }                                                             
                                                                }
                                                    } 
                                    />
                                    <label for="labelreturnvalue">Label</label>
                                    <input 
                                            type="radio" 
                                            id="botharrayreturnvalue" 
                                            className="mt-1 ml-2"
                                            value="botharrayreturnvalue" 
                                            checked={ 
                                                (this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnBoth"] == undefined) 
                                            ? ((this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnFormat"] != undefined) ?
                 this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnBoth"] = this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnFormat"][2]['return_both']
                 : true)
                 : this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnBoth"] 
                                            } 
                                            onClick={(event) => { 
                                                                    if(event.target.checked) { 
                                                                        this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnBoth"] = event.target.checked; 
                                                                        this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnValue"] = false; 
                                                                        this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnLabel"] = false; 
                                                                        this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnFormat"] =  [   
                                                                            {"return_value": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnValue"]},
                                                                            {"return_label": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnLabel"]},
                                                                            {"return_both": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnBoth"]}
                                                                        ]
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                    } 
                                                                }
                                                    } 
                                    />
                                    <label for="botharrayreturnvalue">Both (Array)</label>
                                </div> 
                                {/* <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Conditional Logic</label>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className="switch">
                                            <input type="checkbox"
                                                checked={ this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonConditionalLogic"] }
                                                onClick={(event)=>  {
                                                                        this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonConditionalLogic"] = event.target.checked;
                                                                        console.log("Display Components", this.context.displayComponents);  
                                                                        if(event.target.checked){
                                                                            this.setState({conditionalLogic: "yes"});                                                                     
                                                                        } else { 
                                                                            this.setState({conditionalLogic: "no"}); 
                                                                        } 
                                                                    }
                                                        }
                                            />
                                            <span className="slider" style={{textAlign: (this.state.conditionalLogic == "yes") ? "left" : "right"}}>{this.state.conditionalLogic}</span>
                                        </label>
                                    </div>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Wrapper Attributes</label><br></br>
                                    <div className="col-md-8 d-flex">
                                        <div className="ml-2">
                                            <label className="border mb-0">width</label>
                                                <input className="form-control" 
                                                        type="number" 
                                                        id="radiobuttonwrapperattributeswidth" 
                                                        name="radiobuttonwrapperattributeswidth"
                                                        value={ this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonWrapperAttributesWidth"] } 
                                                        onChange={(event)=> { 
                                                                                this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonWrapperAttributesWidth"] =event.target.value; 
                                                                                this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonWrapperAttributes"] =  [   
                                                                                    {"width": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonWrapperAttributesWidth"]},
                                                                                    {"class": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonWrapperAttributesClass"]},
                                                                                    {"id": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonWrapperAttributesId"]}
                                                                                ]
                                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                                console.log("Display Components", this.context.displayComponents);
                                                                            }
                                                                }
                                                />
                                            <label className="border mb-0 ">%</label><br></br>
                                        </div>
                                        <div className="ml-2">
                                            <label className="border mb-0">class</label>
                                                <input className="form-control" 
                                                        type="text" 
                                                        id="radiobuttonwrapperattributesclass" 
                                                        name="radiobuttonwrapperattributesclass"
                                                        value={ this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonWrapperAttributesClass"] } 
                                                        onChange={(event)=> { 
                                                                                this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonWrapperAttributesClass"] = event.target.value; 
                                                                                this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonWrapperAttributes"] =  [   
                                                                                    {"width": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonWrapperAttributesWidth"]},
                                                                                    {"class": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonWrapperAttributesClass"]},
                                                                                    {"id": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonWrapperAttributesId"]}
                                                                                ]
                                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                                console.log("Display Components", this.context.displayComponents);
                                                                            }
                                                                }
                                                />
                                                <br></br>
                                        </div>
                                        <div className="ml-2">
                                            <label className="border mb-0">id</label>
                                                <input className="form-control" 
                                                        type="text" 
                                                        id="radiobuttonwrapperattributesid" 
                                                        name="radiobuttonwrapperattributesid" 
                                                        value={ this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonWrapperAttributesId"] }
                                                        onChange={(event)=> { 
                                                                                this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonWrapperAttributesId"] =event.target.value; 
                                                                                this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonWrapperAttributes"] =  [   
                                                                                    {"width": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonWrapperAttributesWidth"]},
                                                                                    {"class": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonWrapperAttributesClass"]},
                                                                                    {"id": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonWrapperAttributesId"]}
                                                                                ]
                                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                                console.log("Display Components", this.context.displayComponents);
                                                                            }
                                                                }
                                                />
                                        </div>
                                    </div>
                                </div>    */}
                                {/* <button 
                                        type="button" 
                                        style={{backgroundColor: "#00a699",color: "white"}}
                                        className="btn btn-light btn-sm border float-right text-center" 
                                        onClick={(event)=>  { 
                                                                this.setState({ showCloseField: false}); 
                                                                (this.state.showRadioButtonComponentFields) ? 
                                                                    this.setState({showRadioButtonComponentFields: false}) : 
                                                                    this.setState({showRadioButtonComponentFields: true}); 
                                                            }
                                                        
                                                } 
                                >   Close Field
                                </button>    */}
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
                    <label className="nopadding" for="radiobutton"> <i className="fa fa-dot-circle-o float-left ml-3 mr-3" aria-hidden="true"></i> Radio Button: {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonLabel"] !== undefined) ? this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonLabel"] : ""}</label><br></br>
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
                                                this.deleteSubGroupCustomFields(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex].field_index, this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex].radiobuttonName, this.props.groupFieldIndex);
                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupRadioButtonIndex, 1); 
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                }
                    />
                    {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex].flagclone === false)  ?
                    <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                            var setlabelname = false;
                            var alterlabel;
                            var labeltext = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex].radiobuttonLabel;
                            if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex].radiobuttontLabel !== undefined){
                                if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex].radiobuttonLabel.indexOf('copy') != -1){
                                    setlabelname = true;
                                    alterlabel = labeltext.replace(labeltext.slice(labeltext.indexOf('copy'),labeltext.length),'');
                                }
                                else{
                                    setlabelname = false;
                                }
                            }
                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupRadioButtonIndex + 1 , 0, {"field_name": "radiobutton",
                                                "field_index" : `radiobutton${this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]+1}-${this.makeid(5)}`,
                                                "cloneIndex" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex].cloneIndex + 1 ,
                                                "flagclone" : true,
                                                "radiobuttonLabel" : setlabelname ? 
                                                    alterlabel + 'copy' + this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex].cloneIndex
                                                : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex].radiobuttonLabel+'copy'+ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex].cloneIndex,
                                                "radiobuttonName" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex].radiobuttonName,
                                                "radiobuttonInstructions": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex].radiobuttonInstructions,
                                                "radiobuttonRequired" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex].radiobuttonRequired,
                                                "radiobuttonChoices" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex].radiobuttonChoices,
                                                "radiobuttonAllownull" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex].radiobuttonAllownull,
                                                "radiobuttonOther" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex].radiobuttonOther,
                                                "radiobuttonDefault": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex].radiobuttonDefault,
                                                "radiobuttonLayout" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex].radiobuttonLayout,
                                                "radiobuttonReturnFormat": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex].radiobuttonReturnFormat,
                                                "radiobuttonHorizontal" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex].radiobuttonHorizontal,
                                                "radiobuttonVertical" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex].radiobuttonVertical,
                                            }); 
                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex].cloneIndex++ ;
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                }
                    />
                    :
                    ""}
                    <i class="fa fa-arrows px-2" 
                        style={{cursor:"pointer"}}
                        aria-hidden="true"
                    ></i>
                </div>
                <br></br>
                {(this.state.showSmartView) ?
                <div className="container bg-light justify-content-md-center mt-3 pt-3">
                    <div className="text-center">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="radiobuttonlabel">Field Label</label>
                            <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="radiobuttonlabel" 
                                    placeholder="Field Label"
                                    name="radiobuttonlabel"
                                    value={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonLabel"] } 
                                    onChange={(event) =>    {
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonLabel"] = event.target.value;
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                            }
                            />
                            <br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="radiobuttonname">Field Name</label>
                            <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="radiobuttonname" 
                                    placeholder="Field Name"
                                    name="radiobuttonname"
                                    value={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonName"] } 
                                    onClick = {(event) => {
                                        console.log("Text Name", this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonName"]);
                                        if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonName"] === "" || this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonName"] === undefined) {
                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonName"] = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonLabel"].toLowerCase().replace(/ /g,"_");
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                    }}
                                    onChange={(event) =>    {
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonName"] = event.target.value; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                            }
                            />
                            <br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="radiobuttonrequired">Mandatory</label>
                            <input 
                                    className="mt-1 ml-2"
                                    type="checkbox" 
                                    id="radiobuttonrequired" 
                                    name="radiobuttonrequired" 
                                    checked={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonRequired"] }
                                    onClick={(event)=>  { 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonRequired"] = event.target.checked; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents);
                                                        }
                                            } 
                            />
                            <br></br>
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
                        <div className="col-md-12 text-center">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="radiobuttoninstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                <textarea className="form-control col-md-8" 
                                            id="radiobuttoninstructions" 
                                            name="radiobuttoninstructions" 
                                            rows="4" 
                                            cols="25"
                                            value={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonInstructions"] } 
                                            onChange={(event)=>  { 
                                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonInstructions"] = event.target.value;
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents); 
                                                                }} 
                                />
                                <br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Choices</label>
                                <textarea 
                                            className="form-control col-md-8"
                                            id="radiobuttonchoices" 
                                            rows="3"
                                            value={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonChoices"] } 
                                            placeholder="Enter each choice on a new line."
                                            onChange={(event)=> {
                                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonChoices"] = event.target.value;
                                                                    this.context.setDisplayComponents(this.context.displayComponents); 
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                }
                                                    }
                                />
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Allow Null?</label>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className="switch">
                                            <input 
                                                    type="checkbox" 
                                                    checked={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonAllownull"]} 
                                                    onClick={(event)=>  {
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonAllownull"] = event.target.checked; 
                                                                            if(event.target.checked){
                                                                                this.setState({allowNullRadioButton: "Yes"}); 
                                                                            }
                                                                            else {
                                                                                this.setState({allowNullRadioButton: "No"});     
                                                                            } 
                                                                        }
                                                            }
                                            />
                                            <span className="slider" style={{textAlign: (this.state.allowNullRadioButton == "Yes") ? "left" : "right",paddingLeft: (this.state.allowNullRadioButton == "Yes") ? "4px" : "0px",paddingRight: (this.state.allowNullRadioButton == "No") ? "4px" : "0px"}}>{this.state.allowNullRadioButton}</span>
                                        </label>
                                    </div>
                                </div> 
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Create Dynamic Options</label>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className="switch">
                                            <input type="checkbox"
                                                    checked = { this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonOther"] } 
                                                    onClick={(event)=>  {
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonOther"] = event.target.checked; 
                                                                            if(event.target.checked){
                                                                                this.setState({other: "Yes"}); 
                                                                            }
                                                                            else {
                                                                                this.setState({other: "No"});       
                                                                            } 
                                                                        }
                                                            }
                                            />
                                           <span className="slider" style={{textAlign: (this.state.other == "Yes") ? "left" : "right",paddingLeft: (this.state.other == "Yes") ? "4px" : "0px",paddingRight: (this.state.other == "No") ? "4px" : "0px"}}>{this.state.other}</span>                                    
                                        </label>
                                    </div>
                                </div> 
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Default Value</label>
                                <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        type="text" 
                                        id="radiobuttondefaultvalue"
                                        value={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonDefault"] } 
                                        onChange={(event) =>    {
                                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonDefault"] = event.target.value; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                }
                                                }
                                />
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Layout</label><br></br>
                                    <input 
                                        type="radio" 
                                        id="verticalradiobutton" 
                                        value="vericalradiobutton" 
                                        className="mr-2 my-auto"
                                        //checked={ this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonVertical"] } 
                                        checked={(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonVertical"] == undefined) ? true : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonVertical"] } 
                                        onClick={(event)=>  {
                                                                if(event.target.checked) { 
                                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonVertical"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonHorizontal"] = false; 
                                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonLayout"] =  [   
                                                                        {"vertical": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonVertical"]},
                                                                        {"horizontal": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonHorizontal"]},
                                                                    ]
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                    // this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonlayout"] = [ {"vertical": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonvertical"]}, {"horizontal": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonhorizontal"]} ]; 
                                                                } 
                                                            }
                                                } 
                                    />
                                    <label className="my-auto" for="verticalradiobutton">Vertical</label>
                                    <input 
                                            type="radio" 
                                            className="mr-2 ml-2 my-auto"
                                            id="horizontalradiobutton" 
                                            value="horizontalradiobutton" 
                                            checked={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonHorizontal"] } 
                                            onClick={(event)=>  { 
                                                                    if(event.target.checked){ 
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonHorizontal"] = event.target.checked; 
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonVertical"] = false; 
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonLayout"] =  [   
                                                                            {"vertical": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonVertical"]},
                                                                            {"horizontal": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonHorizontal"]},
                                                                        ]
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                        // this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonlayout"] = [ {"vertical": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonvertical"]}, {"horizontal": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonhorizontal"]} ]; this.context.setLayoutRadioButtonArray(this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonlayout"]); 
                                                                    } 
                                                                }
                                                    } 
                                    />
                                    <label className="my-auto" for="horizontalradiobutton">Horizontal</label>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Return Value</label><br></br>
                                    <input 
                                            type="radio" 
                                            id="valuereturnvalue"  
                                            className="mt-1 ml-2"
                                            value="valuereturnvalue" 
                                            checked={(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonReturnValue"] == undefined) 
                                            ? ((this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonReturnFormat"] != undefined) ?
                 this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonReturnValue"] =
                  this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonReturnFormat"][0]['return_value']
                 : true)
                 : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonReturnValue"] }
                                                
                                            onClick={(event) => { 
                                                                    if(event.target.checked){
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonReturnValue"] = event.target.checked; 
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonReturnLabel"] = false; 
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonReturnBoth"] = false;
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonReturnFormat"] =  [   
                                                                            {"return_value": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonReturnValue"]},
                                                                            {"return_label": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonReturnLabel"]},
                                                                            {"return_both": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonReturnBoth"]}
                                                                        ]
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                    } 
                                                                }
                                                    }
                                    />
                                    <label for="valuereturnvalue">Value</label>
                                    <input 
                                            type="radio" 
                                            id="labelreturnvalue"  
                                            className="mt-1 ml-2"
                                            value="labelreturnvalue" 
                                            checked={ 
                                                (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonReturnLabel"] == undefined) 
                                            ? ((this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonReturnFormat"] != undefined) ?
                 this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonReturnLabel"] = 
                 this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonReturnFormat"][1]['return_label']
                 : true)
                 : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonReturnLabel"]

                                            } 
                                            onClick={(event) => { 
                                                                    if(event.target.checked) { 
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonReturnLabel"] = event.target.checked; 
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonReturnBoth"] = false; 
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonReturnValue"] = false; 
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonReturnFormat"] =  [   
                                                                            {"return_value": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonReturnValue"]},
                                                                            {"return_label": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonReturnLabel"]},
                                                                            {"return_both": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonReturnBoth"]}
                                                                        ]
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                    }                                                             
                                                                }
                                                    } 
                                    />
                                    <label for="labelreturnvalue">Label</label>
                                    <input 
                                            type="radio" 
                                            id="botharrayreturnvalue" 
                                            className="mt-1 ml-2"
                                            value="botharrayreturnvalue" 
                                            checked={ 
                                                (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonReturnBoth"] == undefined) 
                                            ? ((this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonReturnFormat"] != undefined) ?
                 this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonReturnBoth"] = 
                 this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonReturnFormat"][2]['return_both']
                 : true)
                 : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonReturnBoth"] 
                                            } 
                                            onClick={(event) => { 
                                                                    if(event.target.checked) { 
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonReturnBoth"] = event.target.checked; 
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonReturnValue"] = false; 
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonReturnLabel"] = false; 
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonReturnFormat"] =  [   
                                                                            {"return_value": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonReturnValue"]},
                                                                            {"return_label": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonReturnLabel"]},
                                                                            {"return_both": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRadioButtonIndex]["radiobuttonReturnBoth"]}
                                                                        ]
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                    } 
                                                                }
                                                    } 
                                    />
                                    <label for="botharrayreturnvalue">Both (Array)</label>
                                </div> 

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
                    <label className="nopadding" for="radiobutton"> <i className="fa fa-dot-circle-o float-left ml-3 mr-3" aria-hidden="true"></i> Radio Button: {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonLabel"] !== undefined) ? this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonLabel"] : ""}</label><br></br>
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
                                                this.deleteSubRepeaterCustomFields(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex].field_index, this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex].radiobuttonName, this.props.repeaterFieldIndex);
                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterRadioButtonIndex, 1); 
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                }
                    />
                    {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["flagclone"] === false)
                    ?
                    <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterRadioButtonIndex, 0, {"field_name": "radiobutton"}); 
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                }
                    />
                    : ""
                    }
                    <i class="fa fa-arrows px-2" 
                        style={{cursor:"pointer"}}
                        aria-hidden="true"
                    ></i>
                </div>
                <br></br>
                {(this.state.showSmartView) ?
                <div className="container bg-light justify-content-md-center mt-3 pt-3">
                    <div className="text-center">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="radiobuttonlabel">Field Label</label>
                            <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="radiobuttonlabel" 
                                    placeholder="Field Label"
                                    name="radiobuttonlabel"
                                    value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonLabel"] } 
                                    onChange={(event) =>    {
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonLabel"] = event.target.value;
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                            }
                            />
                            <br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="radiobuttonname">Field Name</label>
                            <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="radiobuttonname" 
                                    placeholder="Field Name"
                                    name="radiobuttonname"
                                    value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonName"] } 
                                    onClick = {(event) => {
                                        console.log("Text Name", this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonName"]);
                                        if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonName"] === "" || this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonName"] === undefined) {
                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonName"] = this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonLabel"].toLowerCase().replace(/ /g,"_");
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                    }}
                                    onChange={(event) =>    {
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonName"] = event.target.value; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                            }
                            />
                            <br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="radiobuttonrequired">Mandatory</label>
                            <input 
                                    className="mt-1 ml-2"
                                    type="checkbox" 
                                    id="radiobuttonrequired" 
                                    name="radiobuttonrequired" 
                                    checked={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonRequired"] }
                                    onClick={(event)=>  { 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonRequired"] = event.target.checked; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents);
                                                        }
                                            } 
                            />
                            <br></br>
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
                        <div className="col-md-12 text-center">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="radiobuttoninstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                <textarea className="form-control col-md-8" 
                                            id="radiobuttoninstructions" 
                                            name="radiobuttoninstructions" 
                                            rows="4" 
                                            cols="25"
                                            value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonInstructions"] } 
                                            onChange={(event)=>  { 
                                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonInstructions"] = event.target.value;
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents); 
                                                                }} 
                                />
                                <br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Choices</label>
                                <textarea 
                                            className="form-control col-md-8"
                                            id="radiobuttonchoices" 
                                            rows="3"
                                            value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonChoices"] } 
                                            placeholder="Enter each choice on a new line."
                                            onChange={(event)=> {
                                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonChoices"] = event.target.value;
                                                                    this.context.setDisplayComponents(this.context.displayComponents); 
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                }
                                                    }
                                />
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Allow Null?</label>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className="switch">
                                            <input 
                                                    type="checkbox" 
                                                    checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonAllownull"]} 
                                                    onClick={(event)=>  {
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonAllownull"] = event.target.checked; 
                                                                            if(event.target.checked){
                                                                                this.setState({allowNullRadioButton: "Yes"}); 
                                                                            }
                                                                            else {
                                                                                this.setState({allowNullRadioButton: "No"});     
                                                                            } 
                                                                        }
                                                            }
                                            />
                                            <span className="slider" style={{textAlign: (this.state.allowNullRadioButton == "Yes") ? "left" : "right",paddingLeft: (this.state.allowNullRadioButton == "Yes") ? "4px" : "0px",paddingRight: (this.state.allowNullRadioButton == "No") ? "4px" : "0px"}}>{this.state.allowNullRadioButton}</span>
                                        </label>
                                    </div>
                                </div> 
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Create Dynamic Options</label>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className="switch">
                                            <input type="checkbox"
                                                    checked = { this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonOther"] } 
                                                    onClick={(event)=>  {
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonOther"] = event.target.checked; 
                                                                            if(event.target.checked){
                                                                                this.setState({other: "Yes"}); 
                                                                            }
                                                                            else {
                                                                                this.setState({other: "No"});       
                                                                            } 
                                                                        }
                                                            }
                                            />
                                            <span className="slider" style={{textAlign: (this.state.other == "Yes") ? "left" : "right",paddingLeft: (this.state.other == "Yes") ? "4px" : "0px",paddingRight: (this.state.other == "No") ? "4px" : "0px"}}>{this.state.other}</span>                                    
                                        </label>
                                    </div>
                                </div> 
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Default Value</label>
                                <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        type="text" 
                                        id="radiobuttondefaultvalue"
                                        value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonDefault"] } 
                                        onChange={(event) =>    {
                                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonDefault"] = event.target.value; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                }
                                                }
                                />
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Layout</label><br></br>
                                    <input 
                                        type="radio" 
                                        id="verticalradiobutton" 
                                        value="vericalradiobutton" 
                                        className="mr-2 my-auto"
                                        //checked={ this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonVertical"] } 
                                        checked={(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonVertical"] == undefined) ? true : this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonVertical"] } 
                                        onClick={(event)=>  {
                                                                if(event.target.checked) { 
                                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonVertical"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonHorizontal"] = false; 
                                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonLayout"] =  [   
                                                                        {"vertical": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonVertical"]},
                                                                        {"horizontal": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonHorizontal"]},
                                                                    ]
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                    // this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonlayout"] = [ {"vertical": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonvertical"]}, {"horizontal": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonhorizontal"]} ]; 
                                                                } 
                                                            }
                                                } 
                                    />
                                    <label className="my-auto" for="verticalradiobutton">Vertical</label>
                                    <input 
                                            type="radio" 
                                            className="mr-2 ml-2 my-auto"
                                            id="horizontalradiobutton" 
                                            value="horizontalradiobutton" 
                                            checked={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonHorizontal"] } 
                                            onClick={(event)=>  { 
                                                                    if(event.target.checked){ 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonHorizontal"] = event.target.checked; 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonVertical"] = false; 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonLayout"] =  [   
                                                                            {"vertical": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonVertical"]},
                                                                            {"horizontal": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonHorizontal"]},
                                                                        ]
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                        // this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonlayout"] = [ {"vertical": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonvertical"]}, {"horizontal": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonhorizontal"]} ]; this.context.setLayoutRadioButtonArray(this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonlayout"]); 
                                                                    } 
                                                                }
                                                    } 
                                    />
                                    <label className="my-auto" for="horizontalradiobutton">Horizontal</label>
                            </div>

                            <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Return Value</label><br></br>
                                    <input 
                                            type="radio" 
                                            id="valuereturnvalue"  
                                            className="mt-1 ml-2"
                                            value="valuereturnvalue" 
                                            checked={(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonReturnValue"] == undefined) 
                                            ? ((this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonReturnFormat"] != undefined) ?
                 this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonReturnValue"] = 
                 this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonReturnFormat"][0]['return_value']
                 : true)
                 : this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonReturnValue"] }
                                                
                                            onClick={(event) => { 
                                                                    if(event.target.checked){
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonReturnValue"] = event.target.checked; 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonReturnLabel"] = false; 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonReturnBoth"] = false;
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonReturnFormat"] =  [   
                                                                            {"return_value": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonReturnValue"]},
                                                                            {"return_label": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonReturnLabel"]},
                                                                            {"return_both": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonReturnBoth"]}
                                                                        ]
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                    } 
                                                                }
                                                    }
                                    />
                                    <label for="valuereturnvalue">Value</label>
                                    <input 
                                            type="radio" 
                                            id="labelreturnvalue"  
                                            className="mt-1 ml-2"
                                            value="labelreturnvalue" 
                                            checked={ 
                                                (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonReturnLabel"] == undefined) 
                                            ? ((this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonReturnFormat"] != undefined) ?
                 this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonReturnLabel"] = 
                 this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonReturnFormat"][1]['return_label']
                 : true)
                 : this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonReturnLabel"]

                                            } 
                                            onClick={(event) => { 
                                                                    if(event.target.checked) { 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonReturnLabel"] = event.target.checked; 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonReturnBoth"] = false; 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonReturnValue"] = false; 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonReturnFormat"] =  [   
                                                                            {"return_value": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonReturnValue"]},
                                                                            {"return_label": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonReturnLabel"]},
                                                                            {"return_both": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonReturnBoth"]}
                                                                        ]
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                    }                                                             
                                                                }
                                                    } 
                                    />
                                    <label for="labelreturnvalue">Label</label>
                                    <input 
                                            type="radio" 
                                            id="botharrayreturnvalue" 
                                            className="mt-1 ml-2"
                                            value="botharrayreturnvalue" 
                                            checked={ 
                                                (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonReturnBoth"] == undefined) 
                                            ? ((this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonReturnFormat"] != undefined) ?
                 this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonReturnBoth"] = 
                 this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonReturnFormat"][2]['return_both']
                 : true)
                 : this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonReturnBoth"] 
                                            } 
                                            onClick={(event) => { 
                                                                    if(event.target.checked) { 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonReturnBoth"] = event.target.checked; 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonReturnValue"] = false; 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonReturnLabel"] = false; 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonReturnFormat"] =  [   
                                                                            {"return_value": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonReturnValue"]},
                                                                            {"return_label": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonReturnLabel"]},
                                                                            {"return_both": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRadioButtonIndex]["radiobuttonReturnBoth"]}
                                                                        ]
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                    } 
                                                                }
                                                    } 
                                    />
                                    <label for="botharrayreturnvalue">Both (Array)</label>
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