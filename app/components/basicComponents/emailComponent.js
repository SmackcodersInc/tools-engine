import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class EmailComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showEmailComponentFields: false,
            toggleDisplay: "no",
            showCloseField: false
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="email">Email</label><br></br>
                <i className="fa fa-times float-right" 
                    aria-hidden="true" 
                    onClick={(event) => {
                                            this.context.displayComponents.splice(this.props.emailIndex, 1); 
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
                                                this.setState({showCloseField: true}) 
                                            } 
                                            (this.state.showEmailComponentFields) ? 
                                                this.setState({showEmailComponentFields: false}) : 
                                                this.setState({showEmailComponentFields: true})
                                        }
                            } 
                ></i>
                <i className="fa fa-copy float-right" 
                    onClick={(event) => {
                                        this.context.displayComponents.splice(this.props.emailIndex, 0, {"field_name": "email"}); 
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                            }
                ></i>
                <input 
                    className="form-control" 
                    type="text" 
                    id="email" 
                    name="email" 
                    style={{display: (this.state.showEmailComponentFields) ? "none" : "block"}} 
                />
                
                {(this.state.showEmailComponentFields) ?
                    <div className="container">
                        <div className="row justify-content-md-center">
                            <div className="col-md-12 text-center">
                                <div className="form-group">
                                    <label for="emaillabel"><b>Field Label</b></label>
                                    <input 
                                        className="form-control" 
                                        type="text" 
                                        id="emaillabel" 
                                        name="emaillabel" 
                                        value={this.context.displayComponents[this.props.emailIndex]["emailLabel"]}
                                        onChange={(event) => { 
                                                                this.context.displayComponents[this.props.emailIndex]["emailLabel"] = event.target.value; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                                }
                                    /><br></br>
                                </div>
                                <div className="form-group">
                                    <label for="emailname"><b>Field Name</b></label>
                                    <input 
                                        className="form-control" 
                                        type="text" 
                                        id="emailname" 
                                        name="emailname" 
                                        value={this.context.displayComponents[this.props.emailIndex]["emailName"]}
                                        onChange={(event) => { 
                                                                this.context.displayComponents[this.props.emailIndex]["emailName"] = event.target.value;
                                                                this.context.setDisplayComponents(this.context.displayComponents); 
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                                }
                                    /><br></br>
                                </div>
                                <div class="form-group">
                                    <label for="emailinstructions" className="mr-2"><b>Instructions</b></label>
                                    <textarea 
                                        className="form-control text-center" 
                                        id="emailinstructions" 
                                        name="emailinstructions" rows="4" cols="25" 
                                        value={this.context.displayComponents[this.props.emailIndex]["emailInstructions"] }
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.emailIndex]["emailInstructions"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                } 
                                    /><br></br>
                                </div>
                                <div className="form-group">
                                    <label for="emailrequired"><b>Required</b></label>
                                    <input 
                                        type="checkbox" 
                                        id="emailrequired" 
                                        name="emailrequired" 
                                        value={this.context.displayComponents[this.props.emailIndex]["emailRequired"]}
                                        onClick={(event)=>{ 
                                                            this.context.displayComponents[this.props.emailIndex]["emailRequired"] = event.target.checked;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                } 
                                    /><br></br>
                                </div> 
                                <div className="form-group">
                                    <label><b>Default Value</b></label>
                                    <input 
                                        className="form-control" 
                                        type="text" 
                                        id="emaildefaultvalue" 
                                        value={this.context.displayComponents[this.props.emailIndex]["emailDefaultValue"]}
                                        onChange={(event)=> { 
                                                                this.context.displayComponents[this.props.emailIndex]["emailDefaultValue"] = event.target.value;
                                                                this.context.setDisplayComponents(this.context.displayComponents); 
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                                } 
                                    />
                                </div>
                                <div className="form-group">
                                    <label><b>Placeholder Text</b></label>
                                    <input 
                                        className="form-control" 
                                        type="text" 
                                        id="emailplaceholdertext" 
                                        value={this.context.displayComponents[this.props.emailIndex]["emailPlaceholderText"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.emailIndex]["emailPlaceholderText"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                } 
                                    />
                                </div>
                                <div className="form-group">
                                    <label><b>Prepend</b></label>
                                    <input 
                                        className="form-control" 
                                        type="text" 
                                        id="emailprepend" 
                                        value={ this.context.displayComponents[this.props.emailIndex]["emailPrepend"]}
                                        onChange={(event) => { 
                                                                this.context.displayComponents[this.props.emailIndex]["emailPrepend"] = event.target.value;
                                                                this.context.setDisplayComponents(this.context.displayComponents); 
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                                } 
                                    />
                                </div>
                                <div className="form-group">
                                    <label><b>Append</b></label>
                                    <input 
                                        className="form-control" 
                                        type="text" 
                                        id="emailappend" 
                                        value={this.context.displayComponents[this.props.emailIndex]["emailAppend"]}
                                        onChange={(event) => { 
                                                                this.context.displayComponents[this.props.emailIndex]["emailAppend"] = event.target.value;
                                                                this.context.setDisplayComponents(this.context.displayComponents); 
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                                }
                                    ></input>
                                </div>
                                <div className="form-group">
                                    <label for="rangeconditional"><b>Conditional Logic</b></label><br></br>
                                    <label className="switch" for="emailconditionallogic">
                                    <input 
                                        type="checkbox" 
                                        id="emailconditionallogic" 
                                        name="emailconditionallogic" 
                                        value={this.context.displayComponents[this.props.emailIndex]["emailConditionalLogic"]}
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.emailIndex]["emailConditionalLogic"] = event.target.checked;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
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
                                                    id="emailwrapperattributeswidth" 
                                                    name="emailwrapperattributeswidth" 
                                                    value={this.context.displayComponents[this.props.emailIndex]["emailWrapperAttributesWidth"]}
                                                    onChange={(event)=>{ 
                                                                        this.context.displayComponents[this.props.emailIndex]["emailWrapperAttributesWidth"] =event.target.value; 
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                    }
                                                            }
                                                ></input>
                                            <label className="border mb-0 ">%</label><br></br>
                                        </div>
                                        <div className="ml-5">
                                            <label className="border mb-0">class</label>
                                            <input 
                                                className="form-control" 
                                                type="text" 
                                                id="emailwrapperattributesclass" 
                                                name="emailwrapperattributesclass" 
                                                value={this.context.displayComponents[this.props.emailIndex]["emailWrapperAttributesClass"]}
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.emailIndex]["emailWrapperAttributesClass"] = event.target.value; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                }
                                                        }
                                            ></input><br></br>
                                        </div>
                                        <div className="ml-5">
                                            <label className="border mb-0">id</label>
                                            <input 
                                                className="form-control" 
                                                type="text" 
                                                id="emailwrapperattributesid" 
                                                name="emailwrapperattributesid" 
                                                value={this.context.displayComponents[this.props.emailIndex]["emailWrapperAttributesId"]}
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.emailIndex]["emailWrapperAttributesId"] =event.target.value; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                }
                                                        }
                                            ></input>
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
                                            (this.state.showEmailComponentFields) ? 
                                                this.setState({showEmailComponentFields: false}) : 
                                                this.setState({showEmailComponentFields: true}); 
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