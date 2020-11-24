import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class TextFieldComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showTextComponentFields: false,
            toggleDisplay: "no",
            showCloseField: false
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="textfield">Text Field</label>
                <i className="fa fa-times float-right" 
                    aria-hidden="true" 
                    onClick={(event) => {
                                        this.context.displayComponents.splice(this.props.textFieldIndex, 1); 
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
                                            (this.state.showTextComponentFields) ? 
                                                this.setState({showTextComponentFields: false}) : 
                                                this.setState({showTextComponentFields: true})
                                        }
                            } 
                ></i>
                <i className="fa fa-copy float-right" 
                    onClick={(event) => {
                                        this.context.displayComponents.splice(this.props.textFieldIndex, 0, {"field_name": "textfield"}); 
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                            }
                ></i><br></br>
                <input 
                    type="text" 
                    className="form-control" 
                    id="textfield" 
                    name="textfield" 
                    style={{display: (this.state.showTextComponentFields) ? "none" : "block"}} 
                />
                
                {(this.state.showTextComponentFields) ?
                <div className="container">
                    <div className="row justify-content-md-center">
                        <div className="col-md-12 text-center">
                            <div className="form-group">
                                <label for="textlabel"><b>Field Label</b></label>
                                <input type="text" 
                                    className="form-control text-center" 
                                    id="textlabel" 
                                    name="textlabel" 
                                    value={ this.context.displayComponents[this.props.textFieldIndex]["textfieldlabel"] }
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.textFieldIndex]["textfieldlabel"] = event.target.value; 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                />
                                <br></br>
                            </div>
                            <div className="form-group">
                                <label for="textname"><b>Field Name</b></label>
                                <input type="text" 
                                    className="form-control text-center" 
                                    id="textname" 
                                    name="textname" 
                                    value={ this.context.displayComponents[this.props.textFieldIndex]["textfieldname"]}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.textFieldIndex]["textfieldname"] = event.target.value; 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                />
                                <br></br>
                            </div>
                            <div class="form-group">
                                <label for="textinstructions" className="mr-2"><b>Instructions</b></label>
                                <textarea 
                                    className="form-control text-center" 
                                    id="textinstructions" 
                                    name="textinstructions" rows="4" cols="25" 
                                    value={this.context.displayComponents[this.props.textFieldIndex]["textfieldinstructions"]}
                                    onClick={(event)=>{ 
                                                        this.context.displayComponents[this.props.textFieldIndex]["textfieldinstructions"] = event.target.value; 
                                                        console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            } 
                                /><br></br>
                            </div>
                            <div class="form-group">
                                <label for="textrequired" className="mr-2"><b>Required</b></label>
                                <input type="checkbox" 
                                    id="textrequired" 
                                    name="textrequired" 
                                    value={this.context.displayComponents[this.props.textFieldIndex]["textfieldrequired"]}
                                    onClick={(event)=>{ 
                                                        this.context.displayComponents[this.props.textFieldIndex]["textfieldrequired"] = event.target.checked; 
                                                        console.log("Display Components", this.context.displayComponents); 
                                                      }
                                            } 
                                /><br></br>
                            </div>                            
                            <div className="form-group">
                                <label for="textdefaultvalue"><b>Default Value</b></label>
                                <input type="text" 
                                    className="form-control text-center" 
                                    id="textdefaultvalue" 
                                    name="textdefaultvalue" 
                                    value={this.context.displayComponents[this.props.textFieldIndex]["textfielddefaultvalue"]}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.textFieldIndex]["textfielddefaultvalue"] = event.target.value; 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="textplaceholdertext"><b>Placeholder Text</b></label>
                                <input type="text" 
                                    className="form-control text-center" 
                                    id="textplaceholdertext" 
                                    name="textplaceholdertext" 
                                    value={ this.context.displayComponents[this.props.textFieldIndex]["textfieldplaceholdertext"]}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.textFieldIndex]["textfieldplaceholdertext"] = event.target.value; 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="textprepend"><b>Prepend</b></label>
                                <input type="text" 
                                    className="form-control text-center" 
                                    id="textprepend" 
                                    name="textprepend" 
                                    value={this.context.displayComponents[this.props.textFieldIndex]["textfieldprepend"]}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.textFieldIndex]["textfieldprepend"] = event.target.value; 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="textappend"><b>Append</b></label>
                                <input type="text" 
                                    className="form-control text-center" 
                                    id="textappend" 
                                    name="textappend" 
                                    value={this.context.displayComponents[this.props.textFieldIndex]["textfieldappend"]}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.textFieldIndex]["textfieldappend"] = event.target.value; 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="textcharacterlimit"><b>Character Limit</b></label>
                                <input type="number" 
                                    className="form-control text-center" 
                                    id="textcharacterlimit" 
                                    name="textcharacterlimit" 
                                    value={this.context.displayComponents[this.props.textFieldIndex]["textfieldcharacterlimit"]}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.textFieldIndex]["textfieldcharacterlimit"] = event.target.value; 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="textconditional"><b>Conditional Logic</b></label><br></br>
                                <label className="switch" for="textconditionallogic">
                                <input type="checkbox" 
                                    id="textconditionallogic" 
                                    name="textconditionallogic" 
                                    value={this.context.displayComponents[this.props.textFieldIndex]["textfieldconditionallogic"] }
                                    onClick={(event)=>{
                                            this.context.displayComponents[this.props.textFieldIndex]["textfieldconditionallogic"] = event.target.checked;  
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
                                            <input className="form-control" 
                                                type="number" 
                                                id="textwrapperattributeswidth" 
                                                name="textwrapperattributeswidth" 
                                                value={this.context.displayComponents[this.props.textFieldIndex]["textfieldwrapperattributeswidth"]}
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.textFieldIndex]["textfieldwrapperattributeswidth"] =event.target.value; 
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                }
                                                        }
                                            >
                                            </input>
                                        <label className="border mb-0 ">%</label><br></br>
                                    </div>
                                    <div className="ml-5">
                                        <label className="border mb-0">class</label>
                                        <input className="form-control" 
                                            type="text" 
                                            id="textwrapperattributesclass" 
                                            name="textwrapperattributesclass" 
                                            value={this.context.displayComponents[this.props.textFieldIndex]["textfieldwrapperattributesclass"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.textFieldIndex]["textfieldwrapperattributesclass"] = event.target.value; 
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        >
                                        </input><br></br>
                                    </div>
                                    <div className="ml-5">
                                        <label className="border mb-0">id</label>
                                        <input className="form-control" 
                                            type="text" 
                                            id="textwrapperattributesid" 
                                            name="textwrapperattributesid" 
                                            value={ this.context.displayComponents[this.props.textFieldIndex]["textfieldwrapperattributesid"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.textFieldIndex]["textfieldwrapperattributesid"] =event.target.value; 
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
                                            (this.state.showTextComponentFields) ? 
                                                this.setState({showTextComponentFields: false}) : 
                                                this.setState({showTextComponentFields: true}); 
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