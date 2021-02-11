import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import axios from 'axios';

export default class CheckboxComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showCheckboxComponentFields: false,
            showSmartView: false,
            showAdvancedView: false,
            allowCustom: "no",
            toggle: "no",
            deletedCustomSubFieldStatus: false,
            showCloseField: false
        }
    }

    async deleteCustomFields(deletedFieldIndex, fieldName){
        this.context.groupFields.map(
            (fields, index) => {
                if(fields.field_index === deletedFieldIndex) {
                    this.state.deletedCustomSubFieldStatus = true;
                    this.setState({deletedCustomSubFieldStatus: this.state.deletedCustomSubFieldStatus});
                }
            }
        )
        if(this.state.deletedCustomSubFieldStatus) {
            var formData = new FormData();
            formData.set('action', 'smack_delete_sub_field');
            formData.set('group_name', this.context.addNewFieldGroupName);
            formData.set('field_name', fieldName);
            formData.set('type', 'group');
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


    componentDidMount(){
        if(this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxVertical"] == undefined){
            this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxVertical"] = true; 
            this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxHorizontal"] = false;
            this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxLayout"] =  [   
                {"vertical": this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxVertical"]},
                {"horizontal": this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxHorizontal"]},
            ]
            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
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
                    }
                >                
                    <label className="nopadding" for="checkbox"><i className="fa fa-check-square float-left ml-3 mr-3" aria-hidden="true"></i><b>Checkbox: {(this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxLabel"] !== undefined) ? this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxLabel"] : ""}</b></label><br></br>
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
                                                this.deleteCustomFields(this.context.displayRepeaterComponents[this.props.checkboxIndex].field_index, this.context.displayRepeaterComponents[this.props.checkboxIndex].checkboxName);
                                                this.context.displayRepeaterComponents.splice(this.props.checkboxIndex, 1); 
                                                this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                            }
                                }
                    />
                    {/* <i className="fa fa-pencil-square fa-lg float-right px-2 py-2 mx-1 my-1"
                        aria-hidden="true" 
                        onClick={(event) => { 
                                                if(this.state.showCloseField) { 
                                                    this.setState({showCloseField: false}); 
                                                } 
                                                else { 
                                                    this.setState({showCloseField: true}); 
                                                } 
                                                (this.state.showCheckboxComponentFields) ? 
                                                    this.setState({showCheckboxComponentFields: false}) : 
                                                    this.setState({showCheckboxComponentFields: true})
                                            }
                                } 
                    /> */}
                    <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                                                this.context.displayRepeaterComponents.splice(this.props.checkboxIndex, 0, {"field_name": "checkbox"}); 
                                                this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                            }
                                }
                    />
                </div>
                <br></br>
                {/* <input type="text" 
                        className="form-control" 
                        id="checkbox" 
                        name="checkbox" 
                        style={{display: (this.state.showCheckboxComponentFields) ? "none" : "block"}} 
                />
                {(this.state.showCheckboxComponentFields) ? */}
                {(this.state.showSmartView) ?
                <div className="container bg-light justify-content-md-center mt-2 pt-3">
                    <div className="text-center">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="checkboxlabel"><b>Field Label</b></label>
                            <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="checkboxlabel" 
                                    name="checkboxlabel"
                                    placeholder="Field Label"
                                    value={ this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxLabel"] } 
                                    onChange={(event) =>    {
                                                                this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxLabel"] = event.target.value; 
                                                                this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                                console.log("Display Components", this.context.displayRepeaterComponents); 
                                                            }
                                            }
                            />
                            <br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="checkboxname"><b>Field Name</b></label>
                            <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="checkboxname" 
                                    name="checkboxname"
                                    placeholder="Field Name"
                                    value={ this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxName"] } 
                                    onClick = {(event) => {
                                        console.log("Text Name", this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxName"]);
                                        if(this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxName"] === "" || this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxName"] === undefined) {
                                            this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxName"] = this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxLabel"].toLowerCase().replace(/ /g,"_");
                                            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                        }
                                    }}
                                    onChange={(event) =>    {
                                                                this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxName"] = event.target.value; 
                                                                this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                                console.log("Display Components", this.context.displayRepeaterComponents); 
                                                            }
                                            }
                            />
                            <br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="checkboxrequired"><b>Mandatory</b></label>
                            <input 
                                    className="mt-1 ml-2"
                                    type="checkbox" 
                                    id="checkboxrequired" 
                                    name="checkboxrequired" 
                                    checked={ this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxRequired"] }
                                    onClick={(event)=>  { 
                                                            this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxRequired"] = event.target.checked; 
                                                            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                            console.log("Display Components", this.context.displayRepeaterComponents);
                                                        }
                                            } 
                            />
                            <br></br>
                        </div> 
                        <span>------------------Advanced </span>
                            {(!this.state.showAdvancedView) ?
                                <i className="fa fa-caret-down fa-lg px-2 py-2 mx-1 my-1" onClick={(event)=>{ this.setState({showAdvancedView: true}); }}></i>
                            : (this.state.showAdvancedView) ?
                                <i className="fa fa-caret-up fa-lg px-2 py-2 mx-1 my-1" onClick={(event)=>{ this.setState({showAdvancedView: false}); }}></i>
                            : ""}
                        <span>--------------------</span>
                    </div>
                </div>
                : "" }
                {(this.state.showAdvancedView) ? 
                <div className="container bg-light">
                    <div className="row justify-content-md-center">
                        <div className="col-md-12 text-center ">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="checkboxinstructions" className="col-md-4 text-left ml-3 my-auto"><b>Instructions</b></label>
                                <textarea 
                                            className="form-control col-md-8" 
                                            id="checkboxinstructions" 
                                            name="checkboxinstructions" 
                                            rows="4" 
                                            cols="25"
                                            value={ this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxInstructions"] } 
                                            onChange={(event)=>  { 
                                                                    this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxInstructions"] = event.target.value;
                                                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                                    console.log("Display Components", this.context.displayRepeaterComponents); 
                                                                }
                                                    } 
                                />
                                <br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Choices</b></label>
                                <textarea 
                                            className="form-control col-md-8" 
                                            id="checkoxTextarea2" 
                                            rows="3"
                                            value={ this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxChoices"] } 
                                            placeholder="Enter each choice on a new line."
                                            onChange={(event)=> {
                                                                    this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxChoices"] = event.target.value; 
                                                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                                    console.log("Display Components", this.context.displayRepeaterComponents);
                                                                }
                                                    }
                                />
                            </div>
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Allow 'custom' values to be added</b></label>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch">
                                        <input type="checkbox"
                                                checked= { this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxAllowCustom"] } 
                                                onClick={(event)=>  {   
                                                                        this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxAllowCustom"] = event.target.checked;
                                                                        console.log("Display Components", this.context.displayRepeaterComponents);
                                                                        if(event.target.checked){
                                                                            this.setState({allowCustom: "yes"});                                                                            
                                                                        } 
                                                                        else { 
                                                                            this.setState({allowCustom: "no"}); 
                                                                        } 
                                                                    }
                                                        }
                                        />
                                        <span className="slider" style={{textAlign: (this.state.allowCustom == "yes") ? "left" : "right"}}>{this.state.allowCustom} </span>                                    
                                    </label> 
                                </div> 
                            </div> */}
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Default Value</b></label>
                                <textarea 
                                            className="form-control col-md-8"
                                            id="checkboxTextarea3" 
                                            rows="3"
                                            value={ this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxDefaultValue"] } 
                                            onChange={(event) =>    {
                                                                        this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxDefaultValue"] = event.target.value;
                                                                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                                        console.log("Display Components", this.context.displayRepeaterComponents);
                                                                    }
                                                    }
                                />
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Layout</b></label><br></br>
                                    <input 
                                            type="radio" 
                                            className="mr-2 my-auto"
                                            id="verticalcheckbox" 
                                            //checked={ this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxVertical"] } 
                                            checked={(this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxVertical"] == undefined) ? true : this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxVertical"] } 
                                            onClick={(event)=> {
                                                                
                                                                    if(event.target.checked){ 
                                                                        this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxVertical"] = event.target.checked; 
                                                                        this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxHorizontal"] = false;
                                                                        this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxLayout"] =  [   
                                                                            {"vertical": this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxVertical"]},
                                                                            {"horizontal": this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxHorizontal"]},
                                                                        ]
                                                                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                                        console.log("Display Components", this.context.displayRepeaterComponents);  
                                                                    } 
                                                                }
                                                    }
                                    />
                                    <label className="my-auto" for="verticalcheckbox">Vertical</label>
                                    <input 
                                            type="radio" 
                                            className="mr-2 ml-2 my-auto"
                                            id="horizontalcheckbox" 
                                            checked={ this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxHorizontal"] }
                                            onClick={(event)=> { 
                                                                    if(event.target.checked){
                                                                        this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxVertical"] = false; 
                                                                        this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxHorizontal"] = event.target.checked;
                                                                        this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxLayout"] =  [   
                                                                            {"vertical": this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxVertical"]},
                                                                            {"horizontal": this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxHorizontal"]},
                                                                        ]
                                                                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                                                                        console.log("Display Components", this.context.displayRepeaterComponents); 
                                                                    } 
                                                                }
                                                    }
                                    />
                                    <label className="my-auto" for="horizontalcheckbox">Horizontal</label>                                   
                            </div>
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Toggle</b></label>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch">
                                        <input type="checkbox"
                                                checked={ this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxToggle"] } 
                                                onClick={(event)=>  {
                                                                        this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxToggle"] = event.target.checked;
                                                                        console.log("Display Components", this.context.displayRepeaterComponents);
                                                                        if(event.target.checked){
                                                                            this.setState({toggle: "yes"}); 
                                                                            
                                                                        } 
                                                                        else {
                                                                            this.setState({toggle: "no"}); 
                                                                        } 
                                                                    }
                                                        }
                                        />
                                        <span className="slider" style={{textAlign: (this.state.toggle == "yes") ? "left" : "right"}}>{this.state.toggle}</span>     
                                    </label>
                                </div>
                            </div> */}
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Return Value</b></label><br></br>
                                    <input 
                                        type="radio" 
                                        className="mt-1 ml-2"
                                        id="valuecheckbox" 
                                        value="valuecheckbox"
                                        checked={ this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxValue"] } 
                                        onClick={(event) => { 
                                                                if(event.target.checked) { 
                                                                    this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxValue"] = event.target.checked; 
                                                                    this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxLabel"] = false; 
                                                                    this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxBoth"] = false; 
                                                                    this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxReturnFormat"] =  [   
                                                                        {"value": this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxValue"]},
                                                                        {"label": this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxLabel"]},
                                                                        {"bothArray": this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxBoth"]}
                                                                    ]
                                                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                                    console.log("Display Components", this.context.displayRepeaterComponents);
                                                                    // this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxreturn"] = [{"value" : this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxvalue"]}, {"label": this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxlabel"]}, {"bothArray": this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxboth"]} ]; this.context.setReturnValueCheckBoxArray(this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxreturn"]); } }}/>
                                                                }
                                                            }
                                                }
                                    />
                                    <label for="valuecheckbox">Value</label>
                                    <input 
                                        type="radio" 
                                        className="mt-1 ml-2"
                                        id="labelcheckbox" 
                                        value="valuecheckbox"
                                        checked={ this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxLabel"] } 
                                        onClick={(event) => { 
                                                                if(event.target.checked) { 
                                                                    this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxValue"] = false;
                                                                    this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxLabel"] = event.target.checked; 
                                                                    this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxBoth"] = false; 
                                                                    this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxReturnFormat"] =  [   
                                                                        {"value": this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxValue"]},
                                                                        {"label": this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxLabel"]},
                                                                        {"bothArray": this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxBoth"]}
                                                                    ]                                                                        
                                                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                                    console.log("Display Components", this.context.displayRepeaterComponents);
                                                                    // this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxreturn"] = [{"value" : this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxvalue"]}, {"label": this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxlabel"]}, {"bothArray": this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxboth"]} ]; this.context.setReturnValueCheckBoxArray(this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxreturn"]); 
                                                                }
                                                            }
                                                }
                                    />                                                                    
                                    <label for="labelcheckbox">Label</label>
                                    <input 
                                            type="radio" 
                                            className="mt-1 ml-2"
                                            id="botharraycheckbox" 
                                            value="valuecheckbox" 
                                            checked={ this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxBoth"] } 
                                            onClick={(event) => { 
                                                                    if(event.target.checked) { 
                                                                        this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxValue"] = false; 
                                                                        this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxLabel"] = false; 
                                                                        this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxBoth"] = event.target.checked;
                                                                        this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxReturnFormat"] =  [   
                                                                            {"value": this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxValue"]},
                                                                            {"label": this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxLabel"]},
                                                                            {"bothArray": this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxBoth"]}
                                                                        ]
                                                                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                                        console.log("Display Components", this.context.displayRepeaterComponents);
                                                                        // this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxreturn"] = [{"value" : this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxvalue"]}, {"label": this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxlabel"]}, {"bothArray": this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxboth"]} ]; this.context.setReturnValueCheckBoxArray(this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxreturn"]); 
                                                                    } 
                                                                }
                                                    } 
                                    />
                                    <label for="botharraycheckbox">Both (Array)</label>
                            </div> */}
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Conditional Logic</b></label>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch">
                                        <input type="checkbox"
                                                checked={ this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxConditionalLogic"] } 
                                                onClick={(event)=>  { 
                                                                        this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxConditionalLogic"] = event.target.checked;
                                                                        console.log("Display Components", this.context.displayRepeaterComponents); 
                                                                        if(event.target.checked){
                                                                            this.setState({conditionalLogic: "yes"});                                                              
                                                                        }
                                                                        else {
                                                                            this.setState({conditionalLogic: "no"}); 
                                                                        } 
                                                                    }
                                                        }
                                        />
                                        <span className="slider" style={{textAlign: (this.state.conditionalLogic == "yes") ? "left" : "right"}}>{this.state.conditionalLogic}</span>  
                                    </label>
                                </div>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Wrapper Attributes</b></label><br></br>
                                    <div className="col-md-8 d-flex">
                                        <div className="ml-2">
                                            <label className="border mb-0">width</label>
                                                <input className="form-control" 
                                                        type="number" 
                                                        id="checkboxwrapperattributeswidth" 
                                                        name="checkboxwrapperattributeswidth"
                                                        value={ this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxWrapperAttributesWidth"] } 
                                                        onChange={(event)=> { 
                                                                                this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxWrapperAttributesWidth"] = event.target.value; 
                                                                                this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxWrapperAttributes"] =  [   
                                                                                    {"width": this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxWrapperAttributesWidth"]},
                                                                                    {"class": this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxWrapperAttributesClass"]},
                                                                                    {"id": this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxWrapperAttributesId"]}
                                                                                ]
                                                                                this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                                                console.log("Display Components", this.context.displayRepeaterComponents);
                                                                            }
                                                                }
                                                />
                                            <label className="border mb-0 ">%</label><br></br>
                                        </div>
                                        <div className="ml-2">
                                            <label className="border mb-0">class</label>
                                                <input className="form-control" 
                                                        type="text" 
                                                        id="checkboxwrapperattributesclass" 
                                                        name="checkboxwrapperattributesclass"
                                                        value={ this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxWrapperAttributesClass"] } 
                                                        onChange={(event)=> { 
                                                                                this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxWrapperAttributesClass"] = event.target.value;
                                                                                this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxWrapperAttributes"] =  [   
                                                                                    {"width": this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxWrapperAttributesWidth"]},
                                                                                    {"class": this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxWrapperAttributesClass"]},
                                                                                    {"id": this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxWrapperAttributesId"]}
                                                                                ]
                                                                                this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                                                console.log("Display Components", this.context.displayRepeaterComponents);
                                                                            }
                                                                }
                                                />
                                                <br></br>
                                        </div>
                                        <div className="ml-2">
                                            <label className="border mb-0">id</label>
                                                <input className="form-control" 
                                                        type="text" 
                                                        id="checkboxwrapperattributesid" 
                                                        name="checkboxwrapperattributesid"
                                                        value={ this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxWrapperAttributesId"] } 
                                                        onChange={(event)=> { 
                                                                                this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxWrapperAttributesId"] = event.target.value;
                                                                                this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxWrapperAttributes"] =  [   
                                                                                    {"width": this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxWrapperAttributesWidth"]},
                                                                                    {"class": this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxWrapperAttributesClass"]},
                                                                                    {"id": this.context.displayRepeaterComponents[this.props.checkboxIndex]["checkboxWrapperAttributesId"]}
                                                                                ]
                                                                                this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                                                console.log("Display Components", this.context.displayRepeaterComponents);
                                                                            }
                                                                }
                                                />
                                        </div>
                                    </div>
                            </div>    */}
                            {/* <button 
                                    type="button" 
                                    style={{backgroundColor: "#00a699",color: "white"}}
                                    className="btn btn-light btn-sm border float-right text-center" 
                                    onClick={(event)=>  { 
                                                            this.setState({ showCloseField: false}); 
                                                            (this.state.showCheckboxComponentFields) ? 
                                                                this.setState({showCheckboxComponentFields: false}) : 
                                                                this.setState({showCheckboxComponentFields: true}); 
                                                        }
                                            } 
                            >
                                Close Field
                            </button>   */}
                        </div>     
                    </div>
                </div>
                :"" }  
            </div>
            
        );
    }
}