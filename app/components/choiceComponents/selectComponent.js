import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import Select from 'react-select';
import axios from 'axios';

export default class SelectComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showSelectComponentFields: false,
            showSmartView: false,
            showAdvancedView: false,
            allowNull: "No",
            selectMultipleValues: "No",
            conditionalLogic: "no",
            stylisedUI: "no",
            showCloseField: false,
            deletedCustomFieldStatus: false,
        }
        this.optionsReturnFormat = [
            {
                options: [
                    { label: "Value", value: "Value" },
                    { label: "Label", value: "Label"},
                    { label: "Both (Array)", value: "Both (Array)" }
                ]
            }
        ];
    }

    componentDidMount() {
        if(this.context.displayComponents[this.props.selectIndex] !== undefined) {
            if(this.context.displayComponents[this.props.selectIndex]["selectReturnValue"] == undefined &&
            this.context.displayComponents[this.props.selectIndex]["selectReturnFormat"] == undefined) {
                this.context.displayComponents[this.props.selectIndex]["selectReturnValue"] = true;
                this.context.displayComponents[this.props.selectIndex]["selectReturnLabel"] = false;  
                this.context.displayComponents[this.props.selectIndex]["selectReturnBoth"] = false; 
                this.context.displayComponents[this.props.selectIndex]["selectReturnFormat"] =  [   
                    {"return_value": this.context.displayComponents[this.props.selectIndex]["selectReturnValue"]},
                    {"return_label": this.context.displayComponents[this.props.selectIndex]["selectReturnLabel"]},
                    {"return_both": this.context.displayComponents[this.props.selectIndex]["selectReturnBoth"]}
                ]
                    this.context.setDisplayComponents(this.context.displayComponents);
            }
        }
        if(this.context.displayComponents[this.props.groupFieldIndex] !== undefined && 
            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"] !== undefined && 
            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].length > 0){
                if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectReturnValue"] == undefined
                && this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectReturnFormat"] == undefined){
                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectReturnValue"] = true;
                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectReturnLabel"] = false;  
                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectReturnBoth"] = false; 
                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectReturnFormat"] =  [   
                        {"return_value": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectReturnValue"]},
                        {"return_label": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectReturnLabel"]},
                        {"return_both": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectReturnBoth"]}
                    ]
                    this.context.setDisplayComponents(this.context.displayComponents);
                }
        }
        if(this.context.displayComponents[this.props.repeaterFieldIndex] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"] !== undefined && 
        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].length > 0){
            if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectReturnValue"] == undefined &&
            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectReturnFormat"] == undefined){
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectReturnValue"] = true;
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectReturnLabel"] = false;  
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectReturnBoth"] = false; 
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectReturnFormat"] =  [   
                    {"return_value": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectReturnValue"]},
                    {"return_label": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectReturnLabel"]},
                    {"return_both": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectReturnBoth"]}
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

    render() {
        return(
            (this.context.displayComponents[this.props.selectIndex] !== undefined)  ?  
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
                        <b><label className="nopadding" for="select"><i className="fa fa-check float-left ml-3 mr-3" aria-hidden="true"></i> Select: {(this.context.displayComponents[this.props.selectIndex]["selectLabel"] !== undefined) ? this.context.displayComponents[this.props.selectIndex]["selectLabel"] : ""}</label></b><br></br>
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
                                                    this.deleteCustomFields(this.context.displayComponents[this.props.selectIndex].field_index, this.context.displayComponents[this.props.selectIndex].selectName);
                                                    this.context.displayComponents.splice(this.props.selectIndex, 1); 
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
                                                    (this.state.showSelectComponentFields) ? 
                                                        this.setState({showSelectComponentFields: false}) : 
                                                        this.setState({showSelectComponentFields: true})
                                                }
                                    } 
                        /> */}
                        {(this.context.displayComponents[this.props.selectIndex].flagclone === false)  ?
                    <i className="fa fa-clone float-right px-2"
                        style={{cursor: "pointer"}} 
                        onClick={(event) => {
                                                var setlabelname = false;
                                                var alterlabel;
                                                var labelselect = this.context.displayComponents[this.props.selectIndex].selectLabel;
                                                if(this.context.displayComponents[this.props.selectIndex].selecttLabel !== undefined){
                                                    if(this.context.displayComponents[this.props.selectIndex].selectLabel.indexOf('copy') != -1){
                                                        setlabelname = true;
                                                        alterlabel = labelselect.replace(labelselect.slice(labelselect.indexOf('copy'),labelselect.length),'');
                                                    }
                                                    else{
                                                        setlabelname = false;
                                                    }
                                                }
                                                this.context.displayComponents.splice(this.props.selectIndex + 1, 0, {"field_name": "select",
                                                "field_index" : `select${this.props.selectIndex+1}-${this.makeid(5)}`,
                                                "cloneIndex" : this.context.displayComponents[this.props.selectIndex].cloneIndex + 1 ,
                                                "flagclone" : true,
                                                "selectLabel" : setlabelname ? 
                                                    alterlabel + 'copy' + this.context.displayComponents[this.props.selectIndex].cloneIndex
                                                : this.context.displayComponents[this.props.selectIndex].selectLabel+'copy'+ this.context.displayComponents[this.props.selectIndex].cloneIndex,
                                                "selectName" : this.context.displayComponents[this.props.selectIndex].selectName,
                                                "selectInstructions": this.context.displayComponents[this.props.selectIndex].selectInstructions,
                                                "selectRequired" : this.context.displayComponents[this.props.selectIndex].selectRequired,
                                                "selectChoices" : this.context.displayComponents[this.props.selectIndex].selectChoices,
                                                "selectDefaultValue" : this.context.displayComponents[this.props.selectIndex].selectDefaultValue,
                                                "selectAllowNull" : this.context.displayComponents[this.props.selectIndex].selectAllowNull,
                                                "selectMultipleValues": this.context.displayComponents[this.props.selectIndex].selectMultipleValues,
                                                "selectReturnFormat": this.context.displayComponents[this.props.selectIndex].selectReturnFormat
                                            }); 
                                            this.context.displayComponents[this.props.selectIndex].cloneIndex++ ;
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
                            id="select" 
                            name="select" 
                            style={{display: (this.state.showSelectComponentFields) ? "none" : "block"}} 
                    />
                    {(this.state.showSelectComponentFields) ? */}
                    {(this.state.showSmartView) ?
                    <div className="container bg-light justify-content-md-center mt-2 pt-3">
                        <div className="text-center">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="selectlabel">Field Label</label>
                                <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        type="text" 
                                        id="selectlabel" 
                                        placeholder="Field Label"
                                        name="selectlabel"
                                        value={ this.context.displayComponents[this.props.selectIndex]["selectLabel"] } 
                                        onChange={(event) =>    {
                                                                    this.context.displayComponents[this.props.selectIndex]["selectLabel"] = event.target.value;
                                                                    this.context.setDisplayComponents(this.context.displayComponents); 
                                                                    console.log("Display Components", this.context.displayComponents); 
                                                                }
                                                }
                                />
                                <br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="selectname">Field Name</label>
                                <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        type="text" 
                                        id="selectname" 
                                        name="selectname"
                                        placeholder="Field Name"
                                        value={ this.context.displayComponents[this.props.selectIndex]["selectName"] } 
                                        onClick = {(event) => {
                                            console.log("Text Name", this.context.displayComponents[this.props.selectIndex]["selectName"]);
                                            if(this.context.displayComponents[this.props.selectIndex]["selectName"] === "" || this.context.displayComponents[this.props.selectIndex]["selectName"] === undefined) {
                                                this.context.displayComponents[this.props.selectIndex]["selectName"] = this.context.displayComponents[this.props.selectIndex]["selectLabel"].toLowerCase().replace(/ /g,"_");
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                        }}
                                        onChange={(event) =>    {
                                                                    this.context.displayComponents[this.props.selectIndex]["selectName"] = event.target.value;
                                                                    this.context.setDisplayComponents(this.context.displayComponents);  
                                                                    console.log("Display Components", this.context.displayComponents); 
                                                                }
                                                }
                                />
                                <br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="selectrequired">Mandatory</label>
                                <input 
                                        className="mt-1 ml-2" 
                                        type="checkbox" 
                                        id="selectrequired" 
                                        name="selectrequired" 
                                        checked={ this.context.displayComponents[this.props.selectIndex]["selectRequired"] }
                                        onClick={(event)=>  { 
                                                                this.context.displayComponents[this.props.selectIndex]["selectRequired"] = event.target.checked;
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
                                    <label for="selectinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                    <textarea 
                                                className="form-control col-md-8" 
                                                id="selectInstructions" 
                                                name="selectInstructions" 
                                                rows="4" 
                                                cols="25"
                                                value={ this.context.displayComponents[this.props.selectIndex]["selectInstructions"] } 
                                                onChange={(event)=>  { 
                                                                        this.context.displayComponents[this.props.selectIndex]["selectInstructions"] = event.target.value;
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
                                                id="selectTextarea2" 
                                                rows="3"
                                                value={ this.context.displayComponents[this.props.selectIndex]["selectChoices"] } 
                                                placeholder="Enter each choice on a new line."
                                                onChange={(event)=> {   
                                                                        this.context.displayComponents[this.props.selectIndex]["selectChoices"] = event.target.value
                                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                    }
                                                        }
                                    />
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Default Value</label>
                                    <textarea 
                                                className="form-control col-md-8"
                                                id="selectTextarea3" 
                                                rows="3"
                                                value={ this.context.displayComponents[this.props.selectIndex]["selectDefaultValue"] }  
                                                onChange={(event)=> {
                                                                        this.context.displayComponents[this.props.selectIndex]["selectDefaultValue"] = event.target.value; 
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
                                            <input type="checkbox"
                                                checked={ this.context.displayComponents[this.props.selectIndex]["selectAllowNull"] } 
                                                onClick={(event)=>  {
                                                                        this.context.displayComponents[this.props.selectIndex]["selectAllowNull"] = event.target.checked; 
                                                                        if(event.target.checked){
                                                                            this.setState({allowNull: "Yes"});                                                                    
                                                                        } 
                                                                        else {
                                                                            this.setState({allowNull: "No"}); 
                                                                        }  
                                                                    }
                                                        }
                                            />
                                            <span className="slider" style={{textAlign: (this.state.allowNull == "Yes") ? "left" : "right",paddingLeft: (this.state.allowNull == "Yes") ? "4px" : "0px",paddingRight: (this.state.allowNull == "No") ? "4px" : "0px"}}>{this.state.allowNull}</span>
                                        </label>
                                    </div>
                                </div> 
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Select multiple values?</label>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className="switch">
                                            <input type="checkbox"
                                                checked={this.context.displayComponents[this.props.selectIndex]["selectMultipleValues"]} 
                                                onClick={(event)=>  {
                                                                        this.context.displayComponents[this.props.selectIndex]["selectMultipleValues"] = event.target.checked;  
                                                                        if(event.target.checked){
                                                                            this.setState({selectMultipleValues: "Yes"});                                                                     
                                                                        } 
                                                                        else {
                                                                            this.setState({selectMultipleValues: "No"}); 
                                                                        }  
                                                                    }
                                                        }
                                            />
                                            <span className="slider" style={{textAlign: (this.state.selectMultipleValues == "Yes") ? "left" : "right",paddingLeft: (this.state.selectMultipleValues == "Yes") ? "4px" : "0px",paddingRight: (this.state.selectMultipleValues == "No") ? "4px" : "0px"}}>{this.state.selectMultipleValues}</span>
                                        </label>
                                    </div>
                                </div>
                                {/* <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Stylised UI</label>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className="switch">
                                            <input type="checkbox"
                                                    checked={ this.context.displayComponents[this.props.selectIndex]["selectStylisedUI"] } 
                                                    onClick={(event)=>  {
                                                                            this.context.displayComponents[this.props.selectIndex]["selectStylisedUI"] = event.target.checked;
                                                                            console.log("Display Components", this.context.displayComponents); 
                                                                            if(event.target.checked) {
                                                                                this.setState({stylisedUI: "yes"});                                                                         
                                                                            } 
                                                                            else {
                                                                                this.setState({stylisedUI: "no"}); 
                                                                            } 
                                                                        }
                                                            }
                                            />
                                            <span className="slider" style={{textAlign: (this.state.stylisedUI == "yes") ? "left" : "right"}}>{this.state.stylisedUI}</span>
                                        </label>
                                    </div>
                                </div> */}
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Return Value</label><br></br>
                                    <input 
                                        type = "radio"         
                                        className = "mt-1 ml-2"
                                        id = "returnvalueselect"
                                        name = "returnformat"
                                        value = "returnvalueselect"
                                        checked = {(this.context.displayComponents[this.props.selectIndex]["selectReturnValue"] == undefined) 
                                        ? ((this.context.displayComponents[this.props.selectIndex]["selectReturnFormat"] != undefined) ?
                                         this.context.displayComponents[this.props.selectIndex]["selectReturnValue"] = this.context.displayComponents[this.props.selectIndex]["selectReturnFormat"][0]['return_value']
                                        : true)
                                        : this.context.displayComponents[this.props.selectIndex]["selectReturnValue"]}
                                        onClick = {(event) => {
                                            if(event.target.checked) {
                                                this.context.displayComponents[this.props.selectIndex]["selectReturnValue"] = event.target.checked;
                                                this.context.displayComponents[this.props.selectIndex]["selectReturnLabel"] = false;  
                                                this.context.displayComponents[this.props.selectIndex]["selectReturnBoth"] = false; 
                                                this.context.displayComponents[this.props.selectIndex]["selectReturnFormat"] =  [   
                                                    {"return_value": this.context.displayComponents[this.props.selectIndex]["selectReturnValue"]},
                                                    {"return_label": this.context.displayComponents[this.props.selectIndex]["selectReturnLabel"]},
                                                    {"return_both": this.context.displayComponents[this.props.selectIndex]["selectReturnBoth"]}
                                                ]
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            } 
                                        }}
                                    />
                                    <label for = "returnvalueselect">Value</label>
                                    <input 
                                        type = "radio"         
                                        className = "mt-1 ml-2"
                                        id = "returnlabelselect"
                                        name = "returnformat"
                                        value = "returnlabelselect"
                                        checked = {(this.context.displayComponents[this.props.selectIndex]["selectReturnLabel"] == undefined) 
                                        ? ((this.context.displayComponents[this.props.selectIndex]["selectReturnFormat"] != undefined) ?
                                         this.context.displayComponents[this.props.selectIndex]["selectReturnLabel"] = this.context.displayComponents[this.props.selectIndex]["selectReturnFormat"][1]['return_label']
                                        : true)
                                        : this.context.displayComponents[this.props.selectIndex]["selectReturnLabel"]}
                                        onClick = {(event) => {if(event.target.checked) { 
                                            this.context.displayComponents[this.props.selectIndex]["selectReturnValue"] = false;
                                            this.context.displayComponents[this.props.selectIndex]["selectReturnLabel"] = event.target.checked;  
                                            this.context.displayComponents[this.props.selectIndex]["selectReturnBoth"] = false;
                                            this.context.displayComponents[this.props.selectIndex]["selectReturnFormat"] =  [   
                                                {"return_value": this.context.displayComponents[this.props.selectIndex]["selectReturnValue"]},
                                                {"return_label": this.context.displayComponents[this.props.selectIndex]["selectReturnLabel"]},
                                                {"return_both": this.context.displayComponents[this.props.selectIndex]["selectReturnBoth"]}
                                            ]
                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                        } }}
                                    />
                                    <label for = "returnlabelselect">Label</label>
                                    <input 
                                        type = "radio"         
                                        className = "mt-1 ml-2"
                                        id = "returnbothselect"
                                        name = "returnformat"
                                        value = "returnbothselect"
                                        checked = {(this.context.displayComponents[this.props.selectIndex]["selectReturnBoth"] == undefined) 
                                        ? ((this.context.displayComponents[this.props.selectIndex]["selectReturnFormat"] != undefined) ?
                                        this.context.displayComponents[this.props.selectIndex]["selectReturnBoth"] = this.context.displayComponents[this.props.selectIndex]["selectReturnFormat"][2]['return_both']
                                        : true)
                                        : this.context.displayComponents[this.props.selectIndex]["selectReturnBoth"]}
                                        onClick = {(event) => {if(event.target.checked) { 
                                            this.context.displayComponents[this.props.selectIndex]["selectReturnValue"] = false;
                                            this.context.displayComponents[this.props.selectIndex]["selectReturnLabel"] = false;  
                                            this.context.displayComponents[this.props.selectIndex]["selectReturnBoth"] = event.target.checked;
                                            this.context.displayComponents[this.props.selectIndex]["selectReturnFormat"] =  [   
                                                {"return_value": this.context.displayComponents[this.props.selectIndex]["selectReturnValue"]},
                                                {"return_label": this.context.displayComponents[this.props.selectIndex]["selectReturnLabel"]},
                                                {"return_both": this.context.displayComponents[this.props.selectIndex]["selectReturnBoth"]}
                                            ]
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }}}
                                    />
                                    <label for = "returnbothselect">Both</label>
                                </div> 
                                {/* <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Conditional Logic</label>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className="switch">
                                            <input 
                                                type="checkbox"
                                                checked={ this.context.displayComponents[this.props.selectIndex]["selectConditionalLogic"] } 
                                                onClick={(event) => {
                                                                        this.context.displayComponents[this.props.selectIndex]["selectConditionalLogic"] = event.target.checked;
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
                                                <input 
                                                    className="form-control" 
                                                    type="number" 
                                                    id="selectwrapperattributeswidth" 
                                                    name="selectwrapperattributeswidth" 
                                                    value={ this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributesWidth"] }
                                                    onChange={(event)=> { 
                                                                            this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributesWidth"] =event.target.value; 
                                                                            this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributes"] =  [   
                                                                                {"width": this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributesWidth"]},
                                                                                {"class": this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributesClass"]},
                                                                                {"id": this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributesId"]}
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
                                                <input 
                                                    className="form-control" 
                                                    type="text" 
                                                    id="selectwrapperattributesclass" 
                                                    name="selectwrapperattributesclass"
                                                    value={ this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributesClass"] }
                                                    onChange={(event)=> {   
                                                                            this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributesClass"] = event.target.value; 
                                                                            this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributes"] =  [   
                                                                                {"width": this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributesWidth"]},
                                                                                {"class": this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributesClass"]},
                                                                                {"id": this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributesId"]}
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
                                                <input 
                                                    className="form-control" 
                                                    type="text" id="selectwrapperattributesid" 
                                                    name="selectwrapperattributesid"
                                                    value={ this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributesId"] } 
                                                    onChange={(event)=>{ 
                                                                            this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributesId"] =event.target.value; 
                                                                            this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributes"] =  [   
                                                                                {"width": this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributesWidth"]},
                                                                                {"class": this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributesClass"]},
                                                                                {"id": this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributesId"]}
                                                                            ]
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                            console.log("Display Components", this.context.displayComponents);
                                                                        }
                                                            }
                                                />
                                        </div>
                                    </div>
                                </div>      */}
                                {/* <button 
                                    type="button" 
                                    style={{backgroundColor: "#00a699",color: "white"}}
                                    className="btn btn-light btn-sm border float-right text-center" 
                                    onClick={(event)=>  { 
                                                            this.setState({ showCloseField: false}); 
                                                            (this.state.showSelectComponentFields) ? 
                                                                this.setState({showSelectComponentFields: false}) : 
                                                                this.setState({showSelectComponentFields: true}); 
                                                        }
                                            } 
                                >
                                    Close Field
                                </button>   */}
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
                    <label className="nopadding" for="select"><i className="fa fa-check float-left ml-3 mr-3" aria-hidden="true"></i> Select: {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectLabel"] !== undefined) ? this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectLabel"] : ""}</label><br></br>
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
                                                this.deleteSubGroupCustomFields(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex].field_index, this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex].selectName, this.props.groupFieldIndex);
                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupSelectIndex, 1); 
                                                this.context.setDisplayComponents(this.context.displayComponents);       
                                            }
                                }
                    />
                    {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex].flagclone === false)  ?
                    <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                            var setlabelname = false;
                            var alterlabel;
                            var labelselect = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex].selectLabel;
                            if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex].selecttLabel !== undefined){
                                if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex].selectLabel.indexOf('copy') != -1){
                                    setlabelname = true;
                                    alterlabel = labelselect.replace(labelselect.slice(labelselect.indexOf('copy'),labelselect.length),'');
                                }
                                else{
                                    setlabelname = false;
                                }
                            }
                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupSelectIndex + 1, 0, {"field_name": "select",
                                                "field_index" : `select${this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]+1}-${this.makeid(5)}`,
                                                "cloneIndex" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex].cloneIndex + 1 ,
                                                "flagclone" : true,
                                                "selectLabel" : setlabelname ? 
                                                    alterlabel + 'copy' + this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex].cloneIndex
                                                : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex].selectLabel+'copy'+ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex].cloneIndex,
                                                "selectName" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex].selectName,
                                                "selectInstructions": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex].selectInstructions,
                                                "selectRequired" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex].selectRequired,
                                                "selectChoices" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex].selectChoices,
                                                "selectDefaultValue" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex].selectDefaultValue,
                                                "selectAllowNull" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex].selectAllowNull,
                                                "selectMultipleValues": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex].selectMultipleValues,
                                                "selectReturnFormat": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex].selectReturnFormat
                                            }); 
                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex].cloneIndex++ ;
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                }
                    />
                    :
                    ""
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
                                <label className="col-md-4 text-left ml-3 my-auto" for="selectlabel">Field Label</label>
                                <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        type="text" 
                                        id="selectlabel" 
                                        placeholder="Field Label"
                                        name="selectlabel"
                                        value={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectLabel"] } 
                                        onChange={(event) =>    {
                                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectLabel"] = event.target.value;
                                                                    this.context.setDisplayComponents(this.context.displayComponents); 
                                                                    console.log("Display Components", this.context.displayComponents); 
                                                                }
                                                }
                                />
                                <br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="selectname">Field Name</label>
                                <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        type="text" 
                                        id="selectname" 
                                        name="selectname"
                                        placeholder="Field Name"
                                        value={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectName"] } 
                                        onClick = {(event) => {
                                            console.log("Text Name", this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectName"]);
                                            if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectName"] === "" || this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectName"] === undefined) {
                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectName"] = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectLabel"].toLowerCase().replace(/ /g,"_");
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                        }}
                                        onChange={(event) =>    {
                                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectName"] = event.target.value;
                                                                    this.context.setDisplayComponents(this.context.displayComponents);  
                                                                    console.log("Display Components", this.context.displayComponents); 
                                                                }
                                                }
                                />
                                <br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="selectrequired">Mandatory</label>
                                <input 
                                        className="mt-1 ml-2" 
                                        type="checkbox" 
                                        id="selectrequired" 
                                        name="selectrequired" 
                                        checked={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectRequired"] }
                                        onClick={(event)=>  { 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectRequired"] = event.target.checked;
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
                                    <label for="selectinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                    <textarea 
                                                className="form-control col-md-8" 
                                                id="selectInstructions" 
                                                name="selectInstructions" 
                                                rows="4" 
                                                cols="25"
                                                value={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectInstructions"] } 
                                                onChange={(event)=>  { 
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectInstructions"] = event.target.value;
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
                                                id="selectTextarea2" 
                                                rows="3"
                                                value={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectChoices"] } 
                                                placeholder="Enter each choice on a new line."
                                                onChange={(event)=> {   
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectChoices"] = event.target.value
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                    }
                                                        }
                                    />
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Default Value</label>
                                    <textarea 
                                                className="form-control col-md-8"
                                                id="selectTextarea3" 
                                                rows="3"
                                                value={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectDefaultValue"] }  
                                                onChange={(event)=> {
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectDefaultValue"] = event.target.value; 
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
                                            <input type="checkbox"
                                                checked={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectAllowNull"] } 
                                                onClick={(event)=>  {
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectAllowNull"] = event.target.checked; 
                                                                        if(event.target.checked){
                                                                            this.setState({allowNull: "Yes"});                                                                    
                                                                        } 
                                                                        else {
                                                                            this.setState({allowNull: "No"}); 
                                                                        }  
                                                                    }
                                                        }
                                            />
                                            <span className="slider" style={{textAlign: (this.state.allowNull == "Yes") ? "left" : "right",paddingLeft: (this.state.allowNull == "Yes") ? "4px" : "0px",paddingRight: (this.state.allowNull == "No") ? "4px" : "0px"}}>{this.state.allowNull}</span>
                                        </label>
                                    </div>
                                </div> 
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Select multiple values?</label>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className="switch">
                                            <input type="checkbox"
                                                checked={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectMultipleValues"]} 
                                                onClick={(event)=>  {
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectMultipleValues"] = event.target.checked;  
                                                                        if(event.target.checked){
                                                                            this.setState({selectMultipleValues: "Yes"});                                                                     
                                                                        } 
                                                                        else {
                                                                            this.setState({selectMultipleValues: "No"}); 
                                                                        }  
                                                                    }
                                                        }
                                            />
                                            <span className="slider" style={{textAlign: (this.state.selectMultipleValues == "Yes") ? "left" : "right",paddingLeft: (this.state.selectMultipleValues == "Yes") ? "4px" : "0px",paddingRight: (this.state.selectMultipleValues == "No") ? "4px" : "0px"}}>{this.state.selectMultipleValues}</span>
                                        </label>
                                    </div>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Return Value</label><br></br>
                                    <input 
                                        type = "radio"         
                                        className = "mt-1 ml-2"
                                        id = "returnvalueselect"
                                        name = "returnformat"
                                        value = "returnvalueselect"
                                        checked = {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectReturnValue"] == undefined) 
                                        ? ((this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectReturnFormat"] != undefined) ?
                                         this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectReturnValue"] = 
                                         this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectReturnFormat"][0]['return_value']
                                        : true)
                                        : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectReturnValue"]}
                                        onClick = {(event) => {
                                            if(event.target.checked) {
                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectReturnValue"] = event.target.checked;
                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectReturnLabel"] = false;  
                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectReturnBoth"] = false; 
                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectReturnFormat"] =  [   
                                                    {"return_value": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectReturnValue"]},
                                                    {"return_label": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectReturnLabel"]},
                                                    {"return_both": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectReturnBoth"]}
                                                ]
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            } 
                                        }}
                                    />
                                    <label for = "returnvalueselect">Value</label>
                                    <input 
                                        type = "radio"         
                                        className = "mt-1 ml-2"
                                        id = "returnlabelselect"
                                        name = "returnformat"
                                        value = "returnlabelselect"
                                        checked = {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectReturnLabel"] == undefined) 
                                        ? ((this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectReturnFormat"] != undefined) ?
                                         this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectReturnLabel"] = 
                                         this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectReturnFormat"][1]['return_label']
                                        : true)
                                        : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectReturnLabel"]}
                                        onClick = {(event) => {if(event.target.checked) { 
                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectReturnValue"] = false;
                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectReturnLabel"] = event.target.checked;  
                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectReturnBoth"] = false;
                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectReturnFormat"] =  [   
                                                {"return_value": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectReturnValue"]},
                                                {"return_label": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectReturnLabel"]},
                                                {"return_both": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectReturnBoth"]}
                                            ]
                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                        } }}
                                    />
                                    <label for = "returnlabelselect">Label</label>
                                    <input 
                                        type = "radio"         
                                        className = "mt-1 ml-2"
                                        id = "returnbothselect"
                                        name = "returnformat"
                                        value = "returnbothselect"
                                        checked = {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectReturnBoth"] == undefined) 
                                        ? ((this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectReturnFormat"] != undefined) ?
                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectReturnBoth"] = 
                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectReturnFormat"][2]['return_both']
                                        : true)
                                        : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectReturnBoth"]}
                                        onClick = {(event) => {if(event.target.checked) { 
                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectReturnValue"] = false;
                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectReturnLabel"] = false;  
                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectReturnBoth"] = event.target.checked;
                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectReturnFormat"] =  [   
                                                {"return_value": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectReturnValue"]},
                                                {"return_label": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectReturnLabel"]},
                                                {"return_both": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupSelectIndex]["selectReturnBoth"]}
                                            ]
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }}}
                                    />
                                    <label for = "returnbothselect">Both</label>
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
                    <label className="nopadding" for="select"><i className="fa fa-check float-left ml-3 mr-3" aria-hidden="true"></i> Select: {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectLabel"] !== undefined) ? this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectLabel"] : ""}</label><br></br>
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
                                                this.deleteSubRepeaterCustomFields(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex].field_index, this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex].selectName, this.props.repeaterFieldIndex);
                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterSelectIndex, 1); 
                                                this.context.setDisplayComponents(this.context.displayComponents);       
                                            }
                                }
                    />
                    {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["flagclone"] === false)
                    ?
                    <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterSelectIndex, 0, {"field_name": "select"}); 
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
                                <label className="col-md-4 text-left ml-3 my-auto" for="selectlabel">Field Label</label>
                                <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        type="text" 
                                        id="selectlabel" 
                                        placeholder="Field Label"
                                        name="selectlabel"
                                        value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectLabel"] } 
                                        onChange={(event) =>    {
                                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectLabel"] = event.target.value;
                                                                    this.context.setDisplayComponents(this.context.displayComponents); 
                                                                    console.log("Display Components", this.context.displayComponents); 
                                                                }
                                                }
                                />
                                <br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="selectname">Field Name</label>
                                <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        type="text" 
                                        id="selectname" 
                                        name="selectname"
                                        placeholder="Field Name"
                                        value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectName"] } 
                                        onClick = {(event) => {
                                            console.log("Text Name", this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectName"]);
                                            if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectName"] === "" || this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectName"] === undefined) {
                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectName"] = this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectLabel"].toLowerCase().replace(/ /g,"_");
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                        }}
                                        onChange={(event) =>    {
                                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectName"] = event.target.value;
                                                                    this.context.setDisplayComponents(this.context.displayComponents);  
                                                                    console.log("Display Components", this.context.displayComponents); 
                                                                }
                                                }
                                />
                                <br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="selectrequired">Mandatory</label>
                                <input 
                                        className="mt-1 ml-2" 
                                        type="checkbox" 
                                        id="selectrequired" 
                                        name="selectrequired" 
                                        checked={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectRequired"] }
                                        onClick={(event)=>  { 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectRequired"] = event.target.checked;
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
                                    <label for="selectinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                    <textarea 
                                                className="form-control col-md-8" 
                                                id="selectInstructions" 
                                                name="selectInstructions" 
                                                rows="4" 
                                                cols="25"
                                                value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectInstructions"] } 
                                                onChange={(event)=>  { 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectInstructions"] = event.target.value;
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
                                                id="selectTextarea2" 
                                                rows="3"
                                                value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectChoices"] } 
                                                placeholder="Enter each choice on a new line."
                                                onChange={(event)=> {   
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectChoices"] = event.target.value
                                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                    }
                                                        }
                                    />
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Default Value</label>
                                    <textarea 
                                                className="form-control col-md-8"
                                                id="selectTextarea3" 
                                                rows="3"
                                                value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectDefaultValue"] }  
                                                onChange={(event)=> {
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectDefaultValue"] = event.target.value; 
                                                                        this.context.setDisplayComponents(this.context.displayComponents);                                                                   
                                                                    }
                                                        }
                                    />
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Allow Null?</label>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className="switch">
                                            <input type="checkbox"
                                                checked={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectAllowNull"] } 
                                                onClick={(event)=>  {
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectAllowNull"] = event.target.checked; 
                                                                        if(event.target.checked){
                                                                            this.setState({allowNull: "Yes"});                                                                    
                                                                        } 
                                                                        else {
                                                                            this.setState({allowNull: "No"}); 
                                                                        }  
                                                                    }
                                                        }
                                            />
                                            <span className="slider" style={{textAlign: (this.state.allowNull == "Yes") ? "left" : "right",paddingLeft: (this.state.allowNull == "Yes") ? "4px" : "0px",paddingRight: (this.state.allowNull == "No") ? "4px" : "0px"}}>{this.state.allowNull}</span>
                                        </label>
                                    </div>
                                </div> 
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Select multiple values?</label>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className="switch">
                                            <input type="checkbox"
                                                checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectMultipleValues"]} 
                                                onClick={(event)=>  {
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectMultipleValues"] = event.target.checked;  
                                                                        if(event.target.checked){
                                                                            this.setState({selectMultipleValues: "Yes"});                                                                     
                                                                        } 
                                                                        else {
                                                                            this.setState({selectMultipleValues: "No"}); 
                                                                        }  
                                                                    }
                                                        }
                                            />
                                            <span className="slider" style={{textAlign: (this.state.selectMultipleValues == "Yes") ? "left" : "right",paddingLeft: (this.state.selectMultipleValues == "Yes") ? "4px" : "0px",paddingRight: (this.state.selectMultipleValues == "No") ? "4px" : "0px"}}>{this.state.selectMultipleValues}</span>
                                        </label>
                                    </div>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Return Value</label><br></br>
                                    <input 
                                        type = "radio"         
                                        className = "mt-1 ml-2"
                                        id = "returnvalueselect"
                                        name = "returnformat"
                                        value = "returnvalueselect"
                                        checked = {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectReturnValue"] == undefined) 
                                        ? ((this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectReturnFormat"] != undefined) ?
                                         this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectReturnValue"] = 
                                         this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectReturnFormat"][0]['return_value']
                                        : true)
                                        : this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectReturnValue"]}
                                        onClick = {(event) => {
                                            if(event.target.checked) {
                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectReturnValue"] = event.target.checked;
                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectReturnLabel"] = false;  
                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectReturnBoth"] = false; 
                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectReturnFormat"] =  [   
                                                    {"return_value": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectReturnValue"]},
                                                    {"return_label": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectReturnLabel"]},
                                                    {"return_both": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectReturnBoth"]}
                                                ]
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            } 
                                        }}
                                    />
                                    <label for = "returnvalueselect">Value</label>
                                    <input 
                                        type = "radio"         
                                        className = "mt-1 ml-2"
                                        id = "returnlabelselect"
                                        name = "returnformat"
                                        value = "returnlabelselect"
                                        checked = {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectReturnLabel"] == undefined) 
                                        ? ((this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectReturnFormat"] != undefined) ?
                                         this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectReturnLabel"] = 
                                         this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectReturnFormat"][1]['return_label']
                                        : true)
                                        : this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectReturnLabel"]}
                                        onClick = {(event) => {if(event.target.checked) { 
                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectReturnValue"] = false;
                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectReturnLabel"] = event.target.checked;  
                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectReturnBoth"] = false;
                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectReturnFormat"] =  [   
                                                {"return_value": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectReturnValue"]},
                                                {"return_label": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectReturnLabel"]},
                                                {"return_both": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectReturnBoth"]}
                                            ]
                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                        } }}
                                    />
                                    <label for = "returnlabelselect">Label</label>
                                    <input 
                                        type = "radio"         
                                        className = "mt-1 ml-2"
                                        id = "returnbothselect"
                                        name = "returnformat"
                                        value = "returnbothselect"
                                        checked = {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectReturnBoth"] == undefined) 
                                        ? ((this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectReturnFormat"] != undefined) ?
                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectReturnBoth"] = 
                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectReturnFormat"][2]['return_both']
                                        : true)
                                        : this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectReturnBoth"]}
                                        onClick = {(event) => {if(event.target.checked) { 
                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectReturnValue"] = false;
                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectReturnLabel"] = false;  
                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectReturnBoth"] = event.target.checked;
                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectReturnFormat"] =  [   
                                                {"return_value": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectReturnValue"]},
                                                {"return_label": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectReturnLabel"]},
                                                {"return_both": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterSelectIndex]["selectReturnBoth"]}
                                            ]
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }}}
                                    />
                                    <label for = "returnbothselect">Both</label>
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