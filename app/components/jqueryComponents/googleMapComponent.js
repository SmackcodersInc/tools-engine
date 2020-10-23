import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class GoogleMapComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showGoogleMapComponentFields: false,
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="googlemap">Google Map</label><br></br>
                <i class="fa fa-times float-right" aria-hidden="true" onClick={(event) => {this.context.displayComponents.splice(this.props.googleMapIndex, 1); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <i className="fa fa-pencil float-right" aria-hidden="true" onClick={(event) => {(this.state.showGoogleMapComponentFields) ? this.setState({showGoogleMapComponentFields: false}) : this.setState({showGoogleMapComponentFields: true})}} ></i>
                <i class="fa fa-copy float-right" onClick={(event) => {this.context.displayComponents.splice(this.props.googleMapIndex, 0, {"field_name": "googlemap"}); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <input type="text" id="link" name="link" style={{display: (this.state.showGoogleMapComponentFields) ? "none" : "block"}} />
                {(this.state.showGoogleMapComponentFields) ?
                <>
                    <label for="googlemaplabel">Field Label</label>
                    <input type="text" id="googlemaplabel" name="googlemaplabel" onChange={(event) => {this.context.displayComponents[this.props.googleMapIndex]["googlemaplabel"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="googlemapname">Field Name</label>
                    <input type="text" id="googlemapname" name="googlemapname" onChange={(event) => {this.context.displayComponents[this.props.googleMapIndex]["googlemapname"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="googlemaprequired">Required</label>
                    <input type="checkbox" id="googlemaprequired" name="googlemaprequired" onClick={(event)=>{ this.context.displayComponents[this.props.googleMapIndex]["googlemaprequired"] = event.target.checked; console.log("Display Components", this.context.displayComponents);}} /><br></br>
                </>
                : "" }
            </div> 
        );
    }
}