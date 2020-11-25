import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class AccordionComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showAccordionComponentFields: false,
            toggleDisplay: "no",
            showCloseField: false
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="accordion">Accordion</label><br></br>
                <i className="fa fa-times float-right" 
                    aria-hidden="true" 
                    onClick={(event) => {
                                        this.context.displayComponents.splice(this.props.accordionIndex, 1); 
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
                                        (this.state.showAccordionComponentFields) ? 
                                            this.setState({showAccordionComponentFields: false}) : 
                                            this.setState({showAccordionComponentFields: true})
                                    }
                            } 
                ></i>
                <i className="fa fa-copy float-right" 
                    onClick={(event) => {
                                            this.context.displayComponents.splice(this.props.accordionIndex, 0, {"field_name": "accordion"}); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                            }
                ></i>
                <input 
                    className="form-control" 
                    type="text" 
                    id="accordion" 
                    name="accordion" 
                    style={{display: (this.state.showAccordionComponentFields) ? "none" : "block"}} 
                />
                
                {(this.state.showAccordionComponentFields) ?
                <div className = "container">
                    <div className="row justify-content-md-center">
                        <div className="col-md-12 text-center">
                            <div className="form-group">
                                <label for="accordionlabel">Field Label</label>
                                <input 
                                    className="form-control" 
                                    type="text" 
                                    id="accordionlabel" 
                                    name="accordionlabel" 
                                    value={this.context.displayComponents[this.props.accordionIndex]["accordionLabel"]}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.accordionIndex]["accordionLabel"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>  
                            <div className="form-group">
                                <label for="accordionname">Field Name</label>
                                <input 
                                    className="form-control" 
                                    type="text" 
                                    id="accordionname" 
                                    name="accordionname" 
                                    value={this.context.displayComponents[this.props.accordionIndex]["accordionName"]}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.accordionIndex]["accordionName"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>  
                            <div className="form-group">
                                <label for="accordionrequired">Required</label>
                                <input 
                                    className="form-control" 
                                    type="checkbox" 
                                    id="accordionrequired" 
                                    name="accordionrequired" 
                                    value={this.context.displayComponents[this.props.accordionIndex]["accordionRequired"]}
                                    onClick={(event)=>{ 
                                                        this.context.displayComponents[this.props.accordionIndex]["accordionRequired"] = event.target.checked; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="accordioninstructions" className="mr-2"><b>Instructions</b></label>
                                <textarea 
                                    className="form-control text-center" 
                                    id="accordioninstructions" 
                                    name="accordioninstructions" rows="4" cols="25"
                                    value={this.context.displayComponents[this.props.accordionIndex]["accordionInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.accordionIndex]["accordionInstructions"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div> 
                            <div className="form-group">
                                    <label for="accordionopen"><b>Open</b></label><br></br>
                                    <label className="switch" for="accordionopen">
                                    <input 
                                        type="checkbox" 
                                        id="accordionopen" 
                                        name="accordionopen" 
                                        value={this.context.displayComponents[this.props.accordionIndex]["accordionOpen"]}
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.accordionIndex]["accordionOpen"] = event.target.checked;  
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
                                    <label for="accordionmultiexpand"><b>Multiexpand</b></label><br></br>
                                    <label className="switch" for="accordionmultiexpand">
                                    <input 
                                        type="checkbox" 
                                        id="accordionmultiexpand" 
                                        name="accordionmultiexpand" 
                                        value={this.context.displayComponents[this.props.accordionIndex]["accordionMultiExpand"]}
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.accordionIndex]["accordionMultiExpand"] = event.target.checked;  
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
                                    <label for="accordionendpoint"><b>Endpoint</b></label><br></br>
                                    <label className="switch" for="accordionendpoint">
                                    <input 
                                        type="checkbox" 
                                        id="accordionendpoint" 
                                        name="accordionendpoint" 
                                        value={this.context.displayComponents[this.props.accordionIndex]["accordionEndPoint"]}
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.accordionIndex]["accordionEndPoint"] = event.target.checked;  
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
                                    <label for="accordionconditional"><b>Conditional Logic</b></label><br></br>
                                    <label className="switch" for="accordionconditionallogic">
                                    <input 
                                        type="checkbox" 
                                        id="accordionconditionallogic" 
                                        name="accordionconditionallogic" 
                                        value={this.context.displayComponents[this.props.accordionIndex]["accordionConditionalLogic"]}
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.accordionIndex]["accordionConditionalLogic"] = event.target.checked;  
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
                    </div>
                </div>
                : "" 
                }
                {(this.state.showCloseField) ?
                    <button 
                        type="button" 
                        className="btn btn-light btn-sm border float-bottom text-center" 
                        onClick={(event)=>{ 
                                            this.setState({ showCloseField: false}); (
                                            this.state.showAccordionComponentFields) ? 
                                                this.setState({showAccordionComponentFields: false}) : 
                                                this.setState({showAccordionComponentFields: true}); 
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