import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import axios from 'axios';

export default class TrueFalseComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showTrueFalseComponentFields: false,
            showSmartView: false,
            showAdvancedView: false,
            showCloseField: false,
            conditionalLogic: "no",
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

    render() {
        return(
            (this.context.displayComponents[this.props.trueFalseIndex] !== undefined)  ?  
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
                        <b><label className="nopadding" for="truefalse"><i className="fa fa-check-circle float-left ml-3 mr-3" aria-hidden="true"></i>True/False: {(this.context.displayComponents[this.props.trueFalseIndex]["trueFalseLabel"] !== undefined) ? this.context.displayComponents[this.props.trueFalseIndex]["trueFalseLabel"] : ""}</label></b><br></br>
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
                            onClick={(event) =>  {
                                                    this.deleteCustomFields(this.context.displayComponents[this.props.trueFalseIndex].field_index, this.context.displayComponents[this.props.trueFalseIndex].trueFalseName);
                                                    this.context.displayComponents.splice(this.props.trueFalseIndex, 1); 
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
                                                    (this.state.showTrueFalseComponentFields) ? 
                                                        this.setState({showTrueFalseComponentFields: false}) : 
                                                        this.setState({showTrueFalseComponentFields: true})
                                                }
                                    } 
                        /> */}
                        {(this.context.displayComponents[this.props.trueFalseIndex].flagclone === false)  ?
                    <i className="fa fa-clone float-right px-2"
                        style={{cursor: "pointer"}} 
                        onClick={(event) => {
                                                var setlabelname = false;
                                                var alterlabel;
                                                var labeltruefalse = this.context.displayComponents[this.props.trueFalseIndex].trueFalseLabel;
                                                if(this.context.displayComponents[this.props.trueFalseIndex].trueFalsetLabel !== undefined){
                                                    if(this.context.displayComponents[this.props.trueFalseIndex].trueFalseLabel.indexOf('copy') != -1){
                                                        setlabelname = true;
                                                        alterlabel = labeltruefalse.replace(labeltruefalse.slice(labeltruefalse.indexOf('copy'),labeltruefalse.length),'');
                                                    }
                                                    else{
                                                        setlabelname = false;
                                                    }
                                                }
                                                this.context.displayComponents.splice(this.props.trueFalseIndex + 1, 0, {"field_name": "truefalse",
                                                "field_index" : `truefalse${this.props.trueFalseIndex+1}-${this.makeid(5)}`,
                                                "cloneIndex" : this.context.displayComponents[this.props.trueFalseIndex].cloneIndex + 1 ,
                                                "flagclone" : true,
                                                "trueFalseLabel" : setlabelname ? 
                                                    alterlabel + 'copy' + this.context.displayComponents[this.props.trueFalseIndex].cloneIndex
                                                : this.context.displayComponents[this.props.trueFalseIndex].trueFalseLabel+'copy'+ this.context.displayComponents[this.props.trueFalseIndex].cloneIndex,
                                                "trueFalseName" : this.context.displayComponents[this.props.trueFalseIndex].trueFalseName,
                                                "trueFalseInstructions": this.context.displayComponents[this.props.trueFalseIndex].trueFalseInstructions,
                                                "trueFalseRequired" : this.context.displayComponents[this.props.trueFalseIndex].trueFalseRequired,
                                                "trueFalseMessage" : this.context.displayComponents[this.props.trueFalseIndex].trueFalseMessage,
                                                "trueFalseDefault" : this.context.displayComponents[this.props.trueFalseIndex].trueFalseDefault
                                        
                                            }); 
                                            this.context.displayComponents[this.props.trueFalseIndex].cloneIndex++ ;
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
                            id="truefalse" 
                            name="truefalse" 
                            style={{display: (this.state.showTrueFalseComponentFields) ? "none" : "block"}} 
                    />
                    {(this.state.showTrueFalseComponentFields) ? */}
                    {(this.state.showSmartView) ?
                    <div className="container bg-light justify-content-md-center mt-2 pt-3">
                        <div className="text-center ">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="truefalselabel">Field Label</label>
                                <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        type="text" 
                                        id="truefalselabel" 
                                        placeholder="Field Label"
                                        name="truefalselabel"
                                        value={ this.context.displayComponents[this.props.trueFalseIndex]["trueFalseLabel"] } 
                                        onChange={(event) =>    {
                                                                    this.context.displayComponents[this.props.trueFalseIndex]["trueFalseLabel"] = event.target.value; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents); 
                                                                }
                                                }
                                />
                                <br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="truefalsename">Field Name</label>
                                <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        type="text" 
                                        id="truefalsename" 
                                        placeholder="Field Name"
                                        name="truefalsename"
                                        value={ this.context.displayComponents[this.props.trueFalseIndex]["trueFalseName"] } 
                                        onClick = {(event) => {
                                            console.log("Text Name", this.context.displayComponents[this.props.trueFalseIndex]["trueFalseName"]);
                                            if(this.context.displayComponents[this.props.trueFalseIndex]["trueFalseName"] === "" || this.context.displayComponents[this.props.trueFalseIndex]["trueFalseName"] === undefined) {
                                                this.context.displayComponents[this.props.trueFalseIndex]["trueFalseName"] = this.context.displayComponents[this.props.trueFalseIndex]["trueFalseLabel"].toLowerCase().replace(/ /g,"_");
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                        }}
                                        onChange={(event) =>    {
                                                                    this.context.displayComponents[this.props.trueFalseIndex]["trueFalseName"] = event.target.value; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents); 
                                                                }
                                                }
                                />
                                <br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="truefalserequired">Mandatory</label>
                                <input 
                                        className="mt-1 ml-2"
                                        type="checkbox" 
                                        id="truefalserequired" 
                                        name="truefalserequired" 
                                        checked={ this.context.displayComponents[this.props.trueFalseIndex]["trueFalseRequired"] }
                                        onClick={(event)=>  { 
                                                                this.context.displayComponents[this.props.trueFalseIndex]["trueFalseRequired"] = event.target.checked; 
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
                                    <label for="truefalseinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                    <textarea 
                                                className="form-control col-md-8" 
                                                id="truefalseinstructions" 
                                                name="truefalsetinstructions" 
                                                rows="4" 
                                                cols="25" 
                                                value={ this.context.displayComponents[this.props.trueFalseIndex]["trueFalseInstructions"] }
                                                onChange={(event)=>  { 
                                                                        this.context.displayComponents[this.props.trueFalseIndex]["trueFalseInstructions"] = event.target.value; 
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                        console.log("Display Components", this.context.displayComponents); 
                                                                    }
                                                        } 
                                    />
                                    <br></br>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Message</label>
                                    <input 
                                            className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                            type="text" 
                                            id="textdefaultvalue"
                                            value={ this.context.displayComponents[this.props.trueFalseIndex]["trueFalseMessage"] } 
                                            onChange={(event) =>    {
                                                                        this.context.displayComponents[this.props.trueFalseIndex]["trueFalseMessage"] = event.target.value;
                                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                        
                                                                    }
                                                    }
                                    />
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Default</label>
                                    <input 
                                        type="checkbox" 
                                        className="mt-1 ml-2"
                                        id="default" 
                                        name="default" 
                                        value="default" 
                                        checked = { this.context.displayComponents[this.props.trueFalseIndex]["trueFalseDefault"] }
                                        onClick={(event)=>{ 
                                                            this.context.displayComponents[this.props.trueFalseIndex]["trueFalseDefault"] = event.target.checked;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                            console.log("Display Components", this.context.displayComponents);
                                                            
                                                        } 
                                                }
                                    />
                                </div>
                                {/* <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Stylised UI</label>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className="switch">
                                            <input 
                                                type="checkbox" 
                                                checked = { this.context.displayComponents[this.props.trueFalseIndex]["trueFalseStylisedUi"] }
                                                onClick={(event)=>{
                                                                    this.context.displayComponents[this.props.trueFalseIndex]["trueFalseStylisedUi"] = event.target.checked;
                                                                    console.log("Display Components", this.context.displayComponents); 
                                                                    if(event.target.checked){
                                                                        this.setState({stylisedUI: "yes"}); 
                                                                        
                                                                    } else { 
                                                                        this.setState({stylisedUI: "no"}); 
                                                                    } 
                                                                }
                                                        }
                                            />
                                            <span className="slider" style={{textAlign: (this.state.stylisedUI == "yes") ? "left" : "right"}}>{this.state.stylisedUI}</span>
                                        </label>
                                    </div>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Conditional Logic</label>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className="switch">
                                            <input 
                                                type="checkbox" 
                                                checked = { this.context.displayComponents[this.props.trueFalseIndex]["trueFalseConditionalLogic"] }
                                                onClick={(event)=>{
                                                                    this.context.displayComponents[this.props.trueFalseIndex]["trueFalseConditionalLogic"] = event.target.checked;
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
                                                <input 
                                                    className="form-control" 
                                                    type="number" 
                                                    id="truefalsewrapperattributeswidth" 
                                                    name="truefalsewrapperattributeswidth" 
                                                    value = { this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributesWidth"] }
                                                    onChange={(event)=> { 
                                                                            this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributesWidth"] =event.target.value; 
                                                                            this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributes"] =  [   
                                                                                {"width": this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributesWidth"]},
                                                                                {"class": this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributesClass"]},
                                                                                {"id": this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributesId"]}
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
                                                    id="truefalsewrapperattributesclass" 
                                                    name="truefalsewrapperattributesclass"
                                                    value = { this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributesClass"] } 
                                                    onChange={(event)=> {   
                                                                            this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributesClass"] = event.target.value; 
                                                                            this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributes"] =  [   
                                                                                {"width": this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributesWidth"]},
                                                                                {"class": this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributesClass"]},
                                                                                {"id": this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributesId"]}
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
                                                    type="text" id="truefalsewrapperattributesid" 
                                                    name="truefalsewrapperattributesid" 
                                                    value={ this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributesId"] }
                                                    onChange={(event)=>{ 
                                                                            this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributesId"] =event.target.value; 
                                                                            this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributes"] =  [   
                                                                                {"width": this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributesWidth"]},
                                                                                {"class": this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributesClass"]},
                                                                                {"id": this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributesId"]}
                                                                            ]
                                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                                            console.log("Display Components", this.context.displayComponents);
                                                                        }
                                                            }
                                                />
                                        </div>
                                    </div>
                                </div>  */}
                                {/* <button 
                                    type="button" 
                                    style={{backgroundColor: "#00a699",color: "white"}}
                                    className="btn btn-light btn-sm border float-right text-center" 
                                    onClick={(event)=>  { 
                                                            this.setState({ showCloseField: false}); 
                                                            (this.state.showTrueFalseComponentFields) ? 
                                                                this.setState({showTrueFalseComponentFields: false}) : 
                                                                this.setState({showTrueFalseComponentFields: true}); 
                                                        }
                                            } 
                                >   Close Field
                                </button> */}
                            </div>
                        </div>
                    </div>
                    :""}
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
                        <label className="nopadding" for="truefalse"><i className="fa fa-check-circle float-left ml-3 mr-3" aria-hidden="true"></i>True/False: {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTrueFalseIndex]["trueFalseLabel"] !== undefined) ? this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTrueFalseIndex]["trueFalseLabel"] : ""}</label><br></br>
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
                            onClick={(event) =>  {
                                                    this.deleteSubGroupCustomFields(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTrueFalseIndex].field_index, 
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTrueFalseIndex].trueFalseName, this.props.groupFieldIndex);
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupTrueFalseIndex, 1); 
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                }
                                    }
                        />
                        {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTrueFalseIndex].flagclone === false)  ?
                        <i className="fa fa-clone px-2" 
                            style={{cursor: "pointer"}}
                            onClick={(event) => {   
                                var setlabelname = false;
                                                var alterlabel;
                                                var labeltruefalse = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTrueFalseIndex].trueFalseLabel;
                                                if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTrueFalseIndex].trueFalsetLabel !== undefined){
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTrueFalseIndex].trueFalseLabel.indexOf('copy') != -1){
                                                        setlabelname = true;
                                                        alterlabel = labeltruefalse.replace(labeltruefalse.slice(labeltruefalse.indexOf('copy'),labeltruefalse.length),'');
                                                    }
                                                    else{
                                                        setlabelname = false;
                                                    }
                                                }
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupTrueFalseIndex + 1, 0, {"field_name": "truefalse",
                                                        "field_index" : `truefalse${this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTrueFalseIndex]+1}-${this.makeid(5)}`,
                                                "cloneIndex" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTrueFalseIndex].cloneIndex + 1 ,
                                                "flagclone" : true,
                                                "trueFalseLabel" : setlabelname ? 
                                                    alterlabel + 'copy' + this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTrueFalseIndex].cloneIndex
                                                : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTrueFalseIndex].trueFalseLabel+'copy'+ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTrueFalseIndex].cloneIndex,
                                                "trueFalseName" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTrueFalseIndex].trueFalseName,
                                                "trueFalseInstructions": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTrueFalseIndex].trueFalseInstructions,
                                                "trueFalseRequired" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTrueFalseIndex].trueFalseRequired,
                                                "trueFalseMessage" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTrueFalseIndex].trueFalseMessage,
                                                "trueFalseDefault" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTrueFalseIndex].trueFalseDefault
                                                    }); 
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTrueFalseIndex].cloneIndex++ ;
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
                        <div className="text-center ">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="truefalselabel">Field Label</label>
                                <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        type="text" 
                                        id="truefalselabel" 
                                        placeholder="Field Label"
                                        name="truefalselabel"
                                        value={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTrueFalseIndex]["trueFalseLabel"] } 
                                        onChange={(event) =>    {
                                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTrueFalseIndex]["trueFalseLabel"] = event.target.value; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents); 
                                                                }
                                                }
                                />
                                <br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="truefalsename">Field Name</label>
                                <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        type="text" 
                                        id="truefalsename" 
                                        placeholder="Field Name"
                                        name="truefalsename"
                                        value={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTrueFalseIndex]["trueFalseName"] } 
                                        onClick = {(event) => {
                                            console.log("Text Name", this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTrueFalseIndex]["trueFalseName"]);
                                            if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTrueFalseIndex]["trueFalseName"] === "" || this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTrueFalseIndex]["trueFalseName"] === undefined) {
                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTrueFalseIndex]["trueFalseName"] = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTrueFalseIndex]["trueFalseLabel"].toLowerCase().replace(/ /g,"_");
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                        }}
                                        onChange={(event) =>    {
                                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTrueFalseIndex]["trueFalseName"] = event.target.value; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents); 
                                                                }
                                                }
                                />
                                <br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="truefalserequired">Mandatory</label>
                                <input 
                                        className="mt-1 ml-2"
                                        type="checkbox" 
                                        id="truefalserequired" 
                                        name="truefalserequired" 
                                        checked={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTrueFalseIndex]["trueFalseRequired"] }
                                        onClick={(event)=>  { 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTrueFalseIndex]["trueFalseRequired"] = event.target.checked; 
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
                                    <label for="truefalseinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                    <textarea 
                                                className="form-control col-md-8" 
                                                id="truefalseinstructions" 
                                                name="truefalsetinstructions" 
                                                rows="4" 
                                                cols="25" 
                                                value={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTrueFalseIndex]["trueFalseInstructions"] }
                                                onChange={(event)=>  { 
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTrueFalseIndex]["trueFalseInstructions"] = event.target.value; 
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                        console.log("Display Components", this.context.displayComponents); 
                                                                    }
                                                        } 
                                    />
                                    <br></br>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Message</label>
                                    <input 
                                            className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                            type="text" 
                                            id="textdefaultvalue"
                                            value={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTrueFalseIndex]["trueFalseMessage"] } 
                                            onChange={(event) =>    {
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTrueFalseIndex]["trueFalseMessage"] = event.target.value;
                                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                        
                                                                    }
                                                    }
                                    />
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Default</label>
                                    <input 
                                        type="checkbox" 
                                        className="mt-1 ml-2"
                                        id="default" 
                                        name="default" 
                                        value="default" 
                                        checked = { this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTrueFalseIndex]["trueFalseDefault"] }
                                        onClick={(event)=>{ 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTrueFalseIndex]["trueFalseDefault"] = event.target.checked;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                            console.log("Display Components", this.context.displayComponents);
                                                            
                                                        } 
                                                }
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                    :""}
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
                    <label className="nopadding" for="truefalse"><i className="fa fa-check-circle float-left ml-3 mr-3" aria-hidden="true"></i>True/False: {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTrueFalseIndex]["trueFalseLabel"] !== undefined) ? this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTrueFalseIndex]["trueFalseLabel"] : ""}</label><br></br>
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
                        onClick={(event) =>  {
                                                this.deleteSubRepeaterCustomFields(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTrueFalseIndex].field_index, this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTrueFalseIndex].trueFalseName, this.props.repeaterFieldIndex);
                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterTrueFalseIndex, 1); 
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                }
                    />
                    {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTrueFalseIndex]["flagclone"] === false)
                    ?
                    <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {   
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterTrueFalseIndex, 0, {"field_name": "truefalse"}); 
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
                    <div className="text-center ">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="truefalselabel">Field Label</label>
                            <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="truefalselabel" 
                                    placeholder="Field Label"
                                    name="truefalselabel"
                                    value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTrueFalseIndex]["trueFalseLabel"] } 
                                    onChange={(event) =>    {
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTrueFalseIndex]["trueFalseLabel"] = event.target.value; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                            }
                            />
                            <br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="truefalsename">Field Name</label>
                            <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="truefalsename" 
                                    placeholder="Field Name"
                                    name="truefalsename"
                                    value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTrueFalseIndex]["trueFalseName"] } 
                                    onClick = {(event) => {
                                        console.log("Text Name", this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTrueFalseIndex]["trueFalseName"]);
                                        if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTrueFalseIndex]["trueFalseName"] === "" || this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTrueFalseIndex]["trueFalseName"] === undefined) {
                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTrueFalseIndex]["trueFalseName"] = this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTrueFalseIndex]["trueFalseLabel"].toLowerCase().replace(/ /g,"_");
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                    }}
                                    onChange={(event) =>    {
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTrueFalseIndex]["trueFalseName"] = event.target.value; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                            }
                            />
                            <br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="truefalserequired">Mandatory</label>
                            <input 
                                    className="mt-1 ml-2"
                                    type="checkbox" 
                                    id="truefalserequired" 
                                    name="truefalserequired" 
                                    checked={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTrueFalseIndex]["trueFalseRequired"] }
                                    onClick={(event)=>  { 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTrueFalseIndex]["trueFalseRequired"] = event.target.checked; 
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
                                <label for="truefalseinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                <textarea 
                                            className="form-control col-md-8" 
                                            id="truefalseinstructions" 
                                            name="truefalsetinstructions" 
                                            rows="4" 
                                            cols="25" 
                                            value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTrueFalseIndex]["trueFalseInstructions"] }
                                            onChange={(event)=>  { 
                                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTrueFalseIndex]["trueFalseInstructions"] = event.target.value; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents); 
                                                                }
                                                    } 
                                />
                                <br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Message</label>
                                <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        type="text" 
                                        id="textdefaultvalue"
                                        value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTrueFalseIndex]["trueFalseMessage"] } 
                                        onChange={(event) =>    {
                                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTrueFalseIndex]["trueFalseMessage"] = event.target.value;
                                                                    this.context.setDisplayComponents(this.context.displayComponents); 
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                    
                                                                }
                                                }
                                />
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Default</label>
                                <input 
                                    type="checkbox" 
                                    className="mt-1 ml-2"
                                    id="default" 
                                    name="default" 
                                    value="default" 
                                    checked = { this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTrueFalseIndex]["trueFalseDefault"] }
                                    onClick={(event)=>{ 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTrueFalseIndex]["trueFalseDefault"] = event.target.checked;
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                        console.log("Display Components", this.context.displayComponents);
                                                        
                                                    } 
                                            }
                                />
                            </div>
                        </div>
                    </div>
                </div>
                :""}
            </div>
            : "" 
        );
    }
}