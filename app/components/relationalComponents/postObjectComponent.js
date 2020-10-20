import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class PostObjectComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showPostObjectComponentFields: false,
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="postobject">Post Object</label><br></br>
                <i class="fa fa-times float-right" aria-hidden="true" onClick={(event) => {this.context.displayComponents.splice(this.props.postObjectIndex, 1); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <i className="fa fa-pencil float-right" aria-hidden="true" onClick={(event) => {(this.state.showPostObjectComponentFields) ? this.setState({showPostObjectComponentFields: false}) : this.setState({showPostObjectComponentFields: true})}} ></i>
                <i class="fa fa-copy float-right" onClick={(event) => {this.context.displayComponents.splice(this.props.postObjectIndex, 0, {"field_name": "postobject"}); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <input type="text" id="postobject" name="postobject" style={{display: (this.state.showPostObjectComponentFields) ? "none" : "block"}} />
                {(this.state.showPostObjectComponentFields) ?
                <>
                    <label for="postobjectlabel">Field Label</label>
                    <input type="text" id="postobjectlabel" name="postobjectlabel" onChange={(event) => {this.context.displayComponents[this.props.postObjectIndex]["postobjectlabel"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="postobjectname">Field Name</label>
                    <input type="text" id="postobjectname" name="postobjectname" onChange={(event) => {this.context.displayComponents[this.props.postObjectIndex]["postobjectname"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="postobjectrequired">Required</label>
                    <input type="checkbox" id="postobjectrequired" name="postobjectrequired" onClick={(event)=>{ this.context.displayComponents[this.props.postObjectIndex]["postobjectrequired"] = event.target.checked; console.log("Display Components", this.context.displayComponents);}} /><br></br>
                </>
                : "" }
            </div> 
        );
    }
}