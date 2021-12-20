import React, { Component } from 'react';
import Select from 'react-select';
import { AppContext } from '../../context.js';
import axios from 'axios';

export default class GalleryComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showGalleryComponentFields: false,
            showSmartView: false,
            showAdvancedView: false,
            toggleDisplay: "no",
            showCloseField: false,
            deletedCustomFieldStatus: false,
        },
        this.optionsGalleryPreviewSize = [
            {
                options: [  
                    { label: "Thumbnail (150 x 150)", value: "thumbnail" },              
                    { label: "Medium (300 x 300)", value: "medium" },                    
                    { label: "Large (1024 X 1024)", value: "large" },
                    { label: "Medium_large", value: "medium_large" },
                    { label: "Post Thumbnail(1200 x 9999)", value: "post_thumbnail" },
                    { label: "Full Size", value: "full_size" },
                ]
            },
        ];

        this.optionsGalleryAllowedFileTypes = [
            {
                options: [  
                    { label: "jpeg/jpg", value: "image/jpeg" },                                  
                    { label: "png", value: "image/png" },
                    { label: "gif", value: "image/gif" },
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

    componentDidMount(){
        if(this.context.displayComponents[this.props.galleryIndex] !== undefined)  {
            if(this.context.displayComponents[this.props.galleryIndex]["radiobuttonGalleryArray"] == undefined){
                this.context.displayComponents[this.props.galleryIndex]["radiobuttonGalleryArray"] = true; 
                this.context.displayComponents[this.props.galleryIndex]["radiobuttonGalleryUrl"] = false; 
                this.context.displayComponents[this.props.galleryIndex]["radiobuttonGalleryId"] = false; 
                this.context.displayComponents[this.props.galleryIndex]["galleryReturnFormat"] = [
                    { "galleryArray": this.context.displayComponents[this.props.galleryIndex]["radiobuttonGalleryArray"] },
                    { "galleryUrl": this.context.displayComponents[this.props.galleryIndex]["radiobuttonGalleryUrl"] },
                    { "galleryId": this.context.displayComponents[this.props.galleryIndex]["radiobuttonGalleryId"] }
                ]
                this.context.setDisplayComponents(this.context.displayComponents);
            }
        }
        else if(this.context.displayComponents[this.props.groupFieldIndex] !== undefined && this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"] !== undefined && this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].length > 0) {
            if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["radiobuttonGalleryArray"] == undefined){
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["radiobuttonGalleryArray"] = true; 
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["radiobuttonGalleryUrl"] = false; 
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["radiobuttonGalleryId"] = false; 
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["galleryReturnFormat"] = [
                    { "galleryArray": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["radiobuttonGalleryArray"] },
                    { "galleryUrl": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["radiobuttonGalleryUrl"] },
                    { "galleryId": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["radiobuttonGalleryId"] }
                ]
                this.context.setDisplayComponents(this.context.displayComponents);
            }
        }
        else if(this.context.displayComponents[this.props.repeaterFieldIndex] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].length > 0) {
            if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["radiobuttonGalleryArray"] == undefined){
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["radiobuttonGalleryArray"] = true; 
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["radiobuttonGalleryUrl"] = false; 
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["radiobuttonGalleryId"] = false; 
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["galleryReturnFormat"] = [
                    { "galleryArray": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["radiobuttonGalleryArray"] },
                    { "galleryUrl": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["radiobuttonGalleryUrl"] },
                    { "galleryId": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["radiobuttonGalleryId"] }
                ]
                this.context.setDisplayComponents(this.context.displayComponents);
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
            (this.context.displayComponents[this.props.galleryIndex] !== undefined)  ?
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
                    <b><label className="nopadding" for="gallery"><i className="fa fa-camera float-left ml-3 mr-3" aria-hidden="true"></i>Gallery: {(this.context.displayComponents[this.props.galleryIndex]["galleryLabel"] !== undefined) ? this.context.displayComponents[this.props.galleryIndex]["galleryLabel"] : ""}</label></b><br></br>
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
                                            this.deleteCustomFields(this.context.displayComponents[this.props.galleryIndex].field_index, this.context.displayComponents[this.props.galleryIndex].galleryName);
                                            this.context.displayComponents.splice(this.props.galleryIndex, 1); 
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
                                                (this.state.showGalleryComponentFields) ? 
                                                    this.setState({showGalleryComponentFields: false}) : 
                                                    this.setState({showGalleryComponentFields: true})
                                            }
                                } 
                    ></i> */}
                    {(this.context.displayComponents[this.props.galleryIndex].flagclone === false)  ?
                    <i className="fa fa-clone float-right px-2"
                        style={{cursor: "pointer"}} 
                        onClick={(event) => {
                                                var setlabelname = false;
                                                var alterlabel;
                                                var labelgallery = this.context.displayComponents[this.props.galleryIndex].galleryLabel;
                                                if(this.context.displayComponents[this.props.galleryIndex].gallerytLabel !== undefined){
                                                    if(this.context.displayComponents[this.props.galleryIndex].galleryLabel.indexOf('copy') != -1){
                                                        setlabelname = true;
                                                        alterlabel = labelgallery.replace(labelgallery.slice(labelgallery.indexOf('copy'),labelgallery.length),'');
                                                    }
                                                    else{
                                                        setlabelname = false;
                                                    }
                                                }
                                                this.context.displayComponents.splice(this.props.galleryIndex + 1, 0, {"field_name": "gallery",
                                                "field_index" : `gallery-${this.props.galleryIndex+1}-${this.makeid(5)}`,
                                                "cloneIndex" : this.context.displayComponents[this.props.galleryIndex].cloneIndex + 1 ,
                                                "flagclone" : true,
                                                "galleryLabel" : setlabelname ? 
                                                    alterlabel + 'copy' + this.context.displayComponents[this.props.galleryIndex].cloneIndex
                                                : this.context.displayComponents[this.props.galleryIndex].galleryLabel+'copy'+ this.context.displayComponents[this.props.galleryIndex].cloneIndex,
                                                "galleryName" : this.context.displayComponents[this.props.galleryIndex].galleryName,
                                                "galleryInstructions": this.context.displayComponents[this.props.galleryIndex].galleryInstructions,
                                                "galleryDefaultValue" : this.context.displayComponents[this.props.galleryIndex].galleryDefaultValue,
                                                "galleryRequired" : this.context.displayComponents[this.props.galleryIndex].galleryRequired,
                                                "galleryReturnFormat": this.context.displayComponents[this.props.galleryIndex].galleryReturnFormat,
                                                "galleryPreviewSize" : this.context.displayComponents[this.props.galleryIndex].galleryPreviewSize,
                                                "galleryFileType" : this.context.displayComponents[this.props.galleryIndex].galleryFileType,
                                                "radiobuttonGalleryArray": this.context.displayComponents[this.props.galleryIndex].radiobuttonGalleryArray,
                                                "radiobuttonGalleryUrl" : this.context.displayComponents[this.props.galleryIndex].radiobuttonGalleryUrl,
                                                "radiobuttonGalleryId" : this.context.displayComponents[this.props.galleryIndex].radiobuttonGalleryId
                                            }); 
                                            this.context.displayComponents[this.props.galleryIndex].cloneIndex++ ;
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
                    id="gallery" 
                    name="gallery" 
                    style={{display: (this.state.showGalleryComponentFields) ? "none" : "block"}} 
                />
                {(this.state.showGalleryComponentFields) ? */}
                {(this.state.showSmartView) ?
                <div className="container bg-light justify-content-md-center mt-2 pt-3">
                    <div className="text-center">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="gallerylabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="gallerylabel" 
                                name="gallerylabel"
                                placeholder="Field Label"
                                value={ this.context.displayComponents[this.props.galleryIndex]["galleryLabel"] } 
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.galleryIndex]["galleryLabel"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="galleryname">Field Name</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="galleryname" 
                                placeholder="Field Name"
                                name="galleryname" 
                                value={this.context.displayComponents[this.props.galleryIndex]["galleryName"] } 
                                onClick = {(event) => {
                                    console.log("Text Name", this.context.displayComponents[this.props.galleryIndex]["galleryName"]);
                                    if(this.context.displayComponents[this.props.galleryIndex]["galleryName"] === "" || this.context.displayComponents[this.props.galleryIndex]["galleryName"] === undefined) {
                                        this.context.displayComponents[this.props.galleryIndex]["galleryName"] = this.context.displayComponents[this.props.galleryIndex]["galleryLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.galleryIndex]["galleryName"] = event.target.value;
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="galleryrequired">Mandatory</label>
                            <input 
                                type="checkbox" 
                                className="mt-1 ml-2"
                                id="galleryrequired" 
                                name="galleryrequired" 
                                checked={this.context.displayComponents[this.props.galleryIndex]["galleryRequired"] } 
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.galleryIndex]["galleryRequired"] = event.target.checked; 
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
                        <div className="col-md-12">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="galleryinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                <textarea 
                                    className="form-control col-md-8" 
                                    id="galleryinstructions" 
                                    name="galleryinstructions" rows="4" cols="25"
                                    value={this.context.displayComponents[this.props.galleryIndex]["galleryInstructions"] } 
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.galleryIndex]["galleryInstructions"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div> 
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Return Format</label><br></br>
                                    <input 
                                        type="radio" 
                                        className="mx-auto my-auto"
                                        id="galleryarrayreturnvalue" 
                                        value="galleryarrayreturnvalue" 
                                        //checked={this.context.displayComponents[this.props.galleryIndex]["radiobuttonGalleryArray"]} 
                                        checked={(this.context.displayComponents[this.props.galleryIndex]["radiobuttonGalleryArray"] == undefined) ? true : this.context.displayComponents[this.props.galleryIndex]["radiobuttonGalleryArray"] } 
                                        onClick={(event) => { 
                                                            if(event.target.checked){
                                                                this.context.displayComponents[this.props.galleryIndex]["radiobuttonGalleryArray"] = event.target.checked; 
                                                                this.context.displayComponents[this.props.galleryIndex]["radiobuttonGalleryUrl"] = false; 
                                                                this.context.displayComponents[this.props.galleryIndex]["radiobuttonGalleryId"] = false; 
                                                                this.context.displayComponents[this.props.galleryIndex]["galleryReturnFormat"] = [
                                                                    { "galleryArray": this.context.displayComponents[this.props.galleryIndex]["radiobuttonGalleryArray"] },
                                                                    { "galleryUrl": this.context.displayComponents[this.props.galleryIndex]["radiobuttonGalleryUrl"] },
                                                                    { "galleryId": this.context.displayComponents[this.props.galleryIndex]["radiobuttonGalleryId"] }
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                            }
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                }
                                    />
                                <label for="galleryarrayreturnvalue" className="mx-auto my-auto">Gallery Array</label>
                                
                                <input 
                                    type="radio" 
                                    className="mx-auto my-auto"
                                    id="galleryurlreturnvalue" 
                                    value="galleryurlreturnvalue"
                                    checked={this.context.displayComponents[this.props.galleryIndex]["radiobuttonGalleryUrl"]}
                                    onClick={(event) => { 
                                                            if(event.target.checked) { 
                                                                this.context.displayComponents[this.props.galleryIndex]["radiobuttonGalleryUrl"] = event.target.checked; 
                                                                this.context.displayComponents[this.props.galleryIndex]["radiobuttonGalleryId"] = false; 
                                                                this.context.displayComponents[this.props.galleryIndex]["radiobuttonGalleryArray"] = false; 
                                                                this.context.displayComponents[this.props.galleryIndex]["galleryReturnFormat"] = [
                                                                    { "galleryArray": this.context.displayComponents[this.props.galleryIndex]["radiobuttonGalleryArray"] },
                                                                    { "galleryUrl": this.context.displayComponents[this.props.galleryIndex]["radiobuttonGalleryUrl"] },
                                                                    { "galleryId": this.context.displayComponents[this.props.galleryIndex]["radiobuttonGalleryId"] }
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                            }
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            } 
                                />
                                <label for="galleryurlreturnvalue" className="mx-auto my-auto">Gallery url</label>
                            
                                <input 
                                    type="radio" 
                                    className="mx-auto my-auto"
                                    id="galleryidarrayreturnvalue" 
                                    value="galleryidarrayreturnvalue"
                                    checked={this.context.displayComponents[this.props.galleryIndex]["radiobuttonGalleryId"]} 
                                    onClick={(event) => { 
                                                        if(event.target.checked){
                                                            this.context.displayComponents[this.props.galleryIndex]["radiobuttonGalleryId"] = event.target.checked; 
                                                            this.context.displayComponents[this.props.galleryIndex]["radiobuttonGalleryArray"] = false; 
                                                            this.context.displayComponents[this.props.galleryIndex]["radiobuttonGalleryUrl"] = false; 
                                                            this.context.displayComponents[this.props.galleryIndex]["galleryReturnFormat"] = [
                                                                { "galleryArray": this.context.displayComponents[this.props.galleryIndex]["radiobuttonGalleryArray"] },
                                                                { "galleryUrl": this.context.displayComponents[this.props.galleryIndex]["radiobuttonGalleryUrl"] },
                                                                { "galleryId": this.context.displayComponents[this.props.galleryIndex]["radiobuttonGalleryId"] }
                                                            ]
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                        }
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                />
                                <label for="galleryidarrayreturnvalue" className="mx-auto my-auto">Gallery id</label>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Preview Size</label>
                                <div className="col-md-8 nopadding">
                                    <Select 
                                        className="text-align-left select"
                                        isClearable={true}
                                        options={this.optionsGalleryPreviewSize} 
                                        value={this.context.displayComponents[this.props.galleryIndex]["galleryPreviewSize"] }
                                        onChange={(value) => { 
                                                            this.context.displayComponents[this.props.galleryIndex]["galleryPreviewSize"] = value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); }}>
                                    </Select>
                                </div>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="galleryfiletype">Allowed file types</label>
                                <div className="col-md-8 nopadding">
                                    <Select 
                                        className="text-align-left select"
                                        options={this.optionsGalleryAllowedFileTypes} 
                                        value={this.context.displayComponents[this.props.galleryIndex]["galleryFileType"] }
                                        isMulti={true}
                                        onChange={(value) => { 
                                                            this.context.displayComponents[this.props.galleryIndex]["galleryFileType"] = value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                            }}>
                                    </Select>
                                </div>
                                <br></br>
                            </div>
                            {/* <button 
                                type="button" 
                                className="btn btn-light btn-sm border float-right text-center" 
                                style={{backgroundColor: "#00a699",color: "white"}}
                                onClick={(event)=>{ 
                                                    this.setState({ showCloseField: false}); 
                                                    (this.state.showGalleryComponentFields) ? 
                                                        this.setState({showGalleryComponentFields: false}) : 
                                                        this.setState({showGalleryComponentFields: true}); 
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
                    <label className="nopadding" for="gallery"><i className="fa fa-camera float-left ml-3 mr-3" aria-hidden="true"></i>Gallery: {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["galleryLabel"] !== undefined) ? this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["galleryLabel"] : ""}</label><br></br>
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
                                            this.deleteSubGroupCustomFields(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex].field_index, this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex].galleryName, this.props.groupFieldIndex);
                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupGalleryIndex, 1); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                }
                    ></i>
                    {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex].flagclone === false)  ?
                    <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                            var setlabelname = false;
                            var alterlabel;
                            var labeltext = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex].galleryLabel;
                            if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex].galleryLabel !== undefined){
                                // if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex].galleryLabel.indexOf('copy') != -1){
                                //     setlabelname = true;
                                //     alterlabel = labeltext.replace(labeltext.slice(labeltext.indexOf('copy'),labeltext.length),'');
                                // }
                                // else{
                                //     setlabelname = false;
                                // }
                                if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex].galleryLabel != ""){
                                    setlabelname = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex].galleryLabel+'copy'+ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex].cloneIndex;
                                }
                                else{
                                    setlabelname = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex].galleryLabel;
                                }
                            }
                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupGalleryIndex + 1, 0, {"field_name": "gallery",
                                            "field_index" : `gallery-${this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]+1}-${this.makeid(5)}`,
                                                "cloneIndex" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex].cloneIndex + 1 ,
                                                "flagclone" : true,
                                                "galleryLabel" :this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex].galleryLabel === undefined ?
                                                alterlabel : setlabelname,
                                                "galleryName" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex].galleryName,
                                                "galleryInstructions": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex].galleryInstructions,
                                                "galleryReturnFormat" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex].galleryReturnFormat,
                                                "galleryPreviewSize" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex].galleryPreviewSize,
                                                "galleryFileType" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex].galleryFileType
                        }); 
                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex].cloneIndex++ ;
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
                            <label className="col-md-4 text-left ml-3 my-auto" for="gallerylabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="gallerylabel" 
                                name="gallerylabel"
                                placeholder="Field Label"
                                value={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["galleryLabel"] } 
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["galleryLabel"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="galleryname">Field Name</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="galleryname" 
                                placeholder="Field Name"
                                name="galleryname" 
                                value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["galleryName"] } 
                                onClick = {(event) => {
                                    console.log("Text Name", this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["galleryName"]);
                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["galleryName"] === "" || this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["galleryName"] === undefined) {
                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["galleryName"] = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["galleryLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["galleryName"] = event.target.value;
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="galleryrequired">Mandatory</label>
                            <input 
                                type="checkbox" 
                                className="mt-1 ml-2"
                                id="galleryrequired" 
                                name="galleryrequired" 
                                checked={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["galleryRequired"] } 
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["galleryRequired"] = event.target.checked; 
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
                        <div className="col-md-12">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="galleryinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                <textarea 
                                    className="form-control col-md-8" 
                                    id="galleryinstructions" 
                                    name="galleryinstructions" rows="4" cols="25"
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["galleryInstructions"] } 
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["galleryInstructions"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div> 
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Return Format</label><br></br>
                                    <input 
                                        type="radio" 
                                        className="mx-auto my-auto"
                                        id="galleryarrayreturnvalue" 
                                        value="galleryarrayreturnvalue" 
                                        //checked={this.context.displayComponents[this.props.galleryIndex]["radiobuttonGalleryArray"]} 
                                        checked={(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["radiobuttonGalleryArray"] == undefined) ? true : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["radiobuttonGalleryArray"] } 
                                        onClick={(event) => { 
                                                            if(event.target.checked){
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["radiobuttonGalleryArray"] = event.target.checked; 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["radiobuttonGalleryUrl"] = false; 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["radiobuttonGalleryId"] = false; 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["galleryReturnFormat"] = [
                                                                    { "galleryArray": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["radiobuttonGalleryArray"] },
                                                                    { "galleryUrl": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["radiobuttonGalleryUrl"] },
                                                                    { "galleryId": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["radiobuttonGalleryId"] }
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                            }
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                }
                                    />
                                <label for="galleryarrayreturnvalue" className="mx-auto my-auto">Gallery Array</label>
                                
                                <input 
                                    type="radio" 
                                    className="mx-auto my-auto"
                                    id="galleryurlreturnvalue" 
                                    value="galleryurlreturnvalue"
                                    checked={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["radiobuttonGalleryUrl"]}
                                    onClick={(event) => { 
                                                            if(event.target.checked) { 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["radiobuttonGalleryUrl"] = event.target.checked; 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["radiobuttonGalleryId"] = false; 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["radiobuttonGalleryArray"] = false; 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["galleryReturnFormat"] = [
                                                                    { "galleryArray": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["radiobuttonGalleryArray"] },
                                                                    { "galleryUrl": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["radiobuttonGalleryUrl"] },
                                                                    { "galleryId": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["radiobuttonGalleryId"] }
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                            }
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            } 
                                />
                                <label for="galleryurlreturnvalue" className="mx-auto my-auto">Gallery url</label>
                            
                                <input 
                                    type="radio" 
                                    className="mx-auto my-auto"
                                    id="galleryidarrayreturnvalue" 
                                    value="galleryidarrayreturnvalue"
                                    checked={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["radiobuttonGalleryId"]} 
                                    onClick={(event) => { 
                                                        if(event.target.checked){
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["radiobuttonGalleryId"] = event.target.checked; 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["radiobuttonGalleryArray"] = false; 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["radiobuttonGalleryUrl"] = false; 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["galleryReturnFormat"] = [
                                                                { "galleryArray": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["radiobuttonGalleryArray"] },
                                                                { "galleryUrl": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["radiobuttonGalleryUrl"] },
                                                                { "galleryId": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["radiobuttonGalleryId"] }
                                                            ]
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                        }
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                />
                                <label for="galleryidarrayreturnvalue" className="mx-auto my-auto">Gallery id</label>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Preview Size</label>
                                <div className="col-md-8 nopadding">
                                    <Select 
                                        className="text-align-left select"
                                        options={this.optionsGalleryPreviewSize} 
                                        value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["galleryPreviewSize"] }
                                        onChange={(value) => { 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["galleryPreviewSize"] = value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); }}>
                                    </Select>
                                </div>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="galleryfiletype">Allowed file types</label>
                                <div className="col-md-8 nopadding">
                                    <Select 
                                        className="text-align-left select"
                                        options={this.optionsGalleryAllowedFileTypes} 
                                        value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["galleryFileType"] }
                                        isMulti={true}
                                        onChange={(value) => { 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGalleryIndex]["galleryFileType"] = value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                            }}>
                                    </Select>
                                </div>
                                <br></br>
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
                    <label className="nopadding" for="gallery"><i className="fa fa-camera float-left ml-3 mr-3" aria-hidden="true"></i>Gallery: {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["galleryLabel"] !== undefined) ? this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["galleryLabel"] : ""}</label><br></br>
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
                                            this.deleteSubRepeaterCustomFields(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex].field_index, this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex].galleryName, this.props.repeaterFieldIndex);
                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterGalleryIndex, 1); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                }
                    ></i>
                    {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["flagclone"] === false)
                    ?
                    <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex].splice(this.props.repeaterGalleryIndex, 0, {"field_name": "gallery"}); 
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
                            <label className="col-md-4 text-left ml-3 my-auto" for="gallerylabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="gallerylabel" 
                                name="gallerylabel"
                                placeholder="Field Label"
                                value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["galleryLabel"] } 
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["galleryLabel"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="galleryname">Field Name</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="galleryname" 
                                placeholder="Field Name"
                                name="galleryname" 
                                value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["galleryName"] } 
                                onClick = {(event) => {
                                    console.log("Text Name", this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["galleryName"]);
                                    if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["galleryName"] === "" || this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["galleryName"] === undefined) {
                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["galleryName"] = this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["galleryLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["galleryName"] = event.target.value;
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="galleryrequired">Mandatory</label>
                            <input 
                                type="checkbox" 
                                className="mt-1 ml-2"
                                id="galleryrequired" 
                                name="galleryrequired" 
                                checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["galleryRequired"] } 
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["galleryRequired"] = event.target.checked; 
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
                        <div className="col-md-12">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="galleryinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                <textarea 
                                    className="form-control col-md-8" 
                                    id="galleryinstructions" 
                                    name="galleryinstructions" rows="4" cols="25"
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["galleryInstructions"] } 
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["galleryInstructions"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div> 
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Return Format</label><br></br>
                                    <input 
                                        type="radio" 
                                        className="mx-auto my-auto"
                                        id="galleryarrayreturnvalue" 
                                        value="galleryarrayreturnvalue" 
                                        //checked={this.context.displayComponents[this.props.galleryIndex]["radiobuttonGalleryArray"]} 
                                        checked={(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["radiobuttonGalleryArray"] == undefined) ? true : this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["radiobuttonGalleryArray"] } 
                                        onClick={(event) => { 
                                                            if(event.target.checked){
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["radiobuttonGalleryArray"] = event.target.checked; 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["radiobuttonGalleryUrl"] = false; 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["radiobuttonGalleryId"] = false; 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["galleryReturnFormat"] = [
                                                                    { "galleryArray": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["radiobuttonGalleryArray"] },
                                                                    { "galleryUrl": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["radiobuttonGalleryUrl"] },
                                                                    { "galleryId": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["radiobuttonGalleryId"] }
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                            }
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                }
                                    />
                                <label for="galleryarrayreturnvalue" className="mx-auto my-auto">Gallery Array</label>
                                
                                <input 
                                    type="radio" 
                                    className="mx-auto my-auto"
                                    id="galleryurlreturnvalue" 
                                    value="galleryurlreturnvalue"
                                    checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["radiobuttonGalleryUrl"]}
                                    onClick={(event) => { 
                                                            if(event.target.checked) { 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["radiobuttonGalleryUrl"] = event.target.checked; 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["radiobuttonGalleryId"] = false; 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["radiobuttonGalleryArray"] = false; 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["galleryReturnFormat"] = [
                                                                    { "galleryArray": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["radiobuttonGalleryArray"] },
                                                                    { "galleryUrl": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["radiobuttonGalleryUrl"] },
                                                                    { "galleryId": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["radiobuttonGalleryId"] }
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                            }
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            } 
                                />
                                <label for="galleryurlreturnvalue" className="mx-auto my-auto">Gallery url</label>
                            
                                <input 
                                    type="radio" 
                                    className="mx-auto my-auto"
                                    id="galleryidarrayreturnvalue" 
                                    value="galleryidarrayreturnvalue"
                                    checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["radiobuttonGalleryId"]} 
                                    onClick={(event) => { 
                                                        if(event.target.checked){
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["radiobuttonGalleryId"] = event.target.checked; 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["radiobuttonGalleryArray"] = false; 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["radiobuttonGalleryUrl"] = false; 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["galleryReturnFormat"] = [
                                                                { "galleryArray": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["radiobuttonGalleryArray"] },
                                                                { "galleryUrl": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["radiobuttonGalleryUrl"] },
                                                                { "galleryId": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["radiobuttonGalleryId"] }
                                                            ]
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                        }
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                />
                                <label for="galleryidarrayreturnvalue" className="mx-auto my-auto">Gallery id</label>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Preview Size</label>
                                <div className="col-md-8 nopadding">
                                    <Select 
                                        className="text-align-left select"
                                        options={this.optionsGalleryPreviewSize} 
                                        value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["galleryPreviewSize"] }
                                        onChange={(value) => { 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["galleryPreviewSize"] = value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); }}>
                                    </Select>
                                </div>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="galleryfiletype">Allowed file types</label>
                                <div className="col-md-8 nopadding">
                                    <Select 
                                        className="text-align-left select"
                                        options={this.optionsGalleryAllowedFileTypes} 
                                        value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["galleryFileType"] }
                                        isMulti={true}
                                        onChange={(value) => { 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterGalleryIndex]["galleryFileType"] = value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                            }}>
                                    </Select>
                                </div>
                                <br></br>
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