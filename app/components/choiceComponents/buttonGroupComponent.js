import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class ButtonGroupComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showButtonGroupComponentFields: false,
            showCloseField: false,
            conditionalLogic: "no",
            allowNullButtonGroup: "no",
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="buttongroup">Button Group</label><br></br>
                <i class="fa fa-times float-right" aria-hidden="true" onClick={(event) => {this.context.displayComponents.splice(this.props.buttonGroupIndex, 1); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <i className="fa fa-pencil float-right" aria-hidden="true" onClick={(event) => { if(this.state.showCloseField) { this.setState({showCloseField: false}); } else { this.setState({showCloseField: true}); } (this.state.showButtonGroupComponentFields) ? this.setState({showButtonGroupComponentFields: false}) : this.setState({showButtonGroupComponentFields: true})}} ></i>
                <i class="fa fa-copy float-right" onClick={(event) => {this.context.displayComponents.splice(this.props.buttonGroupIndex, 0, {"field_name": "buttongroup"}); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <input className="form-control" type="text" id="buttongroup" name="buttongroup" style={{display: (this.state.showButtonGroupComponentFields) ? "none" : "block"}} />
                {(this.state.showButtonGroupComponentFields) ?
                    <div className="container">
                        <div className="row justify-content-md-center">
                            <div className="col-md-12 text-center">
                                <div className="form-group">
                                    <label for="buttongrouplabel"><b>Field Label</b></label>
                                    <input className="form-control" type="text" id="buttongrouplabel" name="buttongrouplabel" onChange={(event) => {this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupLabel"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                                </div>
                                <div className="form-group">
                                    <label for="buttongroupname"><b>Field Name</b></label>
                                    <input className="form-control" type="text" id="buttongroupname" name="buttongroupname" onChange={(event) => {this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupName"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                                </div>
                                <div class="form-group">
                                    <label for="buttongroupinstructions" className="mr-2"><b>Instructions</b></label>
                                    <textarea className="form-control text-center" id="buttongroupinstructions" name="buttongroupinstructions" rows="4" cols="25" onClick={(event)=>{ this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupInstructions"] = event.target.value; console.log("Display Components", this.context.displayComponents); }} /><br></br>
                                </div>
                                <div className="form-group">
                                    <label for="buttongrouprequired"><b>Required</b></label>
                                    <input className="form-control" type="checkbox" id="buttongrouprequired" name="buttongrouprequired" onClick={(event)=>{ this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupRequired"] = event.target.checked; console.log("Display Components", this.context.displayComponents);}} /><br></br>
                                </div> 
                                <div className="form-group">
                                    <label><b>Choices</b></label>
                                    <textarea class="form-control rounded-0" id="buttongroupTextarea" rows="3" onChange={(event)=>{this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupRequired"] = event.target.value; this.context.setChoicesButtonGroupArray(this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupRequired"]); }}></textarea>
                                </div>
                                <div className="form-group">
                                    <label><b>Allow Null?</b></label> 
                                    <label className="switch">
                                        <input 
                                            type="checkbox" 
                                            onClick={(event)=>{
                                                        if(event.target.checked){
                                                            this.setState({allowNullButtonGroup: "yes"}); 
                                                            this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupAllowNull"] = 1; 
                                                            this.context.setAllowNullButtonGroupArray(this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupAllowNull"]); 
                                                        } else {
                                                            this.setState({allowNullButtonGroup: "no"}); 
                                                            this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupAllowNull"] = 0; 
                                                            this.context.setAllowNullButtonGroupArray(this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupAllowNull"]); 
                                                        } 
                                                    }}
                                        />
                                        <span className="slider" style={{textAlign: (this.state.allowNullButtonGroup == "yes") ? "left" : "right"}}>{this.state.allowNullButtonGroup}</span>  
                                    </label>
                                </div>
                                <div className="form-group">
                                    <label><b>Default Value</b></label>
                                    <input 
                                        className="form-control" 
                                        type="text" 
                                        id="defaultvalue" 
                                        onChange={(event) => {
                                                    this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupDefaultValue"] = event.target.value; 
                                                    this.context.setDefaultValueButtonGroupArray(this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupDefaultValue"])
                                                    }
                                                }> 
                                    </input>
                                </div>
                                <div className="form-group">
                                    <label><b>Layout</b></label><br></br>
                                    <>
                                        <input 
                                            type="radio" 
                                            id="horizontalbuttongroup"  
                                            value="horizontalbuttongroup" 
                                            value={(this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupDefaultValue"] == 1) ? true : false} 
                                            onClick={(event)=>{
                                                            if(event.target.checked){ 
                                                                this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupHorizontal"] = 1; 
                                                                this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupVertical"] = 0; 
                                                                this.context.setHorizontalButtonGroupArray(this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupHorizontal"]);  
                                                                this.context.setVerticalButtonGroupArray(this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupVertical"]); 
                                                                this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupLayout"] = [ 
                                                                                                                                                    {"vertical": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupVertical"]}, 
                                                                                                                                                    {"horizontal": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupHorizontal"]} 
                                                                                                                                                ]; 
                                                                this.context.setLayoutButtonGroupArray(this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupLayout"]); 
                                                            } }
                                                    }  
                                        />
                                        <label for="horizontalbuttongroup">Horizontal</label>
                                    </>
                                    <>
                                        <input 
                                            type="radio" 
                                            id="verticalbuttongroup" 
                                            value="verticalbuttongroup" 
                                            value={(this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupVertical"] == 1) ? true : false} 
                                            onClick={(event)=>{
                                                            if(event.target.checked){ 
                                                                this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupVertical"] = 1; 
                                                                this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupHorizontal"] = 0; 
                                                                this.context.setVerticalButtonGroupArray(this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupVertical"]); 
                                                                this.context.setHorizontalButtonGroupArray(this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupHorizontal"]); 
                                                                this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupLayout"] = [ 
                                                                                                                {"vertical": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupVertical"]}, 
                                                                                                                {"horizontal": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupHorizontal"]} 
                                                                                                                ]; 
                                                                this.context.setLayoutButtonGroupArray(this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupLayout"]); 
                                                            } }
                                                        } 
                                        />
                                        <label for="verticalbuttongroup">Vertical</label>
                                    </>
                                </div>
                                <div className="form-group">
                                    <label><b>Return Value</b></label><br></br>
                                    <>
                                        <input 
                                            type="radio" 
                                            id="valuebuttongroup"  
                                            value="valuebuttongroup" 
                                            checked={(this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupValue"] == 1) ? true : false} 
                                            onClick={(event) => { 
                                                                    if(event.target.checked) { 
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupValue"] = 1; 
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupLabel"] = 0; 
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupBoth"] = 0; 
                                                                        this.context.setValueButtonGroupArray(this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupValue"]); 
                                                                        this.context.setLabelButtonGroupArray(this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupLabel"]); 
                                                                        this.context.setBothArrayButtonGroupArray(this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupBoth"]); 
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnValue"] = [
                                                                                                                                                            {"value" : this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupValue"]}, 
                                                                                                                                                            {"label": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupLabel"]}, 
                                                                                                                                                            {"bothArray": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupBoth"]} 
                                                                                                                                                        ]; 
                                                                        this.context.setReturnValueButtonGroupArray(this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnValue"]); 
                                                                    } 
                                                                }
                                                    } 
                                        />
                                        <label for="valuebuttongroup">Value</label>
                                    </>
                                    <>
                                        <input 
                                            type="radio" 
                                            id="idbuttongroup"  
                                            value="idbuttongroup" 
                                            checked={(this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupLabel"] == 1) ? true : false} 
                                            onClick={(event) => { 
                                                                    if(event.target.checked) { 
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupLabel"] = 1; 
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupBoth"] = 0; 
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupValue"] = 0; 
                                                                        this.context.setLabelButtonGroupArray(this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupLabel"]); 
                                                                        this.context.setBothArrayButtonGroupArray(this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupBoth"]); 
                                                                        this.context.setValueButtonGroupArray(this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupValue"]); 
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnValue"] = [
                                                                                                                            {"value" : this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupValue"]}, 
                                                                                                                            {"label": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupLabel"]}, 
                                                                                                                            {"bothArray": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupBoth"]} 
                                                                                                                        ]; 
                                                                        this.context.setReturnValueButtonGroupArray(this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnValue"]); 
                                                                    } 
                                                                }
                                                    }
                                        />
                                        <label for="idbuttongroup">Label</label>
                                    </>
                                    <>
                                        <input 
                                            type="radio" 
                                            id="botharraybuttongroup"  
                                            value="botharraybuttongroup"  
                                            checked={(this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupBoth"] == 1) ? true : false} 
                                            onClick={(event) => { 
                                                                    if(event.target.checked) { 
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupBoth"] = 1; 
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupValue"] = 0; 
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupLabel"] = 0; 
                                                                        this.context.setBothArrayButtonGroupArray(this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupBoth"]); 
                                                                        this.context.setValueButtonGroupArray(this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupValue"]); 
                                                                        this.context.setLabelButtonGroupArray(this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupLabel"]); 
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnValue"] = [
                                                                                                                            {"value" : this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupValue"]}, 
                                                                                                                            {"label": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupLabel"]}, 
                                                                                                                            {"bothArray": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupBoth"]} 
                                                                                                                        ]; 
                                                                        this.context.setReturnValueButtonGroupArray(this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnValue"]);             
                                                                    } 
                                                                }
                                                    } 
                                        />
                                        <label for="botharraybuttongroup">Both (Array)</label>
                                    </>
                                </div>
                                <div className="form-group">
                                    <label><b>Conditional Logic</b></label>
                                    <label className="switch">
                                        <input 
                                            type="checkbox" 
                                            onClick={(event)=>{
                                                                if(event.target.checked){
                                                                    this.setState({conditionalLogic: "yes"}); 
                                                                    this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupConditionalLogic"] = 1; 
                                                                    this.context.setConditionalLogicButtonGroupArray(this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupConditionalLogic"]); 
                                                                } else {
                                                                    this.setState({conditionalLogic: "no"}); 
                                                                    this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupConditionalLogic"] = 0; 
                                                                    this.context.setConditionalLogicButtonGroupArray(this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupConditionalLogic"]); 
                                                                } 
                                                            }
                                                    }
                                        />
                                        <span className="slider" style={{textAlign: (this.state.conditionalLogic == "yes") ? "left" : "right"}}>{this.state.conditionalLogic}</span>  
                                    </label>
                                </div>
                                <div className="form-group">
                                    <label><b>Wrapper Attributes</b></label>
                                    <div className="d-flex">
                                        <div className="ml-5">
                                            <label className="border mb-0">width</label>
                                                <input 
                                                    className="form-control" 
                                                    type="number" 
                                                    onBlur={(event)=>{
                                                                        if(this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributesWidth"] == "") { 
                                                                            console.log("width"); 
                                                                            this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributes"] = [{"width": ""}, {"class": ""}, {"id": ""}]; 
                                                                        } 
                                                                        var width = {"width" : event.target.value}; 
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributes"][0] = width; 
                                                                        this.context.setWrapperAttributesButtonGroupArray(this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributes"]); 
                                                                    }
                                                            }>
                                                </input>
                                            <label className="border mb-0 ">%</label><br></br>
                                        </div>
                                        <div className="ml-5">
                                            <label className="border mb-0">class</label>
                                            <input 
                                                className="form-control" 
                                                type="text" 
                                                onBlur={(event)=>{ 
                                                                    if(this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributesClass"] == "") { 
                                                                        console.log("class"); this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributes"] = [{"width": ""}, {"class": ""}, {"id": ""}]; 
                                                                    } 
                                                                    var classWrapper = {"class" : event.target.value}; 
                                                                    this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributes"][1] = classWrapper; 
                                                                    this.context.setWrapperAttributesButtonGroupArray(this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributes"]); 
                                                                }
                                                        }>
                                            </input>
                                        </div>
                                        <div className="ml-5">
                                            <label className="border mb-0">id</label>
                                            <input 
                                                className="form-control" 
                                                type="text" 
                                                onBlur={(event)=>{ 
                                                                    if(this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributesId"] == "") { 
                                                                        console.log("id"); this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributes"] = [{"width": ""}, {"class": ""}, {"id": ""}]; 
                                                                    } 
                                                                    var id = {"id" : event.target.value}; 
                                                                    this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributes"][2] = id; 
                                                                    this.context.setWrapperAttributesButtonGroupArray(this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributes"]); 
                                                                }
                                                        }>
                                            </input>
                                        </div>
                                    </div>
                                </div> 
                            </div>
                        </div>
                    </div>  
                : "" }
                 {(this.state.showCloseField) ?
                <button type="button" className="btn btn-light btn-sm border float-bottom text-center" onClick={(event)=>{ this.setState({ showCloseField: false}); (this.state.showButtonGroupComponentFields) ? this.setState({showButtonGroupComponentFields: false}) : this.setState({showButtonGroupComponentFields: true}); }} >Close Field</button>
                : "" }
            </div> 
        );
    }
}