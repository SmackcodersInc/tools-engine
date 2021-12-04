import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import axios from 'axios';

export default class GoogleMapComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showGoogleMapComponentFields: false,
            showSmartView: false,
            showAdvancedView: false,
            toggleDisplay: "no",
            showCloseField: false,
            deletedCustomFieldStatus: false,
        }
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

    makeid(length) {
        var result           = '';
        var characters       = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        var charactersLength = characters.length;
        for ( var i = 0; i < length; i++ ) {
           result += characters.charAt(Math.floor(Math.random() * charactersLength));
        }
        return result;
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
                    <label className="nopadding" for="googlemap"><svg className="float-left ml-3 mr-3" xmlns="http://www.w3.org/2000/svg" width="16" height="18" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z"/><circle cx="12" cy="10" r="3"/></svg><b>Google map: {(this.context.displayComponents[this.props.googleMapIndex]["googleMapLabel"] !== undefined) ? this.context.displayComponents[this.props.googleMapIndex]["googleMapLabel"] : ""}</b></label><br></br>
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
                                            this.deleteCustomFields(this.context.displayComponents[this.props.googleMapIndex].field_index, this.context.displayComponents[this.props.googleMapIndex].googleMapName);
                                            this.context.displayComponents.splice(this.props.googleMapIndex, 1); 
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
                                            (this.state.showGoogleMapComponentFields) ? 
                                                this.setState({showGoogleMapComponentFields: false}) : 
                                                this.setState({showGoogleMapComponentFields: true})
                                        }
                                } 
                    ></i> */}
                    {(this.context.displayComponents[this.props.googleMapIndex].flagclone === false)  ?
                    <i className="fa fa-clone float-right px-2"
                        style={{cursor: "pointer"}} 
                        onClick={(event) => {
                                                var setlabelname = false;
                                                var alterlabel;
                                                var labeltext = this.context.displayComponents[this.props.googleMapIndex].googleMapLabel;
                                                if(this.context.displayComponents[this.props.googleMapIndex].googleMaptLabel !== undefined){
                                                    if(this.context.displayComponents[this.props.googleMapIndex].googleMapLabel.indexOf('copy') != -1){
                                                        setlabelname = true;
                                                        alterlabel = labeltext.replace(labeltext.slice(labeltext.indexOf('copy'),labeltext.length),'');
                                                    }
                                                    else{
                                                        setlabelname = false;
                                                    }
                                                }
                                                this.context.displayComponents.splice(this.props.googleMapIndex + 1, 0, {"field_name": "googlemap",
                                                "field_index" : `googlemap${this.props.googleMapIndex+1}-${this.makeid(5)}`,
                                                "cloneIndex" : this.context.displayComponents[this.props.googleMapIndex].cloneIndex + 1 ,
                                                "flagclone" : true,
                                                "googleMapLabel" : setlabelname ? 
                                                    alterlabel + 'copy' + this.context.displayComponents[this.props.googleMapIndex].cloneIndex
                                                : this.context.displayComponents[this.props.googleMapIndex].googleMapLabel+'copy'+ this.context.displayComponents[this.props.googleMapIndex].cloneIndex,
                                                "googleMapName" : this.context.displayComponents[this.props.googleMapIndex].googleMapName,
                                                "googleMapInstructions": this.context.displayComponents[this.props.googleMapIndex].googleMapInstructions,
                                                "googleMapRequired" : this.context.displayComponents[this.props.googleMapIndex].googleMapRequired,
                                                "googleMapCenter" : this.context.displayComponents[this.props.googleMapIndex].googleMapCenter,
                                                "googleMapZoom" : this.context.displayComponents[this.props.googleMapIndex].googleMapZoom,
                                                "googleMapHeight" : this.context.displayComponents[this.props.googleMapIndex].googleMapHeight,
                                                "googleMapLat" : this.context.displayComponents[this.props.googleMapIndex].googleMapLat,
                                                "googleMapLng" : this.context.displayComponents[this.props.googleMapIndex].googleMapLng
                                            }); 
                                            this.context.displayComponents[this.props.googleMapIndex].cloneIndex++ ;
                                                this.context.setDisplayComponents(this.context.displayComponents); 
                                            }
                                }
                    ></i>
                    :
                        ""}
                    <i class="fa fa-arrows px-2" 
                        style={{cursor:"pointer"}}
                        aria-hidden="true"
                    ></i>
                </div>
                <br></br>
                {/* <input 
                    className="form-control" 
                    type="text" 
                    id="googlemap" 
                    name="googlemap" 
                    style={{display: (this.state.showGoogleMapComponentFields) ? "none" : "block"}} 
                />
                
                {(this.state.showGoogleMapComponentFields) ? */}
                {(this.state.showSmartView) ?
                <div className="container bg-light justify-content-md-center mt-2 pt-3">
                    <div className="text-center">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="googlemaplabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="googlemaplabel" 
                                placeholder="Field Label"
                                name="googlemaplabel" 
                                value={this.context.displayComponents[this.props.googleMapIndex]["googleMapLabel"]}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.googleMapIndex]["googleMapLabel"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">   
                            <label className="col-md-4 text-left ml-3 my-auto" for="googlemapname">Field Name</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="googlemapname" 
                                name="googlemapname" 
                                placeholder="Field Name"
                                value={this.context.displayComponents[this.props.googleMapIndex]["googleMapName"]}
                                onClick = {(event) => {
                                    console.log("Text Name", this.context.displayComponents[this.props.googleMapIndex]["googleMapName"]);
                                    if(this.context.displayComponents[this.props.googleMapIndex]["googleMapName"] === "" || this.context.displayComponents[this.props.googleMapIndex]["googleMapName"] === undefined) {
                                        this.context.displayComponents[this.props.googleMapIndex]["googleMapName"] = this.context.displayComponents[this.props.googleMapIndex]["googleMapLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.googleMapIndex]["googleMapName"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="googlemaprequired">Mandatory</label>
                            <input 
                                className="form-control" 
                                type="checkbox" 
                                id="googlemaprequired" 
                                name="googlemaprequired" 
                                checked={this.context.displayComponents[this.props.googleMapIndex]["googleMapRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.googleMapIndex]["googleMapRequired"] = event.target.checked; 
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                    console.log("Display Components", this.context.displayComponents);
                                                }
                                        } 
                            />
                            <br></br>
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
                                <label for="googlemapinstructions" className="col-md-4 text-left ml-3 my-auto"><b>Instructions</b></label>
                                <textarea 
                                    className="form-control text-center" 
                                    id="googlemapinstructions" 
                                    name="googlemapinstructions" rows="4" cols="25"
                                    value={this.context.displayComponents[this.props.googleMapIndex]["googleMapInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.googleMapIndex]["googleMapInstructions"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div> 
                            <div className="form-group col-md-12 d-flex pl-0"> 
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Center</b></label><br></br>
                                <div className="d-flex">
                                    <div>
                                        <label className="border mb-0">lat</label>
                                        <input 
                                            type="text" 
                                            id="googlemaplat" 
                                            size="12"
                                            name="googlemaplat"
                                            value={this.context.displayComponents[this.props.googleMapIndex]["googleMapLat"]} 
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.googleMapIndex]["googleMapLat"] =event.target.value;
                                                                this.context.displayComponents[this.props.googleMapIndex]["googleMapCenter"] =  [   
                                                                    {"latitude": this.context.displayComponents[this.props.googleMapIndex]["googleMapLat"]},
                                                                    {"longitude": this.context.displayComponents[this.props.googleMapIndex]["googleMapLng"]}
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        >
                                        </input>
                                    </div>
                                    <div className="ml-2">
                                        <label className="border mb-0">lng</label>
                                        <input 
                                            type="text" 
                                            size="12"
                                            id="googlemaplng" 
                                            name="googlemaplng" 
                                            value={this.context.displayComponents[this.props.googleMapIndex]["googleMapLng"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.googleMapIndex]["googleMapLng"] = event.target.value; 
                                                                this.context.displayComponents[this.props.googleMapIndex]["googleMapCenter"] =  [   
                                                                    {"latitude": this.context.displayComponents[this.props.googleMapIndex]["googleMapLat"]},
                                                                    {"longitude": this.context.displayComponents[this.props.googleMapIndex]["googleMapLng"]}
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
                            <div className="form-group col-md-12 d-flex pl-0"> 
                                <label className="col-md-4 text-left ml-3 my-auto" for="googlemapzoom"><b>Zoom</b></label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="googlemapzoom" 
                                    name="googlemapzoom" 
                                    value={this.context.displayComponents[this.props.googleMapIndex]["googleMapZoom"]}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.googleMapIndex]["googleMapZoom"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="googlemapzoom"><b>Height</b></label><br></br>
                                <input 
                                    type="text" 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    id="googlemapheight" 
                                    name="googlemapheight" 
                                    value={this.context.displayComponents[this.props.googleMapIndex]["googleMapHeight"]}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.googleMapIndex]["googleMapHeight"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                />
                                <label className="border mb-0 ">px</label><br></br>
                            </div>
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="googlemapconditional"><b>Conditional Logic</b></label><br></br>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch" for="googlemapconditionallogic">
                                    <input 
                                        type="checkbox" 
                                        id="googlemapconditionallogic" 
                                        name="googlemapconditionallogic" 
                                        value={this.context.displayComponents[this.props.googleMapIndex]["googleMapConditionalLogic"]}
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.googleMapIndex]["googleMapConditionalLogic"] = event.target.checked;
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
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Wrapper Attributes</b></label><br></br>
                                <div className="col-md-8 d-flex">
                                    <div className="ml-2">
                                        <label className="border mb-0">width</label>
                                        <input 
                                            className="form-control" 
                                            type="number" 
                                            id="googlemapwrapperattributeswidth" 
                                            name="googlemapwrapperattributeswidth" 
                                            value={this.context.displayComponents[this.props.googleMapIndex]["googleMapWrapperAttributesWidth"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.googleMapIndex]["googleMapWrapperAttributesWidth"] =event.target.value; 
                                                                this.context.displayComponents[this.props.googleMapIndex]["googleMapWrapperAttiributes"] =  [   
                                                                    {"width": this.context.displayComponents[this.props.googleMapIndex]["googleMapWrapperAttributesWidth"]},
                                                                    {"class": this.context.displayComponents[this.props.googleMapIndex]["googleMapWrapperAttributesClass"]},
                                                                    {"id": this.context.displayComponents[this.props.googleMapIndex]["googleMapWrapperAttributesId"]}
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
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
                                            id="googlemapwrapperattributesclass" 
                                            name="googlemapwrapperattributesclass" 
                                            value={this.context.displayComponents[this.props.googleMapIndex]["googleMapWrapperAttributesClass"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.googleMapIndex]["googleMapWrapperAttributesClass"] = event.target.value; 
                                                                this.context.displayComponents[this.props.googleMapIndex]["googleMapWrapperAttiributes"] =  [   
                                                                    {"width": this.context.displayComponents[this.props.googleMapIndex]["googleMapWrapperAttributesWidth"]},
                                                                    {"class": this.context.displayComponents[this.props.googleMapIndex]["googleMapWrapperAttributesClass"]},
                                                                    {"id": this.context.displayComponents[this.props.googleMapIndex]["googleMapWrapperAttributesId"]}
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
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
                                            id="googlemapwrapperattributesid" 
                                            name="googlemapwrapperattributesid"
                                            value={this.context.displayComponents[this.props.googleMapIndex]["googleMapWrapperAttributesId"]} 
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.googleMapIndex]["googleMapWrapperAttributesId"] =event.target.value; 
                                                                this.context.displayComponents[this.props.googleMapIndex]["googleMapWrapperAttiributes"] =  [   
                                                                    {"width": this.context.displayComponents[this.props.googleMapIndex]["googleMapWrapperAttributesWidth"]},
                                                                    {"class": this.context.displayComponents[this.props.googleMapIndex]["googleMapWrapperAttributesClass"]},
                                                                    {"id": this.context.displayComponents[this.props.googleMapIndex]["googleMapWrapperAttributesId"]}
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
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
                                                    (this.state.showGoogleMapComponentFields) ? 
                                                        this.setState({showGoogleMapComponentFields: false}) : 
                                                        this.setState({showGoogleMapComponentFields: true}); 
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