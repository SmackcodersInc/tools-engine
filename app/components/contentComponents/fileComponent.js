import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class FileComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showFileComponentFields: false,
            toggleDisplay: "no",
            showCloseField: false
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="file">File</label><br></br>
                <i className="fa fa-times float-right" 
                    aria-hidden="true" 
                    onClick={(event) => {
                                        this.context.displayComponents.splice(this.props.fileIndex, 1); 
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                            }
                ></i>
                <i className="fa fa-pencil float-right" 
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
                ></i>
                <i className="fa fa-copy float-right" 
                    onClick={(event) => {
                                        this.context.displayComponents.splice(this.props.fileIndex, 0, {"field_name": "file"}); 
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                            }
                ></i>
                <input 
                    className="form-control" 
                    type="text" 
                    id="file" 
                    name="file" 
                    style={{display: (this.state.showFileComponentFields) ? "none" : "block"}} 
                />
                
                {(this.state.showFileComponentFields) ?
                <div className = "container">
                    <div className="row justify-content-md-center">
                        <div className="col-md-12 text-center">
                            <div className="form-group">
                                <label for="filelabel"><b>Field Label</b></label>
                                <input 
                                    className="form-control" 
                                    type="text" 
                                    id="filelabel" 
                                    name="filelabel"
                                    value={this.context.displayComponents[this.props.fileIndex]["fileLabel"]} 
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.fileIndex]["fileLabel"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group"> 
                                <label for="filename"><b>Field Name</b></label>
                                <input 
                                    className="form-control" 
                                    type="text" 
                                    id="filename" 
                                    name="filename" 
                                    value={this.context.displayComponents[this.props.fileIndex]["fileName"]}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.fileIndex]["fileName"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group">    
                                <label for="filerequired"><b>Required</b></label>
                                <input 
                                    className="form-control" 
                                    type="checkbox" 
                                    id="filerequired" 
                                    name="filerequired" 
                                    value={this.context.displayComponents[this.props.fileIndex]["fileRequired"]}
                                    onClick={(event)=>{ 
                                                        this.context.displayComponents[this.props.fileIndex]["fileRequired"] = event.target.checked; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents);
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="fileinstructions" className="mr-2"><b>Instructions</b></label>
                                <textarea 
                                    className="form-control text-center" 
                                    id="fileinstructions" 
                                    name="fileinstructions" rows="4" cols="25"
                                    value={this.context.displayComponents[this.props.fileIndex]["fileInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.fileIndex]["fileInstructions"] = event.target.value;
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div> 
                            <div className="form-group"> 
                                <label><b>Return Format</b></label><br></br>
                                
                                    <input 
                                        type="radio" 
                                        id="filearrayreturnvalue" 
                                        value="fileidarrayreturnvalue"
                                        checked={this.context.displayComponents[this.props.fileIndex]["radiobuttonFileArray"]} 
                                        onClick={(event) => { 
                                                            if(event.target.checked){
                                                                this.context.displayComponents[this.props.fileIndex]["radiobuttonFileArray"] = event.target.value; 
                                                                this.context.displayComponents[this.props.fileIndex]["radiobuttonFileUrl"] = false; 
                                                                this.context.displayComponents[this.props.fileIndex]["radiobuttonFileId"] = false; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                            }
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                }
                                    />
                                <label for="filearrayreturnvalue">File Array</label>
                                
                                <input 
                                    type="radio" 
                                    id="fileurlreturnvalue" 
                                    value="fileidarrayreturnvalue" 
                                    checked={this.context.displayComponents[this.props.fileIndex]["radiobuttonFileUrl"]}
                                    onClick={(event) => { 
                                                        if(event.target.checked) { 
                                                            this.context.displayComponents[this.props.fileIndex]["radiobuttonFileUrl"] = event.target.value; 
                                                            this.context.displayComponents[this.props.fileIndex]["radiobuttonFileId"] = false; 
                                                            this.context.displayComponents[this.props.fileIndex]["radiobuttonFileArray"] = false; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                        }
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                />
                                <label for="fileurlreturnvalue">File url</label>
                            
                                <input 
                                    type="radio" 
                                    id="fileidarrayreturnvalue" 
                                    value="fileidarrayreturnvalue"
                                    checked={this.context.displayComponents[this.props.fileIndex]["radiobuttonFileId"]} 
                                    onClick={(event) => { 
                                                        if(event.target.checked){
                                                        this.context.displayComponents[this.props.fileIndex]["radiobuttonFileId"] = event.target.value; 
                                                        this.context.displayComponents[this.props.fileIndex]["radiobuttonFileArray"] = false; 
                                                        this.context.displayComponents[this.props.fileIndex]["radiobuttonFileUrl"] = false;
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                        }
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                />
                                <label for="fileidarrayreturnvalue">File id</label>
                            </div>
                            <div className="form-group">
                                <label><b>Library</b></label><br></br>
                                <input 
                                    type="radio" 
                                    id="libraryall" 
                                    value="libraryall"
                                    checked={this.context.displayComponents[this.props.fileIndex]["libraryAll"]} 
                                    onClick={(event)=>{ 
                                                        if(event.target.checked) { 
                                                            this.context.displayComponents[this.props.fileIndex]["libraryAll"] = event.target.value; 
                                                            this.context.displayComponents[this.props.fileIndex]["libararyUploadtoPost"] = false; 
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                        }
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            }
                                />
                                <label for="libraryall">All</label>

                                <input 
                                    type="radio" 
                                    id="libraryall" 
                                    value="libraryall" 
                                    checked={this.context.displayComponents[this.props.fileIndex]["libararyUploadtoPost"]} 
                                    onClick={(event)=>{ 
                                                    if(event.target.checked) { 
                                                        this.context.displayComponents[this.props.fileIndex]["libararyUploadtoPost"] = event.target.value; 
                                                        this.context.displayComponents[this.props.fileIndex]["libraryAll"] = false; 
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                    }
                                                    console.log("Display Components", this.context.displayComponents); 
                                                }
                                            }
                                />
                                <label for="libraryall">Uploaded to post</label>
                            </div>
                            <div className="form-group">   
                                <label><b>Minimum</b></label><br></br>
                                    <label className="border mb-0">File size</label> 
                                    <input 
                                        type="number" 
                                        id="fileminimumsize" 
                                        name="fileminimumsize" 
                                        value={this.context.displayComponents[this.props.fileIndex]["fileMinimumSize"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.fileIndex]["fileMinimumSize"] =event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents);
                                                        }
                                                }
                                    >
                                    </input>
                                    <label className="border mb-0 ">MB</label><br></br>
                            </div>
                            <div className="form-group">   
                                <label><b>Maximum</b></label><br></br>
                                    <label className="border mb-0">File size</label>
                                    <input 
                                        type="number" 
                                        id="filemaximumsize" 
                                        name="filemaximumsize" 
                                        value={this.context.displayComponents[this.props.fileIndex]["fileMaximumSize"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.fileIndex]["fileMaximumSize"] =event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents);
                                                        }
                                                }
                                    >
                                    </input>
                                    <label className="border mb-0 ">MB</label><br></br>
                            </div>
                            <div className="form-group">
                                <label for="filefiletype">Allowed file types</label>
                                <input 
                                    className="form-control" 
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
                                /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="fileconditional"><b>Conditional Logic</b></label><br></br>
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
                            <div className="form-group">   
                                <label><b>Wrapper Attributes</b></label><br></br>
                                <div className="d-flex">
                                    <div className="ml-5">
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
                                    <div className="ml-5">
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
                                    <div className="ml-5">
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
                            </div>
                        </div>
                    </div>
                </div> 
                : "" }
                {(this.state.showCloseField) ?
                    <button 
                        type="button" 
                        className="btn btn-light btn-sm border float-bottom text-center" 
                        onClick={(event)=>{ 
                                            this.setState({ showCloseField: false}); 
                                            (this.state.showFileComponentFields) ? 
                                                this.setState({showFileComponentFields: false}) : 
                                                this.setState({showFileComponentFields: true}); 
                                        }
                                } 
                    >
                        Close Field
                    </button>
                : "" }
            </div> 
        );
    }
}