import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class TextAreaComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showTextAreaComponentFields: false,
        }
    }

    render() {
        return(
            <div className="border rounded" id="textarea">
                <label for="textarea">Text Area</label><br></br>
                    <i className="fa fa-times float-right" aria-hidden="true" onClick={(event)=>{this.context.displayComponents.splice(this.props.textAreaIndex, 1); this.context.setDisplayComponents(this.context.displayComponents); }}></i>
                    <i className="fa fa-pencil float-right" aria-hidden="true" onClick={(event) => {(this.state.showTextAreaComponentFields) ? this.setState({showTextAreaComponentFields: false}) : this.setState({showTextAreaComponentFields: true})}}></i>
                    <i className="fa fa-copy float-right" onClick={(event) => {this.context.displayComponents.splice(this.props.textAreaIndex, 0, {"field_name": "textarea"}); this.context.setDisplayComponents(this.context.displayComponents); }}></i>
                    <input type="text" id="textarea" name="textarea" style={{display: (this.state.showTextAreaComponentFields) ? "none" : "block"}}/>
                    {(this.state.showTextAreaComponentFields) ?
                        <>
                            <label for="textareafieldlabel">Field Label</label>
                            <input type="text" id="textareafieldlabel" name="textareafieldlabel" onChange={(event) => {this.context.displayComponents[this.props.textAreaIndex]["textareafieldlabel"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                            <label for="textareafieldname">Field Name</label>
                            <input type="text" id="textareaname" name="textareafieldname" onChange={(event) => {this.context.displayComponents[this.props.textAreaIndex]["textareafieldname"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                            <label for="textareafieldrequired">Required</label>
                            <input type="checkbox" id="textareafieldrequired" name="textareafieldrequired" onClick={(event)=>{ this.context.displayComponents[this.props.textAreaIndex]["textfieldrequired"] = event.target.checked; console.log("Display Components", this.context.displayComponents);}}/><br></br>
                        </>
                        : "" 
                    }
            </div>
            
        );
    }
}