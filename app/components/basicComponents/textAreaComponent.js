import React, { Component } from 'react';
import Select from 'react-select';
import { AppContext } from '../../context.js';
import axios from 'axios';

export default class TextAreaComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showTextAreaComponentFields: false,
            toggleDisplay: "no",
            showCloseField: false,
            showSmartView: false,
            showAdvancedView: false,
            deletedCustomFieldStatus: false,
        },
        this.optionsNewLine = [
            {
                options: [                
                    { label: "Automatically add paragraphs", value: "Automatically add paragraphs" },
                    { label: "Automatically add <br>", value: "Automatically add <br>" },
                    { label: "No Formatting", value: "No Formatting" },
                ]
            },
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
            (this.context.displayComponents[this.props.textAreaIndex] !== undefined) ?
            <div className="row border rounded mx-auto my-auto" id="text">
                {console.log("Text Area")}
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
                <b><label className="nopadding" for="textarea"><i className="fa fa-bars float-left ml-3 mr-3" aria-hidden="true"></i>Text Area : {(this.context.displayComponents[this.props.textAreaIndex]["textAreaLabel"] !== undefined) ? this.context.displayComponents[this.props.textAreaIndex]["textAreaLabel"] : ""}</label></b><br></br>
                </div>
                <div className="col-md-2 float-right d-flex flex-row-reverse nopadding">
                    {(!this.state.showSmartView) ?
                        <i class="fa fa-caret-down px-2"
                            style={{cursor: "pointer"}}
                            aria-hidden="true" 
                            onClick={(event) => {
                                                    this.setState({showSmartView: true});
                                                }
                                    }
                        ></i> :
                        (this.state.showSmartView) ?
                        <i class="fa fa-caret-up px-2"
                            style={{cursor: "pointer"}}
                            aria-hidden="true" 
                            onClick={(event) => {
                                                this.setState({showSmartView: false, showAdvancedView: false});
                                                }
                                    }
                        ></i>
                    : "" }
                    <i className="fa fa-times-circle float-right px-2" 
                        aria-hidden="true"
                        style={{cursor: "pointer"}} 
                        onClick={(event)=>{
                                            this.deleteCustomFields(this.context.displayComponents[this.props.textAreaIndex].field_index, this.context.displayComponents[this.props.textAreaIndex].textAreaName);
                                            this.context.displayComponents.splice(this.props.textAreaIndex, 1); 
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
                                                (this.state.showTextAreaComponentFields) ?
                                                    this.setState({showTextAreaComponentFields: false}) : 
                                                    this.setState({showTextAreaComponentFields: true})
                                            }
                                }
                    ></i> */}
                    {(this.context.displayComponents[this.props.textAreaIndex].flagclone === false)  ?
                    <i className="fa fa-clone float-right px-2"
                        style={{cursor: "pointer"}} 
                        onClick={(event) => {
                                                var setlabelname = false;
                                                var alterlabel;
                                                var labeltext = this.context.displayComponents[this.props.textAreaIndex].textAreaLabel;
                                                if(this.context.displayComponents[this.props.textAreaIndex].textAreatLabel !== undefined){
                                                    if(this.context.displayComponents[this.props.textAreaIndex].textAreaLabel.indexOf('copy') != -1){
                                                        setlabelname = true;
                                                        alterlabel = labeltext.replace(labeltext.slice(labeltext.indexOf('copy'),labeltext.length),'');
                                                    }
                                                    else{
                                                        setlabelname = false;
                                                    }
                                                }
                                                this.context.displayComponents.splice(this.props.textAreaIndex + 1, 0, {"field_name": "textarea",
                                                "field_index" : `textarea${this.props.textAreaIndex+1}-${this.makeid(5)}`,
                                                "cloneIndex" : this.context.displayComponents[this.props.textAreaIndex].cloneIndex + 1 ,
                                                "flagclone" : true,
                                                "textAreaLabel" : setlabelname ? 
                                                    alterlabel + 'copy' + this.context.displayComponents[this.props.textAreaIndex].cloneIndex
                                                : this.context.displayComponents[this.props.textAreaIndex].textAreaLabel+'copy'+ this.context.displayComponents[this.props.textAreaIndex].cloneIndex,
                                                "textAreaName" : this.context.displayComponents[this.props.textAreaIndex].textAreaName,
                                                "textAreaInstructions": this.context.displayComponents[this.props.textAreaIndex].textAreaInstructions,
                                                "textAreaRequired": this.context.displayComponents[this.props.textAreaIndex].textAreaRequired,
                                                "textAreaDefaultValue" : this.context.displayComponents[this.props.textAreaIndex].textAreaDefaultValue,
                                                "textAreaPlaceholderText" : this.context.displayComponents[this.props.textAreaIndex].textAreaPlaceholderText,
                                                "textAreaCharacterLimit" : this.context.displayComponents[this.props.textAreaIndex].textAreaCharacterLimit,
                                                "textAreaRows" : this.context.displayComponents[this.props.textAreaIndex].textAreaRows,
                                                "textAreaNewLines": this.context.displayComponents[this.props.textAreaIndex].textAreaNewLines
                                            }); 
                                            this.context.displayComponents[this.props.textAreaIndex].cloneIndex++ ;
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
                        type="text" 
                        id="textarea" 
                        className="form-control" 
                        name="textarea" 
                        style={{display: (this.state.showTextAreaComponentFields) ? "none" : "block"}}
                    />
                     */}
                {(this.state.showSmartView) ?
                    <div className="container justify-content-md-center mt-2 pt-3 bg-light">
                        <div className="text-center">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="textareafieldlabel">Field Label</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    placeholder="Field Label"
                                    id="textareafieldlabel" 
                                    name="textarealabel" 
                                    value={this.context.displayComponents[this.props.textAreaIndex]["textAreaLabel"]}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.textAreaIndex]["textAreaLabel"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="textareafieldname">Field Name</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="textareaname" 
                                    placeholder="Field Name"
                                    name="textareaname" 
                                    value={this.context.displayComponents[this.props.textAreaIndex]["textAreaName"]}
                                    onClick = {(event) => {
                                        if(this.context.displayComponents[this.props.textAreaIndex]["textAreaName"] === "" || this.context.displayComponents[this.props.textAreaIndex]["textAreaName"] === undefined) {
                                            this.context.displayComponents[this.props.textAreaIndex]["textAreaName"] = this.context.displayComponents[this.props.textAreaIndex]["textAreaLabel"].toLowerCase().replace(/ /g,"_");
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                    }}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.textAreaIndex]["textAreaName"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="textarearequired">Mandatory</label>
                                <input 
                                    className="mt-1 ml-2"
                                    type="checkbox" 
                                    id="textarearequired" 
                                    name="textarearequired" 
                                    checked={this.context.displayComponents[this.props.textAreaIndex]["textAreaRequired"]}
                                    onClick={(event)=>{ 
                                                        this.context.displayComponents[this.props.textAreaIndex]["textAreaRequired"] = event.target.checked;
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                    }
                                            }
                                /><br></br>
                            </div>
                            <span>  
                            {(!this.state.showAdvancedView) ?
                                <span className="Advance_expand" onClick={(event)=>{ this.setState({showAdvancedView: true}); }}>&nbsp;<i className="fa fa-caret-down fa-lg my-1 pb-3"></i> &nbsp;&nbsp;&nbsp;Advanced </span>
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
                                    <label for="textareainstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                    <textarea 
                                        className="form-control float-left col-md-8"
                                        id="textareainstructions" 
                                        name="textareainstructions" rows="4" cols="25" 
                                        value={this.context.displayComponents[this.props.textAreaIndex]["textAreaInstructions"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.textAreaIndex]["textAreaInstructions"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                        }
                                                } 
                                    />
                                    <br></br>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Default Value</label>
                                    <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                        type="textarea" 
                                        id="textareadefaultvalue" 
                                        value={this.context.displayComponents[this.props.textAreaIndex]["textAreaDefaultValue"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.textAreaIndex]["textAreaDefaultValue"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                        }
                                                } 
                                    /><br></br>
                                </div> 
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Placeholder Text</label>
                                    <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        type="text" 
                                        id="textareaplaceholdertext" 
                                        value={this.context.displayComponents[this.props.textAreaIndex]["textAreaPlaceholderText"]}
                                        onChange={(event)=>{   
                                                            this.context.displayComponents[this.props.textAreaIndex]["textAreaPlaceholderText"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                        }
                                                } 
                                    />                                   
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Character Limit</label>
                                    <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        type="number" 
                                        id="textareanumber" 
                                        value={this.context.displayComponents[this.props.textAreaIndex]["textAreaCharacterLimit"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.textAreaIndex]["textAreaCharacterLimit"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                        }
                                                } 
                                    />
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Rows</label>
                                    <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        placeholder="8" 
                                        type="number" 
                                        id="textarearows" 
                                        value={this.context.displayComponents[this.props.textAreaIndex]["textAreaRows"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.textAreaIndex]["textAreaRows"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                        }
                                                } 
                                        id="rows"
                                    />
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">New Lines</label>
                                    <Select 
                                        options={this.optionsNewLine} 
                                        className="col-md-8"
                                        value={this.context.displayComponents[this.props.textAreaIndex]["textAreaNewLines"]}
                                        onChange={(value) => { 
                                                            this.context.displayComponents[this.props.textAreaIndex]["textAreaNewLines"] = value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                        }
                                                }
                                    >
                                    </Select>
                                </div> 
                                {/* <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto" for="textareaconditional">Conditional Logic</label><br></br>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className="switch" for="textareaconditionallogic">
                                        <input 
                                            type="checkbox" 
                                            id="textareaconditionallogic" 
                                            name="textareaconditionallogic"
                                            value={this.context.displayComponents[this.props.textAreaIndex]["textAreaConditionalLogic"]} 
                                            onClick={(event)=>{
                                                                this.context.displayComponents[this.props.textAreaIndex]["textAreaConditionalLogic"] = event.target.checked; 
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
                                                    id="textareawrapperattributeswidth" 
                                                    name="textareawrapperattributeswidth" 
                                                    value={this.context.displayComponents[this.props.textAreaIndex]["textAreaWrapperAttributesWidth"]}
                                                    onChange={(event)=>{ 
                                                                        this.context.displayComponents[this.props.textAreaIndex]["textAreaWrapperAttributesWidth"] =event.target.value; 
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                        console.log("Display Components", this.context.displayComponents);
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
                                                id="textareawrapperattributesclass" 
                                                name="textareawrapperattributesclass" 
                                                value={this.context.displayComponents[this.props.textAreaIndex]["textAreaWrapperAttributesClass"]}
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.textAreaIndex]["textAreaWrapperAttributesClass"] = event.target.value; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                }
                                                        }
                                            ></input><br></br>
                                        </div>
                                        <div className="ml-2">
                                            <label className="border mb-0">id</label>
                                            <input 
                                                className="form-control" 
                                                type="text" 
                                                id="textareawrapperattributesid" 
                                                name="textareawrapperattributesid" 
                                                value={this.context.displayComponents[this.props.textAreaIndex]["textAreaWrapperattributesId"]}
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.textAreaIndex]["textAreaWrapperAttributesId"] =event.target.value; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents);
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
                                                        (this.state.showTextAreaComponentFields) ? 
                                                            this.setState({showTextAreaComponentFields: false}) : 
                                                            this.setState({showTextAreaComponentFields: true}); 
                                                    }
                                            } 
                                >
                                    Close Field
                                </button> */}
                            </div>
                        </div>
                    </div>
                    : ""}
            </div>
            :
            (this.context.displayComponents[this.props.groupFieldIndex] !== undefined && this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"] !== undefined && this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].length > 0) ?
            <div className="row border rounded mx-auto my-auto" id="text">
                {console.log("Text Area Repeater")}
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
            <label className="nopadding" for="textarea"><i className="fa fa-bars float-left ml-3 mr-3" aria-hidden="true"></i>Text Area : {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextAreaIndex]["textAreaLabel"] !== undefined) ? this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextAreaIndex]["textAreaLabel"] : ""}</label><br></br>
            </div>
            <div className="col-md-2 float-right d-flex flex-row-reverse nopadding">
                {(!this.state.showSmartView) ?
                    <i class="fa fa-caret-down px-2"
                        style={{cursor: "pointer"}}
                        aria-hidden="true" 
                        onClick={(event) => {
                                                this.setState({showSmartView: true});
                                            }
                                }
                    ></i> :
                    (this.state.showSmartView) ?
                    <i class="fa fa-caret-up px-2"
                        style={{cursor: "pointer"}}
                        aria-hidden="true" 
                        onClick={(event) => {
                                            this.setState({showSmartView: false, showAdvancedView: false});
                                            }
                                }
                    ></i>
                : "" }
                <i className="fa fa-times-circle float-right px-2" 
                    aria-hidden="true"
                    style={{cursor: "pointer"}} 
                    onClick={(event)=>{
                                        this. deleteSubGroupCustomFields(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextAreaIndex].field_index, this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextAreaIndex].textAreaName, this.props.groupFieldIndex);
                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupFieldIndex, 1); 
                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                    }
                            }
                ></i> 
                {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextAreaIndex].flagclone === false)  ?
                <i className="fa fa-clone float-right px-2"
                        style={{cursor: "pointer"}} 
                        onClick={(event) => {
                                                var setlabelname = false;
                                                var alterlabel;
                                                var labeltext = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextAreaIndex].textAreaLabel;
                                                if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextAreaIndex].textAreatLabel !== undefined){
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextAreaIndex].textAreaLabel.indexOf('copy') != -1){
                                                        setlabelname = true;
                                                        alterlabel = labeltext.replace(labeltext.slice(labeltext.indexOf('copy'),labeltext.length),'');
                                                    }
                                                    else{
                                                        setlabelname = false;
                                                    }
                                                }
                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupTextAreaIndex + 1 , 0, {"field_name": "textarea",
                                                "field_index" : `textarea${this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextAreaIndex]+1}-${this.makeid(5)}`,
                                                "cloneIndex" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextAreaIndex].cloneIndex + 1 ,
                                                "flagclone" : true,
                                                "textAreaLabel" : setlabelname ? 
                                                    alterlabel + 'copy' + this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextAreaIndex].cloneIndex
                                                : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextAreaIndex].textAreaLabel+'copy'+ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextAreaIndex].cloneIndex,
                                                "textAreaName" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextAreaIndex].textAreaName,
                                                "textAreaInstructions": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextAreaIndex].textAreaInstructions,
                                                "textAreaDefaultValue" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextAreaIndex].textAreaDefaultValue,
                                                "textAreaPlaceholderText" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextAreaIndex].textAreaPlaceholderText,
                                                "textAreaCharacterLimit" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextAreaIndex].textAreaCharacterLimit,
                                                "textAreaRows" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextAreaIndex].textAreaRows,
                                                "textAreaNewLines": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextAreaIndex].textAreaNewLines
                                            }); 
                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextAreaIndex].cloneIndex++ ;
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
                {(this.state.showSmartView) ?
                    <div className="container justify-content-md-center mt-2 pt-3 bg-light">
                        <div className="text-center">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="textareafieldlabel">Field Label</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    placeholder="Field Label"
                                    id="textareafieldlabel" 
                                    name="textarealabel" 
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextAreaIndex]["textAreaLabel"]}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextAreaIndex]["textAreaLabel"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="textareafieldname">Field Name</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="textareaname" 
                                    placeholder="Field Name"
                                    name="textareaname" 
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextAreaIndex]["textAreaName"]}
                                    onClick = {(event) => {
                                        console.log("Text Name", this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextAreaIndex]["textAreaName"]);
                                        if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextAreaIndex]["textAreaName"] === "" || this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextAreaIndex]["textAreaName"] === undefined) {
                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextAreaIndex]["textAreaName"] = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextAreaIndex]["textAreaLabel"].toLowerCase().replace(/ /g,"_");
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                    }}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextAreaIndex]["textAreaName"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="textarearequired">Mandatory</label>
                                <input 
                                    className="mt-1 ml-2"
                                    type="checkbox" 
                                    id="textarearequired" 
                                    name="textarearequired" 
                                    checked={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextAreaIndex]["textAreaRequired"]}
                                    onClick={(event)=>{ 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextAreaIndex]["textAreaRequired"] = event.target.checked;
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                        console.log("Display Components", this.context.displayComponents);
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
                                    <label for="textareainstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                    <textarea 
                                        className="form-control float-left col-md-8"
                                        id="textareainstructions" 
                                        name="textareainstructions" rows="4" cols="25" 
                                        value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextAreaIndex]["textAreaInstructions"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextAreaIndex]["textAreaInstructions"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents);
                                                        }
                                                } 
                                    />
                                    <br></br>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Default Value</label>
                                    <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                        type="textarea" 
                                        id="textareadefaultvalue" 
                                        value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextAreaIndex]["textAreaDefaultValue"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextAreaIndex]["textAreaDefaultValue"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                } 
                                    /><br></br>
                                </div> 
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Placeholder Text</label>
                                    <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        type="text" 
                                        id="textareaplaceholdertext" 
                                        value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextAreaIndex]["textAreaPlaceholderText"]}
                                        onChange={(event)=>{   
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextAreaIndex]["textAreaPlaceholderText"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                } 
                                    />                                   
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Character Limit</label>
                                    <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        type="number" 
                                        id="textareanumber" 
                                        value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextAreaIndex]["textAreaCharacterLimit"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextAreaIndex]["textAreaCharacterLimit"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                } 
                                    />
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Rows</label>
                                    <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        placeholder="8" 
                                        type="number" 
                                        id="textarearows" 
                                        value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextAreaIndex]["textAreaRows"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextAreaIndex]["textAreaRows"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                } 
                                        id="rows"
                                    />
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">New Lines</label>
                                    <Select 
                                        options={this.optionsNewLine} 
                                        className="col-md-8"
                                        value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextAreaIndex]["textAreaNewLines"]}
                                        onChange={(value) => { 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextAreaIndex]["textAreaNewLines"] = value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                        }
                                                }
                                    >
                                    </Select>
                                </div> 
                                </div>
                        </div>
                    </div>
                    : ""}
            </div>
            : 
            (this.context.displayComponents[this.props.repeaterFieldIndex] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].length > 0) ?
            <div className="row border rounded mx-auto my-auto" id="text">
                {console.log("Repeater of Repeater")}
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
            <label className="nopadding" for="textarea"><i className="fa fa-bars float-left ml-3 mr-3" aria-hidden="true"></i>Text Area : {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextAreaIndex]["textAreaLabel"] !== undefined) ? this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextAreaIndex]["textAreaLabel"] : ""}</label><br></br>
            </div>
            <div className="col-md-2 float-right d-flex flex-row-reverse nopadding">
                {(!this.state.showSmartView) ?
                    <i class="fa fa-caret-down px-2"
                        style={{cursor: "pointer"}}
                        aria-hidden="true" 
                        onClick={(event) => {
                                                this.setState({showSmartView: true});
                                            }
                                }
                    ></i> :
                    (this.state.showSmartView) ?
                    <i class="fa fa-caret-up px-2"
                        style={{cursor: "pointer"}}
                        aria-hidden="true" 
                        onClick={(event) => {
                                            this.setState({showSmartView: false, showAdvancedView: false});
                                            }
                                }
                    ></i>
                : "" }
                <i className="fa fa-times-circle float-right px-2" 
                    aria-hidden="true"
                    style={{cursor: "pointer"}} 
                    onClick={(event)=>{
                                        this. deleteSubRepeaterCustomFields(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextAreaIndex].field_index, this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextAreaIndex].textAreaName, this.props.repeaterFieldIndex);
                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterTextAreaIndex, 1); 
                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                    }
                            }
                ></i> 
                 {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextAreaIndex]["flagclone"] === false)
                ?
                <i className="fa fa-clone float-right px-2"
                        style={{cursor: "pointer"}} 
                        onClick={(event) => {
                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterTextAreaIndex, 0, {"field_name": "textarea"}); 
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
                    <div className="container justify-content-md-center mt-2 pt-3 bg-light">
                        <div className="text-center">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="textareafieldlabel">Field Label</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    placeholder="Field Label"
                                    id="textareafieldlabel" 
                                    name="textarealabel" 
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextAreaIndex]["textAreaLabel"]}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextAreaIndex]["textAreaLabel"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="textareafieldname">Field Name</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="textareaname" 
                                    placeholder="Field Name"
                                    name="textareaname" 
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextAreaIndex]["textAreaName"]}
                                    onClick = {(event) => {
                                        console.log("Text Name", this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextAreaIndex]["textAreaName"]);
                                        if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextAreaIndex]["textAreaName"] === "" || this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextAreaIndex]["textAreaName"] === undefined) {
                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextAreaIndex]["textAreaName"] = this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextAreaIndex]["textAreaLabel"].toLowerCase().replace(/ /g,"_");
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                    }}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextAreaIndex]["textAreaName"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="textarearequired">Mandatory</label>
                                <input 
                                    className="mt-1 ml-2"
                                    type="checkbox" 
                                    id="textarearequired" 
                                    name="textarearequired" 
                                    checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextAreaIndex]["textAreaRequired"]}
                                    onClick={(event)=>{ 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextAreaIndex]["textAreaRequired"] = event.target.checked;
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                        console.log("Display Components", this.context.displayComponents);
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
                                    <label for="textareainstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                    <textarea 
                                        className="form-control float-left col-md-8"
                                        id="textareainstructions" 
                                        name="textareainstructions" rows="4" cols="25" 
                                        value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextAreaIndex]["textAreaInstructions"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextAreaIndex]["textAreaInstructions"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents);
                                                        }
                                                } 
                                    />
                                    <br></br>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Default Value</label>
                                    <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                        type="textarea" 
                                        id="textareadefaultvalue" 
                                        value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextAreaIndex]["textAreaDefaultValue"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextAreaIndex]["textAreaDefaultValue"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                } 
                                    /><br></br>
                                </div> 
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Placeholder Text</label>
                                    <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        type="text" 
                                        id="textareaplaceholdertext" 
                                        value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextAreaIndex]["textAreaPlaceholderText"]}
                                        onChange={(event)=>{   
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextAreaIndex]["textAreaPlaceholderText"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                } 
                                    />                                   
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Character Limit</label>
                                    <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        type="number" 
                                        id="textareanumber" 
                                        value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextAreaIndex]["textAreaCharacterLimit"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextAreaIndex]["textAreaCharacterLimit"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                } 
                                    />
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Rows</label>
                                    <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        placeholder="8" 
                                        type="number" 
                                        id="textarearows" 
                                        value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextAreaIndex]["textAreaRows"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextAreaIndex]["textAreaRows"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                } 
                                        id="rows"
                                    />
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto ">New Lines</label>
                                    <Select 
                                        options={this.optionsNewLine} 
                                        className="col-md-8 "
                                        value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextAreaIndex]["textAreaNewLines"]}
                                        onChange={(value) => { 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextAreaIndex]["textAreaNewLines"] = value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                        }
                                                }
                                    >
                                    </Select>
                                </div> 
                                </div>
                        </div>
                    </div>
                    : ""}
            </div>
            : ""
        );
    }
}