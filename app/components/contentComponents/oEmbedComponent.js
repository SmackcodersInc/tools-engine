import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class OembedComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showoEmbedComponentFields: false,
            toggleDisplay: "no",
            showCloseField: false
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="oEmbed">oEmbed</label><br></br>
                <i className="fa fa-times float-right" 
                    aria-hidden="true" 
                    onClick={(event) => {
                                        this.context.displayComponents.splice(this.props.oEmbedIndex, 1); 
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
                                            (this.state.showoEmbedComponentFields) ? 
                                                this.setState({showoEmbedComponentFields: false}) : 
                                                this.setState({showoEmbedComponentFields: true})
                                        }
                            } 
                ></i>
                <i className="fa fa-copy float-right" 
                    onClick={(event) => {
                                        this.context.displayComponents.splice(this.props.oEmbedIndex, 0, {"field_name": "oEmbed"}); 
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                            }
                ></i>
                <input 
                    className="form-control" 
                    type="text" 
                    id="oEmbed" 
                    name="oEmbed" 
                    style={{display: (this.state.showoEmbedComponentFields) ? "none" : "block"}} 
                />
                
                {(this.state.showoEmbedComponentFields) ?
                <div className = "container">
                    <div className="row justify-content-md-center">
                        <div className="col-md-12 text-center">
                            <div className="form-group">
                                <label for="oEmbedlabel">Field Label</label>
                                <input 
                                    className="form-control" 
                                    type="text" 
                                    id="oEmbedlabel" 
                                    name="oEmbedlabel" 
                                    value={this.context.displayComponents[this.props.oEmbedIndex]["oEmbedlabel"]}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.oEmbedIndex]["oEmbedlabel"] = event.target.value; 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="oEmbedname">Field Name</label>
                                <input 
                                    className="form-control" 
                                    type="text" 
                                    id="oEmbedname" 
                                    name="oEmbedname" 
                                    value={this.context.displayComponents[this.props.oEmbedIndex]["oEmbedname"]}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.oEmbedIndex]["oEmbedname"] = event.target.value; 
                                                            console.log("Display Components", this.context.displayComponents);
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="oEmbedrequired">Required</label>
                                <input 
                                    className="form-control" 
                                    type="checkbox" 
                                    id="oEmbedrequired" 
                                    name="oEmbedrequired" 
                                    value={this.context.displayComponents[this.props.oEmbedIndex]["oEmbedrequired"]}
                                    onClick={(event)=>{ 
                                                        this.context.displayComponents[this.props.oEmbedIndex]["oEmbedrequired"] = event.target.checked; 
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="oembedinstructions" className="mr-2"><b>Instructions</b></label>
                                <textarea 
                                    className="form-control text-center" 
                                    id="oembedinstructions" 
                                    name="oembedinstructions" rows="4" cols="25"
                                    value={this.context.displayComponents[this.props.oEmbedIndex]["oembedinstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.oEmbedIndex]["oembedinstructions"] = event.target.value; 
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div> 
                            <div className="form-group">
                                <label for="oembedrequired"><b>Required</b></label><br></br>
                                <label className="switch" for="oembedrequired">
                                    <input 
                                        type="checkbox" 
                                        id="oembedrequired" 
                                        name="oembedrequired" 
                                        value={this.context.displayComponents[this.props.oEmbedIndex]["oembedrequired"]}
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.oEmbedIndex]["oembedrequired"] = event.target.checked;  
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
                                <label><b>Embed Size</b></label><br></br>
                                <div className="d-flex">
                                    <div className="ml-5">
                                        <label className="border mb-0">width</label>
                                        <input 
                                            type="number" 
                                            id="embedwidth" 
                                            name="embedwidth" 
                                            value={this.context.displayComponents[this.props.oEmbedIndex]["embedwidth"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.oEmbedIndex]["embedwidth"] =event.target.value; 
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
                                            type="number" 
                                            id="embedheight" 
                                            name="embedheight" 
                                            value={this.context.displayComponents[this.props.oEmbedIndex]["embedheight"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.oEmbedIndex]["embedheight"] = event.target.value; 
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        >
                                        </input>
                                        <label className="border mb-0 ">px</label><br></br>
                                    </div>
                                </div>
                            </div>
                            <div className="form-group">
                                <label for="oembedconditional"><b>Conditional Logic</b></label><br></br>
                                <label className="switch" for="oembedconditionallogic">
                                <input 
                                    type="checkbox" 
                                    id="oembedconditionallogic" 
                                    name="oembedconditionallogic" 
                                    value={this.context.displayComponents[this.props.oEmbedIndex]["oembedconditionallogic"]}
                                    onClick={(event)=>{
                                                        this.context.displayComponents[this.props.oEmbedIndex]["oembedconditionallogic"] = event.target.checked;  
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
                                            id="oembedwrapperattributeswidth" 
                                            name="oembedwrapperattributeswidth" 
                                            value={this.context.displayComponents[this.props.oEmbedIndex]["oembedwrapperattributeswidth"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.oEmbedIndex]["oembedwrapperattributeswidth"] =event.target.value; 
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
                                            id="oembedwrapperattributesclass" 
                                            name="oembedwrapperattributesclass" 
                                            value={this.context.displayComponents[this.props.oEmbedIndex]["oembedwrapperattributesclass"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.oEmbedIndex]["oembedwrapperattributesclass"] = event.target.value; 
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
                                            id="oembedwrapperattributesid" 
                                            name="oembedwrapperattributesid" 
                                            value={this.context.displayComponents[this.props.oEmbedIndex]["oembedwrapperattributesid"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.oEmbedIndex]["oembedwrapperattributesid"] =event.target.value; 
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
                                            (this.state.showoEmbedComponentFields) ? 
                                                this.setState({showoEmbedComponentFields: false}) : 
                                                this.setState({showoEmbedComponentFields: true}); 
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