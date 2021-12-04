import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import axios from 'axios';

export default class LinkComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showLinkComponentFields: false,
            showSmartView: false,
            showAdvancedView: false,
            showCloseField: false,
            conditionalLogic: "no",
            deletedCustomSubFieldStatus: false,
        }
    }

    componentDidMount(){
        if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"].length > 0) {
            if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterLinkIndex]["linkLinkArray"] == undefined){
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterLinkIndex]["linkLinkArray"] = true; 
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterLinkIndex]["linkLinkUrl"] = false; 
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterLinkIndex]["linkReturnValue"] = [ 
                    {"linkarray": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterLinkIndex]["linkLinkArray"]}, 
                    {"linkurl": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterLinkIndex]["linkLinkUrl"]} 
                ]; 
                this.context.setDisplayComponents(this.context.displayComponents);
            }
        }
    }

    async deleteCustomSubFields(deletedFieldIndex, fieldName){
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

    render() {
        return(
            (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"].length > 0) ?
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
                        {/* <label className="nopadding" for="link"><svg className="float-left ml-3 mr-3" xmlns="http://www.w3.org/2000/svg" width="16" height="18" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg> <b>Link</b></label><br></br> */}
                        <label className="nopadding" for="link"><svg className="float-left ml-3 mr-3" xmlns="http://www.w3.org/2000/svg" width="16" height="18" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg> <b>Link : {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterLinkIndex]["linkLabel"] !== undefined) ? this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterLinkIndex]["linkLabel"] : "" }</b></label><br></br>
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
                                                this.deleteSubRepeaterCustomFields(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterLinkIndex].field_index, this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterLinkIndex].linkName, this.props.repeaterRepeaterIndex);
                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterLinkIndex, 1); 
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                    }
                        ></i>
                        <i className="fa fa-clone px-2" 
                            style={{cursor: "pointer"}}
                            onClick={(event) => {
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"].splice(this.props.repeaterRepeaterLinkIndex, 0, {"field_name": "link"}); 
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
                    {(this.state.showSmartView) ?
                    <div className="container bg-light justify-content-md-center mt-2 pt-3">
                        <div className="text-center">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="linklabel"><b>Field Label</b></label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="linklabel" 
                                    name="linklabel" 
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterLinkIndex]["linkLabel"]}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterLinkIndex]["linkLabel"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="linkname"><b>Field Name</b></label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="linkname" 
                                    name="linkname" 
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterLinkIndex]["linkName"]}
                                    onClick = {(event) => {
                                        console.log("Text Name", this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterLinkIndex]["linkName"]);
                                        if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterLinkIndex]["linkName"] === "" || this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterLinkIndex]["linkName"] === undefined) {
                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterLinkIndex]["linkName"] = this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterLinkIndex]["linkLabel"].toLowerCase().replace(/ /g,"_");
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                    }}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterLinkIndex]["linkName"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="linkrequired" className="col-md-4 text-left ml-3 my-auto"><b>Mandatory</b></label>
                                <input 
                                    className="mt-1 ml-2"
                                    type="checkbox" 
                                    id="linkrequired" 
                                    name="linkrequired" 
                                    checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterLinkIndex]["linkRequired"]}
                                    onClick={(event)=>{ 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterLinkIndex]["linkRequired"] = event.target.checked; 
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
                                    <label for="linkinstructions" className="col-md-4 text-left ml-3 my-auto"><b>Instructions</b></label>
                                    <textarea 
                                        className="form-control col-md-8" 
                                        id="linkinstructions" 
                                        name="linkinstructions" rows="4" cols="25" 
                                        value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterLinkIndex]["linkInstructions"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterLinkIndex]["linkInstructions"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                } 
                                    /><br></br>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto"><b>Return Value</b></label><br></br>
                                    <>
                                        <input 
                                            type="radio" 
                                            className="mr-2 my-auto"
                                            id="linkarray"  
                                            value="linkarray"
                                        // checked={ this.context.displayComponents[this.props.linkIndex]["linkLinkArray"] } 
                                            checked={(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterLinkIndex]["linkLinkArray"] == undefined) ? true : this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterLinkIndex]["linkLinkArray"] } 
                                            onClick={(event) => {
                                                                    if(event.target.checked){ 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterLinkIndex]["linkLinkArray"] = event.target.checked; 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterLinkIndex]["linkLinkUrl"] = false; 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterLinkIndex]["linkReturnValue"] = [ 
                                                                            {"linkarray": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterLinkIndex]["linkLinkArray"]}, 
                                                                            {"linkurl": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterLinkIndex]["linkLinkUrl"]} 
                                                                        ]; 
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                    } 
                                                                }
                                                    } 
                                        />
                                        <label className="my-auto" for="linkarray">Link Array</label>
                                    </>
                                    <>
                                        <input 
                                            type="radio" 
                                            className="ml-2 mr-2 my-auto"
                                            id="linkurl"  
                                            value="linkurl"
                                            checked={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterLinkIndex]["linkLinkUrl"] } 
                                            onClick={(event) => {
                                                                    if(event.target.checked) { 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterLinkIndex]["linkLinkArray"] = false;
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterLinkIndex]["linkLinkUrl"] = event.target.checked; 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterLinkIndex]["linkReturnValue"] = [ 
                                                                            {"linkarray": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterLinkIndex]["linkLinkArray"]}, 
                                                                            {"linkurl": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterLinkIndex]["linkLinkUrl"]} 
                                                                        ]; 
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                    } 
                                                                }
                                                    } 
                                        />
                                        <label className="my-auto" for="linkurl">Link URL</label>
                                    </>
                                </div>
                            </div>      
                        </div>
                    </div>
                : "" } 
                </div>
            : ""         
        );
    }
}