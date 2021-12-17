import React, { Component } from 'react';
import Select from 'react-select';
import axios from 'axios';
import { AppContext } from '../../context.js';

export default class WysiwygComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showWysiwygComponentFields: false,
            showSmartView: false,
            showAdvancedView: false,
            toggleDisplay: "No",
            showCloseField: false,
            deletedCustomFieldStatus: false,
        },
        this.optionsToolBar = [
            {
                options: [
                    { label: "Full", value: "Full" },
                    { label: "Basic", value: "Basic"},
                ]

            },
        ];
        this.optionsTabs = [
            {
                options: [
                    { label: "Visual & Text", value:"Visual & Text" },
                    { label: "Visual Only", value: "Visual Only"},
                    { label: "Text Only", value: "Text Only"}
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
            (this.context.displayComponents[this.props.wysiwygIndex] !== undefined)  ? 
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
                    <b><label className="nopadding" for="wysiwyg"><i className="fa fa-xing-square float-left ml-3 mr-3" aria-hidden="true"></i> Wysiwyg: {(this.context.displayComponents[this.props.wysiwygIndex]["wysiwygLabel"] !== undefined) ? this.context.displayComponents[this.props.wysiwygIndex]["wysiwygLabel"] : ""}</label></b><br></br>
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
                                            this.deleteCustomFields(this.context.displayComponents[this.props.wysiwygIndex].field_index, this.context.displayComponents[this.props.wysiwygIndex].wysiwygName);
                                            this.context.displayComponents.splice(this.props.wysiwygIndex, 1); 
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
                                                (this.state.showWysiwygComponentFields) ? 
                                                    this.setState({showWysiwygComponentFields: false}) : 
                                                    this.setState({showWysiwygComponentFields: true})
                                            }
                                } 
                    ></i> */}
                    {(this.context.displayComponents[this.props.wysiwygIndex].flagclone === false)  ?
                    <i className="fa fa-clone float-right px-2"
                        style={{cursor: "pointer"}} 
                        onClick={(event) => {
                                                var setlabelname = false;
                                                var alterlabel;
                                                var labelwysiwyg = this.context.displayComponents[this.props.wysiwygIndex].wysiwygLabel;
                                                if(this.context.displayComponents[this.props.wysiwygIndex].wysiwygLabel !== undefined){
                                                    if(this.context.displayComponents[this.props.wysiwygIndex].wysiwygLabel.indexOf('copy') != -1){
                                                        setlabelname = true;
                                                        alterlabel = labelwysiwyg.replace(labelwysiwyg.slice(labelwysiwyg.indexOf('copy'),labelwysiwyg.length),'');
                                                    }
                                                    else{
                                                        setlabelname = false;
                                                    }
                                                }
                                                this.context.displayComponents.splice(this.props.wysiwygIndex + 1, 0, {"field_name": "wysiwyg",
                                                "field_index" : `wysiwyg${this.props.wysiwygIndex+1}-${this.makeid(5)}`,
                                                "cloneIndex" : this.context.displayComponents[this.props.wysiwygIndex].cloneIndex + 1 ,
                                                "flagclone" : true,
                                                "wysiwygLabel" : setlabelname ? 
                                                    alterlabel + 'copy' + this.context.displayComponents[this.props.wysiwygIndex].cloneIndex
                                                : this.context.displayComponents[this.props.wysiwygIndex].wysiwygLabel+'copy'+ this.context.displayComponents[this.props.wysiwygIndex].cloneIndex,
                                                "wysiwygName" : this.context.displayComponents[this.props.wysiwygIndex].wysiwygName,
                                                "wysiwygInstructions": this.context.displayComponents[this.props.wysiwygIndex].wysiwygInstructions,
                                                "wysiwygRequired": this.context.displayComponents[this.props.wysiwygIndex].wysiwygRequired,
                                                "wysiwygDefaultValue" : this.context.displayComponents[this.props.wysiwygIndex].wysiwygDefaultValue,
                                                "wysiwygShowMediaUploadButtons" : this.context.displayComponents[this.props.wysiwygIndex].wysiwygShowMediaUploadButtons
                                            }); 
                                            this.context.displayComponents[this.props.wysiwygIndex].cloneIndex++ ;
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
                    id="wysiwyg" 
                    name="wysiwyg" 
                    style={{display: (this.state.showWysiwygComponentFields) ? "none" : "block"}} 
                />
                
                {(this.state.showWysiwygComponentFields) ? */}
                {(this.state.showSmartView) ?
                <div className="container bg-light justify-content-md-center mt-2 pt-3">
                    <div className="text-center">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="wysiwyglabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="wysiwyglabel" 
                                name="wysiwyglabel" 
                                placeholder="Field Label"
                                value={this.context.displayComponents[this.props.wysiwygIndex]["wysiwygLabel"]}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.wysiwygIndex]["wysiwygLabel"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="wysiwygname">Field Name</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="wysiwygname" 
                                name="wysiwygname" 
                                placeholder="Field Name"
                                value={this.context.displayComponents[this.props.wysiwygIndex]["wysiwygName"]}
                                onClick = {(event) => {
                                    console.log("Text Name", this.context.displayComponents[this.props.wysiwygIndex]["wysiwygName"]);
                                    if(this.context.displayComponents[this.props.wysiwygIndex]["wysiwygName"] === "" || this.context.displayComponents[this.props.wysiwygIndex]["wysiwygName"] === undefined) {
                                        this.context.displayComponents[this.props.wysiwygIndex]["wysiwygName"] = this.context.displayComponents[this.props.wysiwygIndex]["wysiwygLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.wysiwygIndex]["wysiwygName"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="wysiwygrequired">Mandatory</label>
                            <input 
                                type="checkbox" 
                                className="mt-1 ml-2"
                                id="wysiwygrequired" 
                                name="wysiwygrequired"
                                checked={this.context.displayComponents[this.props.wysiwygIndex]["wysiwygRequired"]} 
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.wysiwygIndex]["wysiwygRequired"] = event.target.checked; 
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
                                <label for="wysiwyginstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                <textarea 
                                    className="form-control col-md-8" 
                                    id="wysiwyginstructions" 
                                    name="wysiwyginstructions" rows="4" cols="25"
                                    value={this.context.displayComponents[this.props.wysiwygIndex]["wysiwygInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.wysiwygIndex]["wysiwygInstructions"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div> 
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="wysiwygdefaultvalue">Default Value</label>
                                <textarea 
                                    className="form-control col-md-8"
                                    id="wysiwygdefaultvalue" 
                                    name="wysiwygdefaultvalue" rows="4" cols="25"
                                    value={this.context.displayComponents[this.props.wysiwygIndex]["wysiwygDefaultValue"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.wysiwygIndex]["wysiwygDefaultValue"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Tool Bar</label>
                                <Select 
                                    className="col-md-8"
                                    options={this.optionsToolBar} 
                                    value={this.context.displayComponents[this.props.wysiwygIndex]["wysiwygToolbar"]}
                                    onChange={(value) => { 
                                                            this.context.displayComponents[this.props.wysiwygIndex]["wysiwygToolbar"] = value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents);
                                                        }
                                            }
                                >
                                </Select>
                            </div> */}
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Tabs</label>
                                <Select 
                                    className="col-md-8"
                                    options={this.optionsTabs} 
                                    value={this.context.displayComponents[this.props.wysiwygIndex]["wysiwygTabs"]}
                                    onChange={(value) => { 
                                                            this.context.displayComponents[this.props.wysiwygIndex]["wysiwygTabs"] = value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                >
                                </Select>
                            </div> */}
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="wysiwygshowmediauploadbuttons">Show Media Upload Buttons?</label><br></br>
                                <div className="col-md-8 mx-auto my-auto chahju">
                                    <label className="switch" for="wysiwygshowmediauploadbuttons">
                                        <input 
                                            type="checkbox" 
                                            id="wysiwygshowmediauploadbuttons" 
                                            name="wysiwygshowmediauploadbuttons" 
                                            //value={this.context.displayComponents[this.props.wysiwygIndex]["wysiwygShowMediaUploadButtons"]}
                                            checked={this.context.displayComponents[this.props.wysiwygIndex]["wysiwygShowMediaUploadButtons"]}
                                            onClick={(event)=>{
                                                                this.context.displayComponents[this.props.wysiwygIndex]["wysiwygShowMediaUploadButtons"] = event.target.checked; 
                                                                console.log("Display Components", this.context.displayComponents);
                                                                if(event.target.checked) { 
                                                                    this.setState({toggleDisplay: "Yes"}); 
                                                                } 
                                                                else {
                                                                    this.setState({toggleDisplay: "No"}); 
                                                                }
                                                            }
                                                    }   
                                        />
                                        <span className="slider" style={{textAlign: 
                                      this.context.displayComponents[
                                        this.props.wysiwygIndex
                                        ].wysiwygShowMediaUploadButtons == true
                                          ? "left"
                                          : "", paddingLeft:this.context.displayComponents[
                                            this.props.wysiwygIndex
                                            ].wysiwygShowMediaUploadButtons == true
                                              ? "4px"
                                              : "30px"}}>{this.context.displayComponents[
                                            this.props.wysiwygIndex
                                            ].wysiwygShowMediaUploadButtons == true?"Yes":"No"}</span>                                
                                    </label>
                                </div>
                            </div>
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="wysiwygdelayinitialization">Delay initialization?</label><br></br>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch" for="wysiwygdelayinitialization">
                                        <input 
                                            type="checkbox" 
                                            id="wysiwygdelayinitialization" 
                                            name="wysiwygdelayinitialization" 
                                            value={this.context.displayComponents[this.props.wysiwygIndex]["wysiwygDelayInitialization"]}
                                            onClick={(event)=>{
                                                                this.context.displayComponents[this.props.wysiwygIndex]["wysiwygDelayInitialization"] = event.target.checked; 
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
                                <label className="col-md-4 text-left ml-3 my-auto" for="wysiwygconditional">Conditional Logic</label><br></br>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch" for="wysiwygconditionallogic">
                                    <input 
                                        type="checkbox" 
                                        id="wysiwygconditionallogic" 
                                        name="wysiwygconditionallogic" 
                                        value={this.context.displayComponents[this.props.wysiwygIndex]["wysiwygConditionalLogic"]}
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.wysiwygIndex]["wysiwygConditionalLogic"] = event.target.checked;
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
                                            id="wysiwygwrapperattributeswidth" 
                                            name="wysiwygwrapperattributeswidth" 
                                            value={this.context.displayComponents[this.props.wysiwygIndex]["wysiwygWrapperAttributesWidth"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.wysiwygIndex]["wysiwygWrapperAttributesWidth"] =event.target.value; 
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
                                            id="wysiwygwrapperattributesclass" 
                                            name="wysiwygwrapperattributesclass" 
                                            value={this.context.displayComponents[this.props.wysiwygIndex]["wysiwygWrapperAttributesClass"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.wysiwygIndex]["wysiwygWrapperAttributesClass"] = event.target.value; 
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
                                            id="wysiwygwrapperattributesid" 
                                            name="wysiwygwrapperattributesid" 
                                            value={this.context.displayComponents[this.props.wysiwygIndex]["wysiwygWrapperAttributesId"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.wysiwygIndex]["wysiwygWrapperAttributesId"] =event.target.value; 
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
                                                    (this.state.showWysiwygComponentFields) ? 
                                                        this.setState({showWysiwygComponentFields: false}) : 
                                                        this.setState({showWysiwygComponentFields: true}); 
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
                    <label className="nopadding" for="wysiwyg"><i className="fa fa-xing-square float-left ml-3 mr-3" aria-hidden="true"></i> Wysiwyg: {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupWysiwygIndex]["wysiwygLabel"] !== undefined) ? this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupWysiwygIndex]["wysiwygLabel"] : ""}</label><br></br>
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
                                            this.deleteSubGroupCustomFields(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupWysiwygIndex].field_index, this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupWysiwygIndex].wysiwygName, this.props.groupFieldIndex);
                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupWysiwygIndex, 1); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                }
                    ></i>
                    {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupWysiwygIndex].flagclone === false)  ?
                    <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                            var setlabelname = false;
                                                var alterlabel;
                                                var labelwysiwyg = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupWysiwygIndex].wysiwygLabel;
                                                if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupWysiwygIndex].wysiwygLabel !== undefined){
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupWysiwygIndex].wysiwygLabel.indexOf('copy') != -1){
                                                        setlabelname = true;
                                                        alterlabel = labelwysiwyg.replace(labelwysiwyg.slice(labelwysiwyg.indexOf('copy'),labelwysiwyg.length),'');
                                                    }
                                                    else{
                                                        setlabelname = false;
                                                    }
                                                }
                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupWysiwygIndex + 1, 0, {"field_name": "wysiwyg",
                                            "field_index" : `wysiwyg${this.props.wysiwygIndex+1}-${this.makeid(5)}`,
                                                "cloneIndex" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupWysiwygIndex].cloneIndex + 1 ,
                                                "flagclone" : true,
                                                "wysiwygLabel" : setlabelname ? 
                                                    alterlabel + 'copy' + this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupWysiwygIndex].cloneIndex
                                                : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupWysiwygIndex].wysiwygLabel+'copy'+ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupWysiwygIndex].cloneIndex,
                                                "wysiwygName" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupWysiwygIndex].wysiwygName,
                                                "wysiwygInstructions": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupWysiwygIndex].wysiwygInstructions,
                                                "wysiwygDefaultValue" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupWysiwygIndex].wysiwygDefaultValue,
                                                "wysiwygShowMediaUploadButtons" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupWysiwygIndex].wysiwygShowMediaUploadButtons
                                        }); 
                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupWysiwygIndex].cloneIndex++ ;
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
                <div className="container bg-light justify-content-md-center mt-2 pt-3">
                    <div className="text-center">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="wysiwyglabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="wysiwyglabel" 
                                name="wysiwyglabel" 
                                placeholder="Field Label"
                                value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupWysiwygIndex]["wysiwygLabel"]}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupWysiwygIndex]["wysiwygLabel"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="wysiwygname">Field Name</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="wysiwygname" 
                                name="wysiwygname" 
                                placeholder="Field Name"
                                value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupWysiwygIndex]["wysiwygName"]}
                                onClick = {(event) => {
                                    console.log("Text Name", this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupWysiwygIndex]["wysiwygName"]);
                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupWysiwygIndex]["wysiwygName"] === "" || this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupWysiwygIndex]["wysiwygName"] === undefined) {
                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupWysiwygIndex]["wysiwygName"] = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupWysiwygIndex]["wysiwygLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupWysiwygIndex]["wysiwygName"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="wysiwygrequired">Mandatory</label>
                            <input 
                                type="checkbox" 
                                className="mt-1 ml-2"
                                id="wysiwygrequired" 
                                name="wysiwygrequired"
                                checked={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupWysiwygIndex]["wysiwygRequired"]} 
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupWysiwygIndex]["wysiwygRequired"] = event.target.checked; 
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
                                <label for="wysiwyginstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                <textarea 
                                    className="form-control col-md-8" 
                                    id="wysiwyginstructions" 
                                    name="wysiwyginstructions" rows="4" cols="25"
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupWysiwygIndex]["wysiwygInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupWysiwygIndex]["wysiwygInstructions"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div> 
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="wysiwygdefaultvalue">Default Value</label>
                                <textarea 
                                    className="form-control col-md-8"
                                    id="wysiwygdefaultvalue" 
                                    name="wysiwygdefaultvalue" rows="4" cols="25"
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupWysiwygIndex]["wysiwygDefaultValue"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupWysiwygIndex]["wysiwygDefaultValue"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="wysiwygshowmediauploadbuttons">Show Media Upload Buttons?</label><br></br>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch" for="wysiwygshowmediauploadbuttons">
                                        <input 
                                            type="checkbox" 
                                            id="wysiwygshowmediauploadbuttons" 
                                            name="wysiwygshowmediauploadbuttons" 
                                            //value={this.context.displayComponents[this.props.wysiwygIndex]["wysiwygShowMediaUploadButtons"]}
                                            checked={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupWysiwygIndex]["wysiwygShowMediaUploadButtons"]}
                                            onClick={(event)=>{
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupWysiwygIndex]["wysiwygShowMediaUploadButtons"] = event.target.checked; 
                                                                console.log("Display Components", this.context.displayComponents);
                                                                if(event.target.checked) { 
                                                                    this.setState({toggleDisplay: "Yes"}); 
                                                                } 
                                                                else {
                                                                    this.setState({toggleDisplay: "No"}); 
                                                                }
                                                            }
                                                    }
                                        />
                                        <span className="slider" style={{textAlign: (this.state.toggleDisplay == "Yes") ? "left" : "right"}}>{this.state.toggleDisplay}</span>                                
                                    </label>
                                </div>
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
                    <label className="nopadding" for="wysiwyg"><i className="fa fa-xing-square float-left ml-3 mr-3" aria-hidden="true"></i> Wysiwyg: {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterWysiwygIndex]["wysiwygLabel"] !== undefined) ? this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterWysiwygIndex]["wysiwygLabel"] : ""}</label><br></br>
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
                                            this.deleteSubRepeaterCustomFields(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterWysiwygIndex].field_index, this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterWysiwygIndex].wysiwygName, this.props.repeaterFieldIndex);
                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterWysiwygIndex, 1); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                }
                    ></i>
                    {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterWysiwygIndex]["flagclone"] === false)
                    ?
                    <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterWysiwygIndex, 0, {"field_name": "wysiwyg"}); 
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
                            <label className="col-md-4 text-left ml-3 my-auto" for="wysiwyglabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="wysiwyglabel" 
                                name="wysiwyglabel" 
                                placeholder="Field Label"
                                value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterWysiwygIndex]["wysiwygLabel"]}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterWysiwygIndex]["wysiwygLabel"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="wysiwygname">Field Name</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="wysiwygname" 
                                name="wysiwygname" 
                                placeholder="Field Name"
                                value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterWysiwygIndex]["wysiwygName"]}
                                onClick = {(event) => {
                                    console.log("Text Name", this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterWysiwygIndex]["wysiwygName"]);
                                    if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterWysiwygIndex]["wysiwygName"] === "" || this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterWysiwygIndex]["wysiwygName"] === undefined) {
                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterWysiwygIndex]["wysiwygName"] = this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterWysiwygIndex]["wysiwygLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterWysiwygIndex]["wysiwygName"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="wysiwygrequired">Mandatory</label>
                            <input 
                                type="checkbox" 
                                className="mt-1 ml-2"
                                id="wysiwygrequired" 
                                name="wysiwygrequired"
                                checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterWysiwygIndex]["wysiwygRequired"]} 
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterWysiwygIndex]["wysiwygRequired"] = event.target.checked; 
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
                                <label for="wysiwyginstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                <textarea 
                                    className="form-control col-md-8" 
                                    id="wysiwyginstructions" 
                                    name="wysiwyginstructions" rows="4" cols="25"
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterWysiwygIndex]["wysiwygInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterWysiwygIndex]["wysiwygInstructions"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div> 
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="wysiwygdefaultvalue">Default Value</label>
                                <textarea 
                                    className="form-control col-md-8"
                                    id="wysiwygdefaultvalue" 
                                    name="wysiwygdefaultvalue" rows="4" cols="25"
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterWysiwygIndex]["wysiwygDefaultValue"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterWysiwygIndex]["wysiwygDefaultValue"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="wysiwygshowmediauploadbuttons">Show Media Upload Buttons?</label><br></br>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch" for="wysiwygshowmediauploadbuttons">
                                        <input 
                                            type="checkbox" 
                                            id="wysiwygshowmediauploadbuttons" 
                                            name="wysiwygshowmediauploadbuttons" 
                                            //value={this.context.displayComponents[this.props.wysiwygIndex]["wysiwygShowMediaUploadButtons"]}
                                            checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterWysiwygIndex]["wysiwygShowMediaUploadButtons"]}
                                            onClick={(event)=>{
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterWysiwygIndex]["wysiwygShowMediaUploadButtons"] = event.target.checked; 
                                                                console.log("Display Components", this.context.displayComponents);
                                                                if(event.target.checked) { 
                                                                    this.setState({toggleDisplay: "Yes"}); 
                                                                } 
                                                                else {
                                                                    this.setState({toggleDisplay: "No"}); 
                                                                }
                                                            }
                                                    }
                                        />
                                        <span className="slider" style={{textAlign: (this.state.toggleDisplay == "Yes") ? "left" : "",paddingLeft: (this.state.toggleDisplay == "Yes") ? "4px" : "35px"}}>{this.state.toggleDisplay}</span>                                
                                    </label>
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