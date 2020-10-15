import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class ImageComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showImageComponentFields: false,
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="image">Image</label><br></br>
                <i class="fa fa-times float-right" aria-hidden="true" onClick={(event) => {this.context.displayComponents.splice(this.props.imageIndex, 1); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <i className="fa fa-pencil float-right" aria-hidden="true" onClick={(event) => {(this.state.showImageComponentFields) ? this.setState({showImageComponentFields: false}) : this.setState({showImageComponentFields: true})}} ></i>
                <i class="fa fa-copy float-right" onClick={(event) => {this.context.displayComponents.splice(this.props.imageIndex, 0, {"field_name": "image"}); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <input type="text" id="image" name="image" style={{display: (this.state.showImageComponentFields) ? "none" : "block"}} />
                {(this.state.showImageComponentFields) ?
                <>
                    <label for="imagelabel">Field Label</label>
                    <input type="text" id="imagelabel" name="imagelabel" onChange={(event) => {this.context.displayComponents[this.props.imageIndex]["imagelabel"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="imagename">Field Name</label>
                    <input type="text" id="imagename" name="imagename" onChange={(event) => {this.context.displayComponents[this.props.imageIndex]["imagename"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="imagerequired">Required</label>
                    <input type="checkbox" id="imagerequired" name="imagerequired" onClick={(event)=>{ this.context.displayComponents[this.props.imageIndex]["imagerequired"] = event.target.checked; console.log("Display Components", this.context.displayComponents);}} /><br></br>
                </>
                : "" }
            </div> 
        );
    }
}