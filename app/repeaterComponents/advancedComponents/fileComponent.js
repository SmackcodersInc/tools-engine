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
            deletedCustomSubFieldStatus: false,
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

    async deleteCustomSubFields(deletedFieldIndex, fieldName){
        this.context.groupFields.map(
            (fields, index) => {
                if(fields.field_index === deletedFieldIndex) {
                    this.state.deletedCustomSubFieldStatus = true;
                    this.setState({deletedCustomSubFieldStatus: this.state.deletedCustomSubFieldStatus});
                }
            }
        )
        if(this.state.deletedCustomSubFieldStatus) {
            var formData = new FormData();
            formData.set('action', 'smack_delete_sub_field');
            formData.set('group_name', this.context.addNewFieldGroupName);
            formData.set('field_name', fieldName);
            formData.set('type', 'group');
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
        if(this.context.displayRepeaterComponents[this.props.fileIndex]["radiobuttonFileArray"] == undefined){
            this.context.displayRepeaterComponents[this.props.fileIndex]["radiobuttonFileArray"] = true; 
            this.context.displayRepeaterComponents[this.props.fileIndex]["radiobuttonFileUrl"] = false; 
            this.context.displayRepeaterComponents[this.props.fileIndex]["radiobuttonFileId"] = false; 
            this.context.displayRepeaterComponents[this.props.fileIndex]["fileReturnFormat"] = [
                { "fileArray": this.context.displayRepeaterComponents[this.props.fileIndex]["radiobuttonFileArray"] },
                { "fileUrl": this.context.displayRepeaterComponents[this.props.fileIndex]["radiobuttonFileUrl"] },
                { "fileId": this.context.displayRepeaterComponents[this.props.fileIndex]["radiobuttonFileId"] }
            ]
            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
        }
    }

    render() {
        return(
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
                    <label className="nopadding" for="file"><i className="fa fa-file float-left ml-3 mr-3" aria-hidden="true"></i> <b>File: {(this.context.displayRepeaterComponents[this.props.fileIndex]["fileLabel"] !== undefined) ? this.context.displayRepeaterComponents[this.props.fileIndex]["fileLabel"] : ""}</b></label><br></br>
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
                                            this.deleteCustomSubFields(this.context.displayRepeaterComponents[this.props.fileIndex].field_index, this.context.displayRepeaterComponents[this.props.fileIndex].fileName);
                                            this.context.displayRepeaterComponents.splice(this.props.fileIndex, 1); 
                                            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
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
                    <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                                            this.context.displayRepeaterComponents.splice(this.props.fileIndex, 0, {"field_name": "file"}); 
                                            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                        }
                                }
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
                            <label className="col-md-4 text-left ml-3 my-auto" for="filelabel"><b>Field Label</b></label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="filelabel" 
                                name="filelabel"
                                placeholder="Field Label"
                                value={this.context.displayRepeaterComponents[this.props.fileIndex]["fileLabel"]} 
                                onChange={(event) => {
                                                        this.context.displayRepeaterComponents[this.props.fileIndex]["fileLabel"] = event.target.value; 
                                                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                        console.log("Display Components", this.context.displayRepeaterComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto"for="filename"><b>Field Name</b></label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="filename" 
                                placeholder="Field Name"
                                name="filename" 
                                value={this.context.displayRepeaterComponents[this.props.fileIndex]["fileName"]}
                                onClick = {(event) => {
                                    console.log("Text Name", this.context.displayRepeaterComponents[this.props.fileIndex]["fileName"]);
                                    if(this.context.displayRepeaterComponents[this.props.fileIndex]["fileName"] === "" || this.context.displayRepeaterComponents[this.props.fileIndex]["fileName"] === undefined) {
                                        this.context.displayRepeaterComponents[this.props.fileIndex]["fileName"] = this.context.displayRepeaterComponents[this.props.fileIndex]["fileLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                    }
                                }}
                                onChange={(event) => {
                                                        this.context.displayRepeaterComponents[this.props.fileIndex]["fileName"] = event.target.value; 
                                                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                        console.log("Display Components", this.context.displayRepeaterComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="filerequired"><b>Mandatory</b></label>
                            <input 
                                className="mt-1 ml-2"
                                type="checkbox" 
                                id="filerequired" 
                                name="filerequired" 
                                value={this.context.displayRepeaterComponents[this.props.fileIndex]["fileRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayRepeaterComponents[this.props.fileIndex]["fileRequired"] = event.target.checked; 
                                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                    console.log("Display Components", this.context.displayRepeaterComponents);
                                                }
                                        } 
                            /><br></br>
                        </div>
                        <span>------------------Advanced </span>
                            {(!this.state.showAdvancedView) ?
                                <i className="fa fa-caret-down fa-lg px-2 py-2 mx-1 my-1" onClick={(event)=>{ this.setState({showAdvancedView: true}); }}></i>
                            : (this.state.showAdvancedView) ?
                                <i className="fa fa-caret-up fa-lg px-2 py-2 mx-1 my-1" onClick={(event)=>{ this.setState({showAdvancedView: false}); }}></i>
                            : ""}
                        <span>--------------------</span>
                    </div>
                </div>
                : "" }
                {(this.state.showAdvancedView) ? 
                <div className="container bg-light">
                    <div className="row justify-content-md-center">
                        <div className="col-md-12">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="fileinstructions" className="col-md-4 text-left ml-3 my-auto"><b>Instructions</b></label>
                                <textarea 
                                    className="form-control col-md-8" 
                                    id="fileinstructions" 
                                    name="fileinstructions" rows="4" cols="25"
                                    value={this.context.displayRepeaterComponents[this.props.fileIndex]["fileInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayRepeaterComponents[this.props.fileIndex]["fileInstructions"] = event.target.value;
                                                        this.context.setDisplsetDisplayRepeaterComponentsayComponents(this.context.displayRepeaterComponents); 
                                                        console.log("Display setDisplayRepeaterComponents", this.context.displayRepeaterComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div> 
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Return Format</b></label><br></br>
                                    <input 
                                        type="radio" 
                                        className="mx-auto my-auto"
                                        id="filearrayreturnvalue" 
                                        value="fileidarrayreturnvalue"
                                        //checked={this.context.displayRepeaterComponents[this.props.fileIndex]["radiobuttonFileArray"]} 
                                        checked={(this.context.displayRepeaterComponents[this.props.fileIndex]["radiobuttonFileArray"] == undefined) ? true : this.context.displayRepeaterComponents[this.props.fileIndex]["radiobuttonFileArray"] } 
                                        onClick={(event) => { 
                                                            if(event.target.checked){
                                                                this.context.displayRepeaterComponents[this.props.fileIndex]["radiobuttonFileArray"] = event.target.checked; 
                                                                this.context.displayRepeaterComponents[this.props.fileIndex]["radiobuttonFileUrl"] = false; 
                                                                this.context.displayRepeaterComponents[this.props.fileIndex]["radiobuttonFileId"] = false; 
                                                                this.context.displayRepeaterComponents[this.props.fileIndex]["fileReturnFormat"] = [
                                                                    { "fileArray": this.context.displayRepeaterComponents[this.props.fileIndex]["radiobuttonFileArray"] },
                                                                    { "fileUrl": this.context.displayRepeaterComponents[this.props.fileIndex]["radiobuttonFileUrl"] },
                                                                    { "fileId": this.context.displayRepeaterComponents[this.props.fileIndex]["radiobuttonFileId"] }
                                                                ]
                                                                this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                            }
                                                            console.log("Display Components", this.context.displayRepeaterComponents); 
                                                        }
                                                }
                                    />
                                <label className="mx-auto my-auto" for="filearrayreturnvalue">File Array</label>
                                
                                <input 
                                    type="radio" 
                                    className="mx-auto my-auto"
                                    id="fileurlreturnvalue" 
                                    value="fileidarrayreturnvalue" 
                                    checked={this.context.displayRepeaterComponents[this.props.fileIndex]["radiobuttonFileUrl"]}
                                    onClick={(event) => { 
                                                        if(event.target.checked) { 
                                                            this.context.displayRepeaterComponents[this.props.fileIndex]["radiobuttonFileUrl"] = event.target.checked; 
                                                            this.context.displayRepeaterComponents[this.props.fileIndex]["radiobuttonFileId"] = false; 
                                                            this.context.displayRepeaterComponents[this.props.fileIndex]["radiobuttonFileArray"] = false; 
                                                            this.context.displayRepeaterComponents[this.props.fileIndex]["fileReturnFormat"] = [
                                                                { "fileArray": this.context.displayRepeaterComponents[this.props.fileIndex]["radiobuttonFileArray"] },
                                                                { "fileUrl": this.context.displayRepeaterComponents[this.props.fileIndex]["radiobuttonFileUrl"] },
                                                                { "fileId": this.context.displayRepeaterComponents[this.props.fileIndex]["radiobuttonFileId"] }
                                                            ]
                                                            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                        }
                                                        console.log("Display Components", this.context.displayRepeaterComponents); 
                                                    }
                                            } 
                                />
                                <label className="mx-auto my-auto" for="fileurlreturnvalue">File url</label>
                            
                                <input 
                                    type="radio" 
                                    className="mx-auto my-auto"
                                    id="fileidarrayreturnvalue" 
                                    value="fileidarrayreturnvalue"
                                    checked={this.context.displayRepeaterComponents[this.props.fileIndex]["radiobuttonFileId"]} 
                                    onClick={(event) => { 
                                                        if(event.target.checked){
                                                        this.context.displayRepeaterComponents[this.props.fileIndex]["radiobuttonFileId"] = event.target.checked; 
                                                        this.context.displayRepeaterComponents[this.props.fileIndex]["radiobuttonFileArray"] = false; 
                                                        this.context.displayRepeaterComponents[this.props.fileIndex]["radiobuttonFileUrl"] = false;
                                                        this.context.displayRepeaterComponents[this.props.fileIndex]["fileReturnFormat"] = [
                                                            { "fileArray": this.context.displayRepeaterComponents[this.props.fileIndex]["radiobuttonFileArray"] },
                                                            { "fileUrl": this.context.displayRepeaterComponents[this.props.fileIndex]["radiobuttonFileUrl"] },
                                                            { "fileId": this.context.displayRepeaterComponents[this.props.fileIndex]["radiobuttonFileId"] }
                                                        ]
                                                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                                                        }
                                                        console.log("Display Components", this.context.displayRepeaterComponents); 
                                                    }
                                            } 
                                />
                                <label className="mx-auto my-auto" for="fileidarrayreturnvalue">File id</label>
                            </div>
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Library</b></label><br></br>
                                <input 
                                    type="radio" 
                                    className="mt-1 ml-2"
                                    id="libraryall" 
                                    value="libraryall"
                                    checked={this.context.displayRepeaterComponents[this.props.fileIndex]["libraryAll"]} 
                                    onClick={(event)=>{ 
                                                        if(event.target.checked) { 
                                                            this.context.displayRepeaterComponents[this.props.fileIndex]["libraryAll"] = event.target.value; 
                                                            this.context.displayRepeaterComponents[this.props.fileIndex]["libararyUploadtoPost"] = false; 
                                                            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                                                        }
                                                        console.log("Display Components", this.context.displayRepeaterComponents); 
                                                    }
                                            }
                                />
                                <label for="libraryall">All</label>

                                <input 
                                    type="radio" 
                                    className="mt-1 ml-2"
                                    id="libraryall" 
                                    value="libraryall" 
                                    checked={this.context.displayRepeaterComponents[this.props.fileIndex]["libararyUploadtoPost"]} 
                                    onClick={(event)=>{ 
                                                    if(event.target.checked) { 
                                                        this.context.displayRepeaterComponents[this.props.fileIndex]["libararyUploadtoPost"] = event.target.value; 
                                                        this.context.displayRepeaterComponents[this.props.fileIndex]["libraryAll"] = false; 
                                                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                                                    }
                                                    console.log("Display Components", this.context.displayRepeaterComponents); 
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
                                        value={this.context.displayRepeaterComponents[this.props.fileIndex]["fileMinimumSize"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayRepeaterComponents[this.props.fileIndex]["fileMinimumSize"] =event.target.value; 
                                                            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                            console.log("Display Components", this.context.displayRepeaterComponents);
                                                        }
                                                }
                                    >
                                    </input>
                                    <label className="ml-1">MB</label><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Maximum</b></label><br></br>
                                    <label>File size</label>
                                    <input 
                                        type="number" 
                                        className="form-control ml-2"
                                        id="filemaximumsize" 
                                        name="filemaximumsize" 
                                        value={this.context.displayRepeaterComponents[this.props.fileIndex]["fileMaximumSize"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayRepeaterComponents[this.props.fileIndex]["fileMaximumSize"] =event.target.value; 
                                                            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                            console.log("Display Components", this.context.displayRepeaterComponents);
                                                        }
                                                }
                                    >
                                    </input>
                                    <label className="ml-1">MB</label><br></br>
                            </div> */}
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="filefiletype"><b>Allowed file types</b></label>
                                {/* <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="filefiletype" 
                                    name="filefiletype" 
                                    value={this.context.displayRepeaterComponents[this.props.fileIndex]["fileFileType"]}
                                    onChange={(event) => {
                                                        this.context.displayRepeaterComponents[this.props.fileIndex]["fileFileType"] = event.target.value; 
                                                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                        console.log("Display Components", this.context.displayRepeaterComponents);
                                                    }
                                            }
                                /> */}

                                <div className="col-md-8 nopadding">
                                    <Select 
                                        className="text-align-left select"
                                        options={this.optionsAllowedFileTypes} 
                                        value={this.context.displayRepeaterComponents[this.props.fileIndex]["fileFileType"] }
                                        isMulti={true}
                                        onChange={(value) => { 
                                                            this.context.displayRepeaterComponents[this.props.fileIndex]["fileFileType"] = value; 
                                                            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                            console.log("Display Components", this.context.displayRepeaterComponents); 
                                                            }}>
                                    </Select>
                                </div>
                                <br></br>
                            </div>
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="fileconditional"><b>Conditional Logic</b></label><br></br>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch" for="fileconditionallogic">
                                    <input 
                                        type="checkbox" 
                                        id="fileconditionallogic" 
                                        name="fileconditionallogic" 
                                        value={this.context.displayRepeaterComponents[this.props.fileIndex]["fileConditionalLogic"]}
                                        onClick={(event)=>{
                                                            this.context.displayRepeaterComponents[this.props.fileIndex]["fileConditionalLogic"] = event.target.checked;  
                                                            console.log("Display Components", this.context.displayRepeaterComponents);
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
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Wrapper Attributes</b></label><br></br>
                                <div className="col-md-8 d-flex">
                                    <div className="ml-2">
                                        <label className="border mb-0">width</label>
                                        <input 
                                            className="form-control" 
                                            type="number" 
                                            id="filewrapperattributeswidth" 
                                            name="filewrapperattributeswidth" 
                                            value={this.context.displayRepeaterComponents[this.props.fileIndex]["fileWrapperAttributesWidth"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayRepeaterComponents[this.props.fileIndex]["fileWrapperAttributesWidth"] =event.target.value; 
                                                                this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                                console.log("Display Components", this.context.displayRepeaterComponents);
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
                                            value={this.context.displayRepeaterComponents[this.props.fileIndex]["fileWrapperAttributesClass"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayRepeaterComponents[this.props.fileIndex]["fileWrapperAttributesClass"] = event.target.value; 
                                                                this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                                console.log("Display Components", this.context.displayRepeaterComponents);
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
                                            value={this.context.displayRepeaterComponents[this.props.fileIndex]["fileWrapperAttributesId"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayRepeaterComponents[this.props.fileIndex]["fileWrapperAttributesId"] =event.target.value; 
                                                                this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                                console.log("Display Components", this.context.displayRepeaterComponents);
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
        );
    }
}