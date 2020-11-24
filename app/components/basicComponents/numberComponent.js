import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class NumberComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showNumberComponentFields: false,
            toggleDisplay: "no",
            showCloseField: false
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="number">Number</label><br></br>
                <i className="fa fa-times float-right" 
                    aria-hidden="true" 
                    onClick={(event) => {
                                        this.context.displayComponents.splice(this.props.numberIndex, 1); 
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
                                            (this.state.showNumberComponentFields) ? 
                                                this.setState({showNumberComponentFields: false}) : 
                                                this.setState({showNumberComponentFields: true}); 
                                        }
                            } 
                ></i>
                <i className="fa fa-copy float-right" 
                    onClick={(event) => {
                                            this.context.displayComponents.splice(this.props.numberIndex, 0, {"field_name": "number"});
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                            }
                ></i>
                <input 
                    className="form-control" 
                    type="text" 
                    id="number" 
                    name="number" 
                    style={{display: (this.state.showNumberComponentFields) ? "none" : "block"}} 
                />
                {(this.state.showNumberComponentFields) ?
               <div className="container">
                    <div className="row justify-content-md-center">
                        <div className="col-md-12 text-center">
                            <div className="form-group">
                                <label for="numberfieldlabel"><b>Field Label</b></label>
                                <input className="form-control" 
                                    type="text" id="numberfieldlabel" 
                                    name="numberlabel" 
                                    value={this.context.displayComponents[this.props.numberIndex]["numberfieldlabel"]}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.numberIndex]["numberfieldlabel"] = event.target.value; 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="numberfieldname"><b>Field Name</b></label>
                                <input className="form-control" 
                                    type="text" 
                                    id="numberfieldname" 
                                    name="numberfieldname"
                                    value={ this.context.displayComponents[this.props.numberIndex]["numberfieldname"]} 
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.numberIndex]["numberfieldname"] = event.target.value; 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div class="form-group">
                                <label for="numberinstructions" className="mr-2"><b>Instructions</b></label>
                                <textarea className="form-control text-center" 
                                    id="numberinstructions" 
                                    name="numberinstructions" rows="4" cols="25" 
                                    value={this.context.displayComponents[this.props.numberIndex]["numberinstructions"]}
                                    onClick={(event)=>{ 
                                                        this.context.displayComponents[this.props.numberIndex]["numberinstructions"] = event.target.value; 
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="numberrequired"><b>Required</b></label>
                                <input className="form-control "
                                    type="checkbox" 
                                    id="numberrequired" 
                                    name="numberrequired" 
                                    value={this.context.displayComponents[this.props.numberIndex]["numberrequired"]}
                                    onClick={(event)=>{ 
                                                        this.context.displayComponents[this.props.numberIndex]["numberrequired"] = event.target.checked; 
                                                        console.log("Display Components", this.context.displayComponents);
                                                    }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="numberdefaultvalue"><b>Default Value</b></label>
                                <input className="form-control" 
                                    type="text" 
                                    id="numberdefaultvalue" 
                                    value={this.context.displayComponents[this.props.numberIndex]["numberdefaultvalue"]}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.numberIndex]["numberdefaultvalue"] = event.target.value; 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            } 
                                />
                            </div>
                            <div className="form-group">
                                <label><b>Placeholder Text</b></label>
                                <input className="form-control" 
                                    type="text" 
                                    id="numberplaceholdertext" 
                                    value={this.context.displayComponents[this.props.numberIndex]["numberplaceholdertext"]}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.numberIndex]["numberplaceholdertext"] = event.target.value; 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            } 
                                />
                            </div>
                            <div className="form-group">
                                <label><b>Prepend</b></label>
                                <input className="form-control" 
                                    type="text" 
                                    id="numberprepend" 
                                    value={this.context.displayComponents[this.props.numberIndex]["numberprepend"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.numberIndex]["numberprepend"] = event.target.value; 
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            }
                                ></input>
                            </div>  
                            <div className="form-group"> 
                                <label><b>Append</b></label>
                                <input className="form-control" 
                                    type="text" 
                                    id="numberappend" 
                                    value={this.context.displayComponents[this.props.numberIndex]["numberprepend"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.numberIndex]["numberprepend"] = event.target.value; 
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                />
                            </div>
                            <div className="form-group">
                                <label><b>Minimum Value</b></label>
                                <input className="form-control" 
                                    type="number" 
                                    id="numberminimumvalue"
                                    value={ this.context.displayComponents[this.props.numberIndex]["numberminimumvalue"] } 
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.numberIndex]["numberminimumvalue"] = event.target.value; 
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                />
                            </div>
                            <div className="form-group">
                                <label><b>Maximum Value</b></label>
                                <input className="form-control" 
                                    type="number" 
                                    id="numbermaximumvalue" 
                                    value={this.context.displayComponents[this.props.numberIndex]["numbermaximumvalue"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.numberIndex]["numbermaximumvalue"] = event.target.value; 
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                />
                            </div>
                            <div className="form-group">
                                <label><b>Step Size</b></label>
                                <input className="form-control" 
                                    type="text" 
                                    id="numberstepsize" 
                                    value={ this.context.displayComponents[this.props.numberIndex]["numberstepsize"]}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.numberIndex]["numberstepsize"] = event.target.value; 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            } 
                                />
                            </div>
                            <div className="form-group">
                                <label for="numberconditional"><b>Conditional Logic</b></label><br></br>
                                <label className="switch" for="numberconditionallogic">
                                <input type="checkbox" 
                                    id="numberconditionallogic" 
                                    name="numberconditionallogic" 
                                    value={this.context.displayComponents[this.props.numberIndex]["numberconditionallogic"]}
                                    onClick={(event)=>{
                                                        this.context.displayComponents[this.props.numberIndex]["numberconditionallogic"] = event.target.checked;  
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
                                                id="numberwrapperattributeswidth" 
                                                name="numberwrapperattributeswidth" 
                                                value={this.context.displayComponents[this.props.numberIndex]["numberwrapperattributeswidth"]}
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.numberIndex]["numberwrapperattributeswidth"] =event.target.value; 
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
                                            id="numberwrapperattributesclass" 
                                            name="numberwrapperattributesclass" 
                                            value={this.context.displayComponents[this.props.numberIndex]["numberwrapperattributesclass"] }
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.numberIndex]["numberwrapperattributesclass"] = event.target.value; 
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        ></input><br></br>
                                    </div>
                                    <div className="ml-5">
                                        <label className="border mb-0">id</label>
                                        <input className="form-control" 
                                            type="text" 
                                            id="numberwrapperattributesid" 
                                            name="numberwrapperattributesid" 
                                            value={this.context.displayComponents[this.props.numberIndex]["numberwrapperattributesid"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.numberIndex]["numberwrapperattributesid"] = event.target.value; 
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
                                            (this.state.showNumberComponentFields) ? 
                                                this.setState({showNumberComponentFields: false}) : 
                                                this.setState({showNumberComponentFields: true}); 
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