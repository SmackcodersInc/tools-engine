import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import axios from 'axios';

export default class CheckboxComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showCheckboxComponentFields: false,
            showSmartView: false,
            showAdvancedView: false,
            allowCustom: "No",
            toggle: "No",
            deletedCustomFieldStatus: false,
            showCloseField: false
        }
    }

    componentDidMount(){
        if(this.context.displayComponents[this.props.checkboxIndex] !== undefined) { 
            if(this.context.displayComponents[this.props.checkboxIndex]["checkboxVertical"] == undefined){
                this.context.displayComponents[this.props.checkboxIndex]["checkboxVertical"] = true; 
                this.context.displayComponents[this.props.checkboxIndex]["checkboxHorizontal"] = false;
                this.context.displayComponents[this.props.checkboxIndex]["checkboxLayout"] =  [   
                    {"vertical": this.context.displayComponents[this.props.checkboxIndex]["checkboxVertical"]},
                    {"horizontal": this.context.displayComponents[this.props.checkboxIndex]["checkboxHorizontal"]},
                ]
                this.context.setDisplayComponents(this.context.displayComponents);
            }
            if(this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnValue"] == undefined && this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnFormat"] == undefined) {
                this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnValue"] = true;
                this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnLabel"] = false;
                this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnBoth"] = false;
                this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnFormat"] = [
                    {"return_value": this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnValue"]},
                    {"return_label": this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnLabel"]},
                    {"return_both": this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnBoth"]}
                ]
                this.context.setDisplayComponents(this.context.displayComponents);
                }

        }
        else if(this.context.displayComponents[this.props.groupFieldIndex] !== undefined && this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"] !== undefined && this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].length > 0) {            
            if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxVertical"] == undefined){
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxVertical"] = true; 
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxHorizontal"] = false;
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxLayout"] =  [   
                    {"vertical": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxVertical"]},
                    {"horizontal": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxHorizontal"]},
                ]
                this.context.setDisplayComponents(this.context.displayComponents);
            }
            if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxReturnValue"] == undefined && this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxReturnFormat"] == undefined) {
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxReturnValue"] = true;
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxReturnLabel"] = false;
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxReturnBoth"] = false;
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxReturnFormat"] = [
                    {"return_value": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxReturnValue"]},
                    {"return_label": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxReturnLabel"]},
                    {"return_both": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxReturnBoth"]}
                ]
                this.context.setDisplayComponents(this.context.displayComponents);
                }
        }
        else if(this.context.displayComponents[this.props.repeaterFieldIndex] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].length > 0) {            
            if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxVertical"] == undefined){
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxVertical"] = true; 
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxHorizontal"] = false;
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxLayout"] =  [   
                    {"vertical": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxVertical"]},
                    {"horizontal": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxHorizontal"]},
                ]
                this.context.setDisplayComponents(this.context.displayComponents);
            }
            if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxReturnValue"] == undefined 
            && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxReturnFormat"] == undefined) {
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxReturnValue"] = true;
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxReturnLabel"] = false;
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxReturnBoth"] = false;
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxReturnFormat"] = [
                    {"return_value": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxReturnValue"]},
                    {"return_label": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxReturnLabel"]},
                    {"return_both": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxReturnBoth"]}
                ]
                this.context.setDisplayComponents(this.context.displayComponents);
                }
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
            (this.context.displayComponents[this.props.checkboxIndex] !== undefined)  ?  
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
                        }
                    >                
                        <b><label className="nopadding" for="checkbox"><i className="fa fa-check-square float-left ml-3 mr-3" aria-hidden="true"></i>Checkbox: {(this.context.displayComponents[this.props.checkboxIndex]["checkboxLabel"] !== undefined) ? this.context.displayComponents[this.props.checkboxIndex]["checkboxLabel"] : ""}</label></b><br></br>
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
                                                    this.deleteCustomFields(this.context.displayComponents[this.props.checkboxIndex].field_index, this.context.displayComponents[this.props.checkboxIndex].checkboxName);
                                                    this.context.displayComponents.splice(this.props.checkboxIndex, 1); 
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
                                                    } 
                                                    (this.state.showCheckboxComponentFields) ? 
                                                        this.setState({showCheckboxComponentFields: false}) : 
                                                        this.setState({showCheckboxComponentFields: true})
                                                }
                                    } 
                        /> */}
                       {(this.context.displayComponents[this.props.checkboxIndex].flagclone === false)  ?
                    <i className="fa fa-clone float-right px-2"
                        style={{cursor: "pointer"}} 
                        onClick={(event) => {
                                                var setlabelname = false;
                                                var alterlabel;
                                                var labelcheckbox = this.context.displayComponents[this.props.checkboxIndex].checkboxLabel;
                                                if(this.context.displayComponents[this.props.checkboxIndex].checkboxtLabel !== undefined){
                                                    if(this.context.displayComponents[this.props.checkboxIndex].checkboxLabel.indexOf('copy') != -1){
                                                        setlabelname = true;
                                                        alterlabel = labelcheckbox.replace(labelcheckbox.slice(labelcheckbox.indexOf('copy'),labelcheckbox.length),'');
                                                    }
                                                    else{
                                                        setlabelname = false;
                                                    }
                                                }
                                                this.context.displayComponents.splice(this.props.checkboxIndex + 1, 0, {"field_name": "checkbox",
                                                "field_index" : `checkbox${this.props.checkboxIndex+1}-${this.makeid(5)}`,
                                                "cloneIndex" : this.context.displayComponents[this.props.checkboxIndex].cloneIndex + 1 ,
                                                "flagclone" : true,
                                                "checkboxLabel" : setlabelname ? 
                                                    alterlabel + 'copy' + this.context.displayComponents[this.props.checkboxIndex].cloneIndex
                                                : this.context.displayComponents[this.props.checkboxIndex].checkboxLabel+'copy'+ this.context.displayComponents[this.props.checkboxIndex].cloneIndex,
                                                "checkboxName" : this.context.displayComponents[this.props.checkboxIndex].checkboxName,
                                                "checkboxInstructions": this.context.displayComponents[this.props.checkboxIndex].checkboxInstructions,
                                                "checkboxRequired" : this.context.displayComponents[this.props.checkboxIndex].checkboxRequired,
                                                "checkboxChoices" : this.context.displayComponents[this.props.checkboxIndex].checkboxChoices,
                                                "checkboxAllowCustom" : this.context.displayComponents[this.props.checkboxIndex].checkboxAllowCustom,
                                                "checkboxDefaultValue" : this.context.displayComponents[this.props.checkboxIndex].checkboxDefaultValue,
                                                "checkboxLayout": this.context.displayComponents[this.props.checkboxIndex].checkboxLayout,
                                                "checkboxHorizontal": this.context.displayComponents[this.props.checkboxIndex].checkboxHorizontal,
                                                "checkboxVertical": this.context.displayComponents[this.props.checkboxIndex].checkboxVertical,
                                                "checkboxToggle": this.context.displayComponents[this.props.checkboxIndex].checkboxToggle,
                                                "checkboxReturnFormat": this.context.displayComponents[this.props.checkboxIndex].checkboxReturnFormat,
                                                "checkboxVertical": this.context.displayComponents[this.props.checkboxIndex].checkboxVertical,
                                                "checkboxHorizontal": this.context.displayComponents[this.props.checkboxIndex].checkboxHorizontal

                                            }); 
                                            this.context.displayComponents[this.props.checkboxIndex].cloneIndex++ ;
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
                            id="checkbox" 
                            name="checkbox" 
                            style={{display: (this.state.showCheckboxComponentFields) ? "none" : "block"}} 
                    />
                    {(this.state.showCheckboxComponentFields) ? */}
                    {(this.state.showSmartView) ?
                    <div className="container bg-light justify-content-md-center mt-2 pt-3">
                        <div className="text-center">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="checkboxlabel">Field Label</label>
                                <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        type="text" 
                                        id="checkboxlabel" 
                                        name="checkboxlabel"
                                        placeholder="Field Label"
                                        value={ this.context.displayComponents[this.props.checkboxIndex]["checkboxLabel"] } 
                                        onChange={(event) =>    {
                                                                    this.context.displayComponents[this.props.checkboxIndex]["checkboxLabel"] = event.target.value; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                }
                                />
                                <br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="checkboxname">Field Name</label>
                                <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        type="text" 
                                        id="checkboxname" 
                                        name="checkboxname"
                                        placeholder="Field Name"
                                        value={ this.context.displayComponents[this.props.checkboxIndex]["checkboxName"] } 
                                        onClick = {(event) => {
                                            if(this.context.displayComponents[this.props.checkboxIndex]["checkboxName"] === "" || this.context.displayComponents[this.props.checkboxIndex]["checkboxName"] === undefined) {
                                                this.context.displayComponents[this.props.checkboxIndex]["checkboxName"] = this.context.displayComponents[this.props.checkboxIndex]["checkboxLabel"].toLowerCase().replace(/ /g,"_");
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                        }}
                                        onChange={(event) =>    {
                                                                    this.context.displayComponents[this.props.checkboxIndex]["checkboxName"] = event.target.value; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                }
                                />
                                <br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="checkboxrequired">Mandatory</label>
                                <input 
                                        className="mt-1 ml-2"
                                        type="checkbox" 
                                        id="checkboxrequired" 
                                        name="checkboxrequired" 
                                        checked={ this.context.displayComponents[this.props.checkboxIndex]["checkboxRequired"] }
                                        onClick={(event)=>  { 
                                                                this.context.displayComponents[this.props.checkboxIndex]["checkboxRequired"] = event.target.checked; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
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
                            <div className="col-md-12 text-center ">
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label for="checkboxinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                    <textarea 
                                                className="form-control col-md-8" 
                                                id="checkboxinstructions" 
                                                name="checkboxinstructions" 
                                                rows="4" 
                                                cols="25"
                                                value={ this.context.displayComponents[this.props.checkboxIndex]["checkboxInstructions"] } 
                                                onChange={(event)=>  { 
                                                                        this.context.displayComponents[this.props.checkboxIndex]["checkboxInstructions"] = event.target.value;
                                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                                    }
                                                        } 
                                    />
                                    <br></br>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Choices</label>
                                    <textarea 
                                                className="form-control col-md-8" 
                                                id="checkoxTextarea2" 
                                                rows="3"
                                                value={ this.context.displayComponents[this.props.checkboxIndex]["checkboxChoices"] } 
                                                placeholder="Enter each choice on a new line."
                                                onChange={(event)=> {
                                                                        this.context.displayComponents[this.props.checkboxIndex]["checkboxChoices"] = event.target.value; 
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                    }
                                                        }
                                    />
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Create Dynamic Options </label>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className="switch">
                                            <input type="checkbox"
                                                    checked= { this.context.displayComponents[this.props.checkboxIndex]["checkboxAllowCustom"] } 
                                                    onClick={(event)=>  {   
                                                                            this.context.displayComponents[this.props.checkboxIndex]["checkboxAllowCustom"] = event.target.checked;
                                                                            if(event.target.checked){
                                                                                this.setState({allowCustom: "Yes"});                                                                            
                                                                            } 
                                                                            else { 
                                                                                this.setState({allowCustom: "No"}); 
                                                                            } 
                                                                        }
                                                            }
                                            />
                                            <span className="slider" style={{textAlign: (this.state.allowCustom == "Yes") ? "left" : "right",paddingLeft: (this.state.allowCustom == "Yes") ? "4px" : "0px",paddingRight: (this.state.allowCustom == "No") ? "4px" : "0px"}}>{this.state.allowCustom}</span>                                    
                                        </label> 
                                    </div> 
                                </div> 
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Default Value</label>
                                    <textarea 
                                                className="form-control col-md-8"
                                                id="checkboxTextarea3" 
                                                rows="3"
                                                value={ this.context.displayComponents[this.props.checkboxIndex]["checkboxDefaultValue"] } 
                                                onChange={(event) =>    {
                                                                            this.context.displayComponents[this.props.checkboxIndex]["checkboxDefaultValue"] = event.target.value;
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
                                                        }
                                    />
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Layout</label><br></br>
                                        <input 
                                                type="radio" 
                                                className="mr-2 my-auto"
                                                id="verticalcheckbox" 
                                                //checked={ this.context.displayComponents[this.props.checkboxIndex]["checkboxVertical"] } 
                                                checked={(this.context.displayComponents[this.props.checkboxIndex]["checkboxVertical"] == undefined) ? true : this.context.displayComponents[this.props.checkboxIndex]["checkboxVertical"] } 
                                                onClick={(event)=> {
                                                                    
                                                                        if(event.target.checked){ 
                                                                            this.context.displayComponents[this.props.checkboxIndex]["checkboxVertical"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.checkboxIndex]["checkboxHorizontal"] = false;
                                                                            this.context.displayComponents[this.props.checkboxIndex]["checkboxLayout"] =  [   
                                                                                {"vertical": this.context.displayComponents[this.props.checkboxIndex]["checkboxVertical"]},
                                                                                {"horizontal": this.context.displayComponents[this.props.checkboxIndex]["checkboxHorizontal"]},
                                                                            ]
                                                                            this.context.setDisplayComponents(this.context.displayComponents);  
                                                                        } 
                                                                    }
                                                        }
                                        />
                                        <label className="my-auto" for="verticalcheckbox">Vertical</label>
                                        <input 
                                                type="radio" 
                                                className="mr-2 ml-2 my-auto"
                                                id="horizontalcheckbox" 
                                                checked={ this.context.displayComponents[this.props.checkboxIndex]["checkboxHorizontal"] }
                                                onClick={(event)=> { 
                                                                        if(event.target.checked){
                                                                            this.context.displayComponents[this.props.checkboxIndex]["checkboxVertical"] = false; 
                                                                            this.context.displayComponents[this.props.checkboxIndex]["checkboxHorizontal"] = event.target.checked;
                                                                            this.context.displayComponents[this.props.checkboxIndex]["checkboxLayout"] =  [   
                                                                                {"vertical": this.context.displayComponents[this.props.checkboxIndex]["checkboxVertical"]},
                                                                                {"horizontal": this.context.displayComponents[this.props.checkboxIndex]["checkboxHorizontal"]},
                                                                            ]
                                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                                        } 
                                                                    }
                                                        }
                                        />
                                        <label className="my-auto" for="horizontalcheckbox">Horizontal</label>                                   
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Toggle</label>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className="switch">
                                            <input type="checkbox"
                                                    checked={ this.context.displayComponents[this.props.checkboxIndex]["checkboxToggle"] } 
                                                    onClick={(event)=>  {
                                                                            this.context.displayComponents[this.props.checkboxIndex]["checkboxToggle"] = event.target.checked;
                                                                            if(event.target.checked){
                                                                                this.setState({toggle: "Yes"}); 
                                                                                
                                                                            } 
                                                                            else {
                                                                                this.setState({toggle: "No"}); 
                                                                            } 
                                                                        }
                                                            }
                                            />
                                            <span className="slider" style={{textAlign: (this.state.toggle == "Yes") ? "left" : "right",paddingLeft: (this.state.toggle == "Yes") ? "4px" : "0px",paddingRight: (this.state.toggle == "No") ? "4px" : "0px"}}>{this.state.toggle}</span>    
                                        </label>
                                    </div>
                                </div> 
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Return Value</label><br></br>
                                        <input 
                                            type="radio" 
                                            className="mt-1 ml-2"
                                            id="valuecheckbox" 
                                            value="valuecheckbox"
                                            checked = {
                                               (this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnValue"] == undefined) 
                                               ? ((this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnFormat"] != undefined) ?
                    this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnValue"] = this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnFormat"][0]['return_value']
                    : true)
                    : this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnValue"]
                                            }
                                            onClick={(event) => { 
                                                                    if(event.target.checked) { 
                                                                        this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnValue"] = event.target.checked; 
                                                                        this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnLabel"] = false; 
                                                                        this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnBoth"] = false; 
                                                                        this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnFormat"] =  [   
                                                                            {"return_value": this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnValue"]},
                                                                            {"return_label": this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnLabel"]},
                                                                            {"return_both": this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnBoth"]}
                                                                        ]
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                    }
                                                                }
                                                    }
                                        />
                                        <label for="valuecheckbox">Value</label>
                                        <input 
                                            type="radio" 
                                            className="mt-1 ml-2"
                                            id="labelcheckbox" 
                                            value="valuecheckbox"
                                            //checked={ this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnLabel"] } 
                                            checked = {
                                                (this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnLabel"] == undefined) 
                                                ? ((this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnFormat"] != undefined) ?
                     this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnLabel"] = this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnFormat"][1]['return_label']
                     : true)
                     : this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnLabel"]
                                             }
                                            onClick={(event) => { 
                                                                    if(event.target.checked) { 
                                                                        this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnValue"] = false;
                                                                        this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnLabel"] = event.target.checked; 
                                                                        this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnBoth"] = false; 
                                                                        this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnFormat"] =  [   
                                                                            {"return_value": this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnValue"]},
                                                                            {"return_label": this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnLabel"]},
                                                                            {"return_both": this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnBoth"]}
                                                                        ]                                                                        
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                    }
                                                                }
                                                    }
                                        />                                                                    
                                        <label for="labelcheckbox">Label</label>
                                        <input 
                                                type="radio" 
                                                className="mt-1 ml-2"
                                                id="botharraycheckbox" 
                                                value="valuecheckbox" 
                                              //  checked={ this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnBoth"] } 
                                              checked = {
                                                (this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnBoth"] == undefined) 
                                                ? ((this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnFormat"] != undefined) ?
                     this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnBoth"] = this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnFormat"][2]['return_both']
                     : true)
                     : this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnBoth"]
                                             }
                                                onClick={(event) => { 
                                                                        if(event.target.checked) { 
                                                                            this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnValue"] = false; 
                                                                            this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnLabel"] = false; 
                                                                            this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnBoth"] = event.target.checked;
                                                                            this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnFormat"] =  [   
                                                                                {"return_value": this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnValue"]},
                                                                                {"return_label": this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnLabel"]},
                                                                                {"return_both": this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnBoth"]}
                                                                            ]
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        } 
                                                                    }
                                                        } 
                                        />
                                        <label for="botharraycheckbox">Both (Array)</label>
                                </div> 
                                {/* <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Conditional Logic</label>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className="switch">
                                            <input type="checkbox"
                                                    checked={ this.context.displayComponents[this.props.checkboxIndex]["checkboxConditionalLogic"] } 
                                                    onClick={(event)=>  { 
                                                                            this.context.displayComponents[this.props.checkboxIndex]["checkboxConditionalLogic"] = event.target.checked;
                                                                            console.log("Display Components", this.context.displayComponents); 
                                                                            if(event.target.checked){
                                                                                this.setState({conditionalLogic: "yes"});                                                              
                                                                            }
                                                                            else {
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
                                                            id="checkboxwrapperattributeswidth" 
                                                            name="checkboxwrapperattributeswidth"
                                                            value={ this.context.displayComponents[this.props.checkboxIndex]["checkboxWrapperAttributesWidth"] } 
                                                            onChange={(event)=> { 
                                                                                    this.context.displayComponents[this.props.checkboxIndex]["checkboxWrapperAttributesWidth"] = event.target.value; 
                                                                                    this.context.displayComponents[this.props.checkboxIndex]["checkboxWrapperAttributes"] =  [   
                                                                                        {"width": this.context.displayComponents[this.props.checkboxIndex]["checkboxWrapperAttributesWidth"]},
                                                                                        {"class": this.context.displayComponents[this.props.checkboxIndex]["checkboxWrapperAttributesClass"]},
                                                                                        {"id": this.context.displayComponents[this.props.checkboxIndex]["checkboxWrapperAttributesId"]}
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
                                                            id="checkboxwrapperattributesclass" 
                                                            name="checkboxwrapperattributesclass"
                                                            value={ this.context.displayComponents[this.props.checkboxIndex]["checkboxWrapperAttributesClass"] } 
                                                            onChange={(event)=> { 
                                                                                    this.context.displayComponents[this.props.checkboxIndex]["checkboxWrapperAttributesClass"] = event.target.value;
                                                                                    this.context.displayComponents[this.props.checkboxIndex]["checkboxWrapperAttributes"] =  [   
                                                                                        {"width": this.context.displayComponents[this.props.checkboxIndex]["checkboxWrapperAttributesWidth"]},
                                                                                        {"class": this.context.displayComponents[this.props.checkboxIndex]["checkboxWrapperAttributesClass"]},
                                                                                        {"id": this.context.displayComponents[this.props.checkboxIndex]["checkboxWrapperAttributesId"]}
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
                                                            id="checkboxwrapperattributesid" 
                                                            name="checkboxwrapperattributesid"
                                                            value={ this.context.displayComponents[this.props.checkboxIndex]["checkboxWrapperAttributesId"] } 
                                                            onChange={(event)=> { 
                                                                                    this.context.displayComponents[this.props.checkboxIndex]["checkboxWrapperAttributesId"] = event.target.value;
                                                                                    this.context.displayComponents[this.props.checkboxIndex]["checkboxWrapperAttributes"] =  [   
                                                                                        {"width": this.context.displayComponents[this.props.checkboxIndex]["checkboxWrapperAttributesWidth"]},
                                                                                        {"class": this.context.displayComponents[this.props.checkboxIndex]["checkboxWrapperAttributesClass"]},
                                                                                        {"id": this.context.displayComponents[this.props.checkboxIndex]["checkboxWrapperAttributesId"]}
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
                                                                (this.state.showCheckboxComponentFields) ? 
                                                                    this.setState({showCheckboxComponentFields: false}) : 
                                                                    this.setState({showCheckboxComponentFields: true}); 
                                                            }
                                                } 
                                >
                                    Close Field
                                </button>   */}
                            </div>     
                        </div>
                    </div>
                    :"" }  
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
                        }
                    >                
                        <label className="nopadding" for="checkbox"><i className="fa fa-check-square float-left ml-3 mr-3" aria-hidden="true"></i>Checkbox: {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxLabel"] !== undefined) ? this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxLabel"] : ""}</label><br></br>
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
                                                    this.deleteSubGroupCustomFields(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex].field_index, this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex].checkboxName, this.props.groupFieldIndex);
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupCheckboxIndex, 1); 
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                }
                                    }
                        />
                        {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex].flagclone === false)  ?
                        <i className="fa fa-clone px-2" 
                            style={{cursor: "pointer"}}
                            onClick={(event) => {
                                var setlabelname = false;
                                var alterlabel;
                                var labelcheckbox = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex].checkboxLabel;
                                if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex].checkboxtLabel !== undefined){
                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex].checkboxLabel.indexOf('copy') != -1){
                                        setlabelname = true;
                                        alterlabel = labelcheckbox.replace(labelcheckbox.slice(labelcheckbox.indexOf('copy'),labelcheckbox.length),'');
                                    }
                                    else{
                                        setlabelname = false;
                                    }
                                }
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupCheckboxIndex + 1 , 0, {"field_name": "checkbox",
                                                    "field_index" : `checkbox${this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]+1}-${this.makeid(5)}`,
                                                    "cloneIndex" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex].cloneIndex + 1 ,
                                                    "flagclone" : true,
                                                    "checkboxLabel" : setlabelname ? 
                                                        alterlabel + 'copy' + this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex].cloneIndex
                                                    : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex].checkboxLabel+'copy'+ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex].cloneIndex,
                                                    "checkboxName" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex].checkboxName,
                                                    "checkboxInstructions": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex].checkboxInstructions,
                                                    "checkboxRequired" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex].checkboxRequired,
                                                    "checkboxChoices" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex].checkboxChoices,
                                                    "checkboxAllowCustom" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex].checkboxAllowCustom,
                                                    "checkboxDefaultValue" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex].checkboxDefaultValue,
                                                    "checkboxLayout": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex].checkboxLayout,
                                                    "checkboxHorizontal": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex].checkboxHorizontal,
                                                    "checkboxVertical": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex].checkboxVertical,
                                                    "checkboxToggle": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex].checkboxToggle,
                                                    "checkboxReturnFormat": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex].checkboxReturnFormat
                                                }); 
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex].cloneIndex++ ;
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
                    <div className="container bg-light justify-content-md-center mt-2 pt-3">
                        <div className="text-center">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="checkboxlabel">Field Label</label>
                                <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        type="text" 
                                        id="checkboxlabel" 
                                        name="checkboxlabel"
                                        placeholder="Field Label"
                                        value={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxLabel"] } 
                                        onChange={(event) =>    {
                                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxLabel"] = event.target.value; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents); 
                                                                }
                                                }
                                />
                                <br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="checkboxname">Field Name</label>
                                <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        type="text" 
                                        id="checkboxname" 
                                        name="checkboxname"
                                        placeholder="Field Name"
                                        value={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxName"] } 
                                        onClick = {(event) => {
                                            if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxName"] === "" || this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxName"] === undefined) {
                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxName"] = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxLabel"].toLowerCase().replace(/ /g,"_");
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                        }}
                                        onChange={(event) =>    {
                                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxName"] = event.target.value; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                }
                                />
                                <br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="checkboxrequired">Mandatory</label>
                                <input 
                                        className="mt-1 ml-2"
                                        type="checkbox" 
                                        id="checkboxrequired" 
                                        name="checkboxrequired" 
                                        checked={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxRequired"] }
                                        onClick={(event)=>  { 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxRequired"] = event.target.checked; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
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
                            <div className="col-md-12 text-center ">
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label for="checkboxinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                    <textarea 
                                                className="form-control col-md-8" 
                                                id="checkboxinstructions" 
                                                name="checkboxinstructions" 
                                                rows="4" 
                                                cols="25"
                                                value={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxInstructions"] } 
                                                onChange={(event)=>  { 
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxInstructions"] = event.target.value;
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                    }
                                                        } 
                                    />
                                    <br></br>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Choices</label>
                                    <textarea 
                                                className="form-control col-md-8" 
                                                id="checkoxTextarea2" 
                                                rows="3"
                                                value={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxChoices"] } 
                                                placeholder="Enter each choice on a new line."
                                                onChange={(event)=> {
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxChoices"] = event.target.value; 
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                    }
                                                        }
                                    />
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Create Dynamic Options </label>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className="switch">
                                            <input type="checkbox"
                                                    checked= { this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxAllowCustom"] } 
                                                    onClick={(event)=>  {   
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxAllowCustom"] = event.target.checked;
                                                                            if(event.target.checked){
                                                                                this.setState({allowCustom: "Yes"});                                                                            
                                                                            } 
                                                                            else { 
                                                                                this.setState({allowCustom: "No"}); 
                                                                            } 
                                                                        }
                                                            }
                                            />
                                            <span className="slider" style={{textAlign: (this.state.allowCustom == "Yes") ? "left" : "right",paddingLeft: (this.state.allowCustom == "Yes") ? "4px" : "0px",paddingRight: (this.state.allowCustom == "No") ? "4px" : "0px"}}>{this.state.allowCustom}</span>                                    
                                        </label> 
                                    </div> 
                                </div> 
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Default Value</label>
                                    <textarea 
                                                className="form-control col-md-8"
                                                id="checkboxTextarea3" 
                                                rows="3"
                                                value={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxDefaultValue"] } 
                                                onChange={(event) =>    {
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxDefaultValue"] = event.target.value;
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        }
                                                        }
                                    />
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Layout</label><br></br>
                                        <input 
                                                type="radio" 
                                                className="mr-2 my-auto"
                                                id="verticalcheckbox" 
                                                //checked={ this.context.displayComponents[this.props.checkboxIndex]["checkboxVertical"] } 
                                                checked={(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxVertical"] == undefined) ? true : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxVertical"] } 
                                                onClick={(event)=> {
                                                                    
                                                                        if(event.target.checked){ 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxVertical"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxHorizontal"] = false;
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxLayout"] =  [   
                                                                                {"vertical": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxVertical"]},
                                                                                {"horizontal": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxHorizontal"]},
                                                                            ]
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        } 
                                                                    }
                                                        }
                                        />
                                        <label className="my-auto" for="verticalcheckbox">Vertical</label>
                                        <input 
                                                type="radio" 
                                                className="mr-2 ml-2 my-auto"
                                                id="horizontalcheckbox" 
                                                checked={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxHorizontal"] }
                                                onClick={(event)=> { 
                                                                        if(event.target.checked){
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxVertical"] = false; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxHorizontal"] = event.target.checked;
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxLayout"] =  [   
                                                                                {"vertical": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxVertical"]},
                                                                                {"horizontal": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxHorizontal"]},
                                                                            ]
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        } 
                                                                    }
                                                        }
                                        />
                                        <label className="my-auto" for="horizontalcheckbox">Horizontal</label>                                   
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Toggle</label>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className="switch">
                                            <input type="checkbox"
                                                    checked={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxToggle"] } 
                                                    onClick={(event)=>  {
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxToggle"] = event.target.checked;
                                                                            if(event.target.checked){
                                                                                this.setState({toggle: "Yes"}); 
                                                                                
                                                                            } 
                                                                            else {
                                                                                this.setState({toggle: "No"}); 
                                                                            } 
                                                                        }
                                                            }
                                            />
                                            <span className="slider" style={{textAlign: (this.state.toggle == "Yes") ? "left" : "right",paddingLeft: (this.state.toggle == "Yes") ? "4px" : "0px",paddingRight: (this.state.toggle == "No") ? "4px" : "0px"}}>{this.state.toggle}</span>     
                                        </label>
                                    </div>
                                </div> 
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Return Value</label><br></br>
                                        <input 
                                            type="radio" 
                                            className="mt-1 ml-2"
                                            id="valuecheckbox" 
                                            value="valuecheckbox"
                                            //checked={ this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnValue"] } 
                                            checked = {
                                               (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxReturnValue"] == undefined) 
                                               ? ((this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxReturnFormat"] != undefined) ?
                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxReturnValue"] = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxReturnFormat"][0]['return_value']
                    : true)
                    : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxReturnValue"]
                                            }
                                            onClick={(event) => { 
                                                                    if(event.target.checked) { 
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxReturnValue"] = event.target.checked; 
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxReturnLabel"] = false; 
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxReturnBoth"] = false; 
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxReturnFormat"] =  [   
                                                                            {"return_value": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxReturnValue"]},
                                                                            {"return_label": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxReturnLabel"]},
                                                                            {"return_both": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxReturnBoth"]}
                                                                        ]
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                    }
                                                                }
                                                    }
                                        />
                                        <label for="valuecheckbox">Value</label>
                                        <input 
                                            type="radio" 
                                            className="mt-1 ml-2"
                                            id="labelcheckbox" 
                                            value="valuecheckbox"
                                            //checked={ this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnLabel"] } 
                                            checked = {
                                                (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxReturnLabel"] == undefined) 
                                                ? ((this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxReturnFormat"] != undefined) ?
                     this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxReturnLabel"] = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxReturnFormat"][1]['return_label']
                     : true)
                     : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxReturnLabel"]
                                             }
                                            onClick={(event) => { 
                                                                    if(event.target.checked) { 
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxReturnValue"] = false;
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxReturnLabel"] = event.target.checked; 
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxReturnBoth"] = false; 
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxReturnFormat"] =  [   
                                                                            {"return_value": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxReturnValue"]},
                                                                            {"return_label": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxReturnLabel"]},
                                                                            {"return_both": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxReturnBoth"]}
                                                                        ]                                                                        
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                    }
                                                                }
                                                    }
                                        />                                                                    
                                        <label for="labelcheckbox">Label</label>
                                        <input 
                                                type="radio" 
                                                className="mt-1 ml-2"
                                                id="botharraycheckbox" 
                                                value="valuecheckbox" 
                                              //  checked={ this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnBoth"] } 
                                              checked = {
                                                (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxReturnBoth"] == undefined) 
                                                ? ((this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxReturnFormat"] != undefined) ?
                     this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxReturnBoth"] = 
                     this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxReturnFormat"][2]['return_both']
                     : true)
                     : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxReturnBoth"]
                                             }
                                                onClick={(event) => { 
                                                                        if(event.target.checked) { 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxReturnValue"] = false; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxReturnLabel"] = false; 
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxReturnBoth"] = event.target.checked;
                                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxReturnFormat"] =  [   
                                                                                {"return_value": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxReturnValue"]},
                                                                                {"return_label": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxReturnLabel"]},
                                                                                {"return_both": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupCheckboxIndex]["checkboxReturnBoth"]}
                                                                            ]
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                            // this.context.displayComponents[this.props.checkboxIndex]["checkboxreturn"] = [{"value" : this.context.displayComponents[this.props.checkboxIndex]["checkboxvalue"]}, {"label": this.context.displayComponents[this.props.checkboxIndex]["checkboxlabel"]}, {"bothArray": this.context.displayComponents[this.props.checkboxIndex]["checkboxboth"]} ]; this.context.setReturnValueCheckBoxArray(this.context.displayComponents[this.props.checkboxIndex]["checkboxreturn"]); 
                                                                        } 
                                                                    }
                                                        } 
                                        />
                                        <label for="botharraycheckbox">Both (Array)</label>
                                </div>
                            </div>    
                        </div>
                    </div>
                    :"" }  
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
                        }
                    >                
                        <label className="nopadding" for="checkbox"><i className="fa fa-check-square float-left ml-3 mr-3" aria-hidden="true"></i>Checkbox: {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxLabel"] !== undefined) ? this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxLabel"] : ""}</label><br></br>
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
                                                    this.deleteSubRepeaterCustomFields(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex].field_index, this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex].checkboxName, this.props.repeaterFieldIndex);
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterCheckboxIndex, 1); 
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                }
                                    }
                        />
                        {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["flagclone"] === false)
                        ?
                        <i className="fa fa-clone px-2" 
                            style={{cursor: "pointer"}}
                            onClick={(event) => {
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterCheckboxIndex, 0, {"field_name": "checkbox"}); 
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
                    <div className="container bg-light justify-content-md-center mt-2 pt-3">
                        <div className="text-center">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="checkboxlabel">Field Label</label>
                                <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        type="text" 
                                        id="checkboxlabel" 
                                        name="checkboxlabel"
                                        placeholder="Field Label"
                                        value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxLabel"] } 
                                        onChange={(event) =>    {
                                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxLabel"] = event.target.value; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents); 
                                                                }
                                                }
                                />
                                <br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="checkboxname">Field Name</label>
                                <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        type="text" 
                                        id="checkboxname" 
                                        name="checkboxname"
                                        placeholder="Field Name"
                                        value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxName"] } 
                                        onClick = {(event) => {
                                            console.log("Text Name", this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxName"]);
                                            if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxName"] === "" || this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxName"] === undefined) {
                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxName"] = this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxLabel"].toLowerCase().replace(/ /g,"_");
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                        }}
                                        onChange={(event) =>    {
                                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxName"] = event.target.value; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents); 
                                                                }
                                                }
                                />
                                <br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="checkboxrequired">Mandatory</label>
                                <input 
                                        className="mt-1 ml-2"
                                        type="checkbox" 
                                        id="checkboxrequired" 
                                        name="checkboxrequired" 
                                        checked={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxRequired"] }
                                        onClick={(event)=>  { 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxRequired"] = event.target.checked; 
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
                            <div className="col-md-12 text-center ">
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label for="checkboxinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                    <textarea 
                                                className="form-control col-md-8" 
                                                id="checkboxinstructions" 
                                                name="checkboxinstructions" 
                                                rows="4" 
                                                cols="25"
                                                value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxInstructions"] } 
                                                onChange={(event)=>  { 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxInstructions"] = event.target.value;
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                        console.log("Display Components", this.context.displayComponents); 
                                                                    }
                                                        } 
                                    />
                                    <br></br>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Choices</label>
                                    <textarea 
                                                className="form-control col-md-8" 
                                                id="checkoxTextarea2" 
                                                rows="3"
                                                value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxChoices"] } 
                                                placeholder="Enter each choice on a new line."
                                                onChange={(event)=> {
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxChoices"] = event.target.value; 
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                    }
                                                        }
                                    />
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Create Dynamic Options </label>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className="switch">
                                            <input type="checkbox"
                                                    checked= { this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxAllowCustom"] } 
                                                    onClick={(event)=>  {   
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxAllowCustom"] = event.target.checked;
                                                                            if(event.target.checked){
                                                                                this.setState({allowCustom: "Yes"});                                                                            
                                                                            } 
                                                                            else { 
                                                                                this.setState({allowCustom: "No"}); 
                                                                            } 
                                                                        }
                                                            }
                                            />
                                            <span className="slider" style={{textAlign: (this.state.allowCustom == "Yes") ? "left" : "right",paddingLeft: (this.state.allowCustom == "Yes") ? "4px" : "0px",paddingRight: (this.state.allowCustom == "No") ? "4px" : "0px"}}>{this.state.allowCustom}</span>                                    
                                        </label> 
                                    </div> 
                                </div> 
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Default Value</label>
                                    <textarea 
                                                className="form-control col-md-8"
                                                id="checkboxTextarea3" 
                                                rows="3"
                                                value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxDefaultValue"] } 
                                                onChange={(event) =>    {
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxDefaultValue"] = event.target.value;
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
                                                className="mr-2 my-auto"
                                                id="verticalcheckbox" 
                                                //checked={ this.context.displayComponents[this.props.checkboxIndex]["checkboxVertical"] } 
                                                checked={(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxVertical"] == undefined) ? true : this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxVertical"] } 
                                                onClick={(event)=> {
                                                                    
                                                                        if(event.target.checked){ 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxVertical"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxHorizontal"] = false;
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxLayout"] =  [   
                                                                                {"vertical": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxVertical"]},
                                                                                {"horizontal": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxHorizontal"]},
                                                                            ]
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                            console.log("Display Components", this.context.displayComponents);  
                                                                        } 
                                                                    }
                                                        }
                                        />
                                        <label className="my-auto" for="verticalcheckbox">Vertical</label>
                                        <input 
                                                type="radio" 
                                                className="mr-2 ml-2 my-auto"
                                                id="horizontalcheckbox" 
                                                checked={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxHorizontal"] }
                                                onClick={(event)=> { 
                                                                        if(event.target.checked){
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxVertical"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxHorizontal"] = event.target.checked;
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxLayout"] =  [   
                                                                                {"vertical": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxVertical"]},
                                                                                {"horizontal": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxHorizontal"]},
                                                                            ]
                                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                                            console.log("Display Components", this.context.displayComponents); 
                                                                        } 
                                                                    }
                                                        }
                                        />
                                        <label className="my-auto" for="horizontalcheckbox">Horizontal</label>                                   
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Toggle</label>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className="switch">
                                            <input type="checkbox"
                                                    checked={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxToggle"] } 
                                                    onClick={(event)=>  {
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxToggle"] = event.target.checked;
                                                                            if(event.target.checked){
                                                                                this.setState({toggle: "Yes"}); 
                                                                                
                                                                            } 
                                                                            else {
                                                                                this.setState({toggle: "No"}); 
                                                                            } 
                                                                        }
                                                            }
                                            />
                                            <span className="slider" style={{textAlign: (this.state.toggle == "Yes") ? "left" : "right",paddingLeft: (this.state.toggle == "Yes") ? "4px" : "0px",paddingRight: (this.state.toggle == "No") ? "4px" : "0px"}}>{this.state.toggle}</span>      
                                        </label>
                                    </div>
                                </div> 
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Return Value</label><br></br>
                                        <input 
                                            type="radio" 
                                            className="mt-1 ml-2"
                                            id="valuecheckbox" 
                                            value="valuecheckbox"
                                            checked = {
                                               (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxReturnValue"] == undefined) 
                                               ? ((this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxReturnFormat"] != undefined) ?
                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxReturnValue"] = 
                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxReturnFormat"][0]['return_value']
                    : true)
                    : this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxReturnValue"]
                                            }
                                            onClick={(event) => { 
                                                                    if(event.target.checked) { 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxReturnValue"] = event.target.checked; 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxReturnLabel"] = false; 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxReturnBoth"] = false; 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxReturnFormat"] =  [   
                                                                            {"return_value": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxReturnValue"]},
                                                                            {"return_label": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxReturnLabel"]},
                                                                            {"return_both": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxReturnBoth"]}
                                                                        ]
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                    }
                                                                }
                                                    }
                                        />
                                        <label for="valuecheckbox">Value</label>
                                        <input 
                                            type="radio" 
                                            className="mt-1 ml-2"
                                            id="labelcheckbox" 
                                            value="valuecheckbox"
                                            checked = {
                                                (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxReturnLabel"] == undefined) 
                                                ? ((this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxReturnFormat"] != undefined) ?
                     this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxReturnLabel"] = 
                     this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxReturnFormat"][1]['return_label']
                     : true)
                     : this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxReturnLabel"]
                                             }
                                            onClick={(event) => { 
                                                                    if(event.target.checked) { 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxReturnValue"] = false;
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxReturnLabel"] = event.target.checked; 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxReturnBoth"] = false; 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxReturnFormat"] =  [   
                                                                            {"return_value": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxReturnValue"]},
                                                                            {"return_label": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxReturnLabel"]},
                                                                            {"return_both": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxReturnBoth"]}
                                                                        ]                                                                        
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                    }
                                                                }
                                                    }
                                        />                                                                    
                                        <label for="labelcheckbox">Label</label>
                                        <input 
                                                type="radio" 
                                                className="mt-1 ml-2"
                                                id="botharraycheckbox" 
                                                value="valuecheckbox" 
                                              checked = {
                                                (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxReturnBoth"] == undefined) 
                                                ? ((this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxReturnFormat"] != undefined) ?
                     this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxReturnBoth"] = 
                     this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxReturnFormat"][2]['return_both']
                     : true)
                     : this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxReturnBoth"]
                                             }
                                                onClick={(event) => { 
                                                                        if(event.target.checked) { 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxReturnValue"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxReturnLabel"] = false; 
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxReturnBoth"] = event.target.checked;
                                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxReturnFormat"] =  [   
                                                                                {"return_value": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxReturnValue"]},
                                                                                {"return_label": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxReturnLabel"]},
                                                                                {"return_both": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterCheckboxIndex]["checkboxReturnBoth"]}
                                                                            ]
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                        } 
                                                                    }
                                                        } 
                                        />
                                        <label for="botharraycheckbox">Both (Array)</label>
                                </div> 
                            </div>     
                        </div>
                    </div>
                    :"" }  
                </div>
            : ""
        );
    }
}