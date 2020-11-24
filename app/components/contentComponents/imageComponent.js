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
                                <label for="imagelabel">Field Label</label>
                                <input 
                                    className="form-control" 
                                    type="text" 
                                    id="imagelabel" 
                                    name="imagelabel"
                                    value={this.context.displayComponents[this.props.imageIndex]["imagelabel"] } 
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.imageIndex]["imagelabel"] = event.target.value; 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group">  
                                <label for="imagename">Field Name</label>
                                <input 
                                    className="form-control" 
                                    type="text" 
                                    id="imagename" 
                                    name="imagename" 
                                    value={this.context.displayComponents[this.props.imageIndex]["imagename"] } 
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.imageIndex]["imagename"] = event.target.value; 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="imagerequired">Required</label>
                                <input 
                                    type="checkbox" 
                                    id="imagerequired" 
                                    name="imagerequired" 
                                    value={this.context.displayComponents[this.props.imageIndex]["imagerequired"] } 
                                    onClick={(event)=>{ 
                                                        this.context.displayComponents[this.props.imageIndex]["imagerequired"] = event.target.checked; 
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
                                    value={this.context.displayComponents[this.props.imageIndex]["imageinstructions"] } 
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.imageIndex]["imageinstructions"] = event.target.value; 
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div> 
                            <div className="form-group">
                                <label for="imagerequired"><b>Required</b></label><br></br>
                                <label className="switch" for="imagerequired">
                                    <input 
                                        type="checkbox" 
                                        id="imagerequired" 
                                        name="imagerequired" 
                                        value={this.context.displayComponents[this.props.imageIndex]["imagerequired"] } 
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.imageIndex]["imagerequired"] = event.target.checked;  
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
                                <label><b>Return Format</b></label><br></br>
                                
                                    <input 
                                        type="radio" 
                                        id="imagearrayreturnvalue" 
                                        value={this.context.displayComponents[this.props.imageIndex]["radiobuttonimagearray"] } 
                                        checked={this.context.displayComponents[this.props.imageIndex]["radiobuttonimagearray"]} 
                                        onClick={(event) => { 
                                                            if(event.target.checked){
                                                                this.context.displayComponents[this.props.imageIndex]["radiobuttonimagearray"] = event.target.value; 
                                                                this.context.displayComponents[this.props.imageIndex]["radiobuttonimageurl"] = false; 
                                                                this.context.displayComponents[this.props.imageIndex]["radiobuttonimageid"] = false; 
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
                                    value={this.context.displayComponents[this.props.imageIndex]["radiobuttonimageurl"] } 
                                    checked={this.context.displayComponents[this.props.imageIndex]["radiobuttonimageurl"]}
                                    onClick={(event) => { 
                                                            if(event.target.checked) { 
                                                                this.context.displayComponents[this.props.imageIndex]["radiobuttonimageurl"] = event.target.value; 
                                                                this.context.displayComponents[this.props.imageIndex]["radiobuttonimageid"] = false; 
                                                                this.context.displayComponents[this.props.imageIndex]["radiobuttonimagearray"] = false; 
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
                                    value={this.context.displayComponents[this.props.imageIndex]["radiobuttonimageid"] } 
                                    checked={this.context.displayComponents[this.props.imageIndex]["radiobuttonimageid"]} 
                                    onClick={(event) => { 
                                                        if(event.target.checked){
                                                            this.context.displayComponents[this.props.imageIndex]["radiobuttonimageid"] = event.target.value; 
                                                            this.context.displayComponents[this.props.imageIndex]["radiobuttonimagearray"] = false; 
                                                            this.context.displayComponents[this.props.imageIndex]["radiobuttonimageurl"] = false; 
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
                                    value={this.context.displayComponents[this.props.imageIndex]["imagepreviewsize"] }
                                    onChange={(value) => { 
                                                        this.context.displayComponents[this.props.imageIndex]["imagepreviewsize"] = value; 
                                                        console.log("Display Components", this.context.displayComponents); }}>
                                </Select>
                            </div>
                            <div className="form-group">
                                <label><b>Library</b></label><br></br>
                                <input 
                                    type="radio" 
                                    id="libraryall" 
                                    value={this.context.displayComponents[this.props.imageIndex]["libraryall"] } 
                                    checked={this.context.displayComponents[this.props.imageIndex]["libraryall"]} 
                                    onClick={(event)=>{ 
                                                        if(event.target.checked) { 
                                                            this.context.displayComponents[this.props.imageIndex]["libraryall"] = event.target.value; 
                                                            this.context.displayComponents[this.props.imageIndex]["libararyuploadtopost"] = false;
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
                                    value={this.context.displayComponents[this.props.imageIndex]["libararyuploadtopost"] } 
                                    checked={this.context.displayComponents[this.props.imageIndex]["libararyuploadtopost"]} 
                                    onClick={(event)=>{ 
                                                        if(event.target.checked) { 
                                                            this.context.displayComponents[this.props.imageIndex]["libararyuploadtopost"] = event.target.value; 
                                                            this.context.displayComponents[this.props.imageIndex]["libraryall"] = false; 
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
                                            value={this.context.displayComponents[this.props.imageIndex]["imageminimumwidth"] } 
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.imageIndex]["imageminimumwidth"] =event.target.value; 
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
                                            value={this.context.displayComponents[this.props.imageIndex]["imageminimumheight"] } 
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.imageIndex]["imageminimumheight"] = event.target.value; 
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
                                            value={this.context.displayComponents[this.props.imageIndex]["imageminimumfilesize"] } 
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.imageIndex]["imageminimumfilesize"] =event.target.value; 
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
                                            value={this.context.displayComponents[this.props.imageIndex]["imagemaximumwidth"] } 
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.imageIndex]["imagemaximumwidth"] =event.target.value; 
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
                                            value={this.context.displayComponents[this.props.imageIndex]["imagemaximumheight"] } 
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.imageIndex]["imagemaximumheight"] = event.target.value; 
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
                                            value={this.context.displayComponents[this.props.imageIndex]["imagemaximumfilesize"] } 
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.imageIndex]["imagemaximumfilesize"] =event.target.value; 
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
                                    value={this.context.displayComponents[this.props.imageIndex]["imagefiletype"] }  
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.imageIndex]["imagefiletype"] = event.target.value; 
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
                                    value={this.context.displayComponents[this.props.imageIndex]["imageconditionallogic"] } 
                                    onClick={(event)=>{
                                                        this.context.displayComponents[this.props.imageIndex]["imageconditionallogic"] = event.target.checked;  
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
                                            value={this.context.displayComponents[this.props.imageIndex]["imagewrapperattributeswidth"] } 
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.imageIndex]["imagewrapperattributeswidth"] =event.target.value; 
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
                                            value={this.context.displayComponents[this.props.imageIndex]["imagewrapperattributesclass"] } 
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.imageIndex]["imagewrapperattributesclass"] = event.target.value; 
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
                                            value={this.context.displayComponents[this.props.imageIndex]["imagewrapperattributesid"] } 
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.imageIndex]["imagewrapperattributesid"] =event.target.value; 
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