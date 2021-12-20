import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import axios from 'axios';

export default class UrlComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showUrlComponentFields: false,
            showSmartView: false,
            showAdvancedView: false,
            deletedCustomFieldStatus: false,
        }
    }

    async deleteCustomFields(deletedFieldIndex, fieldName){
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
            (this.context.displayComponents[this.props.urlIndex] !== undefined) ?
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
                    <b><label className="nopadding" for="url"><i className="fa fa-globe float-left ml-3 mr-3" aria-hidden="true"></i>Url: {(this.context.displayComponents[this.props.urlIndex]["urlLabel"] !== undefined) ? this.context.displayComponents[this.props.urlIndex]["urlLabel"] : ""}</label></b><br></br>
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
                                            this.deleteCustomFields(this.context.displayComponents[this.props.urlIndex].field_index, this.context.displayComponents[this.props.urlIndex].urlName);
                                            this.context.displayComponents.splice(this.props.urlIndex, 1); 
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
                                                (this.state.showUrlComponentFields) ? 
                                                    this.setState({showUrlComponentFields: false}) : 
                                                    this.setState({showUrlComponentFields: true})
                                            }
                                } 
                    ></i> */}
                    {(this.context.displayComponents[this.props.urlIndex].flagclone === false)  ?
                    <i className="fa fa-clone float-right px-2"
                        style={{cursor: "pointer"}} 
                        onClick={(event) => {
                                                var setlabelname = false;
                                                var alterlabel;
                                                var labelurl = this.context.displayComponents[this.props.urlIndex].urlLabel;
                                                if(this.context.displayComponents[this.props.urlIndex].urltLabel !== undefined){
                                                    if(this.context.displayComponents[this.props.urlIndex].urlLabel.indexOf('copy') != -1){
                                                        setlabelname = true;
                                                        alterlabel = labelurl.replace(labelurl.slice(labelurl.indexOf('copy'),labelurl.length),'');
                                                    }
                                                    else{
                                                        setlabelname = false;
                                                    }
                                                }
                                                this.context.displayComponents.splice(this.props.urlIndex + 1, 0, {"field_name": "url",
                                                "field_index" : `url${this.props.urlIndex+1}-${this.makeid(5)}`,
                                                "cloneIndex" : this.context.displayComponents[this.props.urlIndex].cloneIndex + 1 ,
                                                "flagclone" : true,
                                                "urlLabel" : setlabelname ? 
                                                    alterlabel + 'copy' + this.context.displayComponents[this.props.urlIndex].cloneIndex
                                                : this.context.displayComponents[this.props.urlIndex].urlLabel+'copy'+ this.context.displayComponents[this.props.urlIndex].cloneIndex,
                                                "urlName" : this.context.displayComponents[this.props.urlIndex].urlName,
                                                "urlInstructions": this.context.displayComponents[this.props.urlIndex].urlInstructions,
                                                "urlRequired" : this.context.displayComponents[this.props.urlIndex].urlRequired,
                                                "urlDefaultValue" : this.context.displayComponents[this.props.urlIndex].urlDefaultValue,
                                                "urlPlaceholderText" : this.context.displayComponents[this.props.urlIndex].urlPlaceholderText
                                            }); 
                                            this.context.displayComponents[this.props.urlIndex].cloneIndex++ ;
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
                    id="url" 
                    name="url" 
                    style={{display: (this.state.showUrlComponentFields) ? "none" : "block"}} 
                />
                {(this.state.showUrlComponentFields) ? */}
                {(this.state.showSmartView) ?
                <div className="container justify-content-md-center bg-light mt-2 pt-3">
                    <div className="text-center">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="urllabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                type="text" 
                                placeholder="Field Label"
                                id="urllabel" 
                                name="urllabel" 
                                value={this.context.displayComponents[this.props.urlIndex]["urlLabel"]}
                                onChange={(event) => { 
                                                        this.context.displayComponents[this.props.urlIndex]["urlLabel"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="urlname">Field Name</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                type="text" 
                                id="urlname" 
                                name="urlname" 
                                placeholder="Field Name"
                                value={this.context.displayComponents[this.props.urlIndex]["urlName"]}
                                onClick = {(event) => {
                                    console.log("Text Name", this.context.displayComponents[this.props.urlIndex]["urlName"]);
                                    if(this.context.displayComponents[this.props.urlIndex]["urlName"] === "" || this.context.displayComponents[this.props.urlIndex]["urlName"] === undefined) {
                                        this.context.displayComponents[this.props.urlIndex]["urlName"] = this.context.displayComponents[this.props.urlIndex]["urlLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => { 
                                                        this.context.displayComponents[this.props.urlIndex]["urlName"] = event.target.value;
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="urlrequired">Mandatory</label>
                            <input 
                                className="mt-1 ml-2"
                                type="checkbox" 
                                id="urlrequired" 
                                name="urlrequired" 
                                checked={this.context.displayComponents[this.props.urlIndex]["urlRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.urlIndex]["urlRequired"] = event.target.checked; 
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
                                <label className="col-md-4 text-left ml-3 my-auto" for="urlinstructions">Instructions</label>
                                <textarea 
                                    className="form-control float-left col-md-8"
                                    id="urlinstructions" 
                                    name="urlinstructions" rows="4" cols="25" 
                                    value={this.context.displayComponents[this.props.urlIndex]["urlInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.urlIndex]["urlInstructions"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Default Value</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="urldefaultvalue" 
                                    value={this.context.displayComponents[this.props.urlIndex]["urlDefaultValue"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.urlIndex]["urlDefaultValue"] = event.target.value;
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                />
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Placeholder Text</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="urlplaceholdertext" 
                                    value={this.context.displayComponents[this.props.urlIndex]["urlPlaceholderText"]}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.urlIndex]["urlPlaceholderText"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            } 
                                />
                            </div>
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="urlconditional">Conditional Logic</label><br></br>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch" for="urlconditionallogic">
                                        <input 
                                            type="checkbox" 
                                            id="urlconditionallogic" 
                                            name="urlconditionallogic" 
                                            value={this.context.displayComponents[this.props.urlIndex]["urlConditionalLogic"]}
                                            onClick={(event)=>{
                                                                this.context.displayComponents[this.props.urlIndex]["urlConditionalLogic"] = event.target.checked; 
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
                                                id="urlwrapperattributeswidth" 
                                                name="urlwrapperattributeswidth" 
                                                value={this.context.displayComponents[this.props.urlIndex]["urlWrapperAttributesWidth"]}
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.urlIndex]["urlWrapperAttributesWidth"] =event.target.value; 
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
                                            id="urlwrapperattributesclass" 
                                            name="urlwrapperattributesclass" 
                                            value={this.context.displayComponents[this.props.urlIndex]["urlWrapperAttributesClass"] }
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.urlIndex]["urlWrapperAttributesClass"] = event.target.value; 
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
                                            id="urlwrapperattributesid" 
                                            name="urlwrapperattributesid" 
                                            value={this.context.displayComponents[this.props.urlIndex]["urlWrapperAttributesId"] }
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.urlIndex]["urlWrapperAttributesId"] = event.target.value;
                                                                this.context.setDisplayComponents(this.context.displayComponents); 
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        ></input>
                                    </div>
                                </div>
                            </div>   */}
                            {/* <button 
                                type="button" 
                                style={{backgroundColor: "#00a699",color: "white"}}
                                className="btn btn-light btn-sm border float-right text-center" 
                                onClick={(event)=>{ 
                                                    this.setState({ showCloseField: false}); 
                                                    (this.state.showUrlComponentFields) ? 
                                                        this.setState({showUrlComponentFields: false}) :
                                                        this.setState({showUrlComponentFields: true}); 
                                                }
                                        } 
                            >
                                Close Field
                            </button>  */}
                        </div> 
                    </div>                      
                </div> 
                : ""}  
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
                    <label className="nopadding" for="url"><i className="fa fa-globe float-left ml-3 mr-3" aria-hidden="true"></i>Url: {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUrlIndex]["urlLabel"] !== undefined) ? this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUrlIndex]["urlLabel"] : ""}</label><br></br>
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
                                            this.deleteSubGroupCustomFields(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUrlIndex].field_index, this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUrlIndex].urlName, this.props.groupFieldIndex);
                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupUrlIndex, 1); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                }
                    ></i>
                    {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUrlIndex].flagclone === false)  ?
                    <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                            var setlabelname = false;
                            var alterlabel;
                            var labeltext = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUrlIndex].urlLabel;
                            if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUrlIndex].urlLabel !== undefined){
                                if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUrlIndex].urlLabel.indexOf('copy') != -1){
                                    setlabelname = true;
                                    alterlabel = labeltext.replace(labeltext.slice(labeltext.indexOf('copy'),labeltext.length),'');
                                }
                                else{
                                    setlabelname = false;
                                }
                            }
                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupUrlIndex + 1, 0, {"field_name": "url",
                                            "field_index" : `url${this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUrlIndex]+1}-${this.makeid(5)}`,
                                                "cloneIndex" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUrlIndex].cloneIndex + 1 ,
                                                "flagclone" : true,
                                                "urlLabel" : setlabelname ? 
                                                    alterlabel + 'copy' + this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUrlIndex].cloneIndex
                                                : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUrlIndex].urlLabel+'copy'+ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUrlIndex].cloneIndex,
                                                "urlName" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUrlIndex].urlName,
                                                "urlInstructions": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUrlIndex].urlInstructions,
                                                "urlDefaultValue" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUrlIndex].urlDefaultValue,
                                                "urlPlaceholderText" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUrlIndex].urlPlaceholderText
                                            }); 
                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUrlIndex].cloneIndex++ ;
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
                <div className="container justify-content-md-center bg-light mt-2 pt-3">
                    <div className="text-center">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="urllabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                type="text" 
                                placeholder="Field Label"
                                id="urllabel" 
                                name="urllabel" 
                                value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUrlIndex]["urlLabel"]}
                                onChange={(event) => { 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUrlIndex]["urlLabel"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="urlname">Field Name</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                type="text" 
                                id="urlname" 
                                name="urlname" 
                                placeholder="Field Name"
                                value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUrlIndex]["urlName"]}
                                onClick = {(event) => {
                                    console.log("Text Name", this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUrlIndex]["urlName"]);
                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUrlIndex]["urlName"] === "" || this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUrlIndex]["urlName"] === undefined) {
                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUrlIndex]["urlName"] = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUrlIndex]["urlLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => { 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUrlIndex]["urlName"] = event.target.value;
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="urlrequired">Mandatory</label>
                            <input 
                                className="mt-1 ml-2"
                                type="checkbox" 
                                id="urlrequired" 
                                name="urlrequired" 
                                checked={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUrlIndex]["urlRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUrlIndex]["urlRequired"] = event.target.checked; 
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
                                <label className="col-md-4 text-left ml-3 my-auto" for="urlinstructions">Instructions</label>
                                <textarea 
                                    className="form-control float-left col-md-8"
                                    id="urlinstructions" 
                                    name="urlinstructions" rows="4" cols="25" 
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUrlIndex]["urlInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUrlIndex]["urlInstructions"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Default Value</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="urldefaultvalue" 
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUrlIndex]["urlDefaultValue"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUrlIndex]["urlDefaultValue"] = event.target.value;
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                />
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Placeholder Text</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="urlplaceholdertext" 
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUrlIndex]["urlPlaceholderText"]}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUrlIndex]["urlPlaceholderText"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            } 
                                />
                            </div>
                            </div> 
                    </div>                      
                </div> 
                : ""}  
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
                    <label className="nopadding" for="url"><i className="fa fa-globe float-left ml-3 mr-3" aria-hidden="true"></i>Url: {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUrlIndex]["urlLabel"] !== undefined) ? this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUrlIndex]["urlLabel"] : ""}</label><br></br>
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
                                            this.deleteSubRepeaterCustomFields(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUrlIndex].field_index, this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUrlIndex].urlName, this.props.repeaterFieldIndex);
                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterUrlIndex, 1); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                }
                    ></i>
                    {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUrlIndex]["flagclone"] === false)
                    ?
                    <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterUrlIndex, 0, {"field_name": "url"}); 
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
                    <div className="text-center">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="urllabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                type="text" 
                                placeholder="Field Label"
                                id="urllabel" 
                                name="urllabel" 
                                value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUrlIndex]["urlLabel"]}
                                onChange={(event) => { 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUrlIndex]["urlLabel"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="urlname">Field Name</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                type="text" 
                                id="urlname" 
                                name="urlname" 
                                placeholder="Field Name"
                                value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUrlIndex]["urlName"]}
                                onClick = {(event) => {
                                    console.log("Text Name", this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUrlIndex]["urlName"]);
                                    if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUrlIndex]["urlName"] === "" || this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUrlIndex]["urlName"] === undefined) {
                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUrlIndex]["urlName"] = this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUrlIndex]["urlLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => { 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUrlIndex]["urlName"] = event.target.value;
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="urlrequired">Mandatory</label>
                            <input 
                                className="mt-1 ml-2"
                                type="checkbox" 
                                id="urlrequired" 
                                name="urlrequired" 
                                checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUrlIndex]["urlRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUrlIndex]["urlRequired"] = event.target.checked; 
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
                                <label className="col-md-4 text-left ml-3 my-auto" for="urlinstructions">Instructions</label>
                                <textarea 
                                    className="form-control float-left col-md-8"
                                    id="urlinstructions" 
                                    name="urlinstructions" rows="4" cols="25" 
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUrlIndex]["urlInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUrlIndex]["urlInstructions"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Default Value</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="urldefaultvalue" 
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUrlIndex]["urlDefaultValue"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUrlIndex]["urlDefaultValue"] = event.target.value;
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                />
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Placeholder Text</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="urlplaceholdertext" 
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUrlIndex]["urlPlaceholderText"]}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUrlIndex]["urlPlaceholderText"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            } 
                                />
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