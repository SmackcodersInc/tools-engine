import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import axios from 'axios';

export default class LinkComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showLinkComponentFields: false,
            showSmartView: false,
            showAdvancedView: false,
            showCloseField: false,
            conditionalLogic: "no",
            deletedCustomFieldStatus: false,
        }
    }

    componentDidMount(){
        if(this.context.displayComponents[this.props.linkIndex] !== undefined) { 
            if(this.context.displayComponents[this.props.linkIndex]["linkLinkArray"] == undefined){
                this.context.displayComponents[this.props.linkIndex]["linkLinkArray"] = true; 
                this.context.displayComponents[this.props.linkIndex]["linkLinkUrl"] = false; 
                this.context.displayComponents[this.props.linkIndex]["linkReturnValue"] = [ 
                    {"linkarray": this.context.displayComponents[this.props.linkIndex]["linkLinkArray"]}, 
                    {"linkurl": this.context.displayComponents[this.props.linkIndex]["linkLinkUrl"]} 
                ]; 
                this.context.setDisplayComponents(this.context.displayComponents);
            }
        }
        else if(this.context.displayComponents[this.props.groupFieldIndex] !== undefined && this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"] !== undefined && this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].length > 0) {
            if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex]["linkLinkArray"] == undefined){
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex]["linkLinkArray"] = true; 
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex]["linkLinkUrl"] = false; 
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex]["linkReturnValue"] = [ 
                    {"linkarray": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex]["linkLinkArray"]}, 
                    {"linkurl": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex]["linkLinkUrl"]} 
                ]; 
                this.context.setDisplayComponents(this.context.displayComponents);
            }
        }
        else if(this.context.displayComponents[this.props.repeaterFieldIndex] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].length > 0) {
            if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterLinkIndex]["linkLinkArray"] == undefined){
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterLinkIndex]["linkLinkArray"] = true; 
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterLinkIndex]["linkLinkUrl"] = false; 
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterLinkIndex]["linkReturnValue"] = [ 
                    {"linkarray": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterLinkIndex]["linkLinkArray"]}, 
                    {"linkurl": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterLinkIndex]["linkLinkUrl"]} 
                ]; 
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

    async deleteSubRepeaterCustomFields(deletedFieldIndex, fieldName, groupIndex) {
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
            (this.context.displayComponents[this.props.linkIndex] !== undefined)  ?  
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
                        {/* <label className="nopadding" for="link"><svg className="float-left ml-3 mr-3" xmlns="http://www.w3.org/2000/svg" width="16" height="18" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg> Link</label><br></br> */}
                        <b><label className="nopadding" for="link"><svg className="float-left ml-3 mr-3" xmlns="http://www.w3.org/2000/svg" width="16" height="18" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg> Link : {(this.context.displayComponents[this.props.linkIndex]["linkLabel"] !== undefined) ? this.context.displayComponents[this.props.linkIndex]["linkLabel"] : "" }</label></b><br></br>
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
                                                this.deleteCustomFields(this.context.displayComponents[this.props.linkIndex].field_index, this.context.displayComponents[this.props.linkIndex].linkName);
                                                this.context.displayComponents.splice(this.props.linkIndex, 1); 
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
                                                (this.state.showLinkComponentFields) ? 
                                                    this.setState({showLinkComponentFields: false}) : 
                                                    this.setState({showLinkComponentFields: true})
                                            }
                                    } 
                        ></i> */}
                        {(this.context.displayComponents[this.props.linkIndex].flagclone === false)  ? 
                        <i className="fa fa-clone px-2"
                            style={{cursor: "pointer"}} 
                            onClick={(event) => {
                                                var setlabelname = false;
                                                var alterlabel;
                                                var labellink = this.context.displayComponents[this.props.linkIndex].linkLabel;
                                                if(this.context.displayComponents[this.props.linkIndex].linktLabel !== undefined){
                                                    if(this.context.displayComponents[this.props.linkIndex].linkLabel.indexOf('copy') != -1){
                                                        setlabelname = true;
                                                        alterlabel = labellink.replace(labellink.slice(labellink.indexOf('copy'),labellink.length),'');
                                                    }
                                                    else{
                                                        setlabelname = false;
                                                    }
                                                }
                                                

                                                this.context.displayComponents.splice(this.props.linkIndex + 1, 0, {"field_name": "link",
                                                "field_index" : `link${this.props.linkIndex+1}-${this.makeid(5)}`,
                                                "cloneIndex" : this.context.displayComponents[this.props.linkIndex].cloneIndex + 1 ,
                                                "flagclone" : true,
                                                "linkLabel" : setlabelname ? 
                                                    alterlabel + 'copy' + this.context.displayComponents[this.props.linkIndex].cloneIndex
                                                : this.context.displayComponents[this.props.linkIndex].linkLabel+'copy'+ this.context.displayComponents[this.props.linkIndex].cloneIndex,
                                                "linkName" : this.context.displayComponents[this.props.linkIndex].linkName,
                                                "linkInstructions": this.context.displayComponents[this.props.linkIndex].linkInstructions,
                                                "linkRequired" : this.context.displayComponents[this.props.linkIndex].linkRequired,
                                                "linkReturnValue" : this.context.displayComponents[this.props.linkIndex].linkReturnValue,
                                                "linkLinkArray" : this.context.displayComponents[this.props.linkIndex].linkLinkArray,
                                                "linkLinkUrl" : this.context.displayComponents[this.props.linkIndex].linkLinkUrl
                                            }); 
                                            this.context.displayComponents[this.props.linkIndex].cloneIndex++ ;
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
                        className="form-control" 
                        id="link" 
                        name="link" 
                        style={{display: (this.state.showLinkComponentFields) ? "none" : "block"}} 
                    />
                    
                    {(this.state.showLinkComponentFields) ? */}
                    {(this.state.showSmartView) ?
                    <div className="container bg-light justify-content-md-center mt-2 pt-3">
                        <div className="text-center">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="linklabel">Field Label</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="linklabel" 
                                    name="linklabel" 
                                    value={this.context.displayComponents[this.props.linkIndex]["linkLabel"]}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.linkIndex]["linkLabel"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="linkname">Field Name</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="linkname" 
                                    name="linkname" 
                                    value={this.context.displayComponents[this.props.linkIndex]["linkName"]}
                                    onClick = {(event) => {
                                        console.log("Text Name", this.context.displayComponents[this.props.linkIndex]["linkName"]);
                                        if(this.context.displayComponents[this.props.linkIndex]["linkName"] === "" || this.context.displayComponents[this.props.linkIndex]["linkName"] === undefined) {
                                            this.context.displayComponents[this.props.linkIndex]["linkName"] = this.context.displayComponents[this.props.linkIndex]["linkLabel"].toLowerCase().replace(/ /g,"_");
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                    }}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.linkIndex]["linkName"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="linkrequired" className="col-md-4 text-left ml-3 my-auto">Mandatory</label>
                                <input 
                                    className="mt-1 ml-2"
                                    type="checkbox" 
                                    id="linkrequired" 
                                    name="linkrequired" 
                                    checked={this.context.displayComponents[this.props.linkIndex]["linkRequired"]}
                                    onClick={(event)=>{ 
                                                        this.context.displayComponents[this.props.linkIndex]["linkRequired"] = event.target.checked; 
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
                                    <label for="linkinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                    <textarea 
                                        className="form-control col-md-8" 
                                        id="linkinstructions" 
                                        name="linkinstructions" rows="4" cols="25" 
                                        value={this.context.displayComponents[this.props.linkIndex]["linkInstructions"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.linkIndex]["linkInstructions"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                } 
                                    /><br></br>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Return Value</label><br></br>
                                    <>
                                        <input 
                                            type="radio" 
                                            className="mr-2 my-auto"
                                            id="linkarray"  
                                            value="linkarray"
                                        // checked={ this.context.displayComponents[this.props.linkIndex]["linkLinkArray"] } 
                                            checked={(this.context.displayComponents[this.props.linkIndex]["linkLinkArray"] == undefined) ? true : this.context.displayComponents[this.props.linkIndex]["linkLinkArray"] } 
                                            onClick={(event) => {
                                                                    if(event.target.checked){ 
                                                                        this.context.displayComponents[this.props.linkIndex]["linkLinkArray"] = event.target.checked; 
                                                                        this.context.displayComponents[this.props.linkIndex]["linkLinkUrl"] = false; 
                                                                        this.context.displayComponents[this.props.linkIndex]["linkReturnValue"] = [ 
                                                                            {"linkarray": this.context.displayComponents[this.props.linkIndex]["linkLinkArray"]}, 
                                                                            {"linkurl": this.context.displayComponents[this.props.linkIndex]["linkLinkUrl"]} 
                                                                        ]; 
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                    } 
                                                                }
                                                    } 
                                        />
                                        <label className="my-auto" for="linkarray">Link Array</label>
                                    </>
                                    <>
                                        <input 
                                            type="radio" 
                                            className="ml-2 mr-2 my-auto"
                                            id="linkurl"  
                                            value="linkurl"
                                            checked={ this.context.displayComponents[this.props.linkIndex]["linkLinkUrl"] } 
                                            onClick={(event) => {
                                                                    if(event.target.checked) { 
                                                                        this.context.displayComponents[this.props.linkIndex]["linkLinkArray"] = false;
                                                                        this.context.displayComponents[this.props.linkIndex]["linkLinkUrl"] = event.target.checked; 
                                                                        this.context.displayComponents[this.props.linkIndex]["linkReturnValue"] = [ 
                                                                            {"linkarray": this.context.displayComponents[this.props.linkIndex]["linkLinkArray"]}, 
                                                                            {"linkurl": this.context.displayComponents[this.props.linkIndex]["linkLinkUrl"]} 
                                                                        ]; 
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                    } 
                                                                }
                                                    } 
                                        />
                                        <label className="my-auto" for="linkurl">Link URL</label>
                                    </>
                                </div>
                                {/* <div className="form-group col-md-12 d-flex pl-0">
                                        <label className="col-md-4 text-left ml-3 my-auto">Conditional Logic</label>
                                        <div className="col-md-8 mx-auto my-auto">
                                            <label className="switch">
                                                <input 
                                                    type="checkbox" 
                                                    value={this.context.displayComponents[this.props.linkIndex]["linkConditionalLogic"]}
                                                    checked = { this.context.displayComponents[this.props.linkIndex]["linkConditionalLogic"] }
                                                    onClick={(event)=>{
                                                                        this.context.displayComponents[this.props.linkIndex]["linkConditionalLogic"] = event.target.checked; 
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
                                                        id="linkwrapperattributeswidth" 
                                                        name="linkwrapperattributeswidth"  
                                                        value={this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributesWidth"]}
                                                        onChange={(event)=>{ 
                                                                            this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributesWidth"] =event.target.value; 
                                                                            this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributes"] =  [   
                                                                                {"width": this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributesWidth"]},
                                                                                {"class": this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributesClass"]},
                                                                                {"id": this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributesId"]}
                                                                            ]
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
                                                        id="linkwrapperattributesclass" 
                                                        name="linkwrapperattributesclass" 
                                                        value={this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributesClass"]}
                                                        onChange={(event)=>{ 
                                                                            this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributesClass"] = event.target.value; 
                                                                            this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributes"] =  [   
                                                                                {"width": this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributesWidth"]},
                                                                                {"class": this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributesClass"]},
                                                                                {"id": this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributesId"]}
                                                                            ]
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
                                                        id="linkwrapperattributesid" 
                                                        name="linkwrapperattributesid"
                                                        value={this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributesId"]} 
                                                        onChange={(event)=>{ 
                                                                            this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributesId"] =event.target.value; 
                                                                            this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributes"] =  [   
                                                                                {"width": this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributesWidth"]},
                                                                                {"class": this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributesClass"]},
                                                                                {"id": this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributesId"]}
                                                                            ]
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
                                    className="btn btn-light btn-sm border float-right text-center" 
                                    style={{backgroundColor: "#00a699",color: "white"}}
                                    onClick={(event)=>{ 
                                                        this.setState({ showCloseField: false}); 
                                                        (this.state.showLinkComponentFields) ? 
                                                            this.setState({showLinkComponentFields: false}) : 
                                                            this.setState({showLinkComponentFields: true});
                                                    }
                                            } 
                                >
                                    Close Field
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
                        {/* <label className="nopadding" for="link"><svg className="float-left ml-3 mr-3" xmlns="http://www.w3.org/2000/svg" width="16" height="18" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg> Link</label><br></br> */}
                        <label className="nopadding" for="link"><svg className="float-left ml-3 mr-3" xmlns="http://www.w3.org/2000/svg" width="16" height="18" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg> Link : {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex]["linkLabel"] !== undefined) ? this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex]["linkLabel"] : "" }</label><br></br>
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
                                                this.deleteSubGroupCustomFields(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex].field_index, this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex].linkName, this.props.groupFieldIndex);
                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupLinkIndex, 1); 
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                    }
                        ></i>
                        {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex].flagclone === false)  ?
                        <i className="fa fa-clone px-2" 
                            style={{cursor: "pointer"}}
                            onClick={(event) => {
                                var setlabelname = false;
                            var alterlabel;
                            var labellink = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex].linkLabel;
                            if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex].linkLabel !== undefined){
                                if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex].linkLabel.indexOf('copy') != -1){
                                    setlabelname = true;
                                    alterlabel = labellink.replace(labellink.slice(labellink.indexOf('copy'),labellink.length),'');
                                }
                                else{
                                    setlabelname = false;
                                }
                            }
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupLinkIndex + 1, 0, {"field_name": "link",
                                                    "field_index" : `link${this.props.LinkIndex+1}-${this.makeid(5)}`,
                                                    "cloneIndex" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex].cloneIndex + 1 ,
                                                    "flagclone" : true,
                                                    "linkLabel" : setlabelname ? 
                                                        alterlabel + 'copy' + this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex].cloneIndex
                                                    : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex].linkLabel+'copy'+
                                                     this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex].cloneIndex,
                                                    "linkName" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex].linkName,
                                                    "linkInstructions": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex].linkInstructions,
                                                    "linkReturnValue" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex].linkReturnValue,
                                                    "linkLinkArray" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex].linkLinkArray,
                                                    "linkLinkUrl" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex].linkLinkUrl,
                                                    }); 
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex].cloneIndex++ ;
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
                                <label className="col-md-4 text-left ml-3 my-auto" for="linklabel">Field Label</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="linklabel" 
                                    name="linklabel" 
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex]["linkLabel"]}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex]["linkLabel"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="linkname">Field Name</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="linkname" 
                                    name="linkname" 
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex]["linkName"]}
                                    onClick = {(event) => {
                                        console.log("Text Name", this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex]["linkName"]);
                                        if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex]["linkName"] === "" || this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex]["linkName"] === undefined) {
                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex]["linkName"] = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex]["linkLabel"].toLowerCase().replace(/ /g,"_");
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                    }}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex]["linkName"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="linkrequired" className="col-md-4 text-left ml-3 my-auto">Mandatory</label>
                                <input 
                                    className="mt-1 ml-2"
                                    type="checkbox" 
                                    id="linkrequired" 
                                    name="linkrequired" 
                                    checked={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex]["linkRequired"]}
                                    onClick={(event)=>{ 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex]["linkRequired"] = event.target.checked; 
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
                                    <label for="linkinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                    <textarea 
                                        className="form-control col-md-8" 
                                        id="linkinstructions" 
                                        name="linkinstructions" rows="4" cols="25" 
                                        value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex]["linkInstructions"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex]["linkInstructions"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                } 
                                    /><br></br>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Return Value</label><br></br>
                                    <>
                                        <input 
                                            type="radio" 
                                            className="mr-2 my-auto"
                                            id="linkarray"  
                                            value="linkarray"
                                        // checked={ this.context.displayComponents[this.props.linkIndex]["linkLinkArray"] } 
                                            checked={(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex]["linkLinkArray"] == undefined) ? true : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex]["linkLinkArray"] } 
                                            onClick={(event) => {
                                                                    if(event.target.checked){ 
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex]["linkLinkArray"] = event.target.checked; 
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex]["linkLinkUrl"] = false; 
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex]["linkReturnValue"] = [ 
                                                                            {"linkarray": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex]["linkLinkArray"]}, 
                                                                            {"linkurl": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex]["linkLinkUrl"]} 
                                                                        ]; 
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                    } 
                                                                }
                                                    } 
                                        />
                                        <label className="my-auto" for="linkarray">Link Array</label>
                                    </>
                                    <>
                                        <input 
                                            type="radio" 
                                            className="ml-2 mr-2 my-auto"
                                            id="linkurl"  
                                            value="linkurl"
                                            checked={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex]["linkLinkUrl"] } 
                                            onClick={(event) => {
                                                                    if(event.target.checked) { 
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex]["linkLinkArray"] = false;
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex]["linkLinkUrl"] = event.target.checked; 
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex]["linkReturnValue"] = [ 
                                                                            {"linkarray": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex]["linkLinkArray"]}, 
                                                                            {"linkurl": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupLinkIndex]["linkLinkUrl"]} 
                                                                        ]; 
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                    } 
                                                                }
                                                    } 
                                        />
                                        <label className="my-auto" for="linkurl">Link URL</label>
                                    </>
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
                        {/* <label className="nopadding" for="link"><svg className="float-left ml-3 mr-3" xmlns="http://www.w3.org/2000/svg" width="16" height="18" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg> Link</label><br></br> */}
                        <label className="nopadding" for="link"><svg className="float-left ml-3 mr-3" xmlns="http://www.w3.org/2000/svg" width="16" height="18" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg> Link : {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterLinkIndex]["linkLabel"] !== undefined) ? this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterLinkIndex]["linkLabel"] : "" }</label><br></br>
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
                                                this.deleteSubRepeaterCustomFields(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterLinkIndex].field_index, this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterLinkIndex].linkName, this.props.repeaterFieldIndex);
                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterLinkIndex, 1); 
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                    }
                        ></i>
                        {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterLinkIndex]["flagclone"] === false)
                        ?
                        <i className="fa fa-clone px-2" 
                            style={{cursor: "pointer"}}
                            onClick={(event) => {
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterLinkIndex, 0, {"field_name": "link"}); 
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
                                <label className="col-md-4 text-left ml-3 my-auto" for="linklabel">Field Label</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="linklabel" 
                                    name="linklabel" 
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterLinkIndex]["linkLabel"]}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterLinkIndex]["linkLabel"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="linkname">Field Name</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="linkname" 
                                    name="linkname" 
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterLinkIndex]["linkName"]}
                                    onClick = {(event) => {
                                        console.log("Text Name", this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterLinkIndex]["linkName"]);
                                        if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterLinkIndex]["linkName"] === "" || this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterLinkIndex]["linkName"] === undefined) {
                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterLinkIndex]["linkName"] = this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterLinkIndex]["linkLabel"].toLowerCase().replace(/ /g,"_");
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                    }}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterLinkIndex]["linkName"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="linkrequired" className="col-md-4 text-left ml-3 my-auto">Mandatory</label>
                                <input 
                                    className="mt-1 ml-2"
                                    type="checkbox" 
                                    id="linkrequired" 
                                    name="linkrequired" 
                                    checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterLinkIndex]["linkRequired"]}
                                    onClick={(event)=>{ 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterLinkIndex]["linkRequired"] = event.target.checked; 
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
                                    <label for="linkinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                    <textarea 
                                        className="form-control col-md-8" 
                                        id="linkinstructions" 
                                        name="linkinstructions" rows="4" cols="25" 
                                        value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterLinkIndex]["linkInstructions"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterLinkIndex]["linkInstructions"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                } 
                                    /><br></br>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Return Value</label><br></br>
                                    <>
                                        <input 
                                            type="radio" 
                                            className="mr-2 my-auto"
                                            id="linkarray"  
                                            value="linkarray"
                                        // checked={ this.context.displayComponents[this.props.linkIndex]["linkLinkArray"] } 
                                            checked={(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterLinkIndex]["linkLinkArray"] == undefined) ? true : this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterLinkIndex]["linkLinkArray"] } 
                                            onClick={(event) => {
                                                                    if(event.target.checked){ 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterLinkIndex]["linkLinkArray"] = event.target.checked; 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterLinkIndex]["linkLinkUrl"] = false; 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterLinkIndex]["linkReturnValue"] = [ 
                                                                            {"linkarray": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterLinkIndex]["linkLinkArray"]}, 
                                                                            {"linkurl": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterLinkIndex]["linkLinkUrl"]} 
                                                                        ]; 
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                    } 
                                                                }
                                                    } 
                                        />
                                        <label className="my-auto" for="linkarray">Link Array</label>
                                    </>
                                    <>
                                        <input 
                                            type="radio" 
                                            className="ml-2 mr-2 my-auto"
                                            id="linkurl"  
                                            value="linkurl"
                                            checked={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterLinkIndex]["linkLinkUrl"] } 
                                            onClick={(event) => {
                                                                    if(event.target.checked) { 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterLinkIndex]["linkLinkArray"] = false;
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterLinkIndex]["linkLinkUrl"] = event.target.checked; 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterLinkIndex]["linkReturnValue"] = [ 
                                                                            {"linkarray": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterLinkIndex]["linkLinkArray"]}, 
                                                                            {"linkurl": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterLinkIndex]["linkLinkUrl"]} 
                                                                        ]; 
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                    } 
                                                                }
                                                    } 
                                        />
                                        <label className="my-auto" for="linkurl">Link URL</label>
                                    </>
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