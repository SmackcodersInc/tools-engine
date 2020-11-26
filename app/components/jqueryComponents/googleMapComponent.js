import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class GoogleMapComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showGoogleMapComponentFields: false,
            toggleDisplay: "no",
            showCloseField: false
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="googlemap">Google Map</label><br></br>
                <i className="fa fa-times float-right" 
                    aria-hidden="true" 
                    onClick={(event) => {
                                        this.context.displayComponents.splice(this.props.googleMapIndex, 1); 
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
                                        (this.state.showGoogleMapComponentFields) ? 
                                            this.setState({showGoogleMapComponentFields: false}) : 
                                            this.setState({showGoogleMapComponentFields: true})
                                    }
                            } 
                ></i>
                <i className="fa fa-copy float-right" 
                    onClick={(event) => {
                                        this.context.displayComponents.splice(this.props.googleMapIndex, 0, {"field_name": "googlemap"}); 
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                            }
                ></i>
                <input 
                    className="form-control" 
                    type="text" 
                    id="link" 
                    name="link" 
                    style={{display: (this.state.showGoogleMapComponentFields) ? "none" : "block"}} 
                />
                
                {(this.state.showGoogleMapComponentFields) ?
                <div className = "container">
                    <div className="row justify-content-md-center">
                        <div className="col-md-12 text-center">
                            <div className="form-group">
                                <label for="googlemaplabel">Field Label</label>
                                <input 
                                    className="form-control" 
                                    type="text" 
                                    id="googlemaplabel" 
                                    name="googlemaplabel" 
                                    value={this.context.displayComponents[this.props.googleMapIndex]["googleMapLabel"]}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.googleMapIndex]["googleMapLabel"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group">   
                                <label for="googlemapname">Field Name</label>
                                <input 
                                    className="form-control" 
                                    type="text" 
                                    id="googlemapname" 
                                    name="googlemapname" 
                                    value={this.context.displayComponents[this.props.googleMapIndex]["googleMapName"]}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.googleMapIndex]["googleMapName"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="googlemaprequired">Required</label>
                                <input 
                                    className="form-control" 
                                    type="checkbox" 
                                    id="googlemaprequired" 
                                    name="googlemaprequired" 
                                    value={this.context.displayComponents[this.props.googleMapIndex]["googleMapRequired"]}
                                    onClick={(event)=>{ 
                                                        this.context.displayComponents[this.props.googleMapIndex]["googleMapRequired"] = event.target.checked; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents);
                                                    }
                                            } 
                                />
                                <br></br>
                            </div>
                            <div className="form-group">
                                <label for="googlemapinstructions" className="mr-2"><b>Instructions</b></label>
                                <textarea 
                                    className="form-control text-center" 
                                    id="googlemapinstructions" 
                                    name="googlemapinstructions" rows="4" cols="25"
                                    value={this.context.displayComponents[this.props.googleMapIndex]["googleMapInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.googleMapIndex]["googleMapInstructions"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div> 
                            <div className="form-group">   
                                <label><b>Center</b></label><br></br>
                                <div className="d-flex">
                                    <div className="ml-5">
                                        <label className="border mb-0">lat</label>
                                        <input 
                                            type="text" 
                                            id="googlemaplat" 
                                            name="googlemaplat"
                                            value={this.context.displayComponents[this.props.googleMapIndex]["googleMapLat"]} 
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.googleMapIndex]["googleMapLat"] =event.target.value;
                                                                this.context.displayComponents[this.props.googleMapIndex]["googleMapCenter"] =  [   
                                                                    {"latitude": this.context.displayComponents[this.props.googleMapIndex]["googleMapLat"]},
                                                                    {"longitude": this.context.displayComponents[this.props.googleMapIndex]["googleMapLng"]}
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        >
                                        </input>
                                    </div>
                                    <div className="ml-5">
                                        <label className="border mb-0">lng</label>
                                        <input 
                                            type="text" 
                                            id="googlemaplng" 
                                            name="googlemaplng" 
                                            value={this.context.displayComponents[this.props.googleMapIndex]["googleMapLng"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.googleMapIndex]["googleMapLng"] = event.target.value; 
                                                                this.context.displayComponents[this.props.googleMapIndex]["googleMapCenter"] =  [   
                                                                    {"latitude": this.context.displayComponents[this.props.googleMapIndex]["googleMapLat"]},
                                                                    {"longitude": this.context.displayComponents[this.props.googleMapIndex]["googleMapLng"]}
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
                            <div className="form-group">   
                                <label for="googlemapzoom"><b>Zoom</b></label>
                                <input 
                                    className="form-control" 
                                    type="text" 
                                    id="googlemapzoom" 
                                    name="googlemapzoom" 
                                    value={this.context.displayComponents[this.props.googleMapIndex]["googleMapZoom"]}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.googleMapIndex]["googleMapZoom"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group">   
                                <label for="googlemapzoom"><b>Height</b></label><br></br>
                                <input 
                                    type="text" 
                                    id="googlemapheight" 
                                    name="googlemapheight" 
                                    value={this.context.displayComponents[this.props.googleMapIndex]["googleMapHeight"]}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.googleMapIndex]["googleMapHeight"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                />
                                <label className="border mb-0 ">px</label><br></br>
                            </div>
                            <div className="form-group">
                                <label for="googlemapconditional"><b>Conditional Logic</b></label><br></br>
                                <label className="switch" for="googlemapconditionallogic">
                                <input 
                                    type="checkbox" 
                                    id="googlemapconditionallogic" 
                                    name="googlemapconditionallogic" 
                                    value={this.context.displayComponents[this.props.googleMapIndex]["googleMapConditionalLogic"]}
                                    onClick={(event)=>{
                                                        this.context.displayComponents[this.props.googleMapIndex]["googleMapConditionalLogic"] = event.target.checked;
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
                                            id="googlemapwrapperattributeswidth" 
                                            name="googlemapwrapperattributeswidth" 
                                            value={this.context.displayComponents[this.props.googleMapIndex]["googleMapWrapperAttributesWidth"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.googleMapIndex]["googleMapWrapperAttributesWidth"] =event.target.value; 
                                                                this.context.displayComponents[this.props.googleMapIndex]["googleMapWrapperAttiributes"] =  [   
                                                                    {"width": this.context.displayComponents[this.props.googleMapIndex]["googleMapWrapperAttributesWidth"]},
                                                                    {"class": this.context.displayComponents[this.props.googleMapIndex]["googleMapWrapperAttributesClass"]},
                                                                    {"id": this.context.displayComponents[this.props.googleMapIndex]["googleMapWrapperAttributesId"]}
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
                                            id="googlemapwrapperattributesclass" 
                                            name="googlemapwrapperattributesclass" 
                                            value={this.context.displayComponents[this.props.googleMapIndex]["googleMapWrapperAttributesClass"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.googleMapIndex]["googleMapWrapperAttributesClass"] = event.target.value; 
                                                                this.context.displayComponents[this.props.googleMapIndex]["googleMapWrapperAttiributes"] =  [   
                                                                    {"width": this.context.displayComponents[this.props.googleMapIndex]["googleMapWrapperAttributesWidth"]},
                                                                    {"class": this.context.displayComponents[this.props.googleMapIndex]["googleMapWrapperAttributesClass"]},
                                                                    {"id": this.context.displayComponents[this.props.googleMapIndex]["googleMapWrapperAttributesId"]}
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
                                            id="googlemapwrapperattributesid" 
                                            name="googlemapwrapperattributesid"
                                            value={this.context.displayComponents[this.props.googleMapIndex]["googleMapWrapperAttributesId"]} 
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.googleMapIndex]["googleMapWrapperAttributesId"] =event.target.value; 
                                                                this.context.displayComponents[this.props.googleMapIndex]["googleMapWrapperAttiributes"] =  [   
                                                                    {"width": this.context.displayComponents[this.props.googleMapIndex]["googleMapWrapperAttributesWidth"]},
                                                                    {"class": this.context.displayComponents[this.props.googleMapIndex]["googleMapWrapperAttributesClass"]},
                                                                    {"id": this.context.displayComponents[this.props.googleMapIndex]["googleMapWrapperAttributesId"]}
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
                        
                : "" }
                {(this.state.showCloseField) ?
                    <button 
                        type="button" 
                        className="btn btn-light btn-sm border float-bottom text-center" 
                        onClick={(event)=>{ 
                                            this.setState({ showCloseField: false}); 
                                            (this.state.showGoogleMapComponentFields) ? 
                                                this.setState({showGoogleMapComponentFields: false}) : 
                                                this.setState({showGoogleMapComponentFields: true}); 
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