import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class PasswordComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showPasswordComponentFields: false,
            toggleDisplay: "no",
            showCloseField: false
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="password">Password</label><br></br>
                <i className="fa fa-times float-right" 
                    aria-hidden="true" 
                    onClick={(event) => {
                                        this.context.displayComponents.splice(this.props.passwordIndex, 1); 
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
                                            (this.state.showPasswordComponentFields) ? 
                                                this.setState({showPasswordComponentFields: false}) : 
                                                this.setState({showPasswordComponentFields: true})
                                        }
                            } 
                ></i>
                <i className="fa fa-copy float-right" 
                    onClick={(event) => {
                                        this.context.displayComponents.splice(this.props.passwordIndex, 0, {"field_name": "password"}); 
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                            }
                ></i>
                <input 
                    className="form-control" 
                    type="text" 
                    id="password" 
                    name="password" 
                    style={{display: (this.state.showPasswordComponentFields) ? "none" : "block"}} 
                />
                
                {(this.state.showPasswordComponentFields) ?
                    <div className="container">
                        <div className="row justify-content-md-center">
                            <div className="col-md-12 text-center">
                                <div className="form-group">
                                    <label for="passwordlabel"><b>Field Label</b></label>
                                    <input className="form-control" 
                                        type="text" 
                                        id="passwordlabel" 
                                        name="passwordlabel" 
                                        value={this.context.displayComponents[this.props.passwordIndex]["passwordlabel"]}
                                        onChange={(event) => { 
                                                            this.context.displayComponents[this.props.passwordIndex]["passwordlabel"] = event.target.value; 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                } 
                                    /><br></br>
                                </div>
                                <div className="form-group">
                                    <label for="passwordname"><b>Field Name</b></label>
                                    <input className="form-control" 
                                        type="text" id="passwordname" 
                                        name="passwordname" 
                                        value={this.context.displayComponents[this.props.passwordIndex]["passwordname"]}
                                        onChange={(event) => { 
                                                                this.context.displayComponents[this.props.passwordIndex]["passwordname"] = event.target.value; 
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                }
                                    /><br></br>
                                </div>
                                <div class="form-group">
                                    <label for="passwordinstructions" className="mr-2"><b>Instructions</b></label>
                                    <textarea className="form-control text-center"
                                        id="passwordinstructions" 
                                        name="passwordinstructions" rows="4" cols="25" 
                                        value={this.context.displayComponents[this.props.passwodIndex]["passwordinstructions"]}
                                        onClick={(event)=>{ 
                                                            this.context.displayComponents[this.props.passwodIndex]["passwordinstructions"] = event.target.value; 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                } 
                                    /><br></br>
                                </div>
                                <div class="form-group">
                                    <label for="passwordrequired"><b>Required</b></label>
                                    <input type="checkbox" 
                                        id="passwordrequired" 
                                        name="passwordrequired" 
                                        value={this.context.displayComponents[this.props.passwordIndex]["passwordrequired"]}
                                        onClick={(event)=>{ 
                                                            this.context.displayComponents[this.props.passwordIndex]["passwordrequired"] = event.target.checked; 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                } 
                                    /><br></br>
                                </div>
                                <div class="form-group">
                                    <label><b>Placeholder Text</b></label>
                                    <input className="form-control" 
                                        type="text" 
                                        id="passwordplaceholdertext" 
                                        value={ this.context.displayComponents[this.props.passwordIndex]["passwordplaceholdertext"]}
                                        onChange={(event) => { 
                                                                this.context.displayComponents[this.props.passwordIndex]["passwordplaceholdertext"] = event.target.value; 
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                                } 
                                    />
                                </div>
                                <div class="form-group">
                                    <label for="passwordprepend"><b>Prepend</b></label>
                                    <input className="form-control" 
                                        type="text" 
                                        id="passwordprepend"  
                                        value={this.context.displayComponents[this.props.passwordIndex]["passworrdprepend"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.passwordIndex]["passworrdprepend"] = event.target.value; 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                } 
                                    />
                                </div> 
                                <div class="form-group">
                                    <label><b>Append</b></label>
                                    <input className="form-control" 
                                        type="text" 
                                        id="passwordappend" 
                                        value={this.context.displayComponents[this.props.passwordIndex]["passworrdappend"]}
                                        onChange={(event) => { 
                                                                this.context.displayComponents[this.props.passwordIndex]["passworrdappend"] = event.target.value; 
                                                                console.log("Display Components", this.context.displayComponents);  
                                                            }
                                                } 
                                    />
                                </div>  
                                <div className="form-group">
                                    <label for="passwordconditional"><b>Conditional Logic</b></label><br></br>
                                    <label className="switch" for="passwordconditionallogic">
                                        <input type="checkbox" 
                                            id="passwwordconditionallogic" 
                                            name="passwordconditionallogic" 
                                            value={this.context.displayComponents[this.props.passwordIndex]["passwordconditionallogic"] }
                                            onClick={(event)=>{
                                                                this.context.displayComponents[this.props.passwordIndex]["passwordconditionallogic"] = event.target.checked;  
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
                                                    id="passwordwrapperattributeswidth" 
                                                    name="passwordwrapperattributeswidth" 
                                                    value={this.context.displayComponents[this.props.passwordIndex]["passwordwrapperattributeswidth"]}
                                                    onChange={(event)=>{ 
                                                                        this.context.displayComponents[this.props.passwordIndex]["passwordwrapperattributeswidth"] =event.target.value; 
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                    }
                                                            }
                                                ></input>
                                            <label className="border mb-0 ">%</label><br></br>
                                        </div>
                                        <div className="ml-5">
                                            <label className="border mb-0">class</label>
                                            <input className="form-control" 
                                                type="text" 
                                                id="rangewrapperattributesclass" 
                                                name="rangewrapperattributesclass" 
                                                value={this.context.displayComponents[this.props.passwordIndex]["passwordwrapperattributesclass"]}
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.passwordIndex]["passwordwrapperattributesclass"] = event.target.value; 
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                }
                                                        }
                                            ></input><br></br>
                                        </div>
                                        <div className="ml-5">
                                            <label className="border mb-0">id</label>
                                            <input className="form-control" 
                                                type="text" 
                                                id="rangewrapperattributesid" 
                                                name="rangewrapperattributesid" 
                                                value={this.context.displayComponents[this.props.passwordIndex]["passwordwrapperattributesid"]}
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.passwordIndex]["passwordwrapperattributesid"] = event.target.value; 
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
                                            (this.state.showPasswordComponentFields) ? 
                                                this.setState({showPasswordComponentFields: false}) : 
                                                this.setState({showPasswordComponentFields: true});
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