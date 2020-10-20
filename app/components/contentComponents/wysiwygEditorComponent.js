import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class FileComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showWysiwygComponentFields: false,
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="wysiwyg">Wysiwyg Editor</label><br></br>
                <i class="fa fa-times float-right" aria-hidden="true" onClick={(event) => {this.context.displayComponents.splice(this.props.wysiwygIndex, 1); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <i className="fa fa-pencil float-right" aria-hidden="true" onClick={(event) => {(this.state.showWysiwygComponentFields) ? this.setState({showWysiwygComponentFields: false}) : this.setState({showWysiwygComponentFields: true})}} ></i>
                <i class="fa fa-copy float-right" onClick={(event) => {this.context.displayComponents.splice(this.props.wysiwygIndex, 0, {"field_name": "wysiwyg"}); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <input type="text" id="wysiwyg" name="wysiwyg" style={{display: (this.state.showWysiwygComponentFields) ? "none" : "block"}} />
                {(this.state.showWysiwygComponentFields) ?
                <>
                    <label for="wysiwyglabel">Field Label</label>
                    <input type="text" id="wysiwyglabel" name="wysiwyglabel" onChange={(event) => {this.context.displayComponents[this.props.wysiwygIndex]["wysiwyglabel"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="wysiwygname">Field Name</label>
                    <input type="text" id="wysiwygname" name="wysiwygname" onChange={(event) => {this.context.displayComponents[this.props.wysiwygIndex]["wysiwygname"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="wysiwygrequired">Required</label>
                    <input type="checkbox" id="wysiwygrequired" name="wysiwygrequired" onClick={(event)=>{ this.context.displayComponents[this.props.wysiwygIndex]["wysiwygrequired"] = event.target.checked; console.log("Display Components", this.context.displayComponents);}} /><br></br>
                </>
                : "" }
            </div> 
        );
    }
}