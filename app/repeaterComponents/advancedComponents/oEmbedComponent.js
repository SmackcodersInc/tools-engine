import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import axios from 'axios';

export default class OembedComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showoEmbedComponentFields: false,
            showSmartView: false,
            showAdvancedView: false,
            toggleDisplay: "no",
            showCloseField: false,
            deletedCustomSubFieldStatus: false,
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
                    <label className="nopadding" for="oEmbed"><i className="fa fa-anchor float-left ml-3 mr-3" aria-hidden="true"></i><b>oEmbed: {(this.context.displayRepeaterComponents[this.props.oEmbedIndex]["oEmbedLabel"] !== undefined) ? this.context.displayRepeaterComponents[this.props.oEmbedIndex]["oEmbedLabel"] : ""}</b></label><br></br>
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
                                            this.deleteCustomSubFields(this.context.displayRepeaterComponents[this.props.oEmbedIndex].field_index, this.context.displayRepeaterComponents[this.props.oEmbedIndex].oEmbedName);
                                            this.context.displayRepeaterComponents.splice(this.props.oEmbedIndex, 1); 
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
                                                (this.state.showoEmbedComponentFields) ? 
                                                    this.setState({showoEmbedComponentFields: false}) : 
                                                    this.setState({showoEmbedComponentFields: true})
                                            }
                                } 
                    ></i> */}
                    <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                                            this.context.displayRepeaterComponents.splice(this.props.oEmbedIndex, 0, {"field_name": "oEmbed"}); 
                                            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                        }
                                }
                    ></i>
                </div>
                <br></br>
                {/* <input 
                    className="form-control" 
                    type="text" 
                    id="oEmbed" 
                    name="oEmbed" 
                    style={{display: (this.state.showoEmbedComponentFields) ? "none" : "block"}} 
                />
                
                {(this.state.showoEmbedComponentFields) ? */}
                {(this.state.showSmartView) ?
                <div className="container bg-light justify-content-md-center mt-2 pt-3">
                    <div className="text-center">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="oEmbedlabel"><b>Field Label</b></label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                type="text" 
                                id="oEmbedlabel" 
                                placeholder="Field Label"
                                name="oEmbedlabel" 
                                value={this.context.displayRepeaterComponents[this.props.oEmbedIndex]["oEmbedLabel"]}
                                onChange={(event) => {
                                                        this.context.displayRepeaterComponents[this.props.oEmbedIndex]["oEmbedLabel"] = event.target.value; 
                                                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                        console.log("Display Components", this.context.displayRepeaterComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="oEmbedname"><b>Field Name</b></label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="oEmbedname" 
                                name="oEmbedname" 
                                placeholder="Field Name"
                                value={this.context.displayRepeaterComponents[this.props.oEmbedIndex]["oEmbedName"]}
                                onClick = {(event) => {
                                    console.log("Text Name", this.context.displayRepeaterComponents[this.props.oEmbedIndex]["oEmbedName"]);
                                    if(this.context.displayRepeaterComponents[this.props.oEmbedIndex]["oEmbedName"] === "" || this.context.displayRepeaterComponents[this.props.oEmbedIndex]["oEmbedName"] === undefined) {
                                        this.context.displayRepeaterComponents[this.props.oEmbedIndex]["oEmbedName"] = this.context.displayRepeaterComponents[this.props.oEmbedIndex]["oEmbedLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                    }
                                }}
                                onChange={(event) => {
                                                        this.context.displayRepeaterComponents[this.props.oEmbedIndex]["oEmbedName"] = event.target.value; 
                                                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                        console.log("Display Components", this.context.displayRepeaterComponents);
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="oEmbedrequired"><b>Mandatory</b></label>
                            <input 
                                className="mt-1 ml-2"
                                type="checkbox" 
                                id="oEmbedrequired" 
                                name="oEmbedrequired" 
                                value={this.context.displayRepeaterComponents[this.props.oEmbedIndex]["oEmbedRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayRepeaterComponents[this.props.oEmbedIndex]["oEmbedRequired"] = event.target.checked; 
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
                        <div className="col-md-12 text-center">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="oembedinstructions" className="col-md-4 text-left ml-3 my-auto"><b>Instructions</b></label>
                                <textarea 
                                    className="form-control col-md-8" 
                                    id="oembedinstructions" 
                                    name="oembedinstructions" rows="4" cols="25"
                                    value={this.context.displayRepeaterComponents[this.props.oEmbedIndex]["oembedInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayRepeaterComponents[this.props.oEmbedIndex]["oembedInstructions"] = event.target.value; 
                                                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                        console.log("Display Components", this.context.displayRepeaterComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div> 
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Embed Size</b></label><br></br>
                                <div className="flex-column">
                                    <div>
                                        <label className="mx-auto my-auto">width</label>
                                        <input 
                                            type="number" 
                                            className="mr-2 ml-2"
                                            id="embedwidth" 
                                            name="embedwidth" 
                                            value={this.context.displayRepeaterComponents[this.props.oEmbedIndex]["embedWidth"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayRepeaterComponents[this.props.oEmbedIndex]["embedWidth"] =event.target.value;
                                                                this.context.displayRepeaterComponents[this.props.oEmbedIndex]["embedSize"] =  [   
                                                                    {"width": this.context.displayRepeaterComponents[this.props.oEmbedIndex]["embedWidth"]},
                                                                    {"height": this.context.displayRepeaterComponents[this.props.oEmbedIndex]["embedHeight"]},
                                                                ]
                                                                this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                                                                console.log("Display Components", this.context.displayRepeaterComponents);
                                                            }
                                                    }
                                        >
                                        </input>
                                        <label className="mx-auto my-auto">px</label><br></br>
                                    </div>
                                    <div className="mt-2">
                                        <label className="mx-auto my-auto">Height</label>
                                        <input 
                                            type="number" 
                                            className="mr-2 ml-2"
                                            id="embedheight" 
                                            name="embedheight" 
                                            value={this.context.displayRepeaterComponents[this.props.oEmbedIndex]["embedHeight"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayRepeaterComponents[this.props.oEmbedIndex]["embedHeight"] = event.target.value; 
                                                                this.context.displayRepeaterComponents[this.props.oEmbedIndex]["embedSize"] =  [   
                                                                    {"width": this.context.displayRepeaterComponents[this.props.oEmbedIndex]["embedWidth"]},
                                                                    {"height": this.context.displayRepeaterComponents[this.props.oEmbedIndex]["embedHeight"]},
                                                                ]
                                                                this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                                console.log("Display Components", this.context.displayRepeaterComponents);
                                                            }
                                                    }
                                        >
                                        </input>
                                        <label className="mx-auto my-auto">px</label><br></br>
                                    </div>
                                </div>
                            </div>
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="oembedconditional"><b>Conditional Logic</b></label><br></br>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch" for="oembedconditionallogic">
                                    <input 
                                        type="checkbox" 
                                        id="oembedconditionallogic" 
                                        name="oembedconditionallogic" 
                                        value={this.context.displayRepeaterComponents[this.props.oEmbedIndex]["oembedConditionalLogic"]}
                                        onClick={(event)=>{
                                                            this.context.displayRepeaterComponents[this.props.oEmbedIndex]["oembedConditionalLogic"] = event.target.checked;  
                                                            console.log("Display Components", this.context.displayRepeaterComponents);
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
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Wrapper Attributes</b></label><br></br>
                                <div className="col-md-8 d-flex">
                                    <div className="ml-2">
                                        <label className="border mb-0">width</label>
                                        <input 
                                            className="form-control" 
                                            type="number" 
                                            id="oembedwrapperattributeswidth" 
                                            name="oembedwrapperattributeswidth" 
                                            value={this.context.displayRepeaterComponents[this.props.oEmbedIndex]["oembedWrapperAttributesWidth"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayRepeaterComponents[this.props.oEmbedIndex]["oembedWrapperAttributesWidth"] =event.target.value; 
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
                                            id="oembedwrapperattributesclass" 
                                            name="oembedwrapperattributesclass" 
                                            value={this.context.displayRepeaterComponents[this.props.oEmbedIndex]["oembedWrapperAttributesClass"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayRepeaterComponents[this.props.oEmbedIndex]["oembedWrapperAttributesClass"] = event.target.value; 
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
                                            id="oembedwrapperattributesid" 
                                            name="oembedwrapperattributesid" 
                                            value={this.context.displayRepeaterComponents[this.props.oEmbedIndex]["oembedWrapperAttributesId"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayRepeaterComponents[this.props.oEmbedIndex]["oembedWrapperAttributesId"] =event.target.value; 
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
                                                    (this.state.showoEmbedComponentFields) ? 
                                                        this.setState({showoEmbedComponentFields: false}) : 
                                                        this.setState({showoEmbedComponentFields: true}); 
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