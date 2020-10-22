import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class TaxonomyComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showTaxonomyComponentFields: false,
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="taxonomy">Taxonomy</label><br></br>
                <i class="fa fa-times float-right" aria-hidden="true" onClick={(event) => {this.context.displayComponents.splice(this.props.taxonomyIndex, 1); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <i className="fa fa-pencil float-right" aria-hidden="true" onClick={(event) => {(this.state.showTaxonomyComponentFields) ? this.setState({showTaxonomyComponentFields: false}) : this.setState({showTaxonomyComponentFields: true})}} ></i>
                <i class="fa fa-copy float-right" onClick={(event) => {this.context.displayComponents.splice(this.props.taxonomyIndex, 0, {"field_name": "taxonomy"}); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <input type="text" id="" name="taxonomy" style={{display: (this.state.showTaxonomyComponentFields) ? "none" : "block"}} />
                {(this.state.showTaxonomyComponentFields) ?
                <>
                    <label for="taxonomylabel">Field Label</label>
                    <input type="text" id="taxonomylabel" name="taxonomylabel" onChange={(event) => {this.context.displayComponents[this.props.taxonomyIndex]["taxonomylabel"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="taxonomyname">Field Name</label>
                    <input type="text" id="taxonomyname" name="taxonomyname" onChange={(event) => {this.context.displayComponents[this.props.taxonomyIndex]["taxonomyname"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="taxonomyrequired">Required</label>
                    <input type="checkbox" id="taxonomyrequired" name="taxonomyrequired" onClick={(event)=>{ this.context.displayComponents[this.props.relationshipIndex]["taxonomyrequired"] = event.target.checked; console.log("Display Components", this.context.displayComponents);}} /><br></br>
                </>
                : "" }
            </div> 
        );
    }
}