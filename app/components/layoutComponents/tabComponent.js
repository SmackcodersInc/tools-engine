import React, { Component } from 'react';
import Select from 'react-select';
import { AppContext } from '../../context.js';

export default class MessageComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showTabComponentFields: false,
            showSmartView: false,
            showAdvancedView: false,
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
            <div className="border rounded mx-auto my-auto" id="text">
                <div className="float-left">
                    <label className="px-2 py-2 mx-1 my-1" for="tab"><i className="fa fa-window-restore float-left ml-3 mr-4 mt-1" aria-hidden="true"></i><b>Tab</b></label><br></br>
                </div>
                <div className="float-right d-flex flex-row-reverse">
                    {(!this.state.showSmartView) ?
                        <i class="fa fa-caret-down fa-lg px-2 py-2 mx-1 my-1"
                            aria-hidden="true" 
                            onClick={(event) => {
                                                    this.setState({showSmartView: true});
                                                }
                                    }
                        ></i> :
                        (this.state.showSmartView) ?
                        <i class="fa fa-caret-up fa-lg px-2 py-2 mx-1 my-1"
                            aria-hidden="true" 
                            onClick={(event) => {
                                                this.setState({showSmartView: false, showAdvancedView: false});
                                                }
                                    }
                        ></i>
                    : "" }
                    <i className="fa fa-times-circle float-right fa-lg px-2 py-2 mx-1 my-1"  
                        aria-hidden="true" 
                        onClick={(event) => {
                                            this.context.displayComponents.splice(this.props.tabIndex, 1); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                }
                    ></i>
                    {/* <i className="fa fa-pencil-square fa-lg float-right px-2 py-2 mx-1 my-1" 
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
                    ></i> */}
                    <i className="fa fa-clone float-right fa-lg px-2 py-2 mx-1 my-1" 
                        onClick={(event) => {
                                            this.context.displayComponents.splice(this.props.tabIndex, 0, {"field_name": "tab"}); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                }
                    ></i>
                </div>
                <br></br>
                {/* <input className="form-control" 
                    type="text" 
                    id="tab" 
                    name="tab" 
                    style={{display: (this.state.showTabComponentFields) ? "none" : "block"}} 
                />
                
                {(this.state.showTabComponentFields) ? */}
                <div className="container mt-3 pt-3">
                    <div className="row justify-content-md-center">
                        
                        {(this.state.showSmartView) ?
                        <div className="col-md-12 text-center bg-light">
                            <>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="tablabel">Field Label</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="tablabel" 
                                    placeholder="Field Label"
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
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="tabname">Field Name</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="tabname" 
                                    placeholder="Field Name"
                                    name="tabname" 
                                    value={this.context.displayComponents[this.props.tabIndex]["tabName"]}
                                    onClick = {(event) => {
                                        console.log("Text Name", this.context.displayComponents[this.props.tabIndex]["tabName"]);
                                        if(this.context.displayComponents[this.props.tabIndex]["tabName"] === "" || this.context.displayComponents[this.props.tabIndex]["tabName"] === undefined) {
                                            this.context.displayComponents[this.props.tabIndex]["tabName"] = this.context.displayComponents[this.props.tabIndex]["tabLabel"].toLowerCase().replace(/ /g,"_");
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                    }}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.tabIndex]["tabName"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div> 
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="tabrequired">Required</label>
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
                            <span>------------------Advanced </span>
                                {(!this.state.showAdvancedView) ?
                                    <i className="fa fa-caret-down fa-lg px-2 py-2 mx-1 my-1" onClick={(event)=>{ this.setState({showAdvancedView: true}); }}></i>
                                : (this.state.showAdvancedView) ?
                                    <i className="fa fa-caret-up fa-lg px-2 py-2 mx-1 my-1" onClick={(event)=>{ this.setState({showAdvancedView: false}); }}></i>
                                : ""}
                                <span>--------------------</span>
                                    
                            </> 
                            </div>
                            : "" }
                            {(this.state.showAdvancedView) ? 
                            <div className="col-md-12 text-center bg-light">
                            <>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Placement</b></label>
                                <Select 
                                    className="col-md-8"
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
                            <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto" for="tabendpoint"><b>Endpoint</b></label><br></br>
                                    <div className="col-md-8 mx-auto my-auto">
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
                            </div>
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto" for="tabconditional"><b>Conditional Logic</b></label><br></br>
                                    <div className="col-md-8 mx-auto my-auto">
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
                            </div> */}
                            <button 
                                type="button" 
                                className="btn btn-light btn-sm border float-right text-center" 
                                style={{backgroundColor: "#00a699",color: "white"}}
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
                            </> 
                            </div>: "" } 
                        </div>
                    </div>
                </div>
            
        );
    }
}