import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import Select from 'react-select';

export default class SelectComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showSelectComponentFields: false,
            allowNull: "no",
            selectMultipleValues: "no",
            conditionalLogic: "no",
            stylisedUI: "no",
            showCloseField: false
        }
        this.optionsReturnFormat = [
            {
                options: [
                    { label: "Value", value: "Value" },
                    { label: "Label", value: "Label"},
                    { label: "Both (Array)", value: "Both (Array)" }
                ]
            }
        ];
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="select">Select</label><br></br>
                <i class="fa fa-times float-right" aria-hidden="true" onClick={(event) => {this.context.displayComponents.splice(this.props.selectIndex, 1); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <i className="fa fa-pencil float-right" aria-hidden="true" onClick={(event) => { if(this.state.showCloseField) { this.setState({showCloseField: false}); } else { this.setState({showCloseField: true}); } (this.state.showSelectComponentFields) ? this.setState({showSelectComponentFields: false}) : this.setState({showSelectComponentFields: true})}} ></i>
                <i class="fa fa-copy float-right" onClick={(event) => {this.context.displayComponents.splice(this.props.selectIndex, 0, {"field_name": "select"}); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <input type="text" className="form-control" id="select" name="select" style={{display: (this.state.showSelectComponentFields) ? "none" : "block"}} />
                {(this.state.showSelectComponentFields) ?
                <div className="container">
                    <div className="row justify-content-md-center">
                        <div className="col-md-12 text-center">
                            <div className="form-group">
                                <label for="selectlabel"><b>Field Label</b></label>
                                <input className="form-control" type="text" id="selectlabel" name="selectlabel" onChange={(event) => {this.context.displayComponents[this.props.selectIndex]["selectlabel"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                            </div>
                            <div className="form-group">
                                <label for="selectname"><b>Field Name</b></label>
                                <input className="form-control" type="text" id="selectname" name="selectname" onChange={(event) => {this.context.displayComponents[this.props.selectIndex]["selectname"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                            </div>
                            <div class="form-group">
                                <label for="selectinstructions" className="mr-2"><b>Instructions</b></label>
                                <textarea className="form-control text-center" id="radiobuttoninstructions" name="radiobuttoninstructions" rows="4" cols="25" onClick={(event)=>{ this.context.displayComponents[this.props.radioButtonIndex]["radiobuttoninstructions"] = event.target.value; console.log("Display Components", this.context.displayComponents); }} /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="selectrequired"><b>Required</b></label>
                                <input className="form-control" type="checkbox" id="selectrequired" name="selectrequired" onClick={(event)=>{ this.context.displayComponents[this.props.selectIndex]["selectrequired"] = event.target.checked; console.log("Display Components", this.context.displayComponents);}} /><br></br>
                            </div>
                            <div className="form-group">
                                <label><b>Choices</b></label>
                                <textarea class="form-control rounded-0" id="selectTextarea2" rows="3" onChange={(event)=>{this.context.displayComponents[this.props.selectIndex]["selectchoices"] = event.target.value; console.log("Display Components", this.context.displayComponents);}}></textarea>
                            </div>
                            <div className="form-group">
                                <label><b>Default Value</b></label>
                                <textarea class="form-control rounded-0" id="selectTextarea3" rows="3"  onChange={(event)=>{this.context.displayComponents[this.props.selectIndex]["selectdefaultValue"] = event.target.value; this.context.setDefaultValueSelectArray(this.context.displayComponents[this.props.selectIndex]["selectdefaultValue"]); }}></textarea>
                            </div>
                            <div className="form-group">
                                <label><b>Allow Null?</b></label>
                                <label className="switch">
                                    <input type="checkbox" onClick={(event)=>{if(event.target.checked){this.setState({allowNull: "yes"}); this.context.displayComponents[this.props.selectIndex]["selectallowNull"] = 1; this.context.setAllowNullSelectArray(this.context.displayComponents[this.props.selectIndex]["selectallowNull"] ); } else {this.setState({allowNull: "no"}); this.context.displayComponents[this.props.selectIndex]["selectallowNull"]  = 0; this.context.setAllowNullSelectArray(this.context.displayComponents[this.props.selectIndex]["selectallowNull"] ); }  }}/>
                                    <span className="slider" style={{textAlign: (this.state.allowNull == "yes") ? "left" : "right"}}>{this.state.allowNull}</span>
                                </label>
                            </div>
                            <div className="form-group">
                                <label><b>Select multiple values?</b></label>
                                <label className="switch">
                                    <input type="checkbox" onClick={(event)=>{if(event.target.checked){this.setState({selectMultipleValues: "yes"}); this.context.displayComponents[this.props.selectIndex]["selectMultipleValues"] = 1; this.context.setSelectMultipleValuesSelectArray(this.context.displayComponents[this.props.selectIndex]["selectMultipleValues"]); } else {this.setState({selectMultipleValues: "no"}); this.context.displayComponents[this.props.selectIndex]["selectMultipleValues"] = 0; this.context.setSelectMultipleValuesSelectArray(this.context.displayComponents[this.props.selectIndex]["selectMultipleValues"]); }  }}/>
                                    <span className="slider" style={{textAlign: (this.state.selectMultipleValues == "yes") ? "left" : "right"}}>{this.state.selectMultipleValues}</span>
                                </label>
                            </div>
                            <div className="form-group">
                                <label><b>Stylised UI</b></label>
                                <label className="switch">
                                    <input type="checkbox" onClick={(event)=>{if(event.target.checked){this.setState({stylisedUI: "yes"}); this.context.displayComponents[this.props.selectIndex]["selectstylisedUI"] = 1; this.context.setStylisedUiSelectArray(this.context.displayComponents[this.props.selectIndex]["selectstylisedUI"]); } else {this.setState({stylisedUI: "no"}); this.context.displayComponents[this.props.selectIndex]["selectstylisedUI"] = 0; this.context.setStylisedUiSelectArray(this.context.displayComponents[this.props.selectIndex]["selectstylisedUI"]); } }}/>
                                    <span className="slider" style={{textAlign: (this.state.stylisedUI == "yes") ? "left" : "right"}}>{this.state.stylisedUI}</span>
                                </label>
                            </div>
                            <div className="form-group">
                                <label><b>Return Format</b></label>
                                <Select value={this.context.displayComponents[this.props.selectIndex]["selectreturnFormat"]} options={this.optionsReturnFormat} onChange={(value) => {this.context.displayComponents[this.props.selectIndex]["selectreturnFormat"] = value; this.context.setReturnFormatSelectArray(this.context.displayComponents[this.props.selectIndex]["selectreturnFormat"]); }}></Select>
                            </div>
                            <div className="form-group">
                                <label><b>Conditional Logic</b></label>
                                <label className="switch">
                                    <input type="checkbox" onClick={(event)=>{if(event.target.checked){this.setState({conditionalLogic: "yes"}); this.context.displayComponents[this.props.selectIndex]["selectconditionalLogic"] = 1; this.context.setConditionalLogicSelectArray(this.context.displayComponents[this.props.selectIndex]["selectconditionalLogic"]); } else {this.setState({conditionalLogic: "no"}); this.context.displayComponents[this.props.selectIndex]["selectconditionalLogic"] = 0; this.context.setConditionalLogicSelectArray(this.context.displayComponents[this.props.selectIndex]["selectconditionalLogic"]); }  }}/>
                                    <span className="slider" style={{textAlign: (this.state.conditionalLogic == "yes") ? "left" : "right"}}>{this.state.conditionalLogic}</span>
                                </label>
                            </div>
                            <div className="form-group">
                                <label><b>Wrapper Attributes</b></label>
                                <div className="d-flex">
                                    <div className="ml-5">
                                        <label className="border mb-0">width</label>
                                            <input className="form-control" type="number" onBlur={(event)=>{if(this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributesWidth"] == "") { console.log("width"); this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributes"] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var width = {"width" : event.target.value}; this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributes"][0] = width; this.context.setWrapperAttributesRadioButtonArray(this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributes"]); }}></input>
                                        <label className="border mb-0 ">%</label><br></br>
                                    </div>
                                    <div className="ml-5">
                                        <label className="border mb-0">class</label>
                                        <input className="form-control" type="text" onBlur={(event)=>{ if(this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributesClass"] == "") { console.log("class"); this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributes"] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var classWrapper = {"class" : event.target.value}; this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributes"][1] = classWrapper; this.context.setWrapperAttributesRadioButtonArray(this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributes"]); }}></input>
                                    </div>
                                    <div className="ml-5">
                                        <label className="border mb-0">id</label>
                                        <input className="form-control" type="text" onBlur={(event)=>{ if(this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributesId"] == "") { console.log("id"); this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributes"] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var id = {"id" : event.target.value}; this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributes"][2] = id; this.context.setWrapperAttributesRadioButtonArray(this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributes"]); }}></input>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                : "" }
                {(this.state.showCloseField) ?
                <button type="button" className="btn btn-light btn-sm border float-bottom text-center" onClick={(event)=>{ this.setState({ showCloseField: false}); (this.state.showSelectComponentFields) ? this.setState({showSelectComponentFields: false}) : this.setState({showSelectComponentFields: true}); }} >Close Field</button>
                : "" }
            </div> 
        );
    }
}