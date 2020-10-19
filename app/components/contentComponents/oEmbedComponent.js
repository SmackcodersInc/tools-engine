import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class OembedComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showoEmbedComponentFields: false,
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="oEmbed">oEmbed</label><br></br>
                <i class="fa fa-times float-right" aria-hidden="true" onClick={(event) => {this.context.displayComponents.splice(this.props.oEmbedIndex, 1); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <i className="fa fa-pencil float-right" aria-hidden="true" onClick={(event) => {(this.state.showoEmbedComponentFields) ? this.setState({showoEmbedComponentFields: false}) : this.setState({showoEmbedComponentFields: true})}} ></i>
                <i class="fa fa-copy float-right" onClick={(event) => {this.context.displayComponents.splice(this.props.oEmbedIndex, 0, {"field_name": "oEmbed"}); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <input type="text" id="oEmbed" name="oEmbed" style={{display: (this.state.showoEmbedComponentFields) ? "none" : "block"}} />
                {(this.state.showoEmbedComponentFields) ?
                <>
                    <label for="oEmbedlabel">Field Label</label>
                    <input type="text" id="oEmbedlabel" name="oEmbedlabel" onChange={(event) => {this.context.displayComponents[this.props.oEmbedIndex]["oEmbedlabel"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="oEmbedname">Field Name</label>
                    <input type="text" id="oEmbedname" name="oEmbedname" onChange={(event) => {this.context.displayComponents[this.props.oEmbedIndex]["oEmbedname"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="oEmbedrequired">Required</label>
                    <input type="checkbox" id="oEmbedrequired" name="oEmbedrequired" onClick={(event)=>{ this.context.displayComponents[this.props.oEmbedIndex]["oEmbedrequired"] = event.target.checked; console.log("Display Components", this.context.displayComponents); }} /><br></br>
                </>
                : "" }
            </div> 
        );
    }
}