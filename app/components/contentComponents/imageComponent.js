import React, { Component } from 'react';
import Select from 'react-select';
import { AppContext } from '../../context.js';
import axios from 'axios';

export default class ImageComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showImageComponentFields: false,
            showSmartView: false,
            showAdvancedView: false,
            toggleDisplay: "no",
            showCloseField: false,
            deletedCustomFieldStatus: false,
        },
        this.optionsImagePreviewSize = [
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

        this.optionsImageAllowedFileTypes = [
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
        if(this.context.displayComponents[this.props.imageIndex] !== undefined)  {
            if(this.context.displayComponents[this.props.imageIndex]["radiobuttonImageArray"] == undefined){
                this.context.displayComponents[this.props.imageIndex]["radiobuttonImageArray"] = true; 
                this.context.displayComponents[this.props.imageIndex]["radiobuttonImageUrl"] = false; 
                this.context.displayComponents[this.props.imageIndex]["radiobuttonImageId"] = false; 
                this.context.displayComponents[this.props.imageIndex]["imageReturnFormat"] = [
                    { "imageArray": this.context.displayComponents[this.props.imageIndex]["radiobuttonImageArray"] },
                    { "imageUrl": this.context.displayComponents[this.props.imageIndex]["radiobuttonImageUrl"] },
                    { "imageId": this.context.displayComponents[this.props.imageIndex]["radiobuttonImageId"] }
                ]
                this.context.setDisplayComponents(this.context.displayComponents);
            }
            if(this.context.displayComponents[this.props.imageIndex]["imageLibrary"] == undefined &&
            this.context.displayComponents[this.props.imageIndex]["libraryall"] == undefined) {
                this.context.displayComponents[this.props.imageIndex]["libraryAll"] = true;
                this.context.displayComponents[this.props.imageIndex]["libararyUploadtoPost"] = false;
                this.context.displayComponents[this.props.imageIndex]["imageLibrary"] = [
                    { "all": this.context.displayComponents[this.props.imageIndex]["libraryAll"] },
                    { "uploadedToPost": this.context.displayComponents[this.props.imageIndex]["libararyUploadtoPost"] }
                ]
                this.context.setDisplayComponents(this.context.displayComponents); 
            }
            console.log('inside mount',this.context.displayComponents);
        }
        else if(this.context.displayComponents[this.props.groupFieldIndex] !== undefined && this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"] !== undefined && this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].length > 0) {
            if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["radiobuttonImageArray"] == undefined){
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["radiobuttonImageArray"] = true; 
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["radiobuttonImageUrl"] = false; 
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["radiobuttonImageId"] = false; 
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["imageReturnFormat"] = [
                    { "imageArray": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["radiobuttonImageArray"] },
                    { "imageUrl": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["radiobuttonImageUrl"] },
                    { "imageId": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["radiobuttonImageId"] }
                ]
                this.context.setDisplayComponents(this.context.displayComponents);
            }
            if (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["imageLibrary"] == undefined  && this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["libraryall"] == undefined){
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["libraryAll"] = true;
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["libararyUploadtoPost"] = false;
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["imageLibrary"] = [
                    { "all": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["libraryAll"] },
                    { "uploadedToPost": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["libararyUploadtoPost"] }
                ]
                this.context.setDisplayComponents(this.context.displayComponents);
            }
        }
        else if(this.context.displayComponents[this.props.repeaterFieldIndex] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].length > 0) {
            console.log("Inside Image Component Did Mount")
            if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["radiobuttonImageArray"] == undefined){
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["radiobuttonImageArray"] = true; 
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["radiobuttonImageUrl"] = false; 
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["radiobuttonImageId"] = false; 
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["imageReturnFormat"] = [
                    { "imageArray": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["radiobuttonImageArray"] },
                    { "imageUrl": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["radiobuttonImageUrl"] },
                    { "imageId": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["radiobuttonImageId"] }
                ]
                this.context.setDisplayComponents(this.context.displayComponents);
            }
            if (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["imageLibrary"] == undefined  && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["libraryall"] == undefined){
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["libraryAll"] = true;
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["libararyUploadtoPost"] = false;
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["imageLibrary"] = [
                    { "all": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["libraryAll"] },
                    { "uploadedToPost": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["libararyUploadtoPost"] }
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
            (this.context.displayComponents[this.props.imageIndex] !== undefined)  ?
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
                        <b><label className="nopadding" for="image"><i className="fa fa-picture-o float-left ml-3 mr-3" aria-hidden="true"></i> Image: {(this.context.displayComponents[this.props.imageIndex]["imageLabel"] !== undefined) ? this.context.displayComponents[this.props.imageIndex]["imageLabel"] : ""}</label></b><br></br>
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
                                                this.deleteCustomFields(this.context.displayComponents[this.props.imageIndex].field_index, this.context.displayComponents[this.props.imageIndex].imageName);
                                                this.context.displayComponents.splice(this.props.imageIndex, 1); 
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
                                                    (this.state.showImageComponentFields) ? 
                                                        this.setState({showImageComponentFields: false}) : 
                                                        this.setState({showImageComponentFields: true})
                                                }
                                    } 
                        ></i> */}
                        {(this.context.displayComponents[this.props.imageIndex].flagclone === false)  ?
                    <i className="fa fa-clone float-right px-2"
                        style={{cursor: "pointer"}} 
                        onClick={(event) => {
                                                var setlabelname = false;
                                                var alterlabel;
                                                var labelimage = this.context.displayComponents[this.props.imageIndex].imageLabel;
                                                if(this.context.displayComponents[this.props.imageIndex].imagetLabel !== undefined){
                                                    if(this.context.displayComponents[this.props.imageIndex].imageLabel.indexOf('copy') != -1){
                                                        setlabelname = true;
                                                        alterlabel = labelimage.replace(labelimage.slice(labelimage.indexOf('copy'),labelimage.length),'');
                                                    }
                                                    else{
                                                        setlabelname = false;
                                                    }
                                                }
                                                this.context.displayComponents.splice(this.props.imageIndex + 1, 0, {"field_name": "image",
                                                "field_index" : `image${this.props.imageIndex+1}-${this.makeid(5)}`,
                                                "cloneIndex" : this.context.displayComponents[this.props.imageIndex].cloneIndex + 1 ,
                                                "flagclone" : true,
                                                "imageLabel" : setlabelname ? 
                                                    alterlabel + 'copy' + this.context.displayComponents[this.props.imageIndex].cloneIndex
                                                : this.context.displayComponents[this.props.imageIndex].imageLabel+'copy'+ this.context.displayComponents[this.props.imageIndex].cloneIndex,
                                                "imageName" : this.context.displayComponents[this.props.imageIndex].imageName,
                                                "imageInstructions": this.context.displayComponents[this.props.imageIndex].imageInstructions,
                                                "imageRequired" : this.context.displayComponents[this.props.imageIndex].imageRequired,
                                                "imageReturnFormat": this.context.displayComponents[this.props.imageIndex].imageReturnFormat,
                                                "radiobuttonImageArray" : this.context.displayComponents[this.props.imageIndex].radiobuttonImageArray,
                                                "radiobuttonImageUrl" : this.context.displayComponents[this.props.imageIndex].radiobuttonImageUrl,
                                                "radiobuttonImageId" : this.context.displayComponents[this.props.imageIndex].radiobuttonImageId,
                                                "imagePreviewSize" : this.context.displayComponents[this.props.imageIndex].imagePreviewSize,
                                                "imageLibrary": this.context.displayComponents[this.props.imageIndex].imageLibrary,
                                                "imageFileType": this.context.displayComponents[this.props.imageIndex].imageFileType,
                                                "radiobuttonImageArray": this.context.displayComponents[this.props.imageIndex].radiobuttonImageArray,
                                                "radiobuttonImageUrl": this.context.displayComponents[this.props.imageIndex].radiobuttonImageUrl,
                                                "radiobuttonImageId": this.context.displayComponents[this.props.imageIndex].radiobuttonImageId
                                                
                                            }); 
                                            this.context.displayComponents[this.props.imageIndex].cloneIndex++ ;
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
                    id="image" 
                    name="image" 
                    style={{display: (this.state.showImageComponentFields) ? "none" : "block"}} 
                />
                {(this.state.showImageComponentFields) ? */}
                {(this.state.showSmartView) ?
                <div className="container bg-light justify-content-md-center mt-2 pt-3">
                    <div className="text-center">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="imagelabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="imagelabel" 
                                name="imagelabel"
                                placeholder="Field Label"
                                value={this.context.displayComponents[this.props.imageIndex]["imageLabel"] } 
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.imageIndex]["imageLabel"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="imagename">Field Name</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="imagename" 
                                placeholder="Field Name"
                                name="imagename" 
                                value={this.context.displayComponents[this.props.imageIndex]["imageName"] } 
                                onClick = {(event) => {
                                    console.log("Text Name", this.context.displayComponents[this.props.imageIndex]["imageName"]);
                                    if(this.context.displayComponents[this.props.imageIndex]["imageName"] === "" || this.context.displayComponents[this.props.imageIndex]["imageName"] === undefined) {
                                        this.context.displayComponents[this.props.imageIndex]["imageName"] = this.context.displayComponents[this.props.imageIndex]["imageLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.imageIndex]["imageName"] = event.target.value;
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="imagerequired">Mandatory</label>
                            <input 
                                type="checkbox" 
                                className="mt-1 ml-2"
                                id="imagerequired" 
                                name="imagerequired" 
                                checked={this.context.displayComponents[this.props.imageIndex]["imageRequired"] } 
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.imageIndex]["imageRequired"] = event.target.checked; 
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
                        <div className ="col-md-12">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="imageinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                <textarea 
                                    className="form-control col-md-8" 
                                    id="imageinstructions" 
                                    name="imageinstructions" rows="4" cols="25"
                                    value={this.context.displayComponents[this.props.imageIndex]["imageInstructions"] } 
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.imageIndex]["imageInstructions"] = event.target.value; 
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
                                        id="imagearrayreturnvalue" 
                                        value="imagearrayreturnvalue" 
                                        checked={(this.context.displayComponents[this.props.imageIndex]["radiobuttonImageArray"] == undefined) ? true : this.context.displayComponents[this.props.imageIndex]["radiobuttonImageArray"] } 
                                        onClick={(event) => { 
                                                            if(event.target.checked){
                                                                this.context.displayComponents[this.props.imageIndex]["radiobuttonImageArray"] = event.target.checked; 
                                                                this.context.displayComponents[this.props.imageIndex]["radiobuttonImageUrl"] = false; 
                                                                this.context.displayComponents[this.props.imageIndex]["radiobuttonImageId"] = false; 
                                                                this.context.displayComponents[this.props.imageIndex]["imageReturnFormat"] = [
                                                                    { "imageArray": this.context.displayComponents[this.props.imageIndex]["radiobuttonImageArray"] },
                                                                    { "imageUrl": this.context.displayComponents[this.props.imageIndex]["radiobuttonImageUrl"] },
                                                                    { "imageId": this.context.displayComponents[this.props.imageIndex]["radiobuttonImageId"] }
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                            }
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                }
                                    />
                                <label for="imagearrayreturnvalue" className="mx-auto my-auto">Image Array</label>
                                
                                <input 
                                    type="radio" 
                                    className="mx-auto my-auto"
                                    id="imageurlreturnvalue" 
                                    value="imageurlreturnvalue"
                                    checked={this.context.displayComponents[this.props.imageIndex]["radiobuttonImageUrl"]}
                                    onClick={(event) => { 
                                                            if(event.target.checked) { 
                                                                this.context.displayComponents[this.props.imageIndex]["radiobuttonImageUrl"] = event.target.checked; 
                                                                this.context.displayComponents[this.props.imageIndex]["radiobuttonImageId"] = false; 
                                                                this.context.displayComponents[this.props.imageIndex]["radiobuttonImageArray"] = false; 
                                                                this.context.displayComponents[this.props.imageIndex]["imageReturnFormat"] = [
                                                                    { "imageArray": this.context.displayComponents[this.props.imageIndex]["radiobuttonImageArray"] },
                                                                    { "imageUrl": this.context.displayComponents[this.props.imageIndex]["radiobuttonImageUrl"] },
                                                                    { "imageId": this.context.displayComponents[this.props.imageIndex]["radiobuttonImageId"] }
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                            }
                                                        }
                                            } 
                                />
                                <label for="imageurlreturnvalue" className="mx-auto my-auto">Image url</label>
                            
                                <input 
                                    type="radio" 
                                    className="mx-auto my-auto"
                                    id="imageidarrayreturnvalue" 
                                    value="imageidarrayreturnvalue"
                                    checked={this.context.displayComponents[this.props.imageIndex]["radiobuttonImageId"]} 
                                    onClick={(event) => { 
                                                        if(event.target.checked){
                                                            this.context.displayComponents[this.props.imageIndex]["radiobuttonImageId"] = event.target.checked; 
                                                            this.context.displayComponents[this.props.imageIndex]["radiobuttonImageArray"] = false; 
                                                            this.context.displayComponents[this.props.imageIndex]["radiobuttonImageUrl"] = false; 
                                                            this.context.displayComponents[this.props.imageIndex]["imageReturnFormat"] = [
                                                                { "imageArray": this.context.displayComponents[this.props.imageIndex]["radiobuttonImageArray"] },
                                                                { "imageUrl": this.context.displayComponents[this.props.imageIndex]["radiobuttonImageUrl"] },
                                                                { "imageId": this.context.displayComponents[this.props.imageIndex]["radiobuttonImageId"] }
                                                            ]
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                        }
                                                    }
                                            } 
                                />
                                <label for="imageidarrayreturnvalue" className="mx-auto my-auto">Image id</label>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Preview Size</label>
                                <div className="col-md-8 nopadding">
                                    <Select 
                                        className="text-align-left select"
                                        isClearable={true}
                                        options={this.optionsImagePreviewSize} 
                                        value={this.context.displayComponents[this.props.imageIndex]["imagePreviewSize"] }
                                        onChange={(value) => { 
                                                            this.context.displayComponents[this.props.imageIndex]["imagePreviewSize"] = value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                             }}>
                                    </Select>
                                </div>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Library</label><br></br>
                                <input 
                                    type="radio" 
                                    className="mt-0 ml-2"
                                    id="libraryall" 
                                    value="libraryall" 
                                    checked={
                                        (this.context.displayComponents[this.props.imageIndex]["libraryAll"] == undefined)
                                        ? ((this.context.displayComponents[this.props.imageIndex]["imageLibrary"] != undefined)
                                        ? this.context.displayComponents[this.props.imageIndex]["libraryAll"] = 
                                        this.context.displayComponents[this.props.imageIndex]["imageLibrary"][0]['all']
                                        : true)
                                        : this.context.displayComponents[this.props.imageIndex]["libraryAll"]
                                    } 
                                    onClick={(event)=>{ 
                                                        if(event.target.checked) { 
                                                            this.context.displayComponents[this.props.imageIndex]["libraryAll"] = event.target.checked; 
                                                            this.context.displayComponents[this.props.imageIndex]["libararyUploadtoPost"] = false;
                                                                this.context.displayComponents[this.props.imageIndex]["imageLibrary"] = [
                                                                    { "all": this.context.displayComponents[this.props.imageIndex]["libraryAll"] },
                                                                    { "uploadedToPost": this.context.displayComponents[this.props.imageIndex]["libararyUploadtoPost"] }
                                                                ]
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                        } 
                                                        console.log("Display Components", this.context.displayComponents);  
                                                    }
                                            }
                                />
                                <label for="libraryall">All</label>

                                <input 
                                    type="radio" 
                                    className="mt-0 ml-2"
                                    id="libraryall" 
                                    value="libraryall"
                                    checked={
                                        (this.context.displayComponents[this.props.imageIndex]["libararyUploadtoPost"] == undefined)
                                        ? ((this.context.displayComponents[this.props.imageIndex]["imageLibrary"] != undefined)
                                        ? this.context.displayComponents[this.props.imageIndex]["libararyUploadtoPost"] = 
                                        this.context.displayComponents[this.props.imageIndex]["imageLibrary"][1]['uploadedToPost']
                                        : true)
                                        : this.context.displayComponents[this.props.imageIndex]["libararyUploadtoPost"]
                                    } 
                                    onClick={(event)=>{ 
                                                        if(event.target.checked) { 
                                                            this.context.displayComponents[this.props.imageIndex]["libararyUploadtoPost"] = event.target.checked; 
                                                            this.context.displayComponents[this.props.imageIndex]["libraryAll"] = false;
                                                            this.context.displayComponents[this.props.imageIndex]["imageLibrary"] = [
                                                                { "all": this.context.displayComponents[this.props.imageIndex]["libraryAll"] },
                                                                { "uploadedToPost": this.context.displayComponents[this.props.imageIndex]["libararyUploadtoPost"] }
                                                            ]
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                        }
                                                        console.log("Display Components", this.context.displayComponents);  
                                                    }
                                            }
                                />
                                <label for="libraryall">Uploaded to post</label>
                            </div>
                            
                          {/*  <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Minimum</label><br></br>
                                <div className="col-md-8 d-flex">
                                    <div className="ml-2">
                                        <label className="border mb-0">width</label>
                                        <input 
                                            className="form-control"
                                            type="number" 
                                            id="imageminimumwidth" 
                                            name="imageminimumwidth" 
                                            value={this.context.displayComponents[this.props.imageIndex]["imageMinimumWidth"] } 
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.imageIndex]["imageMinimumWidth"] =event.target.value; 
                                                                this.context.displayComponents[this.props.imageIndex]["imageMinimum"] = [
                                                                    {"width": this.context.displayComponents[this.props.imageIndex]["imageMinimumWidth"]},
                                                                    {"height": this.context.displayComponents[this.props.imageIndex]["imageMinimumHeight"]},
                                                                    {"filesize": this.context.displayComponents[this.props.imageIndex]["imageMinimumFileSize"]}
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        >
                                        </input>
                                        <label className="border mb-0 ">px</label><br></br>
                                    </div>
                                    <div className="ml-2">
                                        <label className="border mb-0">Height</label>
                                        <input 
                                            className="form-control"
                                            type="number" 
                                            id="imageminimumheight" 
                                            name="imageminimumheight" 
                                            value={this.context.displayComponents[this.props.imageIndex]["imageMinimumHeight"] } 
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.imageIndex]["imageMinimumHeight"] = event.target.value; 
                                                                this.context.displayComponents[this.props.imageIndex]["imageMinimum"] = [
                                                                    {"width": this.context.displayComponents[this.props.imageIndex]["imageMinimumWidth"]},
                                                                    {"height": this.context.displayComponents[this.props.imageIndex]["imageMinimumHeight"]},
                                                                    {"filesize": this.context.displayComponents[this.props.imageIndex]["imageMinimumFileSize"]}
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        >
                                        </input>
                                        <label className="border mb-0 ">px</label><br></br>
                                    </div>
                                    <div className="ml-2">
                                        <label className="border mb-0">File Size</label>
                                        <input 
                                            className="form-control"
                                            type="number" 
                                            id="imageminimumfilesize" 
                                            name="imageminimumfilesize" 
                                            value={this.context.displayComponents[this.props.imageIndex]["imageMinimumFileSize"] } 
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.imageIndex]["imageMinimumFileSize"] =event.target.value; 
                                                                this.context.displayComponents[this.props.imageIndex]["imageMinimum"] = [
                                                                    {"width": this.context.displayComponents[this.props.imageIndex]["imageMinimumWidth"]},
                                                                    {"height": this.context.displayComponents[this.props.imageIndex]["imageMinimumHeight"]},
                                                                    {"filesize": this.context.displayComponents[this.props.imageIndex]["imageMinimumFileSize"]}
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        >
                                        </input>
                                        <label className="border mb-0 ">MB</label><br></br>
                                    </div>
                                </div>
                            </div>

                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Maximum</label><br></br>
                                <div className="col-md-8 d-flex">
                                    <div className="ml-2">
                                        <label className="border mb-0">width</label>
                                        <input 
                                            className="form-control"
                                            type="number" 
                                            id="imagemaximumwidth" 
                                            name="imagemaximumwidth" 
                                            value={this.context.displayComponents[this.props.imageIndex]["imageMaximumWidth"] } 
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.imageIndex]["imageMaximumWidth"] =event.target.value; 
                                                                this.context.displayComponents[this.props.imageIndex]["imageMinimum"] = [
                                                                    {"width": this.context.displayComponents[this.props.imageIndex]["imageMinimumWidth"]},
                                                                    {"height": this.context.displayComponents[this.props.imageIndex]["imageMinimumHeight"]},
                                                                    {"filesize": this.context.displayComponents[this.props.imageIndex]["imageMinimumFileSize"]}
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        >
                                        </input>
                                        <label className="border mb-0 ">px</label><br></br>
                                    </div>
                                    <div className="ml-2">
                                        <label className="border mb-0">Height</label>
                                        <input 
                                            className="form-control"
                                            type="number" 
                                            id="imagemaximumheight" 
                                            name="imagemaximumheight" 
                                            value={this.context.displayComponents[this.props.imageIndex]["imageMaximumHeight"] } 
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.imageIndex]["imageMaximumHeight"] = event.target.value;
                                                                this.context.displayComponents[this.props.imageIndex]["imageMaximum"] = [
                                                                    {"width": this.context.displayComponents[this.props.imageIndex]["imageMaximumWidth"]},
                                                                    {"height": this.context.displayComponents[this.props.imageIndex]["imageMaximumHeight"]},
                                                                    {"filesize": this.context.displayComponents[this.props.imageIndex]["imageMaximumFileSize"]}
                                                                ] 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        >
                                        </input>
                                        <label className="border mb-0 ">px</label><br></br>
                                    </div>
                                    <div className="ml-2">
                                        <label className="border mb-0">File Size</label>
                                        <input 
                                            className="form-control"
                                            type="number" 
                                            id="imagemaximumfilesize" 
                                            name="imagemaximumfilesize" 
                                            value={this.context.displayComponents[this.props.imageIndex]["imageMaximumFileSize"] } 
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.imageIndex]["imageMaximumFileSize"] =event.target.value;
                                                                this.context.displayComponents[this.props.imageIndex]["imageMaximum"] = [
                                                                    {"width": this.context.displayComponents[this.props.imageIndex]["imageMaximumWidth"]},
                                                                    {"height": this.context.displayComponents[this.props.imageIndex]["imageMaximumHeight"]},
                                                                    {"filesize": this.context.displayComponents[this.props.imageIndex]["imageMaximumFileSize"]}
                                                                ]  
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        >
                                        </input>
                                        <label className="border mb-0 ">MB</label><br></br>
                                    </div>
                                </div>
                            </div> */}
        
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="imagefiletype">Allowed file types</label>
                                {/* <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="imagefiletype" 
                                    name="imagefiletype"
                                    value={this.context.displayComponents[this.props.imageIndex]["imageFileType"] }  
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.imageIndex]["imageFileType"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /> */}
                                <div className="col-md-8 nopadding">
                                    <Select 
                                        className="text-align-left select"
                                        options={this.optionsImageAllowedFileTypes} 
                                        value={this.context.displayComponents[this.props.imageIndex]["imageFileType"] }
                                        isMulti={true}
                                        onChange={(value) => { 
                                                            this.context.displayComponents[this.props.imageIndex]["imageFileType"] = value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                            }}>
                                    </Select>
                                </div>

                                <br></br>
                            </div>
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="imageconditional">Conditional Logic</label><br></br>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch" for="imageconditionallogic">
                                    <input 
                                        type="checkbox" 
                                        id="imageconditionallogic" 
                                        name="imageconditionallogic" 
                                        value={this.context.displayComponents[this.props.imageIndex]["imageConditionalLogic"] } 
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.imageIndex]["imageConditionalLogic"] = event.target.checked;  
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
                                            id="imagewrapperattributeswidth" 
                                            name="imagewrapperattributeswidth" 
                                            value={this.context.displayComponents[this.props.imageIndex]["imageWrapperAttributesWidth"] } 
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.imageIndex]["imageWrapperAttributesWidth"] =event.target.value; 
                                                                this.context.displayComponents[this.props.imageIndex]["imageWrapperAttributes"] = [
                                                                    { "width": this.context.displayComponents[this.props.imageIndex]["imageWrapperAttributesWidth"] },
                                                                    { "class": this.context.displayComponents[this.props.imageIndex]["imageWrapperAttributesClass"] },
                                                                    { "id": this.context.displayComponents[this.props.imageIndex]["imageWrapperAttributesId"] }
                                                                ]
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
                                            id="imagewrapperattributesclass" 
                                            name="imagewrapperattributesclass" 
                                            value={this.context.displayComponents[this.props.imageIndex]["imageWrapperAttributesClass"] } 
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.imageIndex]["imageWrapperAttributesClass"] = event.target.value; 
                                                                this.context.displayComponents[this.props.imageIndex]["imageWrapperAttributes"] = [
                                                                    { "width": this.context.displayComponents[this.props.imageIndex]["imageWrapperAttributesWidth"] },
                                                                    { "class": this.context.displayComponents[this.props.imageIndex]["imageWrapperAttributesClass"] },
                                                                    { "id": this.context.displayComponents[this.props.imageIndex]["imageWrapperAttributesId"] }
                                                                ]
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
                                            id="imagewrapperattributesid" 
                                            name="imagewrapperattributesid" 
                                            value={this.context.displayComponents[this.props.imageIndex]["imageWrapperAttributesId"] } 
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.imageIndex]["imageWrapperAttributesId"] =event.target.value; 
                                                                this.context.displayComponents[this.props.imageIndex]["imageWrapperAttributes"] = [
                                                                    { "width": this.context.displayComponents[this.props.imageIndex]["imageWrapperAttributesWidth"] },
                                                                    { "class": this.context.displayComponents[this.props.imageIndex]["imageWrapperAttributesClass"] },
                                                                    { "id": this.context.displayComponents[this.props.imageIndex]["imageWrapperAttributesId"] }
                                                                ]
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
                                                    (this.state.showImageComponentFields) ? 
                                                        this.setState({showImageComponentFields: false}) : 
                                                        this.setState({showImageComponentFields: true}); 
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
                        <label className="nopadding" for="image"><i className="fa fa-picture-o float-left ml-3 mr-3" aria-hidden="true"></i> Image: {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["imageLabel"] !== undefined) ? this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["imageLabel"] : ""}</label><br></br>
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
                                                this.deleteSubGroupCustomFields(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex].field_index, this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex].imageName, this.props.groupFieldIndex);
                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupImageIndex, 1); 
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                    }
                        ></i>
                        {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex].flagclone === false)  ?
                        <i className="fa fa-clone px-2" 
                            style={{cursor: "pointer"}}
                            onClick={(event) => {
                                var setlabelname = false;
                            var alterlabel;
                            var labeltext = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex].imageLabel;
                            if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex].imageLabel !== undefined){
                                if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex].imageLabel.indexOf('copy') != -1){
                                    setlabelname = true;
                                    alterlabel = labeltext.replace(labeltext.slice(labeltext.indexOf('copy'),labeltext.length),'');
                                }
                                else{
                                    setlabelname = false;
                                }
                            }
                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupImageIndex + 1, 0, {"field_name": "image",
                                                "field_index" : `image${this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]+1}-${this.makeid(5)}`,
                                                "cloneIndex" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex].cloneIndex + 1 ,
                                                "flagclone" : true,
                                                "imageLabel" : setlabelname ? 
                                                    alterlabel + 'copy' + this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex].cloneIndex
                                                : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex].imageLabel+'copy'+ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex].cloneIndex,
                                                "imageName" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex].imageName,
                                                "imageInstructions": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex].imageInstructions,
                                                "imageReturnFormat" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex].imageReturnFormat,
                                                "radiobuttonImageArray" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex].radiobuttonImageArray,
                                                "radiobuttonImageId" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex].radiobuttonImageId,
                                                "radiobuttonImageUrl" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex].radiobuttonImageUrl,
                                                "imagePreviewSize" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex].imagePreviewSize,
                                                "imageFileType" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex].imageFileType
                                            }); 
                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex].cloneIndex++ ;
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
                            <label className="col-md-4 text-left ml-3 my-auto" for="imagelabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="imagelabel" 
                                name="imagelabel"
                                placeholder="Field Label"
                                value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["imageLabel"] } 
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["imageLabel"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="imagename">Field Name</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="imagename" 
                                placeholder="Field Name"
                                name="imagename" 
                                value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["imageName"] } 
                                onClick = {(event) => {
                                    console.log("Text Name", this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["imageName"]);
                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["imageName"] === "" || this.context.displayComponents["imageName"] === undefined) {
                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["imageName"] = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["imageLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);[this.props.imageIndex]
                                    }
                                }}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["imageName"] = event.target.value;
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="imagerequired">Mandatory</label>
                            <input 
                                type="checkbox" 
                                className="mt-1 ml-2"
                                id="imagerequired" 
                                name="imagerequired" 
                                checked={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["imageRequired"] } 
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["imageRequired"] = event.target.checked; 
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
                        <div className ="col-md-12">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="imageinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                <textarea 
                                    className="form-control col-md-8" 
                                    id="imageinstructions" 
                                    name="imageinstructions" rows="4" cols="25"
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["imageInstructions"] } 
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["imageInstructions"] = event.target.value; 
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
                                        id="imagearrayreturnvalue" 
                                        value="imagearrayreturnvalue" 
                                        checked={(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["radiobuttonImageArray"] == undefined) ? true : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["radiobuttonImageArray"] } 
                                        onClick={(event) => { 
                                                            if(event.target.checked){
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["radiobuttonImageArray"] = event.target.checked; 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["radiobuttonImageUrl"] = false; 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["radiobuttonImageId"] = false; 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["imageReturnFormat"] = [
                                                                    { "imageArray": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["radiobuttonImageArray"] },
                                                                    { "imageUrl": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["radiobuttonImageUrl"] },
                                                                    { "imageId": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["radiobuttonImageId"] }
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                            }
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                }
                                    />
                                <label for="imagearrayreturnvalue" className="mx-auto my-auto">Image Array</label>
                                
                                <input 
                                    type="radio" 
                                    className="mx-auto my-auto"
                                    id="imageurlreturnvalue" 
                                    value="imageurlreturnvalue"
                                    checked={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["radiobuttonImageUrl"]}
                                    onClick={(event) => { 
                                                            if(event.target.checked) { 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["radiobuttonImageUrl"] = event.target.checked; 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["radiobuttonImageId"] = false; 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["radiobuttonImageArray"] = false; 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["imageReturnFormat"] = [
                                                                    { "imageArray": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["radiobuttonImageArray"] },
                                                                    { "imageUrl": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["radiobuttonImageUrl"] },
                                                                    { "imageId": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["radiobuttonImageId"] }
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                            }
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            } 
                                />
                                <label for="imageurlreturnvalue" className="mx-auto my-auto">Image url</label>
                            
                                <input 
                                    type="radio" 
                                    className="mx-auto my-auto"
                                    id="imageidarrayreturnvalue" 
                                    value="imageidarrayreturnvalue"
                                    checked={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["radiobuttonImageId"]} 
                                    onClick={(event) => { 
                                                        if(event.target.checked){
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["radiobuttonImageId"] = event.target.checked; 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["radiobuttonImageArray"] = false; 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["radiobuttonImageUrl"] = false; 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["imageReturnFormat"] = [
                                                                { "imageArray": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["radiobuttonImageArray"] },
                                                                { "imageUrl": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["radiobuttonImageUrl"] },
                                                                { "imageId": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["radiobuttonImageId"] }
                                                            ]
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                        }
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }

                                            } 
                                />
                                <label for="imageidarrayreturnvalue" className="mx-auto my-auto">Image id</label>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Preview Size</label>
                                <div className="col-md-8 nopadding">
                                    <Select 
                                        className="text-align-left select"
                                        options={this.optionsImagePreviewSize} 
                                        value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["imagePreviewSize"] }
                                        onChange={(value) => { 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["imagePreviewSize"] = value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); }}>
                                    </Select>
                                </div>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Library</label><br></br>
                                <input 
                                    type="radio" 
                                    className="mt-1 ml-2"
                                    id="libraryall" 
                                    value="libraryall" 
                                    checked={
                                        (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["libraryAll"] == undefined)
                                        ? ((this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["imageLibrary"] != undefined)
                                        ? this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["libraryAll"] = 
                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["imageLibrary"][0]['all']
                                        : true)
                                        : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["libraryAll"]
                                    } 
                                    onClick={(event)=>{ 
                                                        if(event.target.checked) { 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["libraryAll"] = event.target.checked; 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["libararyUploadtoPost"] = false;
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["imageLibrary"] = [
                                                                    { "all": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["libraryAll"] },
                                                                    { "uploadedToPost": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["libararyUploadtoPost"] }
                                                                ]
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                        } 
                                                        console.log("Display Components", this.context.displayComponents);  
                                                    }
                                            }
                                />
                                <label for="libraryall">All</label>

                                <input 
                                    type="radio" 
                                    className="mt-1 ml-2"
                                    id="libraryall" 
                                    value="libraryall"
                                    checked={
                                        (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["libararyUploadtoPost"] == undefined)
                                        ? ((this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["imageLibrary"] != undefined)
                                        ? this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["libararyUploadtoPost"] = 
                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["imageLibrary"][1]['uploadedToPost']
                                        : true)
                                        : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["libararyUploadtoPost"]
                                    } 
                                    onClick={(event)=>{ 
                                                        if(event.target.checked) { 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["libararyUploadtoPost"] = event.target.checked; 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["libraryAll"] = false;
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["imageLibrary"] = [
                                                                { "all": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["libraryAll"] },
                                                                { "uploadedToPost": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["libararyUploadtoPost"] }
                                                            ]
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                        }
                                                        console.log("Display Components", this.context.displayComponents);  
                                                    }
                                            }
                                />
                                <label for="libraryall">Uploaded to post</label>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="imagefiletype">Allowed file types</label>
                                <div className="col-md-8 nopadding">
                                    <Select 
                                        className="text-align-left select"
                                        options={this.optionsImageAllowedFileTypes} 
                                        value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["imageFileType"] }
                                        isMulti={true}
                                        onChange={(value) => { 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupImageIndex]["imageFileType"] = value; 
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
                        <label className="nopadding" for="image"><i className="fa fa-picture-o float-left ml-3 mr-3" aria-hidden="true"></i> Image: {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["imageLabel"] !== undefined) ? this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["imageLabel"] : ""}</label><br></br>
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
                                                this.deleteSubRepeaterCustomFields(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex].field_index, this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex].imageName, this.props.repeaterFieldIndex);
                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterImageIndex, 1); 
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                    }
                        ></i>
                        {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["flagclone"] === false)
                        ?
                        <i className="fa fa-clone px-2" 
                            style={{cursor: "pointer"}}
                            onClick={(event) => {
                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterImageIndex, 0, {"field_name": "image"}); 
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
                            <label className="col-md-4 text-left ml-3 my-auto" for="imagelabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="imagelabel" 
                                name="imagelabel"
                                placeholder="Field Label"
                                value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["imageLabel"] } 
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["imageLabel"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="imagename">Field Name</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="imagename" 
                                placeholder="Field Name"
                                name="imagename" 
                                value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["imageName"] } 
                                onClick = {(event) => {
                                    console.log("Text Name", this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["imageName"]);
                                    if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["imageName"] === "" || this.context.displayComponents["imageName"] === undefined) {
                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["imageName"] = this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["imageLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);[this.props.imageIndex]
                                    }
                                }}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["imageName"] = event.target.value;
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="imagerequired">Mandatory</label>
                            <input 
                                type="checkbox" 
                                className="mt-1 ml-2"
                                id="imagerequired" 
                                name="imagerequired" 
                                checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["imageRequired"] } 
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["imageRequired"] = event.target.checked; 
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
                        <div className ="col-md-12">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="imageinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                <textarea 
                                    className="form-control col-md-8" 
                                    id="imageinstructions" 
                                    name="imageinstructions" rows="4" cols="25"
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["imageInstructions"] } 
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["imageInstructions"] = event.target.value; 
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
                                        id="imagearrayreturnvalue" 
                                        value="imagearrayreturnvalue" 
                                        checked={(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["radiobuttonImageArray"] == undefined) ? true : this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["radiobuttonImageArray"] } 
                                        onClick={(event) => { 
                                                            if(event.target.checked){
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["radiobuttonImageArray"] = event.target.checked; 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["radiobuttonImageUrl"] = false; 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["radiobuttonImageId"] = false; 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["imageReturnFormat"] = [
                                                                    { "imageArray": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["radiobuttonImageArray"] },
                                                                    { "imageUrl": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["radiobuttonImageUrl"] },
                                                                    { "imageId": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["radiobuttonImageId"] }
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                            }
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                }
                                    />
                                <label for="imagearrayreturnvalue" className="mx-auto my-auto">Image Array</label>
                                
                                <input 
                                    type="radio" 
                                    className="mx-auto my-auto"
                                    id="imageurlreturnvalue" 
                                    value="imageurlreturnvalue"
                                    checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["radiobuttonImageUrl"]}
                                    onClick={(event) => { 
                                                            if(event.target.checked) { 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["radiobuttonImageUrl"] = event.target.checked; 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["radiobuttonImageId"] = false; 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["radiobuttonImageArray"] = false; 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["imageReturnFormat"] = [
                                                                    { "imageArray": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["radiobuttonImageArray"] },
                                                                    { "imageUrl": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["radiobuttonImageUrl"] },
                                                                    { "imageId": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["radiobuttonImageId"] }
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                            }
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            } 
                                />
                                <label for="imageurlreturnvalue" className="mx-auto my-auto">Image url</label>
                            
                                <input 
                                    type="radio" 
                                    className="mx-auto my-auto"
                                    id="imageidarrayreturnvalue" 
                                    value="imageidarrayreturnvalue"
                                    checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["radiobuttonImageId"]} 
                                    onClick={(event) => { 
                                                        if(event.target.checked){
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["radiobuttonImageId"] = event.target.checked; 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["radiobuttonImageArray"] = false; 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["radiobuttonImageUrl"] = false; 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["imageReturnFormat"] = [
                                                                { "imageArray": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["radiobuttonImageArray"] },
                                                                { "imageUrl": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["radiobuttonImageUrl"] },
                                                                { "imageId": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["radiobuttonImageId"] }
                                                            ]
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                        }
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }

                                            } 
                                />
                                <label for="imageidarrayreturnvalue" className="mx-auto my-auto">Image id</label>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Preview Size</label>
                                <div className="col-md-8 nopadding">
                                    <Select 
                                        className="text-align-left select"
                                        options={this.optionsImagePreviewSize} 
                                        value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["imagePreviewSize"] }
                                        onChange={(value) => { 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["imagePreviewSize"] = value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); }}>
                                    </Select>
                                </div>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Library</label><br></br>
                                <input 
                                    type="radio" 
                                    className="mt-1 ml-2"
                                    id="libraryall" 
                                    value="libraryall" 
                                    checked={
                                        (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["libraryAll"] == undefined)
                                        ? ((this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["imageLibrary"] != undefined)
                                        ? this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["libraryAll"] = 
                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["imageLibrary"][0]['all']
                                        : true)
                                        : this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["libraryAll"]
                                    } 
                                    onClick={(event)=>{ 
                                                        if(event.target.checked) { 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["libraryAll"] = event.target.checked; 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["libararyUploadtoPost"] = false;
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["imageLibrary"] = [
                                                                    { "all": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["libraryAll"] },
                                                                    { "uploadedToPost": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["libararyUploadtoPost"] }
                                                                ]
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                        } 
                                                        console.log("Display Components", this.context.displayComponents);  
                                                    }
                                            }
                                />
                                <label for="libraryall">All</label>

                                <input 
                                    type="radio" 
                                    className="mt-1 ml-2"
                                    id="libraryall" 
                                    value="libraryall"
                                    checked={
                                        (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["libararyUploadtoPost"] == undefined)
                                        ? ((this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["imageLibrary"] != undefined)
                                        ? this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["libararyUploadtoPost"] = 
                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["imageLibrary"][1]['uploadedToPost']
                                        : true)
                                        : this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["libararyUploadtoPost"]
                                    } 
                                    onClick={(event)=>{ 
                                                        if(event.target.checked) { 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["libararyUploadtoPost"] = event.target.checked; 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["libraryAll"] = false;
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["imageLibrary"] = [
                                                                { "all": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["libraryAll"] },
                                                                { "uploadedToPost": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["libararyUploadtoPost"] }
                                                            ]
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                        }
                                                        console.log("Display Components", this.context.displayComponents);  
                                                    }
                                            }
                                />
                                <label for="libraryall">Uploaded to post</label>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="imagefiletype">Allowed file types</label>
                                <div className="col-md-8 nopadding">
                                    <Select 
                                        className="text-align-left select"
                                        options={this.optionsImageAllowedFileTypes} 
                                        value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["imageFileType"] }
                                        isMulti={true}
                                        onChange={(value) => { 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterImageIndex]["imageFileType"] = value; 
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