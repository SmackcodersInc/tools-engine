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
                <i className="fa fa-times float-right" 
                    aria-hidden="true" 
                    onClick={(event) => {
                                            this.context.displayComponents.splice(this.props.taxonomyIndex, 1); 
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
                                            (this.state.showTaxonomyComponentFields) ? 
                                                this.setState({showTaxonomyComponentFields: false}) : 
                                                this.setState({showTaxonomyComponentFields: true})
                                        }
                            } 
                ></i>
                <i className="fa fa-copy float-right" 
                    onClick={(event) => {
                                            this.context.displayComponents.splice(this.props.taxonomyIndex, 0, {"field_name": "taxonomy"}); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                            }
                ></i>
                <input 
                    type="text" 
                    className="form-control" 
                    id="" 
                    name="taxonomy" 
                    style={{display: (this.state.showTaxonomyComponentFields) ? "none" : "block"}} 
                />
                
                {(this.state.showTaxonomyComponentFields) ?
                <div className="container">
                    <div className="row justify-content-md-center">
                        <div className="col-md-12 text-center">
                            <div className="form-group">
                                <label for="taxonomylabel"><b>Field Label</b></label>
                                <input 
                                    className="form-control" 
                                    type="text" 
                                    id="taxonomylabel" 
                                    name="taxonomylabel" 
                                    value={this.context.displayComponents[this.props.taxonomyIndex]["taxonomyLabel"]}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.taxonomyIndex]["taxonomyLabel"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>  
                            </div>
                            <div className="form-group">
                                <label for="taxonomyname"><b>Field Name</b></label>
                                <input 
                                    className="form-control" 
                                    type="text" 
                                    id="taxonomyname" 
                                    name="taxonomyname" 
                                    value={this.context.displayComponents[this.props.taxonomyIndex]["taxonomyName"]}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.taxonomyIndex]["taxonomyName"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div class="form-group">
                                <label for="taxonomyinstructions" className="mr-2"><b>Instructions</b></label>
                                <textarea 
                                    className="form-control text-center" 
                                    id="taxonomyinstructions" 
                                    name="taxonomyinstructions" rows="4" cols="25" 
                                    value={this.context.displayComponents[this.props.taxonomyIndex]["taxonomyInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.taxonomyIndex]["taxonomyInstructions"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="taxonomyrequired" className="mr-2"><b>Required</b></label>
                                <input 
                                    className="form-control" 
                                    type="checkbox" 
                                    id="taxonomyrequired" 
                                    name="taxonomyrequired" 
                                    value={this.context.displayComponents[this.props.taxonomyIndex]["taxonomyRequired"]}
                                    onClick={(event)=>{ 
                                                        this.context.displayComponents[this.props.taxonomyIndex]["taxonomyRequired"] = event.target.checked; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents);
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group">
                                <label><b>Taxonomy</b></label>
                                <Select 
                                    value={this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTaxonomy"]} 
                                    options={this.optionsRelationTaxonomy} 
                                    onChange={(value) => {
                                                            this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTaxonomy"] = value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents);
                                                        }
                                            }
                                >
                                </Select>
                            </div>
                            <div className="form-group">
                                <label><b>Appearance</b></label>
                                <Select 
                                    value={this.context.displayComponents[this.props.taxonomyIndex]["taxonomyAppearance"]} 
                                    options={this.optionsRelationAppearance} 
                                    onChange={(value) => { 
                                                            this.context.displayComponents[this.props.taxonomyIndex]["taxonomyAppearance"] = value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents);
                                                        }
                                            }
                                ></Select>   
                            </div>
                            <div className="form-group">
                                <label className="mr-2"><b>Create Terms</b></label>
                                <label className="switch">
                                    <input 
                                        type="checkbox" 
                                        value={this.context.displayComponents[this.props.taxonomyIndex]["taxonomyCreateTerms"]}
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.taxonomyIndex]["taxonomyCreateTerms"] = event.target.checked;
                                                            console.log("Display Components", this.context.displayComponents);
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
                            <div className="form-group">
                                <label className="mr-2"><b>Save Terms</b></label>
                                <label className="switch">
                                    <input 
                                        type="checkbox" 
                                        value={this.context.displayComponents[this.props.taxonomyIndex]["taxonomySaveTerms"]}
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.taxonomyIndex]["taxonomySaveTerms"] = event.target.checked; 
                                                            console.log("Display Components", this.context.displayComponents);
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
                            <div className="form-group">
                                <label className="mr-2"><b>Load Terms</b></label>
                                <label className="switch">
                                    <input 
                                        type="checkbox" 
                                        value={this.context.displayComponents[this.props.taxonomyIndex]["taxonomyLoadTerms"]}
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.taxonomyIndex]["taxonomyLoadTerms"] = event.target.checked;
                                                            console.log("Display Components", this.context.displayComponents);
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
                            <div className="form-group">
                                <label><b>Return Value</b></label><br></br>
                                <input 
                                    type="radio" 
                                    id="taxonomytermobject" 
                                    value="taxonomytermobject"
                                    checked={this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTermObject"]} 
                                    onClick={(event) => { 
                                                            if(event.target.checked){ 
                                                                this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTermObject"] = event.target.checked; 
                                                                this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTermId"] = false; 
                                                                this.context.displayComponents[this.props.taxonomyIndex]["taxonomyObject"] = [
                                                                    { "termobject": this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTermObject"] }, 
                                                                    {"termid": this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTermId"]} 
                                                                ];
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                            } 
                                                            console.log("Display Components", this.context.displayComponents);
                                                        }
                                            }
                                />
                                <label for="taxonomytermobject">Term Object</label>
                                <input 
                                    type="radio" 
                                    id="taxonomytermid" 
                                    value="taxonomytermid"
                                    checked={this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTermId"]} 
                                    onClick={(event) => { 
                                                            if(event.target.checked){ 
                                                                this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTermId"] = event.target.checked; 
                                                                this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTermObject"] = false; 
                                                                this.context.displayComponents[this.props.taxonomyIndex]["taxonomyObject"] = [
                                                                    { "termobject": this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTermObject"] }, 
                                                                    {"termid": this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTermId"]} 
                                                                ];
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                            } 
                                                            console.log("Display Components", this.context.displayComponents);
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
                                        value={this.context.displayComponents[this.props.taxonomyIndex]["taxonomyConditionalLogic"]}
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.taxonomyIndex]["taxonomyConditionalLogic"] = event.target.checked;
                                                            console.log("Display Components", this.context.displayComponents); 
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
                            <div className="form-group">   
                                <label><b>Wrapper Attributes</b></label><br></br>
                                <div className="d-flex">
                                    <div className="ml-5">
                                        <label className="border mb-0">width</label>
                                        <input 
                                            className="form-control" 
                                            type="number" 
                                            id="taxonomyareawrapperattributeswidth" 
                                            name="taxonomyareawrapperattributeswidth" 
                                            value={this.context.displayComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributesWidth"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributesWidth"] =event.target.value;
                                                                this.context.displayComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributes"] =  [   
                                                                    {"width": this.context.displayComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributesWidth"]},
                                                                    {"class": this.context.displayComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributesClass"]},
                                                                    {"id": this.context.displayComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributesId"]}
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents); 
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        >
                                        </input>
                                        <label className="border mb-0 ">%</label><br></br>
                                    </div>
                                    <div className="ml-5">
                                        <label className="border mb-0">class</label>
                                        <input 
                                            className="form-control" 
                                            type="text" 
                                            id="taxonomyareawrapperattributesclass" 
                                            name="taxonomyareawrapperattributesclass" 
                                            value={this.context.displayComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributesClass"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributesClass"] = event.target.value;
                                                                this.context.displayComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributes"] =  [   
                                                                    {"width": this.context.displayComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributesWidth"]},
                                                                    {"class": this.context.displayComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributesClass"]},
                                                                    {"id": this.context.displayComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributesId"]}
                                                                ] 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        >
                                        </input><br></br>
                                    </div>
                                    <div className="ml-5">
                                        <label className="border mb-0">id</label>
                                        <input 
                                            className="form-control" 
                                            type="text" 
                                            id="taxonomyareawrapperattributesid" 
                                            name="taxonomyareawrapperattributesid" 
                                            value={this.context.displayComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributesId"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributesId"] =event.target.value; 
                                                                this.context.displayComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributes"] =  [   
                                                                    {"width": this.context.displayComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributesWidth"]},
                                                                    {"class": this.context.displayComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributesClass"]},
                                                                    {"id": this.context.displayComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributesId"]}
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        >
                                        </input>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                : "" }
                {(this.state.showCloseField) ?
                    <button 
                        type="button" 
                        className="btn btn-light btn-sm border float-bottom text-center" 
                        onClick={(event)=>{ 
                                            this.setState({ showCloseField: false}); 
                                            (this.state.showTaxonomyComponentFields) ? 
                                                this.setState({showTaxonomyComponentFields: false}) : 
                                                this.setState({showTaxonomyComponentFields: true}); 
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