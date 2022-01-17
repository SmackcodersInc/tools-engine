import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import axios from 'axios';

export default class RangeComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showRangeComponentFields: false,
            toggleDisplay: "no",
            showCloseField: false,
            showSmartView: false,
            showAdvancedView: false,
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
                formData.set("securekey", window.smack_tools_engine_object.nonce);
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
                if(fields.type === 'group' && groupIndex == index && fields.sub_fields != null) {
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
            formData.set("securekey", window.smack_tools_engine_object.nonce);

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
            formData.set("securekey", window.smack_tools_engine_object.nonce);
            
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
            (this.context.displayComponents[this.props.rangeIndex] !== undefined) ?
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
                    <b><label className="nopadding" for="range"><i className="fa fa-tasks float-left ml-3 mr-3" aria-hidden="true"></i>Range : {(this.context.displayComponents[this.props.rangeIndex]["rangeLabel"] !== undefined) ? this.context.displayComponents[this.props.rangeIndex]["rangeLabel"] : ""}</label></b><br></br>
                </div>
                <div className="nopadding col-md-2 float-right d-flex flex-row-reverse">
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
                                            this.deleteCustomFields(this.context.displayComponents[this.props.rangeIndex].field_index, this.context.displayComponents[this.props.rangeIndex].rangeName);
                                            this.context.displayComponents.splice(this.props.rangeIndex, 1); 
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
                                                    this.setState({showCloseField: true})
                                                } 
                                                (this.state.showRangeComponentFields) ? 
                                                    this.setState({showRangeComponentFields: false}) : 
                                                    this.setState({showRangeComponentFields: true})
                                            }
                                } 
                    ></i> */}
                    {(this.props.pageType === "Home")  ?
                    (this.context.displayComponents[this.props.rangeIndex].flagclone === false)  ?
                    <i className="fa fa-clone float-right px-2"
                        style={{cursor: "pointer"}} 
                        onClick={(event) => {
                                                var setlabelname = false;
                                                var alterlabel;
                                                var setname = false;
                                                var altername;
                                                var labeltext = this.context.displayComponents[this.props.rangeIndex].rangeLabel;
                                                var nametext = this.context.displayComponents[this.props.rangeIndex].rangeName;
                                                if(this.context.displayComponents[this.props.rangeIndex].rangetLabel !== undefined){
                                                    if(this.context.displayComponents[this.props.rangeIndex].rangeLabel.indexOf('copy') != -1){
                                                        setlabelname = true;
                                                        alterlabel = labeltext.replace(labeltext.slice(labeltext.indexOf('copy'),labeltext.length),'');
                                                    }
                                                    else{
                                                        setlabelname = false;
                                                    }
                                                }
                                                if(this.context.displayComponents[this.props.rangeIndex].rangetName !== undefined){
                                                    if(this.context.displayComponents[this.props.rangeIndex].rangeName.indexOf('copy') != -1){
                                                        setname = true;
                                                        altername = nametext.replace(nametext.slice(nametext.indexOf('copy'),nametext.length),'');
                                                    }
                                                    else{
                                                        setname = false;
                                                    }
                                                }
                                                this.context.displayComponents.splice(this.props.rangeIndex + 1, 0, {"field_name": "range",
                                                "field_index" : `range${this.props.rangeIndex+1}-${this.makeid(5)}`,
                                                "cloneIndex" : this.context.displayComponents[this.props.rangeIndex].cloneIndex + 1 ,
                                                "flagclone" : true,
                                                "rangeLabel" : setlabelname ? 
                                                    alterlabel + 'copy' + this.context.displayComponents[this.props.rangeIndex].cloneIndex
                                                : this.context.displayComponents[this.props.rangeIndex].rangeLabel+'copy'+ this.context.displayComponents[this.props.rangeIndex].cloneIndex,
                                                "rangeName" : setname ? 
                                                    altername + 'copy' + this.context.displayComponents[this.props.rangeIndex].cloneIndex
                                                : this.context.displayComponents[this.props.rangeIndex].rangeName+'copy'+ this.context.displayComponents[this.props.rangeIndex].cloneIndex,
                                                "rangeInstructions": this.context.displayComponents[this.props.rangeIndex].rangeInstructions,
                                                "rangeRequired" : this.context.displayComponents[this.props.rangeIndex].rangeRequired,
                                                "rangeDefaultValue" : this.context.displayComponents[this.props.rangeIndex].rangeDefaultValue,
                                                "rangeMinimumValue" : this.context.displayComponents[this.props.rangeIndex].rangeMinimumValue,
                                                "rangeMaximumValue" : this.context.displayComponents[this.props.rangeIndex].rangeMaximumValue,
                                                "rangeStepSize": this.context.displayComponents[this.props.rangeIndex].rangeStepSize,
                                                "rangePrepend" : this.context.displayComponents[this.props.rangeIndex].rangePrepend,
                                                "rangeAppend": this.context.displayComponents[this.props.rangeIndex].rangeAppend
                                            }); 
                                            this.context.displayComponents[this.props.rangeIndex].cloneIndex++ ;
                                                this.context.setDisplayComponents(this.context.displayComponents); 
                                            }
                                }
                    ></i>
                    :
                    "":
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
                    id="range" 
                    name="range" 
                    style={{display: (this.state.showRangeComponentFields) ? "none" : "block"}} 
                />
                
                {(this.state.showRangeComponentFields) ? */}
                {(this.state.showSmartView) ?
                <div className="container justify-content-md-center bg-light mt-2 pt-3">
                    <div className="text-center ">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="rangelabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                placeholder="Field Label"
                                id="rangelabel" 
                                name="rangelabel" 
                                value={this.context.displayComponents[this.props.rangeIndex]["rangeLabel"]}
                                onChange={(event) => { 
                                                    this.context.displayComponents[this.props.rangeIndex]["rangeLabel"] = event.target.value; 
                                                    this.context.setDisplayComponents(this.context.displayComponents); 
                                                }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="rangename">Field Name</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="rangename" 
                                name="rangename"
                                placeholder="Field Name" 
                                value={this.context.displayComponents[this.props.rangeIndex]["rangeName"]}
                                onClick = {(event) => {
                                    if(this.context.displayComponents[this.props.rangeIndex]["rangeName"] === "" || this.context.displayComponents[this.props.rangeIndex]["rangeName"] === undefined) {
                                        this.context.displayComponents[this.props.rangeIndex]["rangeName"] = this.context.displayComponents[this.props.rangeIndex]["rangeLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => { 
                                                    this.context.displayComponents[this.props.rangeIndex]["rangeName"] = event.target.value; 
                                                    this.context.setDisplayComponents(this.context.displayComponents); 
                                                }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="rangerequired">Mandatory</label>
                            <input 
                                type="checkbox" 
                                className="mt-1 ml-2"
                                id="rangerequired" 
                                name="rangerequired" 
                                checked={this.context.displayComponents[this.props.rangeIndex]["rangeRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.rangeIndex]["rangeRequired"] = event.target.checked;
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
                        <div className="col-md-12 text-center">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="rangeinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                <textarea 
                                    className="form-control float-left col-md-8"
                                    id="rangeinstructions" 
                                    name="rangeinstructions" rows="4" cols="25" 
                                    value={this.context.displayComponents[this.props.rangeIndex]["rangeInstructions"] }
                                    onChange={(event)=> { 
                                                        this.context.displayComponents[this.props.rangeIndex]["rangeInstructions"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Default Value</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="rangedefaultvalue" 
                                    value={this.context.displayComponents[this.props.rangeIndex]["rangeDefaultValue"] }
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.rangeIndex]["rangeDefaultValue"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                    }
                                            }
                                ></input>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Minimum Value</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    placeholder="0" 
                                    type="number" 
                                    id="rangeminimumvalue" 
                                    value={this.context.displayComponents[this.props.rangeIndex]["rangeMinimumValue"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.rangeIndex]["rangeMinimumValue"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                    }
                                            } 
                                />
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0"> 
                                <label className="col-md-4 text-left ml-3 my-auto">Maximum Value</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    placeholder="100" 
                                    type="number" 
                                    id="rangemaximumvalue" 
                                    value={this.context.displayComponents[this.props.rangeIndex]["rangeMaximumValue"] }
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.rangeIndex]["rangeMaximumValue"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                    }
                                            } 
                                />                                    
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Step Size</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    placeholder="1" 
                                    type="number" 
                                    id="rangestepsize" 
                                    value={this.context.displayComponents[this.props.rangeIndex]["rangeStepSize"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.rangeIndex]["rangeStepSize"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                    }
                                            } 
                                />
                            </div> 
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Prepend</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="rangeprepend" 
                                    value={this.context.displayComponents[this.props.rangeIndex]["rangePrepend"]}
                                    onChange={(event) => { 
                                                        this.context.displayComponents[this.props.rangeIndex]["rangePrepend"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                    }
                                            } 
                                />
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Append</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="rangeappend" 
                                    value={this.context.displayComponents[this.props.rangeIndex]["rangeAppend"]}
                                    onChange={(event) => { 
                                                        this.context.displayComponents[this.props.rangeIndex]["rangeAppend"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                    }
                                            } 
                                />
                            </div>
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="rangeconditional">Conditional Logic</label><br></br>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch" for="rangeconditionallogic">
                                    <input type="checkbox" 
                                        id="rangeconditionallogic" 
                                        name="rangeconditionallogic" 
                                        value={this.context.displayComponents[this.props.rangeIndex]["rangeConditionalLogic"]}
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.rangeIndex]["rangeConditionalLogic"] = event.target.checked; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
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
                                                id="rangewrapperattributeswidth" 
                                                name="rangewrapperattributeswidth"
                                                value={this.context.displayComponents[this.props.rangeIndex]["rangeWrapperAttributesWidth"]}
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.rangeIndex]["rangeWrapperAttributesWidth"] =event.target.value; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                        }
                                            ></input>
                                        <label className="border mb-0 ">%</label><br></br>
                                    </div>
                                    <div className="ml-2">
                                        <label className="border mb-0">class</label>
                                        <input 
                                            className="form-control" 
                                            type="text" 
                                            id="rangewrapperattributesclass" 
                                            name="rangewrapperattributesclass" 
                                            value={this.context.displayComponents[this.props.rangeIndex]["rangeWrapperAttributesClass"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.rangeIndex]["rangeWrapperAttributesClass"] = event.target.value; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                            }
                                                    }
                                        ></input><br></br>
                                    </div>
                                    <div className="ml-2">
                                        <label className="border mb-0">id</label>
                                        <input 
                                            className="form-control" 
                                            type="text" 
                                            id="rangewrapperattributesid" 
                                            name="rangewrapperattributesid" 
                                            value={this.context.displayComponents[this.props.rangeIndex]["rangeWrapperAttributesId"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.rangeIndex]["rangeWrapperAttributesId"] =event.target.value;
                                                                this.context.setDisplayComponents(this.context.displayComponents); 
                                                            }
                                                    }
                                        ></input>
                                    </div>
                                </div>
                            </div> */}
                            {/* <button 
                                type="button" 
                                style={{backgroundColor: "#00a699",color: "white"}}
                                className="btn btn-light btn-sm border float-right text-center" 
                                onClick={(event)=>{ 
                                                    this.setState({ showCloseField: false}); 
                                                    (this.state.showRangeComponentFields) ? 
                                                        this.setState({showRangeComponentFields: false}) : 
                                                        this.setState({showRangeComponentFields: true}); 
                                                }
                                        } 
                            >
                                Close Field
                            </button> */}
                        </div>
                    </div>
                </div>: ""}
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
                <label className="nopadding" for="range"><i className="fa fa-tasks float-left ml-3 mr-3" aria-hidden="true"></i>Range : {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRangeIndex] !== undefined) ? this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRangeIndex]["rangeLabel"] : ""}</label><br></br>
            </div>
            <div className="nopadding col-md-2 float-right d-flex flex-row-reverse">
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
                                        this. deleteSubGroupCustomFields(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRangeIndex].field_index, this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRangeIndex].rangeName, this.props.groupFieldIndex);
                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupRangeIndex, 1); 
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                            }
                ></i>
                {(this.props.pageType === "Home") ?
                (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRangeIndex].flagclone === false)  ?
                <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                            var setlabelname = false;
                            var alterlabel;
                            if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRangeIndex].rangeLabel !== undefined){
                                 if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRangeIndex].rangeLabel != ""){
                                     setlabelname = this.context.displayComponents[this.props.groupRangeIndex]["groupSubGroups"][this.props.groupRangeIndex].rangeLabel+'copy'+ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRangeIndex].cloneIndex;
                                 }
                                 else{
                                     setlabelname = this.context.displayComponents[this.props.groupRangeIndex]["groupSubGroups"][this.props.groupRangeIndex].rangeLabel;
                                 }
                                
                            }
                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupRangeIndex + 1 , 0, {"field_name": "range",
                                                "field_index" : `range${this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRangeIndex]+1}-${this.makeid(5)}`,
                                                "cloneIndex" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRangeIndex].cloneIndex + 1 ,
                                                "flagclone" : true,
                                                "rangeLabel" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRangeIndex].rangeLabel === undefined ?
                                                alterlabel : setlabelname,
                                                "rangeName" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRangeIndex].rangeName,
                                                "rangeInstructions": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRangeIndex].rangeInstructions,
                                                "rangeDefaultValue" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRangeIndex].rangeDefaultValue,
                                                "rangeMinimumValue" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRangeIndex].rangeMinimumValue,
                                                "rangeMaximumValue" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRangeIndex].rangeMaximumValue,
                                                "rangeStepSize": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRangeIndex].rangeStepSize,
                                                "rangePrepend" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRangeIndex].rangePrepend,
                                                "rangeAppend" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRangeIndex].rangeAppend
                                            }); 
                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRangeIndex].cloneIndex++ ;
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                }
                ></i>
                :"":
                ""}
                <i class="fa fa-arrows px-2" 
                    style={{cursor:"pointer"}}
                    aria-hidden="true"
                ></i>
                </div>
                <br></br>
                {(this.state.showSmartView) ?
                <div className="container justify-content-md-center bg-light mt-2 pt-3">
                    <div className="text-center ">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="rangelabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                placeholder="Field Label"
                                id="rangelabel" 
                                name="rangelabel" 
                                value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRangeIndex]["rangeLabel"]}
                                onChange={(event) => { 
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRangeIndex]["rangeLabel"] = event.target.value; 
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="rangename">Field Name</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="rangename" 
                                name="rangename"
                                placeholder="Field Name" 
                                value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRangeIndex]["rangeName"]}
                                onClick = {(event) => {
                                      if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRangeIndex]["rangeName"] === "" || this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRangeIndex]["rangeName"] === undefined) {
                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRangeIndex]["rangeName"] = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRangeIndex]["rangeLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => { 
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRangeIndex]["rangeName"] = event.target.value; 
                                                    this.context.setDisplayComponents(this.context.displayComponents); 
                                                }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="rangerequired">Mandatory</label>
                            <input 
                                type="checkbox" 
                                className="mt-1 ml-2"
                                id="rangerequired" 
                                name="rangerequired" 
                                checked={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRangeIndex]["rangeRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRangeIndex]["rangeRequired"] = event.target.checked;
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
                        <div className="col-md-12 text-center">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="rangeinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                <textarea 
                                    className="form-control float-left col-md-8"
                                    id="rangeinstructions" 
                                    name="rangeinstructions" rows="4" cols="25" 
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRangeIndex]["rangeInstructions"] }
                                    onChange={(event)=> { 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRangeIndex]["rangeInstructions"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Default Value</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="rangedefaultvalue" 
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRangeIndex]["rangeDefaultValue"] }
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRangeIndex]["rangeDefaultValue"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                    }
                                            }
                                ></input>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Minimum Value</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    placeholder="0" 
                                    type="number" 
                                    id="rangeminimumvalue" 
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRangeIndex]["rangeMinimumValue"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRangeIndex]["rangeMinimumValue"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                    }
                                            } 
                                />
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0"> 
                                <label className="col-md-4 text-left ml-3 my-auto">Maximum Value</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    placeholder="100" 
                                    type="number" 
                                    id="rangemaximumvalue" 
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRangeIndex]["rangeMaximumValue"] }
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRangeIndex]["rangeMaximumValue"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                    }
                                            } 
                                />                                    
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Step Size</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    placeholder="1" 
                                    type="number" 
                                    id="rangestepsize" 
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRangeIndex]["rangeStepSize"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRangeIndex]["rangeStepSize"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                    }
                                            } 
                                />
                                        </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Prepend</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="rangeprepend" 
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRangeIndex]["rangePrepend"]}
                                    onChange={(event) => { 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRangeIndex]["rangePrepend"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);  
                                                    }
                                            } 
                                />
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Append</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="rangeappend" 
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRangeIndex]["rangeAppend"]}
                                    onChange={(event) => { 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRangeIndex]["rangeAppend"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                    }
                                            } 
                                />
                            </div>
                            </div>
                    </div>
                </div>: ""}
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
                <label className="nopadding" for="range"><i className="fa fa-tasks float-left ml-3 mr-3" aria-hidden="true"></i>Range : {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRangeIndex] !== undefined) ? this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRangeIndex]["rangeLabel"] : ""}</label><br></br>
            </div>
            <div className="nopadding col-md-2 float-right d-flex flex-row-reverse">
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
                                        this. deleteSubRepeaterCustomFields(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRangeIndex].field_index, this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRangeIndex].rangeName, this.props.repeaterFieldIndex);
                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterRangeIndex, 1); 
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                            }
                ></i>
                {(this.props.pageType === "Home")
                ?
                <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterRangeIndex, 0, {"field_name": "range"}); 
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
                <div className="container justify-content-md-center bg-light mt-2 pt-3">
                    <div className="text-center ">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="rangelabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                placeholder="Field Label"
                                id="rangelabel" 
                                name="rangelabel" 
                                value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRangeIndex]["rangeLabel"]}
                                onChange={(event) => { 
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRangeIndex]["rangeLabel"] = event.target.value; 
                                                    this.context.setDisplayComponents(this.context.displayComponents); 
                                                }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="rangename">Field Name</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="rangename" 
                                name="rangename"
                                placeholder="Field Name" 
                                value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRangeIndex]["rangeName"]}
                                onClick = {(event) => {
                                    if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRangeIndex]["rangeName"] === "" || this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRangeIndex]["rangeName"] === undefined) {
                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRangeIndex]["rangeName"] = this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRangeIndex]["rangeLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => { 
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRangeIndex]["rangeName"] = event.target.value; 
                                                    this.context.setDisplayComponents(this.context.displayComponents); 
                                                }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="rangerequired">Mandatory</label>
                            <input 
                                type="checkbox" 
                                className="mt-1 ml-2"
                                id="rangerequired" 
                                name="rangerequired" 
                                checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRangeIndex]["rangeRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRangeIndex]["rangeRequired"] = event.target.checked;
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
                        <div className="col-md-12 text-center">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="rangeinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                <textarea 
                                    className="form-control float-left col-md-8"
                                    id="rangeinstructions" 
                                    name="rangeinstructions" rows="4" cols="25" 
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRangeIndex]["rangeInstructions"] }
                                    onChange={(event)=> { 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRangeIndex]["rangeInstructions"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Default Value</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="rangedefaultvalue" 
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRangeIndex]["rangeDefaultValue"] }
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRangeIndex]["rangeDefaultValue"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                    }
                                            }
                                ></input>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Minimum Value</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    placeholder="0" 
                                    type="number" 
                                    id="rangeminimumvalue" 
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRangeIndex]["rangeMinimumValue"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRangeIndex]["rangeMinimumValue"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                    }
                                            } 
                                />
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0"> 
                                <label className="col-md-4 text-left ml-3 my-auto">Maximum Value</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    placeholder="100" 
                                    type="number" 
                                    id="rangemaximumvalue" 
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRangeIndex]["rangeMaximumValue"] }
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRangeIndex]["rangeMaximumValue"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                    }
                                            } 
                                />                                    
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Step Size</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    placeholder="1" 
                                    type="number" 
                                    id="rangestepsize" 
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRangeIndex]["rangeStepSize"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRangeIndex]["rangeStepSize"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                    }
                                            } 
                                />
                                        </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Prepend</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="rangeprepend" 
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRangeIndex]["rangePrepend"]}
                                    onChange={(event) => { 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRangeIndex]["rangePrepend"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);  
                                                    }
                                            } 
                                />
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Append</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="rangeappend" 
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRangeIndex]["rangeAppend"]}
                                    onChange={(event) => { 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRangeIndex]["rangeAppend"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                    }
                                            } 
                                />
                            </div>
                            </div>
                    </div>
                </div>: ""}
            </div> 
            : ""
        );
    }
}