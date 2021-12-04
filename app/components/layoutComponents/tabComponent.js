import React, { Component } from 'react';
import Select from 'react-select';
import { AppContext } from '../../context.js';
import axios from 'axios';

export default class MessageComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showTabComponentFields: false,
            showSmartView: false,
            showAdvancedView: false,
            toggleDisplay: "no",
            showCloseField: false,
            deletedCustomFieldStatus: false,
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

    async deleteCustomFields(deletedFieldIndex, fieldName){
        if(this.context.groupFields !== null) {
            this.context.groupFields.map(
                (fields, index) => {
                    if(fields.field_index === deletedFieldIndex) {
                        this.state.deletedCustomFieldStatus = true;
                        this.setState({deletedCustomFieldStatus: this.state.deletedCustomFieldStatus});
                    }
                }
            )
            if(this.state.deletedCustomFieldStatus) {
                var formData = new FormData();
                formData.set('action', 'smack_delete_field');
                formData.set('group_name', this.context.addNewFieldGroupPostName);
                formData.set('field_name', fieldName);
                try {
                    const response = await axios({
                        method: 'post',
                        url: ajaxurl,
                        data: formData,
                        config: { headers: { 'Content-Type': 'multipart/form-data' } }
                    });
                    console.log("Delete Field Response", response);
                }        
                catch(e) {
                    console.log("Exception", e);
                }
            }
        }
    }

    render() {
        return(
            <div className="row border rounded mx-auto my-auto" id="text">
                <div className="col-md-10 float-left nopadding"
                    style={{cursor: "pointer"}}
                    onClick={(event)=>{ 
                        if(this.state.showSmartView) {
                            this.setState({showSmartView: false})
                            this.setState({showAdvancedView: false})
                        }
                        else {
                            this.setState({showSmartView: true})
                        }
                    }
                }>
                    <label className="nopadding" for="tab"><i className="fa fa-window-restore float-left ml-3 mr-3" aria-hidden="true"></i><b>Tab: {(this.context.displayComponents[this.props.tabIndex]["tabLabel"] !== undefined) ? this.context.displayComponents[this.props.tabIndex]["tabLabel"] : ""}</b></label><br></br>
                </div>
                <div className="col-md-2 float-right d-flex flex-row-reverse nopadding">
                    {(!this.state.showSmartView) ?
                        <i class="fa fa-caret-down px-2"
                            aria-hidden="true" 
                            style={{cursor: "pointer"}}
                            onClick={(event) => {
                                                    this.setState({showSmartView: true});
                                                }
                                    }
                        ></i> :
                        (this.state.showSmartView) ?
                        <i class="fa fa-caret-up px-2"
                            aria-hidden="true" 
                            style={{cursor: "pointer"}}
                            onClick={(event) => {
                                                this.setState({showSmartView: false, showAdvancedView: false});
                                                }
                                    }
                        ></i>
                    : "" }
                    <i className="fa fa-times-circle px-2"  
                        aria-hidden="true" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                                            this.deleteCustomFields(this.context.displayComponents[this.props.tabIndex].field_index, this.context.displayComponents[this.props.tabIndex].tabName);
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
                    <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                                            this.context.displayComponents.splice(this.props.tabIndex, 0, {"field_name": "tab"}); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                }
                    ></i>
                    <i class="fa fa-arrows px-2" 
                        style={{cursor:"pointer"}}
                        aria-hidden="true"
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
                {(this.state.showSmartView) ?
                <div className="container bg-light justify-content-md-center mt-2 pt-3">
                    <div className="text-center">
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
                            <label className="col-md-4 text-left ml-3 my-auto" for="tabrequired">Mandatory</label>
                            <input 
                                className="form-control" 
                                type="checkbox" 
                                id="tabrequired" 
                                name="tabrequired" 
                                checked={this.context.displayComponents[this.props.tabIndex]["tabRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.tabIndex]["tabRequired"] = event.target.checked; 
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                    console.log("Display Components", this.context.displayComponents); 
                                                }
                                        } 
                            /><br></br>
                        </div>
                        <span>  
                            {(!this.state.showAdvancedView) ?
                                <span className="Advance_expand" onClick={(event)=>{ this.setState({showAdvancedView: true}); }}>Advanced<i className="fa fa-angle-double-down fa-lg px-2 py-2 mx-1 my-1" ></i></span>
                            : (this.state.showAdvancedView) ?
                            <span className="Advance_expand" onClick={(event)=>{ this.setState({showAdvancedView: false}); }}>Advanced<i className="fa fa-angle-double-up fa-lg px-2 py-2 mx-1 my-1" ></i></span>
                            : ""}
                            </span> 
                    </div>
                </div>
                : "" }
                {(this.state.showAdvancedView) ? 
                <div className="container bg-light">
                    <div className="row justify-content-md-center">
                        <div className="col-md-12 text-center">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Placement</b></label>
                                <div className="col-md-8 nopadding">
                                    <Select 
                                    className="text-align-left"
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
                                                                    this.setState({toggleDisplay: "Yes"}); 
                                                                } 
                                                                else {
                                                                    this.setState({toggleDisplay: "No"}); 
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
                            {/* <button 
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
                            </button> */}
                        </div>
                    </div>
                </div>
                : "" } 
            </div>
        );
    }
}