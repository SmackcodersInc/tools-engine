import React, { Component } from 'react';
import Select from 'react-select';
import { AppContext } from '../../context.js';

export default class ImageComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showImageComponentFields: false,
            toggleDisplay: "no",
            showCloseField: false
        },
        this.optionsImagePreviewSize = [
            {
                options: [  
                    { label: "Thumbnail (150 x 150)", value: "Thumbnail (150 x 150)" },              
                    { label: "Medium (300 x 300)", value: "Medium (300 x 300)" },                    
                    { label: "Large (1024 X 1024)", value: "Large (1024 X 1024)" },
                    { label: "Medium_large", value: "Medium_large" },
                    { label: "Post Thumbnail(1568 x 9999)", value: "Post Thumbnail(1568 x 9999)" },
                    { label: "Full Size", value: "Full Size" },
                ]
            },
        ];
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="image">Image</label><br></br>
                <i className="fa fa-times float-right" 
                    aria-hidden="true" 
                    onClick={(event) => {
                                        this.context.displayComponents.splice(this.props.imageIndex, 1); 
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
                                            (this.state.showImageComponentFields) ? 
                                                this.setState({showImageComponentFields: false}) : 
                                                this.setState({showImageComponentFields: true})
                                        }
                            } 
                ></i>
                <i className="fa fa-copy float-right" 
                    onClick={(event) => {
                                        this.context.displayComponents.splice(this.props.imageIndex, 0, {"field_name": "image"}); 
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                            }
                ></i>
                <input 
                    className="form-control" 
                    type="text" 
                    id="image" 
                    name="image" 
                    style={{display: (this.state.showImageComponentFields) ? "none" : "block"}} 
                />
                {(this.state.showImageComponentFields) ?
                <div className = "container">
                    <div className="row justify-content-md-center">
                        <div className="col-md-12 text-center">
                            <div className="form-group">
                                <label for="imagelabel"><b>Field Label</b></label>
                                <input 
                                    className="form-control" 
                                    type="text" 
                                    id="imagelabel" 
                                    name="imagelabel"
                                    value={this.context.displayComponents[this.props.imageIndex]["imageLabel"] } 
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.imageIndex]["imageLabel"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group">  
                                <label for="imagename"><b>Field Name</b></label>
                                <input 
                                    className="form-control" 
                                    type="text" 
                                    id="imagename" 
                                    name="imagename" 
                                    value={this.context.displayComponents[this.props.imageIndex]["imageName"] } 
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.imageIndex]["imageName"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="imagerequired"><b>Required</b></label>
                                <input 
                                    type="checkbox" 
                                    id="imagerequired" 
                                    name="imagerequired" 
                                    value={this.context.displayComponents[this.props.imageIndex]["imageRequired"] } 
                                    onClick={(event)=>{ 
                                                        this.context.displayComponents[this.props.imageIndex]["imageRequired"] = event.target.checked; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents);
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="imageinstructions" className="mr-2"><b>Instructions</b></label>
                                <textarea 
                                    className="form-control text-center" 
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
                            <div className="form-group"> 
                                <label><b>Return Format</b></label><br></br>
                                
                                    <input 
                                        type="radio" 
                                        id="imagearrayreturnvalue" 
                                        value="imagearrayreturnvalue" 
                                        checked={this.context.displayComponents[this.props.imageIndex]["radiobuttonImageArray"]} 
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
                                <label for="imagearrayreturnvalue">Image Array</label>
                                
                                <input 
                                    type="radio" 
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
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            } 
                                />
                                <label for="imageurlreturnvalue">Image url</label>
                            
                                <input 
                                    type="radio" 
                                    id="imageidarrayreturnvalue" 
                                    value="imageidarrayreturnvalue"
                                    checked={this.context.displayComponents[this.props.imageIndex]["radiobuttonImageId"]} 
                                    onClick={(event) => { 
                                                        if(event.target.checked){
                                                            this.context.displayComponents[this.props.imageIndex]["radiobuttonImageId"] = event.target.value; 
                                                            this.context.displayComponents[this.props.imageIndex]["radiobuttonImageArray"] = false; 
                                                            this.context.displayComponents[this.props.imageIndex]["radiobuttonImageUrl"] = false; 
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
                                <label for="imageidarrayreturnvalue">Image id</label>
                            </div>
                            <div className="form-group"> 
                                <label><b>Preview Size</b></label>
                                <Select 
                                    options={this.optionsImagePreviewSize} 
                                    value={this.context.displayComponents[this.props.imageIndex]["imagePreviewSize"] }
                                    onChange={(value) => { 
                                                        this.context.displayComponents[this.props.imageIndex]["imagePreviewSize"] = value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); }}>
                                </Select>
                            </div>
                            <div className="form-group">
                                <label><b>Library</b></label><br></br>
                                <input 
                                    type="radio" 
                                    id="libraryall" 
                                    value="libraryall" 
                                    checked={this.context.displayComponents[this.props.imageIndex]["libraryAll"]} 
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
                                    id="libraryall" 
                                    value="libraryall"
                                    checked={this.context.displayComponents[this.props.imageIndex]["libararyUploadtoPost"]} 
                                    onClick={(event)=>{ 
                                                        if(event.target.checked) { 
                                                            this.context.displayComponents[this.props.imageIndex]["libararyUploadtoPost"] = event.target.value; 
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
                            
                            <div className="form-group">   
                                <label><b>Minimum</b></label><br></br>
                                <div className="d-flex">
                                    <div className="ml-5">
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
                                    <div className="ml-5">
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
                                    <div className="ml-5">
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

                            <div className="form-group">   
                                <label><b>Maximum</b></label><br></br>
                                <div className="d-flex">
                                    <div className="ml-5">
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
                                    <div className="ml-5">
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
                                    <div className="ml-5">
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
                            </div>
     
                            <div className="form-group">
                                <label for="imagefiletype">Allowed file types</label>
                                <input 
                                    className="form-control" 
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
                                /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="imageconditional"><b>Conditional Logic</b></label><br></br>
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
                            <div className="form-group">   
                                <label><b>Wrapper Attributes</b></label><br></br>
                                <div className="d-flex">
                                    <div className="ml-5">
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
                                    <div className="ml-5">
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
                                    <div className="ml-5">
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
                            </div>
                        </div>
                    </div>
                </div>
                : "" 
                }
                {(this.state.showCloseField) ?
                    <button 
                        type="button" 
                        className="btn btn-light btn-sm border float-bottom text-center" 
                        onClick={(event)=>{ 
                                            this.setState({ showCloseField: false}); 
                                            (this.state.showImageComponentFields) ? 
                                                this.setState({showImageComponentFields: false}) : 
                                                this.setState({showImageComponentFields: true}); 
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