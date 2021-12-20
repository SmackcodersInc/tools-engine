import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import axios from 'axios';

export default class OembedComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showoEmbedComponentFields: false,
            showSmartView: false,
            showAdvancedView: false,
            toggleDisplay: "no",
            showCloseField: false,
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
            (this.context.displayComponents[this.props.oEmbedIndex] !== undefined)  ?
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
                    <b><label className="nopadding" for="oEmbed"><i className="fa fa-anchor float-left ml-3 mr-3" aria-hidden="true"></i>oEmbed: {(this.context.displayComponents[this.props.oEmbedIndex]["oEmbedLabel"] !== undefined) ? this.context.displayComponents[this.props.oEmbedIndex]["oEmbedLabel"] : ""}</label></b><br></br>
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
                                            this.deleteCustomFields(this.context.displayComponents[this.props.oEmbedIndex].field_index, this.context.displayComponents[this.props.oEmbedIndex].oEmbedName);
                                            this.context.displayComponents.splice(this.props.oEmbedIndex, 1); 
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
                                                (this.state.showoEmbedComponentFields) ? 
                                                    this.setState({showoEmbedComponentFields: false}) : 
                                                    this.setState({showoEmbedComponentFields: true})
                                            }
                                } 
                    ></i> */}
                    {(this.context.displayComponents[this.props.oEmbedIndex].flagclone === false)  ?
                    <i className="fa fa-clone float-right px-2"
                        style={{cursor: "pointer"}} 
                        onClick={(event) => {
                                                var setlabelname = false;
                                                var alterlabel;
                                                var labeloembed = this.context.displayComponents[this.props.oEmbedIndex].oEmbedLabel;
                                                if(this.context.displayComponents[this.props.oEmbedIndex].oEmbedtLabel !== undefined){
                                                    if(this.context.displayComponents[this.props.oEmbedIndex].oEmbedLabel.indexOf('copy') != -1){
                                                        setlabelname = true;
                                                        alterlabel = labeloembed.replace(labeloembed.slice(labeloembed.indexOf('copy'),labeloembed.length),'');
                                                    }
                                                    else{
                                                        setlabelname = false;
                                                    }
                                                }
                                                this.context.displayComponents.splice(this.props.oEmbedIndex + 1, 0, {"field_name": "oEmbed",
                                                "field_index" : `oEmbed${this.props.oEmbedIndex+1}-${this.makeid(5)}`,
                                                "cloneIndex" : this.context.displayComponents[this.props.oEmbedIndex].cloneIndex + 1 ,
                                                "flagclone" : true,
                                                "oEmbedLabel" : setlabelname ? 
                                                    alterlabel + 'copy' + this.context.displayComponents[this.props.oEmbedIndex].cloneIndex
                                                : this.context.displayComponents[this.props.oEmbedIndex].oEmbedLabel+'copy'+ this.context.displayComponents[this.props.oEmbedIndex].cloneIndex,
                                                "oEmbedName" : this.context.displayComponents[this.props.oEmbedIndex].oEmbedName,
                                                "oembedInstructions": this.context.displayComponents[this.props.oEmbedIndex].oembedInstructions,
                                                "oEmbedRequired" : this.context.displayComponents[this.props.oEmbedIndex].oEmbedRequired,
                                                "embedSize" : this.context.displayComponents[this.props.oEmbedIndex].embedSize,
                                                "embedWidth" : this.context.displayComponents[this.props.oEmbedIndex].embedWidth,
                                                "embedHeight" : this.context.displayComponents[this.props.oEmbedIndex].embedHeight
                                            }); 
                                            this.context.displayComponents[this.props.oEmbedIndex].cloneIndex++ ;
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
                    id="oEmbed" 
                    name="oEmbed" 
                    style={{display: (this.state.showoEmbedComponentFields) ? "none" : "block"}} 
                />
                
                {(this.state.showoEmbedComponentFields) ? */}
                {(this.state.showSmartView) ?
                <div className="container bg-light justify-content-md-center mt-2 pt-3">
                    <div className="text-center">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="oEmbedlabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                type="text" 
                                id="oEmbedlabel" 
                                placeholder="Field Label"
                                name="oEmbedlabel" 
                                value={this.context.displayComponents[this.props.oEmbedIndex]["oEmbedLabel"]}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.oEmbedIndex]["oEmbedLabel"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="oEmbedname">Field Name</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="oEmbedname" 
                                name="oEmbedname" 
                                placeholder="Field Name"
                                value={this.context.displayComponents[this.props.oEmbedIndex]["oEmbedName"]}
                                onClick = {(event) => {
                                    console.log("Text Name", this.context.displayComponents[this.props.oEmbedIndex]["oEmbedName"]);
                                    if(this.context.displayComponents[this.props.oEmbedIndex]["oEmbedName"] === "" || this.context.displayComponents[this.props.oEmbedIndex]["oEmbedName"] === undefined) {
                                        this.context.displayComponents[this.props.oEmbedIndex]["oEmbedName"] = this.context.displayComponents[this.props.oEmbedIndex]["oEmbedLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.oEmbedIndex]["oEmbedName"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents);
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="oEmbedrequired">Mandatory</label>
                            <input 
                                className="mt-1 ml-2"
                                type="checkbox" 
                                id="oEmbedrequired" 
                                name="oEmbedrequired" 
                                checked={this.context.displayComponents[this.props.oEmbedIndex]["oEmbedRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.oEmbedIndex]["oEmbedRequired"] = event.target.checked; 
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
                                <label for="oembedinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                <textarea 
                                    className="form-control col-md-8" 
                                    id="oembedinstructions" 
                                    name="oembedinstructions" rows="4" cols="25"
                                    value={this.context.displayComponents[this.props.oEmbedIndex]["oembedInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.oEmbedIndex]["oembedInstructions"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div> 
                            <div className="form-group col-md-12 d-flex pl-0 pr-0">
                                <label className="col-md-4 text-left ml-3 my-auto ">Embed Size</label><br></br>
                                <div className="flex-column">
                                    <div>
                                        <label className="mx-auto my-auto">width</label>
                                        <input 
                                            type="number" 
                                            className="mr-2 ml-2"
                                            id="embedwidth" 
                                            name="embedwidth" 
                                            value={this.context.displayComponents[this.props.oEmbedIndex]["embedWidth"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.oEmbedIndex]["embedWidth"] =event.target.value;
                                                                this.context.displayComponents[this.props.oEmbedIndex]["embedSize"] =  [   
                                                                    {"width": this.context.displayComponents[this.props.oEmbedIndex]["embedWidth"]},
                                                                    {"height": this.context.displayComponents[this.props.oEmbedIndex]["embedHeight"]},
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents); 
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        >
                                        </input>
                                        <label className="mx-auto my-auto">px</label><br></br>
                                    </div>
                                    <div className="mt-2">
                                        <label className="mx-auto my-auto">Height</label>
                                        <input 
                                            type="number" 
                                            className="mr-2 ml-2"
                                            id="embedheight" 
                                            name="embedheight" 
                                            value={this.context.displayComponents[this.props.oEmbedIndex]["embedHeight"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.oEmbedIndex]["embedHeight"] = event.target.value; 
                                                                this.context.displayComponents[this.props.oEmbedIndex]["embedSize"] =  [   
                                                                    {"width": this.context.displayComponents[this.props.oEmbedIndex]["embedWidth"]},
                                                                    {"height": this.context.displayComponents[this.props.oEmbedIndex]["embedHeight"]},
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        >
                                        </input>
                                        <label className="mx-auto my-auto">px</label><br></br>
                                    </div>
                                </div>
                            </div>
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="oembedconditional">Conditional Logic</label><br></br>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch" for="oembedconditionallogic">
                                    <input 
                                        type="checkbox" 
                                        id="oembedconditionallogic" 
                                        name="oembedconditionallogic" 
                                        value={this.context.displayComponents[this.props.oEmbedIndex]["oembedConditionalLogic"]}
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.oEmbedIndex]["oembedConditionalLogic"] = event.target.checked;  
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
                                            id="oembedwrapperattributeswidth" 
                                            name="oembedwrapperattributeswidth" 
                                            value={this.context.displayComponents[this.props.oEmbedIndex]["oembedWrapperAttributesWidth"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.oEmbedIndex]["oembedWrapperAttributesWidth"] =event.target.value; 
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
                                            id="oembedwrapperattributesclass" 
                                            name="oembedwrapperattributesclass" 
                                            value={this.context.displayComponents[this.props.oEmbedIndex]["oembedWrapperAttributesClass"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.oEmbedIndex]["oembedWrapperAttributesClass"] = event.target.value; 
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
                                            id="oembedwrapperattributesid" 
                                            name="oembedwrapperattributesid" 
                                            value={this.context.displayComponents[this.props.oEmbedIndex]["oembedWrapperAttributesId"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.oEmbedIndex]["oembedWrapperAttributesId"] =event.target.value; 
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
                                                    (this.state.showoEmbedComponentFields) ? 
                                                        this.setState({showoEmbedComponentFields: false}) : 
                                                        this.setState({showoEmbedComponentFields: true}); 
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
                    <label className="nopadding" for="oEmbed"><i className="fa fa-anchor float-left ml-3 mr-3" aria-hidden="true"></i>oEmbed: {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupoEmbedIndex]["oEmbedLabel"] !== undefined) ? this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupoEmbedIndex]["oEmbedLabel"] : ""}</label><br></br>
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
                                            this.deleteSubGroupCustomFields(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupoEmbedIndex].field_index, this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupoEmbedIndex].oEmbedName, this.props.groupFieldIndex);
                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupoEmbedIndex, 1); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                }
                    ></i>
                    {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupoEmbedIndex].flagclone === false)  ?
                    <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                            var setlabelname = false;
                            var alterlabel;
                            var labeloEmbed = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupoEmbedIndex].oEmbedLabel;
                            if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupoEmbedIndex].oEmbedLabel !== undefined){
                                if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupoEmbedIndex].oEmbedLabel.indexOf('copy') != -1){
                                    setlabelname = true;
                                    alterlabel = labeloEmbed.replace(labeloEmbed.slice(labeloEmbed.indexOf('copy'),labeloEmbed.length),'');
                                }
                                else{
                                    setlabelname = false;
                                }
                            }
                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupoEmbedIndex + 1, 0, {"field_name": "oEmbed",
                                            "field_index" : `oEmbed${this.props.oEmbedIndex+1}-${this.makeid(5)}`,
                                                "cloneIndex" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupoEmbedIndex].cloneIndex + 1 ,
                                                "flagclone" : true,
                                                "oEmbedLabel" : setlabelname ? 
                                                    alterlabel + 'copy' + this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupoEmbedIndex].cloneIndex
                                                : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupoEmbedIndex].oEmbedLabel+'copy'+
                                                 this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupoEmbedIndex].cloneIndex,
                                                "oEmbedName" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupoEmbedIndex].oEmbedName,
                                                "oembedInstructions": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupoEmbedIndex].oembedInstructions,
                                                "embedSize" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupoEmbedIndex].embedSize,
                                                "embedHeight" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupoEmbedIndex].embedHeight,
                                                "embedWidth" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupoEmbedIndex].embedWidth,
                                        }); 
                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupoEmbedIndex].cloneIndex++ ;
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
                            <label className="col-md-4 text-left ml-3 my-auto" for="oEmbedlabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                type="text" 
                                id="oEmbedlabel" 
                                placeholder="Field Label"
                                name="oEmbedlabel" 
                                value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupoEmbedIndex]["oEmbedLabel"]}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupoEmbedIndex]["oEmbedLabel"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="oEmbedname">Field Name</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="oEmbedname" 
                                name="oEmbedname" 
                                placeholder="Field Name"
                                value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupoEmbedIndex]["oEmbedName"]}
                                onClick = {(event) => {
                                    console.log("Text Name", this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupoEmbedIndex]["oEmbedName"]);
                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupoEmbedIndex]["oEmbedName"] === "" || this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupoEmbedIndex]["oEmbedName"] === undefined) {
                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupoEmbedIndex]["oEmbedName"] = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupoEmbedIndex]["oEmbedLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupoEmbedIndex]["oEmbedName"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents);
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="oEmbedrequired">Mandatory</label>
                            <input 
                                className="mt-1 ml-2"
                                type="checkbox" 
                                id="oEmbedrequired" 
                                name="oEmbedrequired" 
                                checked={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupoEmbedIndex]["oEmbedRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupoEmbedIndex]["oEmbedRequired"] = event.target.checked; 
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
                                <label for="oembedinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                <textarea 
                                    className="form-control col-md-8" 
                                    id="oembedinstructions" 
                                    name="oembedinstructions" rows="4" cols="25"
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupoEmbedIndex]["oembedInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupoEmbedIndex]["oembedInstructions"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div> 
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Embed Size</label><br></br>
                                <div className="flex-column">
                                    <div>
                                        <label className="mx-auto my-auto">width</label>
                                        <input 
                                            type="number" 
                                            className="mr-2 ml-2"
                                            id="embedwidth" 
                                            name="embedwidth" 
                                            value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupoEmbedIndex]["embedWidth"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupoEmbedIndex]["embedWidth"] =event.target.value;
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupoEmbedIndex]["embedSize"] =  [   
                                                                    {"width": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupoEmbedIndex]["embedWidth"]},
                                                                    {"height": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupoEmbedIndex]["embedHeight"]},
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents); 
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        >
                                        </input>
                                        <label className="mx-auto my-auto">px</label><br></br>
                                    </div>
                                    <div className="mt-2">
                                        <label className="mx-auto my-auto">Height</label>
                                        <input 
                                            type="number" 
                                            className="mr-2 ml-2"
                                            id="embedheight" 
                                            name="embedheight" 
                                            value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupoEmbedIndex]["embedHeight"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupoEmbedIndex]["embedHeight"] = event.target.value; 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupoEmbedIndex]["embedSize"] =  [   
                                                                    {"width": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupoEmbedIndex]["embedWidth"]},
                                                                    {"height": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupoEmbedIndex]["embedHeight"]},
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        >
                                        </input>
                                        <label className="mx-auto my-auto">px</label><br></br>
                                    </div>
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
                    <label className="nopadding" for="oEmbed"><i className="fa fa-anchor float-left ml-3 mr-3" aria-hidden="true"></i>oEmbed: {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeateroEmbedIndex]["oEmbedLabel"] !== undefined) ? this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeateroEmbedIndex]["oEmbedLabel"] : ""}</label><br></br>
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
                                            this.deleteSubRepeaterCustomFields(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeateroEmbedIndex].field_index, this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeateroEmbedIndex].oEmbedName, this.props.repeaterFieldIndex);
                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeateroEmbedIndex, 1); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                }
                    ></i>
                    {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeateroEmbedIndex]["flagclone"] === false)
                    ?
                    <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeateroEmbedIndex, 0, {"field_name": "oEmbed"}); 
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
                            <label className="col-md-4 text-left ml-3 my-auto" for="oEmbedlabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                type="text" 
                                id="oEmbedlabel" 
                                placeholder="Field Label"
                                name="oEmbedlabel" 
                                value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeateroEmbedIndex]["oEmbedLabel"]}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeateroEmbedIndex]["oEmbedLabel"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="oEmbedname">Field Name</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="oEmbedname" 
                                name="oEmbedname" 
                                placeholder="Field Name"
                                value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeateroEmbedIndex]["oEmbedName"]}
                                onClick = {(event) => {
                                    console.log("Text Name", this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeateroEmbedIndex]["oEmbedName"]);
                                    if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeateroEmbedIndex]["oEmbedName"] === "" || this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeateroEmbedIndex]["oEmbedName"] === undefined) {
                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeateroEmbedIndex]["oEmbedName"] = this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeateroEmbedIndex]["oEmbedLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeateroEmbedIndex]["oEmbedName"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents);
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="oEmbedrequired">Mandatory</label>
                            <input 
                                className="mt-1 ml-2"
                                type="checkbox" 
                                id="oEmbedrequired" 
                                name="oEmbedrequired" 
                                checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeateroEmbedIndex]["oEmbedRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeateroEmbedIndex]["oEmbedRequired"] = event.target.checked; 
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
                                <label for="oembedinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                <textarea 
                                    className="form-control col-md-8" 
                                    id="oembedinstructions" 
                                    name="oembedinstructions" rows="4" cols="25"
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeateroEmbedIndex]["oembedInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeateroEmbedIndex]["oembedInstructions"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div> 
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Embed Size</label><br></br>
                                <div className="flex-column">
                                    <div>
                                        <label className="mx-auto my-auto">width</label>
                                        <input 
                                            type="number" 
                                            className="mr-2 ml-2"
                                            id="embedwidth" 
                                            name="embedwidth" 
                                            value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeateroEmbedIndex]["embedWidth"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeateroEmbedIndex]["embedWidth"] =event.target.value;
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeateroEmbedIndex]["embedSize"] =  [   
                                                                    {"width": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeateroEmbedIndex]["embedWidth"]},
                                                                    {"height": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeateroEmbedIndex]["embedHeight"]},
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents); 
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        >
                                        </input>
                                        <label className="mx-auto my-auto">px</label><br></br>
                                    </div>
                                    <div className="mt-2">
                                        <label className="mx-auto my-auto">Height</label>
                                        <input 
                                            type="number" 
                                            className="mr-2 ml-2"
                                            id="embedheight" 
                                            name="embedheight" 
                                            value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeateroEmbedIndex]["embedHeight"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeateroEmbedIndex]["embedHeight"] = event.target.value; 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeateroEmbedIndex]["embedSize"] =  [   
                                                                    {"width": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeateroEmbedIndex]["embedWidth"]},
                                                                    {"height": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeateroEmbedIndex]["embedHeight"]},
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        >
                                        </input>
                                        <label className="mx-auto my-auto">px</label><br></br>
                                    </div>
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