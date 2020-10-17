import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class UrlComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showUrlComponentFields: false,
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="url">Url</label><br></br>
                <i class="fa fa-times float-right" aria-hidden="true" onClick={(event) => {this.context.displayComponents.splice(this.props.urlIndex, 1); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <i className="fa fa-pencil float-right" aria-hidden="true" onClick={(event) => {(this.state.showUrlComponentFields) ? this.setState({showUrlComponentFields: false}) : this.setState({showUrlComponentFields: true})}} ></i>
                <i class="fa fa-copy float-right" onClick={(event) => {this.context.displayComponents.splice(this.props.urlIndex, 0, {"field_name": "url"}); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <input type="text" id="url" name="url" style={{display: (this.state.showUrlComponentFields) ? "none" : "block"}} />
                {(this.state.showUrlComponentFields) ?
                <>
                    <label for="urllabel">Field Label</label>
                    <input type="text" id="urllabel" name="urllabel" onChange={(event) => { this.context.displayComponents[this.props.urlIndex]["urllabel"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="urlname">Field Name</label>
                    <input type="text" id="urlname" name="urlname" onChange={(event) => { this.context.displayComponents[this.props.urlIndex]["urlname"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="urlrequired">Required</label>
                    <input type="checkbox" id="urlrequired" name="urlrequired" onClick={(event)=>{ this.context.displayComponents[this.props.urlIndex]["urlrequired"] = event.target.checked; console.log("Display Components", this.context.displayComponents); }} /><br></br>
                </>
                : "" }
            </div> 
        );
    }
}