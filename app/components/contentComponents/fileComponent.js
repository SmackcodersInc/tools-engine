import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import Select from 'react-select';
import axios from 'axios';

export default class FileComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showFileComponentFields: false,
            showSmartView: false,
            showAdvancedView: false,
            toggleDisplay: "no",
            showCloseField: false,
            deletedCustomFieldStatus: false,
        }

        this.optionsAllowedFileTypes = [
            {
                options: [  
                    { label: "csv", value: "text/csv" },                                  
                    { label: "txt", value: "text/plain" },
                    { label: "pdf", value: "application/pdf" },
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
        if(this.context.displayComponents[this.props.fileIndex] !== undefined)  {
            if(this.context.displayComponents[this.props.fileIndex]["fileReturnFormat"] == undefined){
                this.context.displayComponents[this.props.fileIndex]["radiobuttonFileArray"] = true; 
                this.context.displayComponents[this.props.fileIndex]["radiobuttonFileUrl"] = false; 
                this.context.displayComponents[this.props.fileIndex]["radiobuttonFileId"] = false; 
                this.context.displayComponents[this.props.fileIndex]["fileReturnFormat"] = [
                    { "fileArray": this.context.displayComponents[this.props.fileIndex]["radiobuttonFileArray"] },
                    { "fileUrl": this.context.displayComponents[this.props.fileIndex]["radiobuttonFileUrl"] },
                    { "fileId": this.context.displayComponents[this.props.fileIndex]["radiobuttonFileId"] }
                ]
                this.context.setDisplayComponents(this.context.displayComponents);
            }
            if(this.context.displayComponents[this.props.fileIndex]["fileLibrary"] == undefined &&
            this.context.displayComponents[this.props.fileIndex]["libraryall"] == undefined) {
                this.context.displayComponents[this.props.fileIndex]["libraryAll"] = true;
                this.context.displayComponents[this.props.fileIndex]["libararyUploadtoPost"] = false;
                this.context.displayComponents[this.props.fileIndex]["fileLibrary"] = [
                    { "all": this.context.displayComponents[this.props.fileIndex]["libraryAll"] },
                    { "uploadedToPost": this.context.displayComponents[this.props.fileIndex]["libararyUploadtoPost"] }
                ]
                this.context.setDisplayComponents(this.context.displayComponents); 
            } 
        }
        else if(this.context.displayComponents[this.props.groupFieldIndex] !== undefined && this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"] !== undefined && this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].length > 0) {
            if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["fileReturnFormat"] == undefined){
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["radiobuttonFileArray"] = true; 
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["radiobuttonFileUrl"] = false; 
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["radiobuttonFileId"] = false; 
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["fileReturnFormat"] = [
                    { "fileArray": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["radiobuttonFileArray"] },
                    { "fileUrl": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["radiobuttonFileUrl"] },
                    { "fileId": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["radiobuttonFileId"] }
                ]
                this.context.setDisplayComponents(this.context.displayComponents);
            }
            if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["fileLibrary"] == undefined &&
            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["libraryall"] == undefined) {
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["libraryAll"] = true;
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["libararyUploadtoPost"] = false;
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["fileLibrary"] = [
                    { "all": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["libraryAll"] },
                    { "uploadedToPost": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["libararyUploadtoPost"] }
                ]
                this.context.setDisplayComponents(this.context.displayComponents); 
            }
        }
        else if(this.context.displayComponents[this.props.repeaterFieldIndex] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].length > 0) {
            if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["radiobuttonFileArray"] == undefined){
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["radiobuttonFileArray"] = true; 
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["radiobuttonFileUrl"] = false; 
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["radiobuttonFileId"] = false; 
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["fileReturnFormat"] = [
                    { "fileArray": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["radiobuttonFileArray"] },
                    { "fileUrl": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["radiobuttonFileUrl"] },
                    { "fileId": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["radiobuttonFileId"] }
                ]
                this.context.setDisplayComponents(this.context.displayComponents);
            }
            if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["fileLibrary"] == undefined &&
            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["libraryall"] == undefined) {
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["libraryAll"] = true;
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["libararyUploadtoPost"] = false;
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["fileLibrary"] = [
                    { "all": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["libraryAll"] },
                    { "uploadedToPost": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["libararyUploadtoPost"] }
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
            (this.context.displayComponents[this.props.fileIndex] !== undefined)  ?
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
                    <b><label className="nopadding" for="file"><i className="fa fa-file float-left ml-3 mr-3" aria-hidden="true"></i> File: {(this.context.displayComponents[this.props.fileIndex]["fileLabel"] !== undefined) ? this.context.displayComponents[this.props.fileIndex]["fileLabel"] : ""}</label></b><br></br>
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
                                            this.deleteCustomFields(this.context.displayComponents[this.props.fileIndex].field_index, this.context.displayComponents[this.props.fileIndex].fileName);
                                            this.context.displayComponents.splice(this.props.fileIndex, 1); 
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
                                                (this.state.showFileComponentFields) ? 
                                                    this.setState({showFileComponentFields: false}) : 
                                                    this.setState({showFileComponentFields: true})
                                            }
                                } 
                    ></i> */}
                    {(this.context.displayComponents[this.props.fileIndex].flagclone === false)  ?
                    <i className="fa fa-clone float-right px-2"
                        style={{cursor: "pointer"}} 
                        onClick={(event) => {
                                                var setlabelname = false;
                                                var alterlabel;
                                                var labeltext = this.context.displayComponents[this.props.fileIndex].fileLabel;
                                                if(this.context.displayComponents[this.props.fileIndex].filetLabel !== undefined){
                                                    if(this.context.displayComponents[this.props.fileIndex].fileLabel.indexOf('copy') != -1){
                                                        setlabelname = true;
                                                        alterlabel = labeltext.replace(labeltext.slice(labeltext.indexOf('copy'),labeltext.length),'');
                                                    }
                                                    else{
                                                        setlabelname = false;
                                                    }
                                                }
                                                this.context.displayComponents.splice(this.props.fileIndex + 1, 0, {"field_name": "file",
                                                "field_index" : `file${this.props.fileIndex+1}-${this.makeid(5)}`,
                                                "cloneIndex" : this.context.displayComponents[this.props.fileIndex].cloneIndex + 1 ,
                                                "flagclone" : true,
                                                "fileLabel" : setlabelname ? 
                                                    alterlabel + 'copy' + this.context.displayComponents[this.props.fileIndex].cloneIndex
                                                : this.context.displayComponents[this.props.fileIndex].fileLabel+'copy'+ this.context.displayComponents[this.props.fileIndex].cloneIndex,
                                                "fileName" : this.context.displayComponents[this.props.fileIndex].fileName,
                                                "fileInstructions": this.context.displayComponents[this.props.fileIndex].fileInstructions,
                                                "fileRequired" : this.context.displayComponents[this.props.fileIndex].fileRequired,
                                                "fileReturnFormat" : this.context.displayComponents[this.props.fileIndex].fileReturnFormat,
                                                "radiobuttonFileArray" : this.context.displayComponents[this.props.fileIndex].fileReturnFormat[0]['fileArray'],
                                                "radiobuttonFileId" : this.context.displayComponents[this.props.fileIndex].fileReturnFormat[2]['fileId'],
                                                "radiobuttonFileUrl" : this.context.displayComponents[this.props.fileIndex].fileReturnFormat[1]['fileUrl'],
                                                "fileLibrary" : this.context.displayComponents[this.props.fileIndex].fileLibrary,
                                                "fileMinimumSize" : this.context.displayComponents[this.props.fileIndex].fileMinimumSize,
                                                "fileMaximumSize": this.context.displayComponents[this.props.fileIndex].fileMaximumSize,
                                                "fileFileType": this.context.displayComponents[this.props.fileIndex].fileFileType,
                                                "radiobuttonFileArray" : this.context.displayComponents[this.props.fileIndex].radiobuttonFileArray,
                                                "radiobuttonFileUrl": this.context.displayComponents[this.props.fileIndex].radiobuttonFileUrl,
                                                "radiobuttonFileId": this.context.displayComponents[this.props.fileIndex].radiobuttonFileId
                                            }); 
                                            this.context.displayComponents[this.props.fileIndex].cloneIndex++ ;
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
                    id="file" 
                    name="file" 
                    style={{display: (this.state.showFileComponentFields) ? "none" : "block"}} 
                />
                
                {(this.state.showFileComponentFields) ? */}
                {(this.state.showSmartView) ?
                <div className="container bg-light justify-content-md-center mt-2 pt-3">
                    <div className="text-center">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="filelabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="filelabel" 
                                name="filelabel"
                                placeholder="Field Label"
                                value={this.context.displayComponents[this.props.fileIndex]["fileLabel"]} 
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.fileIndex]["fileLabel"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto"for="filename">Field Name</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="filename" 
                                placeholder="Field Name"
                                name="filename" 
                                value={this.context.displayComponents[this.props.fileIndex]["fileName"]}
                                onClick = {(event) => {
                                    if(this.context.displayComponents[this.props.fileIndex]["fileName"] === "" || this.context.displayComponents[this.props.fileIndex]["fileName"] === undefined) {
                                        this.context.displayComponents[this.props.fileIndex]["fileName"] = this.context.displayComponents[this.props.fileIndex]["fileLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.fileIndex]["fileName"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="filerequired">Mandatory</label>
                            <input 
                                className="mt-1 ml-2"
                                type="checkbox" 
                                id="filerequired" 
                                name="filerequired" 
                                checked={this.context.displayComponents[this.props.fileIndex]["fileRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.fileIndex]["fileRequired"] = event.target.checked; 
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
                        <div className="col-md-12">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="fileinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                <textarea 
                                    className="form-control col-md-8" 
                                    id="fileinstructions" 
                                    name="fileinstructions" rows="4" cols="25"
                                    value={this.context.displayComponents[this.props.fileIndex]["fileInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.fileIndex]["fileInstructions"] = event.target.value;
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div> 
                            <div className="form-group col-md-12 d-flex pl-0 ramm">
                                <label className="col-md-4 text-left ml-3 my-auto">Return Format</label><br></br>
                                    <input 
                                        type="radio" 
                                        className="mx-auto my-auto"
                                        id="filearrayreturnvalue" 
                                        value="fileidarrayreturnvalue"
                                        //checked={this.context.displayComponents[this.props.fileIndex]["radiobuttonFileArray"]} 
                                        checked={(this.context.displayComponents[this.props.fileIndex]["radiobuttonFileArray"] == undefined) ? true : this.context.displayComponents[this.props.fileIndex]["radiobuttonFileArray"] } 
                                        onClick={(event) => { 
                                                            if(event.target.checked){
                                                                this.context.displayComponents[this.props.fileIndex]["radiobuttonFileArray"] = event.target.checked; 
                                                                this.context.displayComponents[this.props.fileIndex]["radiobuttonFileUrl"] = false; 
                                                                this.context.displayComponents[this.props.fileIndex]["radiobuttonFileId"] = false; 
                                                                this.context.displayComponents[this.props.fileIndex]["fileReturnFormat"] = [
                                                                    { "fileArray": this.context.displayComponents[this.props.fileIndex]["radiobuttonFileArray"] },
                                                                    { "fileUrl": this.context.displayComponents[this.props.fileIndex]["radiobuttonFileUrl"] },
                                                                    { "fileId": this.context.displayComponents[this.props.fileIndex]["radiobuttonFileId"] }
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                            }
                                                        }
                                                }
                                    />
                                <label className="mx-auto my-auto" for="filearrayreturnvalue">File Array</label>
                                
                                <input 
                                    type="radio" 
                                    className="mx-auto my-auto"
                                    id="fileurlreturnvalue" 
                                    value="fileidarrayreturnvalue" 
                                    checked={this.context.displayComponents[this.props.fileIndex]["radiobuttonFileUrl"]}
                                    onClick={(event) => { 
                                                        if(event.target.checked) { 
                                                            this.context.displayComponents[this.props.fileIndex]["radiobuttonFileUrl"] = event.target.checked; 
                                                            this.context.displayComponents[this.props.fileIndex]["radiobuttonFileId"] = false; 
                                                            this.context.displayComponents[this.props.fileIndex]["radiobuttonFileArray"] = false; 
                                                            this.context.displayComponents[this.props.fileIndex]["fileReturnFormat"] = [
                                                                { "fileArray": this.context.displayComponents[this.props.fileIndex]["radiobuttonFileArray"] },
                                                                { "fileUrl": this.context.displayComponents[this.props.fileIndex]["radiobuttonFileUrl"] },
                                                                { "fileId": this.context.displayComponents[this.props.fileIndex]["radiobuttonFileId"] }
                                                            ]
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                        }
                                                    }
                                            } 
                                />
                                <label className="mx-auto my-auto" for="fileurlreturnvalue">File url</label>
                            
                                <input 
                                    type="radio" 
                                    className="mx-auto my-auto"
                                    id="fileidarrayreturnvalue" 
                                    value="fileidarrayreturnvalue"
                                    checked={this.context.displayComponents[this.props.fileIndex]["radiobuttonFileId"]} 
                                    onClick={(event) => { 
                                                        if(event.target.checked){
                                                        this.context.displayComponents[this.props.fileIndex]["radiobuttonFileId"] = event.target.checked; 
                                                        this.context.displayComponents[this.props.fileIndex]["radiobuttonFileArray"] = false; 
                                                        this.context.displayComponents[this.props.fileIndex]["radiobuttonFileUrl"] = false;
                                                        this.context.displayComponents[this.props.fileIndex]["fileReturnFormat"] = [
                                                            { "fileArray": this.context.displayComponents[this.props.fileIndex]["radiobuttonFileArray"] },
                                                            { "fileUrl": this.context.displayComponents[this.props.fileIndex]["radiobuttonFileUrl"] },
                                                            { "fileId": this.context.displayComponents[this.props.fileIndex]["radiobuttonFileId"] }
                                                        ]
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                        }
                                                    }
                                            } 
                                />
                                <label className="mx-auto my-auto" for="fileidarrayreturnvalue">File id</label>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Library</label><br></br>
                                <input 
                                    type="radio" 
                                    className="mt-1 ml-2"
                                    id="libraryall" 
                                    value="libraryall"
                                    checked={
                                        (this.context.displayComponents[this.props.fileIndex]["libraryAll"] == undefined)
                                        ? ((this.context.displayComponents[this.props.fileIndex]["fileLibrary"] != undefined)
                                        ? this.context.displayComponents[this.props.fileIndex]["libraryAll"] = 
                                        this.context.displayComponents[this.props.fileIndex]["fileLibrary"][0]['all']
                                        : true)
                                        : this.context.displayComponents[this.props.fileIndex]["libraryAll"]
                                       } 
                                    onClick={(event)=>{ 
                                                        if(event.target.checked) { 
                                                            this.context.displayComponents[this.props.fileIndex]["libraryAll"] = event.target.checked; 
                                                            this.context.displayComponents[this.props.fileIndex]["libraryUploadtoPost"] = false; 
                                                            this.context.displayComponents[this.props.fileIndex]["fileLibrary"] = [
                                                                { "all": this.context.displayComponents[this.props.fileIndex]["libraryAll"] },
                                                                { "uploadedToPost": this.context.displayComponents[this.props.fileIndex]["libraryUploadtoPost"] }
                                                            ]
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                        }
                                                    }
                                            }
                                />&nbsp;&nbsp;
                                <label for="libraryall">&nbsp;&nbsp;&nbsp;All</label>

                                <input 
                                    type="radio" 
                                    className="mt-1 ml-2"
                                    id="libraryall" 
                                    value="libraryall" 
                                    checked={
                                        (this.context.displayComponents[this.props.fileIndex]["libraryUploadtoPost"] == undefined)
                                        ? ((this.context.displayComponents[this.props.fileIndex]["fileLibrary"] != undefined)
                                        ? this.context.displayComponents[this.props.fileIndex]["libraryUploadtoPost"] = 
                                        this.context.displayComponents[this.props.fileIndex]["fileLibrary"][1]['uploadedToPost']
                                        : true)
                                        : this.context.displayComponents[this.props.fileIndex]["libraryUploadtoPost"]
                                    } 
                                    onClick={(event)=>{ 
                                                    if(event.target.checked) { 
                                                        this.context.displayComponents[this.props.fileIndex]["libraryUploadtoPost"] = event.target.checked; 
                                                        this.context.displayComponents[this.props.fileIndex]["libraryAll"] = false; 
                                                        this.context.displayComponents[this.props.fileIndex]["fileLibrary"] = [
                                                            { "all": this.context.displayComponents[this.props.fileIndex]["libraryAll"] },
                                                            { "uploadedToPost": this.context.displayComponents[this.props.fileIndex]["libraryUploadtoPost"] }
                                                        ]
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                    }
                                                }
                                            }
                                />
                                <label for="libraryall">  &nbsp;&nbsp;&nbsp;Uploaded to post</label>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">  
                                <label className="col-md-4 text-left ml-3 my-auto">Minimum</label><br></br>
                                    <label>File size</label> 
                                    <input 
                                        type="number" 
                                        id="fileminimumsize" 
                                        className="form-control ml-2"
                                        name="fileminimumsize" 
                                        value={this.context.displayComponents[this.props.fileIndex]["fileMinimumSize"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.fileIndex]["fileMinimumSize"] =event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                        }
                                                }
                                    >
                                    </input>
                                    <label className="ml-1">KB</label><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Maximum</label><br></br>
                                    <label>File size</label>
                                    <input 
                                        type="number" 
                                        className="form-control ml-2"
                                        id="filemaximumsize" 
                                        name="filemaximumsize" 
                                        value={this.context.displayComponents[this.props.fileIndex]["fileMaximumSize"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.fileIndex]["fileMaximumSize"] =event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                        }
                                                }
                                    >
                                    </input>
                                    <label className="ml-1">KB</label><br></br>
                            </div> 
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="filefiletype">Allowed file types</label>
                                {/* <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="filefiletype" 
                                    name="filefiletype" 
                                    value={this.context.displayComponents[this.props.fileIndex]["fileFileType"]}
                                    onChange={(event) => {
                                                        this.context.displayComponents[this.props.fileIndex]["fileFileType"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents);
                                                    }
                                            }
                                /> */}

                                <div className="col-md-8 nopadding">
                                    <Select 
                                        className="text-align-left select"
                                        options={this.optionsAllowedFileTypes} 
                                        value={this.context.displayComponents[this.props.fileIndex]["fileFileType"] }
                                        isMulti={true}
                                        onChange={(value) => { 
                                                            this.context.displayComponents[this.props.fileIndex]["fileFileType"] = value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                            }}>
                                    </Select>
                                </div>
                                <br></br>
                            </div>
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="fileconditional">Conditional Logic</label><br></br>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch" for="fileconditionallogic">
                                    <input 
                                        type="checkbox" 
                                        id="fileconditionallogic" 
                                        name="fileconditionallogic" 
                                        value={this.context.displayComponents[this.props.fileIndex]["fileConditionalLogic"]}
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.fileIndex]["fileConditionalLogic"] = event.target.checked;  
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
                                            id="filewrapperattributeswidth" 
                                            name="filewrapperattributeswidth" 
                                            value={this.context.displayComponents[this.props.fileIndex]["fileWrapperAttributesWidth"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.fileIndex]["fileWrapperAttributesWidth"] =event.target.value; 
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
                                            id="filewrapperattributesclass" 
                                            name="filewrapperattributesclass" 
                                            value={this.context.displayComponents[this.props.fileIndex]["fileWrapperAttributesClass"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.fileIndex]["fileWrapperAttributesClass"] = event.target.value; 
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
                                            id="filewrapperattributesid" 
                                            name="filewrapperattributesid" 
                                            value={this.context.displayComponents[this.props.fileIndex]["fileWrapperAttributesId"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.fileIndex]["fileWrapperAttributesId"] =event.target.value; 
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
                                                    (this.state.showFileComponentFields) ? 
                                                        this.setState({showFileComponentFields: false}) : 
                                                        this.setState({showFileComponentFields: true}); 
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
                    <label className="nopadding" for="file"><i className="fa fa-file float-left ml-3 mr-3" aria-hidden="true"></i> File: {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["fileLabel"] !== undefined) ? this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["fileLabel"] : ""}</label><br></br>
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
                                            this.deleteSubGroupCustomFields(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex].field_index, this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex].fileName, this.props.groupFieldIndex);
                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupFileIndex, 1); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                }
                    ></i>
                    {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex].flagclone === false)  ?
                    <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                                                var setlabelname = false;
                                                var alterlabel;
                                                if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex].filetLabel !== undefined){
                                                    // if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex].fileLabel.indexOf('copy') != -1){
                                                    //     setlabelname = true;
                                                    //     alterlabel = labeltext.replace(labeltext.slice(labeltext.indexOf('copy'),labeltext.length),'');
                                                    // }
                                                    // else{
                                                    //     setlabelname = false;
                                                    // }
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex].filetLabel != ""){
                                                        setlabelname = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex].filetLabel+'copy'+ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex].cloneIndex;
                                                    }
                                                    else{
                                                        setlabelname = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex].filetLabel;
                                                    }
                                                }
                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupFileIndex + 1, 0, {"field_name": "file",
                                            "field_index" : `file${this.props.fileIndex+1}-${this.makeid(5)}`,
                                                "cloneIndex" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex].cloneIndex + 1 ,
                                                "flagclone" : true,
                                                "fileLabel" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex].filetLabel === undefined ?
                                                alterlabel : setlabelname,
                                                "fileName" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex].fileName,
                                                "fileInstructions": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex].fileInstructions,
                                                "fileReturnFormat" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex].fileReturnFormat,
                                                "radiobuttonFileArray" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex].fileReturnFormat[0]['fileArray'],
                                                "radiobuttonFileId" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex].fileReturnFormat[2]['fileId'],
                                                "radiobuttonFileUrl" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex].fileReturnFormat[1]['fileUrl'],
                                                "fileLibrary" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex].fileLibrary,
                                                "fileMinimumSize" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex].fileMinimumSize,
                                                "fileMaximumSize": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex].fileMaximumSize,
                                                "fileFileType": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex].fileFileType
                                        }); 
                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex].cloneIndex++ ;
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
                            <label className="col-md-4 text-left ml-3 my-auto" for="filelabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="filelabel" 
                                name="filelabel"
                                placeholder="Field Label"
                                value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["fileLabel"]} 
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["fileLabel"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto"for="filename">Field Name</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="filename" 
                                placeholder="Field Name"
                                name="filename" 
                                value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["fileName"]}
                                onClick = {(event) => {
                                    console.log("Text Name", this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["fileName"]);
                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["fileName"] === "" || this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["fileName"] === undefined) {
                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["fileName"] = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["fileLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["fileName"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="filerequired">Mandatory</label>
                            <input 
                                className="mt-1 ml-2"
                                type="checkbox" 
                                id="filerequired" 
                                name="filerequired" 
                                checked={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["fileRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["fileRequired"] = event.target.checked; 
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
                                <label for="fileinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                <textarea 
                                    className="form-control col-md-8" 
                                    id="fileinstructions" 
                                    name="fileinstructions" rows="4" cols="25"
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["fileInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["fileInstructions"] = event.target.value;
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
                                        id="filearrayreturnvalue" 
                                        value="fileidarrayreturnvalue"
                                        //checked={this.context.displayComponents[this.props.fileIndex]["radiobuttonFileArray"]} 
                                        checked={(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["radiobuttonFileArray"] == undefined) ? true : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["radiobuttonFileArray"] } 
                                        onClick={(event) => { 
                                                            if(event.target.checked){
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["radiobuttonFileArray"] = event.target.checked; 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["radiobuttonFileUrl"] = false; 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["radiobuttonFileId"] = false; 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["fileReturnFormat"] = [
                                                                    { "fileArray": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["radiobuttonFileArray"] },
                                                                    { "fileUrl": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["radiobuttonFileUrl"] },
                                                                    { "fileId": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["radiobuttonFileId"] }
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                            }
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                }
                                    />
                                <label className="mx-auto my-auto" for="filearrayreturnvalue">File Array</label>
                                
                                <input 
                                    type="radio" 
                                    className="mx-auto my-auto"
                                    id="fileurlreturnvalue" 
                                    value="fileidarrayreturnvalue" 
                                    checked={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["radiobuttonFileUrl"]}
                                    onClick={(event) => { 
                                                        if(event.target.checked) { 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["radiobuttonFileUrl"] = event.target.checked; 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["radiobuttonFileId"] = false; 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["radiobuttonFileArray"] = false; 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["fileReturnFormat"] = [
                                                                { "fileArray": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["radiobuttonFileArray"] },
                                                                { "fileUrl": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["radiobuttonFileUrl"] },
                                                                { "fileId": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["radiobuttonFileId"] }
                                                            ]
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                        }
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                />
                                <label className="mx-auto my-auto" for="fileurlreturnvalue">File url</label>
                            
                                <input 
                                    type="radio" 
                                    className="mx-auto my-auto"
                                    id="fileidarrayreturnvalue" 
                                    value="fileidarrayreturnvalue"
                                    checked={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["radiobuttonFileId"]} 
                                    onClick={(event) => { 
                                                        if(event.target.checked){
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["radiobuttonFileId"] = event.target.checked; 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["radiobuttonFileArray"] = false; 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["radiobuttonFileUrl"] = false;
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["fileReturnFormat"] = [
                                                            { "fileArray": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["radiobuttonFileArray"] },
                                                            { "fileUrl": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["radiobuttonFileUrl"] },
                                                            { "fileId": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["radiobuttonFileId"] }
                                                        ]
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                        }
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                />
                                <label className="mx-auto my-auto" for="fileidarrayreturnvalue">File id</label>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Library</b></label><br></br>
                                <input 
                                    type="radio" 
                                    className="mt-1 ml-2"
                                    id="libraryall" 
                                    value="libraryall" 
                                    checked={
                                        (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["libraryAll"] == undefined)
                                        ? ((this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["fileLibrary"] != undefined)
                                        ? this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["libraryAll"] = 
                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["fileLibrary"][0]['all']
                                        : true)
                                        : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["libraryAll"]
                                    } 
                                    onClick={(event)=>{ 
                                                        if(event.target.checked) { 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["libraryAll"] = event.target.checked; 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["libararyUploadtoPost"] = false;
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["fileLibrary"] = [
                                                                    { "all": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["libraryAll"] },
                                                                    { "uploadedToPost": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["libararyUploadtoPost"] }
                                                                ]
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                        } 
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
                                        (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["libararyUploadtoPost"] == undefined)
                                        ? ((this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["fileLibrary"] != undefined)
                                        ? this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["libararyUploadtoPost"] = 
                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["fileLibrary"][1]['uploadedToPost']
                                        : true)
                                        : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["libararyUploadtoPost"]
                                    } 
                                    onClick={(event)=>{ 
                                                        if(event.target.checked) { 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["libararyUploadtoPost"] = event.target.checked; 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["libraryAll"] = false;
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["fileLibrary"] = [
                                                                { "all": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["libraryAll"] },
                                                                { "uploadedToPost": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["libararyUploadtoPost"] }
                                                            ]
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                        }
                                                    }
                                            }
                                />
                                <label for="libraryall">Uploaded to post</label>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">  
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Minimum</b></label><br></br>
                                    <label>File size</label> 
                                    <input 
                                        type="number" 
                                        id="fileminimumsize" 
                                        className="form-control ml-2"
                                        name="fileminimumsize" 
                                        value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["fileMinimumSize"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["fileMinimumSize"] =event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                        }
                                                }
                                    >
                                    </input>
                                    <label className="ml-1">KB</label><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Maximum</b></label><br></br>
                                    <label>File size</label>
                                    <input 
                                        type="number" 
                                        className="form-control ml-2"
                                        id="filemaximumsize" 
                                        name="filemaximumsize" 
                                        value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["fileMaximumSize"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["fileMaximumSize"] =event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                        }
                                                }
                                    >
                                    </input>
                                    <label className="ml-1">KB</label><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="filefiletype">Allowed file types</label>
                                <div className="col-md-8 nopadding">
                                    <Select 
                                        className="text-align-left select"
                                        options={this.optionsAllowedFileTypes} 
                                        value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["fileFileType"] }
                                        isMulti={true}
                                        onChange={(value) => { 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupFileIndex]["fileFileType"] = value; 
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
                    <label className="nopadding" for="file"><i className="fa fa-file float-left ml-3 mr-3" aria-hidden="true"></i> File: {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["fileLabel"] !== undefined) ? this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["fileLabel"] : ""}</label><br></br>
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
                                            this.deleteSubRepeaterCustomFields(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex].field_index, this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex].fileName, this.props.repeaterFieldIndex);
                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterFileIndex, 1); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                }
                    ></i>
                    {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["flagclone"] === false)
                    ?
                    <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterFileIndex, 0, {"field_name": "file"}); 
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
                            <label className="col-md-4 text-left ml-3 my-auto" for="filelabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="filelabel" 
                                name="filelabel"
                                placeholder="Field Label"
                                value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["fileLabel"]} 
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["fileLabel"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto"for="filename">Field Name</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="filename" 
                                placeholder="Field Name"
                                name="filename" 
                                value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["fileName"]}
                                onClick = {(event) => {
                                    console.log("Text Name", this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["fileName"]);
                                    if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["fileName"] === "" || this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["fileName"] === undefined) {
                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["fileName"] = this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["fileLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["fileName"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="filerequired">Mandatory</label>
                            <input 
                                className="mt-1 ml-2"
                                type="checkbox" 
                                id="filerequired" 
                                name="filerequired" 
                                checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["fileRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["fileRequired"] = event.target.checked; 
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
                                <label for="fileinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                <textarea 
                                    className="form-control col-md-8" 
                                    id="fileinstructions" 
                                    name="fileinstructions" rows="4" cols="25"
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["fileInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["fileInstructions"] = event.target.value;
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
                                        id="filearrayreturnvalue" 
                                        value="fileidarrayreturnvalue"
                                        //checked={this.context.displayComponents[this.props.fileIndex]["radiobuttonFileArray"]} 
                                        checked={(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["radiobuttonFileArray"] == undefined) ? true : this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["radiobuttonFileArray"] } 
                                        onClick={(event) => { 
                                                            if(event.target.checked){
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["radiobuttonFileArray"] = event.target.checked; 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["radiobuttonFileUrl"] = false; 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["radiobuttonFileId"] = false; 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["fileReturnFormat"] = [
                                                                    { "fileArray": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["radiobuttonFileArray"] },
                                                                    { "fileUrl": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["radiobuttonFileUrl"] },
                                                                    { "fileId": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["radiobuttonFileId"] }
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                            }
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                }
                                    />
                                <label className="mx-auto my-auto" for="filearrayreturnvalue">File Array</label>
                                
                                <input 
                                    type="radio" 
                                    className="mx-auto my-auto"
                                    id="fileurlreturnvalue" 
                                    value="fileidarrayreturnvalue" 
                                    checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["radiobuttonFileUrl"]}
                                    onClick={(event) => { 
                                                        if(event.target.checked) { 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["radiobuttonFileUrl"] = event.target.checked; 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["radiobuttonFileId"] = false; 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["radiobuttonFileArray"] = false; 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["fileReturnFormat"] = [
                                                                { "fileArray": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["radiobuttonFileArray"] },
                                                                { "fileUrl": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["radiobuttonFileUrl"] },
                                                                { "fileId": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["radiobuttonFileId"] }
                                                            ]
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                        }
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                />
                                <label className="mx-auto my-auto" for="fileurlreturnvalue">File url</label>
                            
                                <input 
                                    type="radio" 
                                    className="mx-auto my-auto"
                                    id="fileidarrayreturnvalue" 
                                    value="fileidarrayreturnvalue"
                                    checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["radiobuttonFileId"]} 
                                    onClick={(event) => { 
                                                        if(event.target.checked){
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["radiobuttonFileId"] = event.target.checked; 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["radiobuttonFileArray"] = false; 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["radiobuttonFileUrl"] = false;
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["fileReturnFormat"] = [
                                                            { "fileArray": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["radiobuttonFileArray"] },
                                                            { "fileUrl": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["radiobuttonFileUrl"] },
                                                            { "fileId": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["radiobuttonFileId"] }
                                                        ]
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                        }
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                />
                                <label className="mx-auto my-auto" for="fileidarrayreturnvalue">File id</label>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Library</b></label><br></br>
                                <input 
                                    type="radio" 
                                    className="mt-1 ml-2"
                                    id="libraryall" 
                                    value="libraryall"
                                    checked={
                                        (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["libraryAll"] == undefined)
                                        ? ((this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["fileLibrary"] != undefined)
                                        ? this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["libraryAll"] = 
                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["fileLibrary"][0]['all']
                                        : true)
                                        : this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["libraryAll"]
                                       } 
                                    onClick={(event)=>{ 
                                                        if(event.target.checked) { 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["libraryAll"] = event.target.checked; 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["libraryUploadtoPost"] = false; 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["fileLibrary"] = [
                                                                { "all": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["libraryAll"] },
                                                                { "uploadedToPost": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["libraryUploadtoPost"] }
                                                            ]
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                        }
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
                                        (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["libraryUploadtoPost"] == undefined)
                                        ? ((this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["fileLibrary"] != undefined)
                                        ? this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["libraryUploadtoPost"] = 
                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["fileLibrary"][1]['uploadedToPost']
                                        : true)
                                        : this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["libraryUploadtoPost"]
                                    } 
                                    onClick={(event)=>{ 
                                                    if(event.target.checked) { 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["libraryUploadtoPost"] = event.target.checked; 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["libraryAll"] = false; 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["fileLibrary"] = [
                                                            { "all": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["libraryAll"] },
                                                            { "uploadedToPost": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["libraryUploadtoPost"] }
                                                        ]
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                    }
                                                }
                                            }
                                />
                                <label for="libraryall">Uploaded to post</label>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">  
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Minimum</b></label><br></br>
                                    <label>File size</label> 
                                    <input 
                                        type="number" 
                                        id="fileminimumsize" 
                                        className="form-control ml-2"
                                        name="fileminimumsize" 
                                        value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["fileMinimumSize"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["fileMinimumSize"] =event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                        }
                                                }
                                    >
                                    </input>
                                    <label className="ml-1">KB</label><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Maximum</b></label><br></br>
                                    <label>File size</label>
                                    <input 
                                        type="number" 
                                        className="form-control ml-2"
                                        id="filemaximumsize" 
                                        name="filemaximumsize" 
                                        value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["fileMaximumSize"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["fileMaximumSize"] =event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                        }
                                                }
                                    >
                                    </input>
                                    <label className="ml-1">KB</label><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="filefiletype">Allowed file types</label>
                                <div className="col-md-8 nopadding">
                                    <Select 
                                        className="text-align-left select"
                                        options={this.optionsAllowedFileTypes} 
                                        value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["fileFileType"] }
                                        isMulti={true}
                                        onChange={(value) => { 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterFileIndex]["fileFileType"] = value; 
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