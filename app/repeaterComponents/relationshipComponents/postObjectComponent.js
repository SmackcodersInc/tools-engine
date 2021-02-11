import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import Select from 'react-select';
import axios from 'axios';

export default class PostObjectComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showPostObjectComponentFields: false,
            showSmartView: false,
            showAdvancedView: false,
            showCloseField: false,
            allowNullPostObject: "no",
            selectMultipleValues: "no",
            conditionalLogic: "no",
            deletedCustomSubFieldStatus: false,
        }
        this.optionsFilterByPostTypePostObject = [];
        this.optionsFilterByTaxonomyPostObject = [];
    }

    componentDidMount () {
        this.getPostTypes();
        this.getTaxonomyTypes();

        if(this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectPostObject"] == undefined){
            this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectPostObject"] = true; 
            this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectPostId"] = false; 
            this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectReturnFormat"] =  [   
                {"postobject": this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectPostObject"]},
                {"postid": this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectPostId"]},
            ]
            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
        }
    }

    async getPostTypes() {
        var formData = new FormData();  
        formData.set('action', 'getPostTypeRule');     
    
        try {
            const response = await axios({
                method: 'post',
                url: ajaxurl,
                data: formData,
                config: { headers: { 'Content-Type': 'multipart/form-data' } }
            });
            
            if(response.status === 200) {
                var options = {};
                var optionsKey = "options";
                var postTypeArray = [];
                options[optionsKey] = response.data;
                postTypeArray.push(options);
                this.optionsFilterByPostTypePostObject = postTypeArray;              
            }
        }        
        catch (e) {
            console.log(e)
        }
    } 

    async getTaxonomyTypes() {    
        var formData = new FormData();  
        formData.set('action', 'getPostTaxonomy');     
        try {
            const response = await axios({
                method: 'post',
                url: ajaxurl,
                data: formData,
                config: { headers: { 'Content-Type': 'multipart/form-data' } }
            });
            
            if(response.status === 200) {
                var postTaxonomyArray = [];
                // var options = {};
                // var optionsKey = "options"; 
                // console.log("Response Taxonomy", response.data);              
                // options[optionsKey] = response.data;
                // postTaxonomyArray=response.data);
                this.optionsFilterByTaxonomyPostObject = response.data;
            }
        }        
        catch (e) {
            console.log(e)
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
                    {/* <label className="nopadding" for="postobject"><i className="fa fa-modx float-left ml-3 mr-3" aria-hidden="true"></i> <b>Post Object</b></label><br></br> */}
                    <label className="nopadding" for="postobject"><i className="fa fa-modx float-left ml-3 mr-3" aria-hidden="true"></i> <b>Post Object : {(this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectLabel"] !== undefined) ? this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectLabel"] : "" }</b></label><br></br>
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
                                                this.deleteCustomSubFields(this.context.displayRepeaterComponents[this.props.postObjectIndex].field_index, this.context.displayRepeaterComponents[this.props.postObjectIndex].postObjectName);
                                                this.context.displayRepeaterComponents.splice(this.props.postObjectIndex, 1); 
                                                this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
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
                                            (this.state.showPostObjectComponentFields) ? 
                                                this.setState({showPostObjectComponentFields: false}) : 
                                                this.setState({showPostObjectComponentFields: true})
                                        }
                                } 
                    ></i> */}
                    <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                                            this.context.displayRepeaterComponents.splice(this.props.postObjectIndex, 0, {"field_name": "postobject"}); 
                                            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                            }
                                }
                    ></i>
                </div>
                <br></br>
                {/* <input 
                    type="text" 
                    className="form-control" 
                    id="postobject" 
                    name="postobject" 
                    style={{display: (this.state.showPostObjectComponentFields) ? "none" : "block"}} 
                />
                
                {(this.state.showPostObjectComponentFields) ? */}
                {(this.state.showSmartView) ?
                <div className="container justify-content-md-center bg-light mt-2 pt-3">
                    <div className="text-center">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="postobjectlabel"><b>Field Label</b></label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                type="text" 
                                id="postobjectlabel" 
                                name="postobjectlabel" 
                                value={this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectLabel"]}
                                onChange={(event) => {
                                                        this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectLabel"] = event.target.value; 
                                                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                        console.log("Display Components", this.context.displayRepeaterComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="postobjectname"><b>Field Name</b></label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                type="text" 
                                id="postobjectname" 
                                name="postobjectname" 
                                value={this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectName"]}
                                onClick = {(event) => {
                                    console.log("Text Name", this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectName"]);
                                    if(this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectName"] === "" || this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectName"] === undefined) {
                                        this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectName"] = this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                    }
                                }}
                                onChange={(event) => {
                                                    this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectName"] = event.target.value; 
                                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                    console.log("Display Components", this.context.displayRepeaterComponents); 
                                                }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label for="postobjectrequired" className="col-md-4 text-left ml-3 my-auto"><b>Mandatory</b></label>
                            <input 
                                className="mt-1 ml-2"
                                type="checkbox" 
                                id="postobjectrequired" 
                                name="postobjectrequired" 
                                value={this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectRequired"] = event.target.checked; 
                                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                    console.log("Display Components", this.context.displayRepeaterComponents);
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
                    </div>
                </div>
                : "" }
                {(this.state.showAdvancedView) ? 
                <div className="container bg-light">
                    <div className="row justify-content-md-center">
                        <div className="col-md-12">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="postobjectinstructions" className="col-md-4 text-left ml-3 my-auto"><b>Instructions</b></label>
                                <textarea 
                                    className="form-control col-md-8" 
                                    id="postobjectinstructions" 
                                    name="postobjectinstructions" rows="4" cols="25" 
                                    value={this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectInstructions"] = event.target.value; 
                                                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                        console.log("Display Components", this.context.displayRepeaterComponents); 
                                                    }
                                            } 
                            /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Filter by Post Type</b></label>
                                <div className="col-md-8 nopadding">
                                    <Select 
                                        className="text-align-left select"
                                        closeMenuOnSelect={false}
                                        placeholder="All post types"
                                        // defaultValue={this.optionsFilterByPostType.options[0]}
                                        isMulti
                                        options={this.optionsFilterByPostTypePostObject}
                                        onChange={(options) => { 
                                                                this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectFilterByPostType"] = options; 
                                                                this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                                console.log("Display Components", this.context.displayRepeaterComponents);
                                                            }
                                                }
                                    />
                                </div>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Filter by Taxonomy</b></label>
                                <div className="col-md-8 nopadding">
                                    <Select 
                                        className="text-align-left select"
                                        closeMenuOnSelect={false}
                                        placeholder="All taxonomies"
                                        // defaultValue={this.optionsFilterByPostType.options[0]}
                                        isMulti
                                        options={this.optionsFilterByTaxonomyPostObject}
                                        onChange={(options) => {
                                                                this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectFilterByTaxonomy"] = options; 
                                                                this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                                console.log("Display Components", this.context.displayRepeaterComponents);
                                                            }
                                                }
                                    />
                                </div>
                            </div>
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Allow Null?</b></label>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch">
                                        <input 
                                            type="checkbox" 
                                            value={this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectAllowNull"]}
                                            onClick={(event)=>{
                                                                this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectAllowNull"] = event.target.checked; 
                                                                console.log("Display Components", this.context.displayRepeaterComponents);
                                                                if(event.target.checked){
                                                                    this.setState({allowNullPostObject: "yes"}); 
                                                                } 
                                                                else {
                                                                    this.setState({allowNullPostObject: "no"}); 
                                                                } 
                                                            }
                                                    }
                                        />
                                        <span className="slider" style={{textAlign: (this.state.allowNullPostObject == "yes") ? "left" : "right"}}>{this.state.allowNullPostObject}</span>
                                    </label>
                                </div>
                            </div> */}
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Select multiple values?</b></label>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch">
                                        <input 
                                            type="checkbox" 
                                            value={this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectSelectMultipleValues"]}
                                            onClick={(event)=>{
                                                                this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectSelectMultipleValues"] = event.target.checked; 
                                                                console.log("Display Components", this.context.displayRepeaterComponents);
                                                                if(event.target.checked){
                                                                    this.setState({selectMultipleValues: "yes"}); 
                                                                } 
                                                                else {
                                                                    this.setState({selectMultipleValues: "no"}); 
                                                                } 
                                                            }
                                                    }
                                        />
                                        <span className="slider" style={{textAlign: (this.state.selectMultipleValues == "yes") ? "left" : "right"}}>{this.state.selectMultipleValues}</span>
                                    </label>
                                </div>
                            </div> */}
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Return Format</b></label><br></br>
                                <input 
                                    type="radio" 
                                    className="mr-2 my-auto"
                                    id="postobjectpostobject" 
                                    value="postobjectpostobject"
                                    //checked={this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectPostObject"]} 
                                    checked={(this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectPostObject"] == undefined) ? true : this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectPostObject"] } 
                                    onClick={(event) => { 
                                                            if(event.target.checked) {
                                                                this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectPostObject"] = event.target.checked; 
                                                                this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectPostId"] = false; 
                                                                this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectReturnFormat"] =  [   
                                                                    {"postobject": this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectPostObject"]},
                                                                    {"postid": this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectPostId"]},
                                                                ]
                                                                this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                            } 
                                                            console.log("Display Components", this.context.displayRepeaterComponents);
                                                        }
                                            } 
                                />
                                <label className="my-auto" for="postobjectpostobject">Post Object</label>
                                <input 
                                    type="radio" 
                                    className="mr-2 my-auto ml-2"
                                    id="postobjectpostid" 
                                    value="postobjectpostid"
                                    checked={this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectPostId"]} 
                                    onClick={(event) => { 
                                                            if(event.target.checked) {
                                                                this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectPostId"] = event.target.checked; 
                                                                this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectPostObject"] = false; 
                                                                this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectReturnFormat"] =  [   
                                                                    {"postobject": this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectPostObject"]},
                                                                    {"postid": this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectPostId"]},
                                                                ]
                                                                this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                            }
                                                            console.log("Display Components", this.context.displayRepeaterComponents); 
                                                        }
                                            } 
                                />
                                <label className="my-auto" for="postobjectpostid">Post ID</label>
                            </div>
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Conditional Logic</b></label>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch">
                                        <input 
                                            type="checkbox" 
                                            value={this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectConditionalLogic"]}
                                            onClick={(event)=>{ 
                                                                this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectConditionalLogic"] = event.target.checked; 
                                                                console.log("Display Components", this.context.displayRepeaterComponents);
                                                                if(event.target.checked) { 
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
                                        <input 
                                            className="form-control" 
                                            type="number" 
                                            id="postobjectareawrapperattributeswidth" 
                                            name="postobjectareawrapperattributeswidth" 
                                            value={this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectAreaWrapperAttributesWidth"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectAreaWrapperAttributesWidth"] =event.target.value;
                                                                this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectAreaWrapperAttributes"] =  [   
                                                                    {"width": this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectAreaWrapperAttributesWidth"]},
                                                                    {"class": this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectAreaWrapperAttributesClass"]},
                                                                    {"id": this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectAreaWrapperAttributesId"]}
                                                                ]
                                                                this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                                                                console.log("Display Components", this.context.displayRepeaterComponents);
                                                            }
                                                    }
                                        >
                                        </input>
                                        <label className="border mb-0 ">%</label><br></br>
                                    </div>
                                    <div className="ml-2">
                                        <label className="border mb-0">class</label>
                                        <input 
                                            className="form-control" 
                                            type="text" 
                                            id="postobjectareawrapperattributesclass" 
                                            name="postobjectareawrapperattributesclass" 
                                            value={this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectAreaWrapperAttributesClass"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectAreaWrapperAttributesClass"] = event.target.value; 
                                                                this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectAreaWrapperAttributes"] =  [   
                                                                    {"width": this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectAreaWrapperAttributesWidth"]},
                                                                    {"class": this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectAreaWrapperAttributesClass"]},
                                                                    {"id": this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectAreaWrapperAttributesId"]}
                                                                ]
                                                                this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                                console.log("Display Components", this.context.displayRepeaterComponents);
                                                            }
                                                    }
                                        >
                                        </input><br></br>
                                    </div>
                                    <div className="ml-2">
                                        <label className="border mb-0">id</label>
                                        <input 
                                            className="form-control" 
                                            type="text" 
                                            id="postobjectareawrapperattributesid" 
                                            name="postobjectareawrapperattributesid" 
                                            value={this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectAreaWrapperAttributesId"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectAreaWrapperAttributesId"] =event.target.value; 
                                                                this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectAreaWrapperAttributes"] =  [   
                                                                    {"width": this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectAreaWrapperAttributesWidth"]},
                                                                    {"class": this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectAreaWrapperAttributesClass"]},
                                                                    {"id": this.context.displayRepeaterComponents[this.props.postObjectIndex]["postObjectAreaWrapperAttributesId"]}
                                                                ]
                                                                this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                                console.log("Display Components", this.context.displayRepeaterComponents);
                                                            }
                                                    }
                                        >
                                        </input>
                                    </div>
                                </div>
                            </div> */}
                            {/* <button 
                                type="button" 
                                className="btn btn-light btn-sm border float-right text-center" 
                                style={{backgroundColor: "#00a699",color: "white"}}
                                onClick={(event)=>{ 
                                                    this.setState({ showCloseField: false}); 
                                                    (this.state.showPostObjectComponentFields) ? 
                                                        this.setState({showPostObjectComponentFields: false}) : 
                                                        this.setState({showPostObjectComponentFields: true}); 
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