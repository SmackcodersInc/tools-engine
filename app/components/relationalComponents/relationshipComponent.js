import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class RelationshipComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showRelationshipComponentFields: false,
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="relationship">Relationship</label><br></br>
                <i class="fa fa-times float-right" aria-hidden="true" onClick={(event) => {this.context.displayComponents.splice(this.props.relationshipIndex, 1); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <i className="fa fa-pencil float-right" aria-hidden="true" onClick={(event) => {(this.state.showRelationshipComponentFields) ? this.setState({showRelationshipComponentFields: false}) : this.setState({showRelationshipComponentFields: true})}} ></i>
                <i class="fa fa-copy float-right" onClick={(event) => {this.context.displayComponents.splice(this.props.relationshipIndex, 0, {"field_name": "relationship"}); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <input type="text" id="relationship" name="relationship" style={{display: (this.state.showRelationshipComponentFields) ? "none" : "block"}} />
                {(this.state.showRelationshipComponentFields) ?
                <>
                    <label for="relationshiplabel">Field Label</label>
                    <input type="text" id="relationshiplabel" name="relationshiplabel" onChange={(event) => {this.context.displayComponents[this.props.relationshipIndex]["relationshiplabel"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="relationshipname">Field Name</label>
                    <input type="text" id="relationshipname" name="relationshipname" onChange={(event) => {this.context.displayComponents[this.props.relationshipIndex]["relationshipname"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="relationshiprequired">Required</label>
                    <input type="checkbox" id="relationshiprequired" name="relationshiprequired" onClick={(event)=>{ this.context.displayComponents[this.props.relationshipIndex]["relationshiprequired"] = event.target.checked; console.log("Display Components", this.context.displayComponents);}} /><br></br>
                </>
                : "" }
            </div> 
        );
    }
}