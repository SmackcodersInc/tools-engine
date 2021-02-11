import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import Select from 'react-select';
import axios from 'axios';

export default class TaxonomyComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showTaxonomyComponentFields: false,
            showCloseField: false,
            showSmartView: false,
            showAdvancedView: false,
            createTermsRelation: "no",
            saveTermsRelation: "no",
            loadTermsRelation: "no",
            conditionalLogic: "no",
            deletedCustomSubFieldStatus: false,
        }
        // this.optionsRelationTaxonomy = [
        //     {
        //         options: [
        //             { label: "Category", value: "Category"},
        //             { label: "Tag", value: "Tag"},
        //             { label: "Format", value: "Format"}
        //         ]
        //     }
        // ];
        this.optionsRelationTaxonomy = [];

        this.optionsRelationAppearance = [
            {
                label: "Multiple Values",
                options: [
                    { label: "Checkbox", value: "Checkbox"},
                    { label: "Multi Select", value: "Multi Select"}
                ]
            },
            {
                label: "Single Value",
                options: [
                    { label: "Radio Buttons", value: "Radio Buttons"},
                    { label: "Select", value: "Select"}
                ]
            },
           
        ]; 
    }

    componentDidMount () {
        this.getTaxonomyType();

        if(this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyTermObject"] == undefined){
            this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyTermObject"] = true; 
            this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyTermId"] = false; 
            this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyObject"] = [
                {"termobject": this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyTermObject"] }, 
                {"termid": this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyTermId"]} 
            ];
            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
        }
    }

    async getTaxonomyType() {
        var formData = new FormData();  
        formData.set('action', 'getPostTaxonomies');     
        try {
            const response = await axios({
                method: 'post',
                url: ajaxurl,
                data: formData,
                config: { headers: { 'Content-Type': 'multipart/form-data' } }
            });
            
            if(response.status === 200) {
                this.optionsRelationTaxonomy = response.data;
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
                    {/* <label className="nopadding" for="taxonomy"><i className="fa fa-share-alt float-left ml-3 mr-3" aria-hidden="true"></i><b>Taxonomy </b></label><br></br> */}
                    <label className="nopadding" for="taxonomy"><i className="fa fa-share-alt float-left ml-3 mr-3" aria-hidden="true"></i><b>Taxonomy : {(this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyLabel"] !== undefined) ? this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyLabel"] : "" } </b></label><br></br>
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
                                                this.deleteCustomSubFields(this.context.displayRepeaterComponents[this.props.taxonomyIndex].field_index, this.context.displayRepeaterComponents[this.props.taxonomyIndex].taxonomyName);
                                                this.context.displayRepeaterComponents.splice(this.props.taxonomyIndex, 1); 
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
                                                (this.state.showTaxonomyComponentFields) ? 
                                                    this.setState({showTaxonomyComponentFields: false}) : 
                                                    this.setState({showTaxonomyComponentFields: true})
                                            }
                                } 
                    ></i> */}
                    <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                                                this.context.displayRepeaterComponents.splice(this.props.taxonomyIndex, 0, {"field_name": "taxonomy"}); 
                                                this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                            }
                                }
                    ></i>
                </div>
                <br></br>
                {/* <input 
                    type="text" 
                    className="form-control" 
                    id="taxonomy" 
                    name="taxonomy" 
                    style={{display: (this.state.showTaxonomyComponentFields) ? "none" : "block"}} 
                />
                
                {(this.state.showTaxonomyComponentFields) ? */}
                {(this.state.showSmartView) ?
                <div className="container bg-light justify-content-md-center mt-2 pt-3">
                    <div className="text-center">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="taxonomylabel"><b>Field Label</b></label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                type="text" 
                                id="taxonomylabel" 
                                name="taxonomylabel" 
                                value={this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyLabel"]}
                                onChange={(event) => {
                                                        this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyLabel"] = event.target.value; 
                                                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                        console.log("Display Components", this.context.displayRepeaterComponents); 
                                                    }
                                        }
                            /><br></br>  
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="taxonomyname"><b>Field Name</b></label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                type="text" 
                                id="taxonomyname" 
                                name="taxonomyname" 
                                value={this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyName"]}
                                onClick = {(event) => {
                                    console.log("Text Name", this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyName"]);
                                    if(this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyName"] === "" || this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyName"] === undefined) {
                                        this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyName"] = this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                    }
                                }}
                                onChange={(event) => {
                                                        this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyName"] = event.target.value; 
                                                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                        console.log("Display Components", this.context.displayRepeaterComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label for="taxonomyrequired" className="col-md-4 text-left ml-3 my-auto"><b>Mandatory</b></label>
                            <input 
                                className="ml-1 mt-1" 
                                type="checkbox" 
                                id="taxonomyrequired" 
                                name="taxonomyrequired" 
                                value={this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyRequired"] = event.target.checked; 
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
                                <label for="taxonomyinstructions" className="col-md-4 text-left ml-3 my-auto"><b>Instructions</b></label>
                                <textarea 
                                    className="form-control col-md-8" 
                                    id="taxonomyinstructions" 
                                    name="taxonomyinstructions" rows="4" cols="25" 
                                    value={this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyInstructions"] = event.target.value; 
                                                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                        console.log("Display Components", this.context.displayRepeaterComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Taxonomy</b></label>
                                <div className="col-md-8 nopadding">
                                    <Select 
                                    className="text-align-left select"
                                    value={this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyTaxonomy"]} 
                                    options={this.optionsRelationTaxonomy} 
                                    onChange={(value) => {
                                                            this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyTaxonomy"] = value; 
                                                            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                            console.log("Display Components", this.context.displayRepeaterComponents);
                                                        }
                                            }
                                    >
                                    </Select>
                                </div>
                            </div>
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Appearance</b></label>
                                <Select 
                                    className="col-md-8"
                                    value={this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyAppearance"]} 
                                    options={this.optionsRelationAppearance} 
                                    onChange={(value) => { 
                                                            this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyAppearance"] = value; 
                                                            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                            console.log("Display Components", this.context.displayRepeaterComponents);
                                                        }
                                            }
                                ></Select>   
                            </div> */}
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Create Terms</b></label>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch">
                                        <input 
                                            type="checkbox" 
                                            value={this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyCreateTerms"]}
                                            onClick={(event)=>{
                                                                this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyCreateTerms"] = event.target.checked;
                                                                console.log("Display Components", this.context.displayRepeaterComponents);
                                                                if(event.target.checked){
                                                                    this.setState({createTermsRelation: "yes"}); 
                                                                } 
                                                                else {
                                                                    this.setState({createTermsRelation: "no"}); 
                                                                } 
                                                            }
                                                    }
                                        />
                                        <span className="slider" style={{textAlign: (this.state.createTermsRelation == "yes") ? "left" : "right"}}>{this.state.createTermsRelation}</span>
                                    </label>
                                </div> 
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Save Terms</b></label>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch">
                                        <input 
                                            type="checkbox" 
                                            value={this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomySaveTerms"]}
                                            onClick={(event)=>{
                                                                this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomySaveTerms"] = event.target.checked; 
                                                                console.log("Display Components", this.context.displayRepeaterComponents);
                                                                if(event.target.checked){
                                                                    this.setState({saveTermsRelation: "yes"}); 
                                                                } else {
                                                                    this.setState({saveTermsRelation: "no"}); 
                                                                } 
                                                            }
                                                    }
                                        />
                                        <span className="slider" style={{textAlign: (this.state.saveTermsRelation == "yes") ? "left" : "right"}}>{this.state.saveTermsRelation}</span>  
                                    </label>
                                </div>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Load Terms</b></label>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch">
                                        <input 
                                            type="checkbox" 
                                            value={this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyLoadTerms"]}
                                            onClick={(event)=>{
                                                                this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyLoadTerms"] = event.target.checked;
                                                                console.log("Display Components", this.context.displayRepeaterComponents);
                                                                if(event.target.checked){
                                                                    this.setState({loadTermsRelation: "yes"}); 
                                                                } else {
                                                                    this.setState({loadTermsRelation: "no"}); 
                                                                } 
                                                            }
                                                    }
                                        />
                                        <span className="slider" style={{textAlign: (this.state.loadTermsRelation == "yes") ? "left" : "right"}}>{this.state.loadTermsRelation}</span>
                                    </label>
                                </div>
                            </div> */}
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Return Value</b></label><br></br>
                                <input 
                                    type="radio" 
                                    className="mr-2 my-auto" 
                                    id="taxonomytermobject" 
                                    value="taxonomytermobject"
                                    //checked={this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyTermObject"]} 
                                    checked={(this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyTermObject"] == undefined) ? true : this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyTermObject"] } 
                                    onClick={(event) => { 
                                                            if(event.target.checked){ 
                                                                this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyTermObject"] = event.target.checked; 
                                                                this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyTermId"] = false; 
                                                                this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyObject"] = [
                                                                    { "termobject": this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyTermObject"] }, 
                                                                    {"termid": this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyTermId"]} 
                                                                ];
                                                                this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                            } 
                                                            console.log("Display Components", this.context.displayRepeaterComponents);
                                                        }
                                            }
                                />
                                <label className="my-auto" for="taxonomytermobject">Term Object</label>
                                <input 
                                    type="radio" 
                                    className="ml-2 mr-2 my-auto" 
                                    id="taxonomytermid" 
                                    value="taxonomytermid"
                                    checked={this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyTermId"]} 
                                    onClick={(event) => { 
                                                            if(event.target.checked){ 
                                                                this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyTermId"] = event.target.checked; 
                                                                this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyTermObject"] = false; 
                                                                this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyObject"] = [
                                                                    { "termobject": this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyTermObject"] }, 
                                                                    {"termid": this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyTermId"]} 
                                                                ];
                                                                this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                            } 
                                                            console.log("Display Components", this.context.displayRepeaterComponents);
                                                        }
                                            }
                                />
                                <label className="my-auto" for="taxonomytermid">Term ID</label>
                            </div>
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Conditional Logic</b></label>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch">
                                        <input 
                                            type="checkbox" 
                                            value={this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyConditionalLogic"]}
                                            onClick={(event)=>{
                                                                this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyConditionalLogic"] = event.target.checked;
                                                                console.log("Display Components", this.context.displayRepeaterComponents); 
                                                                if(event.target.checked){
                                                                    this.setState({conditionalLogic: "yes"}); 
                                                                } else {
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
                                            id="taxonomyareawrapperattributeswidth" 
                                            name="taxonomyareawrapperattributeswidth" 
                                            value={this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributesWidth"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributesWidth"] =event.target.value;
                                                                this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributes"] =  [   
                                                                    {"width": this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributesWidth"]},
                                                                    {"class": this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributesClass"]},
                                                                    {"id": this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributesId"]}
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
                                            id="taxonomyareawrapperattributesclass" 
                                            name="taxonomyareawrapperattributesclass" 
                                            value={this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributesClass"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributesClass"] = event.target.value;
                                                                this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributes"] =  [   
                                                                    {"width": this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributesWidth"]},
                                                                    {"class": this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributesClass"]},
                                                                    {"id": this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributesId"]}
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
                                            id="taxonomyareawrapperattributesid" 
                                            name="taxonomyareawrapperattributesid" 
                                            value={this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributesId"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributesId"] =event.target.value; 
                                                                this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributes"] =  [   
                                                                    {"width": this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributesWidth"]},
                                                                    {"class": this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributesClass"]},
                                                                    {"id": this.context.displayRepeaterComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributesId"]}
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
                                                    (this.state.showTaxonomyComponentFields) ? 
                                                        this.setState({showTaxonomyComponentFields: false}) : 
                                                        this.setState({showTaxonomyComponentFields: true}); 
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