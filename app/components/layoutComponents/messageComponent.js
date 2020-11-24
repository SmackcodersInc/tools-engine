import React, { Component } from 'react';
import Select from 'react-select';
import { AppContext } from '../../context.js';

export default class MessageComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showMessageComponentFields: false,
            toggleDisplay: "no",
            showCloseField: false
        },
        this.optionsNewLine = [
            {
                options: [                
                    { label: "Automatically add paragraphs", value: "Automatically add paragraphs" },
                    { label: "Automatically add <br>", value: "Automatically add <br>" },
                    { label: "No Formatting", value: "No Formatting" },
                ]
            },
        ];
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="message">Message</label><br></br>
                <i className="fa fa-times float-right" 
                    aria-hidden="true" 
                    onClick={(event) => {
                                        this.context.displayComponents.splice(this.props.messageIndex, 1); 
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
                                        (this.state.showMessageComponentFields) ? 
                                            this.setState({showMessageComponentFields: false}) : 
                                            this.setState({showMessageComponentFields: true})
                                    }
                            } 
                ></i>
                <i className="fa fa-copy float-right" 
                    onClick={(event) => {
                                        this.context.displayComponents.splice(this.props.messageIndex, 0, {"field_name": "message"}); 
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                            }
                ></i>
                <input 
                    className="form-control" 
                    type="text" 
                    id="message" 
                    name="message" 
                    style={{display: (this.state.showMessageComponentFields) ? "none" : "block"}} 
                />
                
                {(this.state.showMessageComponentFields) ?
                <div className = "container">
                    <div className="row justify-content-md-center">
                        <div className="col-md-12 text-center">
                            <div className="form-group">
                                <label for="messagelabel">Field Label</label>
                                <input 
                                    className="form-control" 
                                    type="text" 
                                    id="messagelabel" 
                                    name="messagelabel" 
                                    value={ this.context.displayComponents[this.props.messageIndex]["messagelabel"] }
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.messageIndex]["messagelabel"] = event.target.value; 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="messagename">Field Name</label>
                                <input 
                                    className="form-control" 
                                    type="text" 
                                    id="messagename" 
                                    name="messagename" 
                                    value={ this.context.displayComponents[this.props.messageIndex]["messagename"] }
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.messageIndex]["messagename"] = event.target.value; 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="messagerequired">Required</label>
                                <input 
                                    className="form-control" 
                                    type="checkbox" 
                                    id="messagerequired" 
                                    name="messagerequired" 
                                    value={ this.context.displayComponents[this.props.messageIndex]["messagerequired"] }
                                    onClick={(event)=>{ 
                                                        this.context.displayComponents[this.props.messageIndex]["messagerequired"] = event.target.checked; 
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="messagearea" className="mr-2"><b>Message</b></label>
                                <textarea 
                                    className="form-control text-center" 
                                    id="messagearea" 
                                    name="messagearea" rows="4" cols="25"
                                    value={ this.context.displayComponents[this.props.messageIndex]["messagearea"] }
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.messageIndex]["messagearea"] = event.target.value; 
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div> 
                            <div className="form-group">
                                <label><b>New Lines</b></label>
                                <Select 
                                    value={ this.context.displayComponents[this.props.messageIndex]["messagenewlines"] }
                                    options={this.optionsNewLine} 
                                    onChange={(value) => { this.context.displayComponents[this.props.messageIndex]["messagenewlines"] = value; 
                                    console.log("Display Components", this.context.displayComponents); }}>
                                </Select>
                            </div>
                            <div className="form-group">
                                <label for="messageescapehtml"><b>Escape HTML</b></label><br></br>
                                <label className="switch" for="messageareaescapehtml">
                                <input 
                                    type="checkbox" 
                                    id="messageareaescapehtml" 
                                    name="messageareaescapehtml" 
                                    value={ this.context.displayComponents[this.props.messageIndex]["messageareaescapehtml"] }
                                    onClick={(event)=>{
                                                        this.context.displayComponents[this.props.messageIndex]["messageareaescapehtml"] = event.target.checked;  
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
                                <label for="messageareaconditional"><b>Conditional Logic</b></label><br></br>
                                <label className="switch" for="messageareaconditionallogic">
                                <input 
                                    type="checkbox" 
                                    id="messageareaconditionallogic" 
                                    name="messageareaconditionallogic" 
                                    value={ this.context.displayComponents[this.props.messageIndex]["messageareaconditionallogic"] }
                                    onClick={(event)=>{
                                                        this.context.displayComponents[this.props.messageIndex]["messageareaconditionallogic"] = event.target.checked;  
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
                                                id="messageareawrapperattributeswidth" 
                                                name="messageareawrapperattributeswidth" 
                                                value={ this.context.displayComponents[this.props.messageIndex]["messageareawrapperattributeswidth"] }
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.messageIndex]["messageareawrapperattributeswidth"] =event.target.value; 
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
                                                id="messageareawrapperattributesclass" 
                                                name="messageareawrapperattributesclass" 
                                                value={ this.context.displayComponents[this.props.messageIndex]["messageareawrapperattributesclass"] }
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.messageIndex]["messageareawrapperattributesclass"] = event.target.value; 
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
                                                id="messageareawrapperattributesid" 
                                                name="messageareawrapperattributesid" 
                                                value={ this.context.displayComponents[this.props.messageIndex]["messageareawrapperattributesid"] }
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.messageIndex]["messageareawrapperattributesid"] =event.target.value; 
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
                                            (this.state.showMessageComponentFields) ? 
                                                this.setState({showMessageComponentFields: false}) : 
                                                this.setState({showMessageComponentFields: true}); 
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