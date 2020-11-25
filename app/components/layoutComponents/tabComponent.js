import React, { Component } from 'react';
import Select from 'react-select';
import { AppContext } from '../../context.js';

export default class MessageComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showTabComponentFields: false,
            toggleDisplay: "no",
            showCloseField: false
        }
        this.optionsPlacement = [
            {
                options: [
                    { label: "Top aligned", value: "Top aligned"},
                    { label: "Left aligned", value: "Left aligned"}
                ]
            },
        ];
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="tab">Tab</label><br></br>
                <i className="fa fa-times float-right" 
                    aria-hidden="true" 
                    onClick={(event) => {
                                        this.context.displayComponents.splice(this.props.tabIndex, 1); 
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
                                        (this.state.showTabComponentFields) ? 
                                            this.setState({showTabComponentFields: false}) : 
                                            this.setState({showTabComponentFields: true})
                                    }
                            } 
                ></i>
                <i className="fa fa-copy float-right" 
                    onClick={(event) => {
                                        this.context.displayComponents.splice(this.props.tabIndex, 0, {"field_name": "tab"}); 
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                            }
                ></i>
                <input className="form-control" 
                    type="text" 
                    id="tab" 
                    name="tab" 
                    style={{display: (this.state.showTabComponentFields) ? "none" : "block"}} 
                />
                
                {(this.state.showTabComponentFields) ?
                <div className = "container">
                    <div className="row justify-content-md-center">
                        <div className="col-md-12 text-center">
                            <div className="form-group">
                                <label for="tablabel">Field Label</label>
                                <input 
                                    className="form-control" 
                                    type="text" 
                                    id="tablabel" 
                                    name="tablabel" 
                                    value={this.context.displayComponents[this.props.tabIndex]["tabLabel"]}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.tabIndex]["tabLabel"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>  
                            <div className="form-group"> 
                                <label for="tabname">Field Name</label>
                                <input 
                                    className="form-control" 
                                    type="text" 
                                    id="tabname" 
                                    name="tabname" 
                                    value={this.context.displayComponents[this.props.tabIndex]["tabName"]}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.tabIndex]["tabName"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div> 
                            <div className="form-group">
                                <label for="tabrequired">Required</label>
                                <input 
                                    className="form-control" 
                                    type="checkbox" 
                                    id="tabrequired" 
                                    name="tabrequired" 
                                    value={this.context.displayComponents[this.props.tabIndex]["tabRequired"]}
                                    onClick={(event)=>{ 
                                                        this.context.displayComponents[this.props.tabIndex]["tabRequired"] = event.target.checked; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group"> 
                                <label><b>Placement</b></label>
                                <Select 
                                    value={this.context.displayComponents[this.props.tabIndex]["tabPlacement"]}
                                    options={this.optionsPlacement} 
                                    onChange={(value) => { 
                                                        this.context.displayComponents[this.props.tabIndex]["tabPlacement"] = value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents);
                                                    }
                                            }
                                >
                                </Select>
                            </div>
                            <div className="form-group">
                                    <label for="tabendpoint"><b>Endpoint</b></label><br></br>
                                    <label className="switch" for="tabendpoint">
                                    <input 
                                        type="checkbox" 
                                        id="tabendpoint" 
                                        name="tabendpoint" 
                                        value={this.context.displayComponents[this.props.tabIndex]["tabEndPoint"]}
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.tabIndex]["tabEndPoint"] = event.target.checked; 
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
                                    <label for="tabconditional"><b>Conditional Logic</b></label><br></br>
                                    <label className="switch" for="tabconditionallogic">
                                    <input 
                                        type="checkbox" 
                                        id="tabconditionallogic" 
                                        name="tabconditionallogic" 
                                        value={this.context.displayComponents[this.props.tabIndex]["tabConditionalLogic"]}
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.tabIndex]["tabConditionalLogic"] = event.target.checked; 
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
                                            this.setState({ showCloseField: false}); 
                                            (this.state.showTabComponentFields) ? 
                                                this.setState({showTabComponentFields: false}) : 
                                                this.setState({showTabComponentFields: true}); 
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