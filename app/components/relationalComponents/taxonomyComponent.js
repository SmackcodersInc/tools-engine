import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import Select from 'react-select';

export default class TaxonomyComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showTaxonomyComponentFields: false,
            showCloseField: false,
            createTermsRelation: "no",
            saveTermsRelation: "no",
            loadTermsRelation: "no",
            conditionalLogic: "no",
        }
        this.optionsRelationTaxonomy = [
            {
                options: [
                    { label: "Category", value: "Category"},
                    { label: "Tag", value: "Tag"},
                    { label: "Format", value: "Format"}
                ]
            }
        ];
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

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="taxonomy">Taxonomy</label><br></br>
                <i class="fa fa-times float-right" aria-hidden="true" onClick={(event) => {this.context.displayComponents.splice(this.props.taxonomyIndex, 1); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <i className="fa fa-pencil float-right" aria-hidden="true" onClick={(event) => { if(this.state.showCloseField) { this.setState({showCloseField: false}); } else { this.setState({showCloseField: true}); } (this.state.showTaxonomyComponentFields) ? this.setState({showTaxonomyComponentFields: false}) : this.setState({showTaxonomyComponentFields: true})}} ></i>
                <i class="fa fa-copy float-right" onClick={(event) => {this.context.displayComponents.splice(this.props.taxonomyIndex, 0, {"field_name": "taxonomy"}); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <input type="text" className="form-control" id="" name="taxonomy" style={{display: (this.state.showTaxonomyComponentFields) ? "none" : "block"}} />
                {(this.state.showTaxonomyComponentFields) ?
                <div className="container">
                    <div className="row justify-content-md-center">
                        <div className="col-md-12 text-center">
                            <div className="form-group">
                                <label for="taxonomylabel"><b>Field Label</b></label>
                                <input className="form-control" type="text" id="taxonomylabel" name="taxonomylabel" onChange={(event) => {this.context.displayComponents[this.props.taxonomyIndex]["taxonomylabel"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>  
                            </div>
                            <div className="form-group">
                                <label for="taxonomyname"><b>Field Name</b></label>
                                <input className="form-control" type="text" id="taxonomyname" name="taxonomyname" onChange={(event) => {this.context.displayComponents[this.props.taxonomyIndex]["taxonomyname"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                            </div>
                            <div class="form-group">
                                <label for="taxonomyinstructions" className="mr-2"><b>Instructions</b></label>
                                <textarea className="form-control text-center" id="taxonomyinstructions" name="taxonomyinstructions" rows="4" cols="25" onClick={(event)=>{ this.context.displayComponents[this.props.taxonomyIndex]["taxonomyInstructions"] = event.target.value; console.log("Display Components", this.context.displayComponents); }} /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="taxonomyrequired" className="mr-2"><b>Required</b></label>
                                <input className="form-control" type="checkbox" id="taxonomyrequired" name="taxonomyrequired" onClick={(event)=>{ this.context.displayComponents[this.props.taxonomyIndex]["taxonomyRequired"] = event.target.checked; console.log("Display Components", this.context.displayComponents);}} /><br></br>
                            </div>
                            <div className="form-group">
                                <label><b>Taxonomy</b></label>
                                <Select value={this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTaxonomy"]} options={this.optionsRelationTaxonomy} onChange={(value) => {this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTaxonomy"] = value; this.context.setTaxonomyTaxonomyArray(this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTaxonomy"]); }}></Select>
                            </div>
                            <div className="form-group">
                                <label><b>Appearance</b></label>
                                <Select value={this.context.displayComponents[this.props.taxonomyIndex]["taxonomyAppearance"]} options={this.optionsRelationAppearance} onChange={(value) => { this.context.displayComponents[this.props.taxonomyIndex]["taxonomyAppearance"] = value; this.context.setAppearanceTaxonomyArray(this.context.displayComponents[this.props.taxonomyIndex]["taxonomyAppearance"]); }}></Select>   
                            </div>
                            <div className="form-group">
                                <label className="mr-2"><b>Create Terms</b></label>
                                <label className="switch">
                                    <input 
                                        type="checkbox" 
                                        onClick={(event)=>{
                                                            if(event.target.checked){
                                                                this.setState({createTermsRelation: "yes"}); 
                                                                this.context.displayComponents[this.props.taxonomyIndex]["taxonomyCreateTerms"] = 1; 
                                                                this.context.setCreateTermsTaxonomyArray(this.context.displayComponents[this.props.taxonomyIndex]["taxonomyCreateTerms"]); 
                                                            } else {
                                                                this.setState({createTermsRelation: "no"}); 
                                                                this.context.displayComponents[this.props.taxonomyIndex]["taxonomyCreateTerms"] = 0; 
                                                                this.context.setCreateTermsTaxonomyArray(this.context.displayComponents[this.props.taxonomyIndex]["taxonomyCreateTerms"]); 
                                                            } 
                                                        }
                                                }
                                    />
                                    <span className="slider" style={{textAlign: (this.state.createTermsRelation == "yes") ? "left" : "right"}}>{this.state.createTermsRelation}</span>
                                </label>
                            </div>
                            <div className="form-group">
                                <label className="mr-2"><b>Save Terms</b></label>
                                <label className="switch">
                                    <input 
                                        type="checkbox" 
                                        onClick={(event)=>{
                                                            if(event.target.checked){
                                                                this.setState({saveTermsRelation: "yes"}); 
                                                                this.context.displayComponents[this.props.taxonomyIndex]["taxonomySaveTerms"] = 1; 
                                                                this.context.setSaveTermsTaxonomyArray(this.context.displayComponents[this.props.taxonomyIndex]["taxonomySaveTerms"]); 
                                                            } else {
                                                                this.setState({saveTermsRelation: "no"}); 
                                                                this.context.displayComponents[this.props.taxonomyIndex]["taxonomySaveTerms"] = 0; 
                                                                this.context.setSaveTermsTaxonomyArray(this.context.displayComponents[this.props.taxonomyIndex]["taxonomySaveTerms"]); 
                                                            } 
                                                        }
                                                }
                                    />
                                    <span className="slider" style={{textAlign: (this.state.saveTermsRelation == "yes") ? "left" : "right"}}>{this.state.saveTermsRelation}</span>  
                                </label>
                            </div>
                            <div className="form-group">
                                <label className="mr-2"><b>Load Terms</b></label>
                                <label className="switch">
                                    <input 
                                        type="checkbox" 
                                        onClick={(event)=>{
                                                            if(event.target.checked){
                                                                this.setState({loadTermsRelation: "yes"}); 
                                                                this.context.displayComponents[this.props.taxonomyIndex]["taxonomyLoadTerms"] = 1; 
                                                                this.context.setLoadTermsTaxonomyArray(this.context.displayComponents[this.props.taxonomyIndex]["taxonomyLoadTerms"]); 
                                                            } else {
                                                                this.setState({loadTermsRelation: "no"}); 
                                                                this.context.displayComponents[this.props.taxonomyIndex]["taxonomyLoadTerms"] = 0; 
                                                                this.context.setLoadTermsTaxonomyArray(this.context.displayComponents[this.props.taxonomyIndex]["taxonomyLoadTerms"]); 
                                                            } 
                                                        }
                                                }
                                    />
                                    <span className="slider" style={{textAlign: (this.state.loadTermsRelation == "yes") ? "left" : "right"}}>{this.state.loadTermsRelation}</span>
                                </label>
                            </div>
                            <div className="form-group">
                                <label><b>Return Value</b></label><br></br>
                                <input 
                                    type="radio" 
                                    id="taxonomytermobject" 
                                    value="taxonomytermobject" 
                                    checked={(this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTermObject"] == 1) ? true : false} 
                                    onClick={(event) => { 
                                                            if(event.target.checked){ 
                                                                this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTermObject"] = 1; 
                                                                this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTermId"] = 0; 
                                                                this.context.setTermObjectTaxonomyArray(this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTermObject"]); 
                                                                this.context.setTermIdTaxonomyArray(this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTermId"]); 
                                                                this.context.displayComponents[this.props.taxonomyIndex]["taxonomyReturnValue"] = [{ "termobject": this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTermObject"] }, {"termid": this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTermId"]} ]; 
                                                                this.context.setReturnValueTaxonomyArray(this.context.displayComponents[this.props.taxonomyIndex]["taxonomyReturnValue"]); 
                                                            } 
                                                        }
                                            }
                                />
                                <label for="taxonomytermobject">Term Object</label>
                                <input 
                                    type="radio" 
                                    id="taxonomytermid" 
                                    value="taxonomytermid" 
                                    checked={(this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTermId"] == 1) ? true : false} 
                                    onClick={(event) => { 
                                                            if(event.target.checked){ 
                                                                this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTermId"] = 1; 
                                                                this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTermObject"] = 0; 
                                                                this.context.setTermIdTaxonomyArray(this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTermId"]); 
                                                                this.context.setTermObjectTaxonomyArray(this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTermObject"]); 
                                                                this.context.displayComponents[this.props.taxonomyIndex]["taxonomyReturnValue"] = [{ "termobject": this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTermObject"] }, {"termid": this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTermId"]} ]; 
                                                                this.context.setReturnValueTaxonomyArray(this.context.displayComponents[this.props.taxonomyIndex]["taxonomyReturnValue"]); 
                                                            } 
                                                        }
                                            }
                                />
                                <label for="taxonomytermid">Term ID</label>
                            </div>
                            <div className="form-group">
                                <label className="mr-2"><b>Conditional Logic</b></label>
                                <label className="switch">
                                    <input 
                                        type="checkbox" 
                                        onClick={(event)=>{
                                                            if(event.target.checked){
                                                                this.setState({conditionalLogic: "yes"}); 
                                                                this.context.displayComponents[this.props.taxonomyIndex]["taxonomyConditionalLogic"] = 1; 
                                                                this.context.setConditionalLogicTaxonomyArray(this.context.displayComponents[this.props.taxonomyIndex]["taxonomyConditionalLogic"]); 
                                                            } else {
                                                                this.setState({conditionalLogic: "no"}); 
                                                                this.context.displayComponents[this.props.taxonomyIndex]["taxonomyConditionalLogic"] = 0; 
                                                                this.context.setConditionalLogicTaxonomyArray(this.context.displayComponents[this.props.taxonomyIndex]["taxonomyConditionalLogic"]); 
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
                                                                if(this.context.displayComponents[this.props.taxonomyIndex]["taxonomyWrapperAttributesWidth"] == "") { 
                                                                    console.log("width"); 
                                                                    this.context.displayComponents[this.props.taxonomyIndex]["taxonomyWrapperAttributes"] = [{"width": ""}, {"class": ""}, {"id": ""}]; 
                                                                } 
                                                                var width = {"width" : event.target.value}; 
                                                                this.context.displayComponents[this.props.taxonomyIndex]["taxonomyWrapperAttributes"][0] = width; 
                                                                this.context.setWrapperAttributesTaxonomyArray(this.context.displayComponents[this.props.taxonomyIndex]["taxonomyWrapperAttributes"]); 
                                                            }
                                                    }
                                        ></input>
                                        <label className="border mb-0 ">%</label><br></br>
                                    </div>
                                    <div className="ml-5">
                                        <label className="border mb-0">class</label>
                                        <input 
                                            className="form-control" 
                                            type="text" 
                                            onBlur={(event)=>{ 
                                                                if(this.context.displayComponents[this.props.taxonomyIndex]["taxonomyWrapperAttributesClass"] == "") { 
                                                                    console.log("class"); 
                                                                    this.context.displayComponents[this.props.taxonomyIndex]["taxonomyWrapperAttributes"] = [{"width": ""}, {"class": ""}, {"id": ""}]; 
                                                                } 
                                                                var classWrapper = {"class" : event.target.value}; 
                                                                this.context.displayComponents[this.props.taxonomyIndex]["taxonomyWrapperAttributes"][1] = classWrapper; 
                                                                this.context.setWrapperAttributesTaxonomyArray(this.context.displayComponents[this.props.taxonomyIndex]["taxonomyWrapperAttributes"]); 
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
                                                                if(this.context.displayComponents[this.props.taxonomyIndex]["taxonomyWrapperAttributesId"] == "") { 
                                                                    console.log("id"); this.context.displayComponents[this.props.taxonomyIndex]["taxonomyWrapperAttributes"] = [{"width": ""}, {"class": ""}, {"id": ""}]; 
                                                                } 
                                                                var id = {"id" : event.target.value}; this.context.displayComponents[this.props.taxonomyIndex]["taxonomyWrapperAttributes"][2] = id; 
                                                                this.context.setWrapperAttributesTaxonomyArray(this.context.displayComponents[this.props.taxonomyIndex]["taxonomyWrapperAttributes"]); 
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
                <button type="button" className="btn btn-light btn-sm border float-bottom text-center" onClick={(event)=>{ this.setState({ showCloseField: false}); (this.state.showTaxonomyComponentFields) ? this.setState({showTaxonomyComponentFields: false}) : this.setState({showTaxonomyComponentFields: true}); }} >Close Field</button>
                : "" }
            </div> 
        );
    }
}