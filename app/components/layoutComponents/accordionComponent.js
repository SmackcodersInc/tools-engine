import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class AccordionComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showAccordionComponentFields: false,
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="accordion">Accordion</label><br></br>
                <i class="fa fa-times float-right" aria-hidden="true" onClick={(event) => {this.context.displayComponents.splice(this.props.accordionIndex, 1); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <i className="fa fa-pencil float-right" aria-hidden="true" onClick={(event) => {(this.state.showAccordionComponentFields) ? this.setState({showAccordionComponentFields: false}) : this.setState({showAccordionComponentFields: true})}} ></i>
                <i class="fa fa-copy float-right" onClick={(event) => {this.context.displayComponents.splice(this.props.accordionIndex, 0, {"field_name": "accordion"}); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <input type="text" id="accordion" name="accordion" style={{display: (this.state.showAccordionComponentFields) ? "none" : "block"}} />
                {(this.state.showAccordionComponentFields) ?
                <>
                    <label for="accordionlabel">Field Label</label>
                    <input type="text" id="accordionlabel" name="accordionlabel" onChange={(event) => { this.context.displayComponents[this.props.accordionIndex]["accordionlabel"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="accordionname">Field Name</label>
                    <input type="text" id="accordionname" name="accordionname" onChange={(event) => { this.context.displayComponents[this.props.accordionIndex]["accordionname"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="accordionrequired">Required</label>
                    <input type="checkbox" id="accordionrequired" name="accordionrequired" onClick={(event)=>{ this.context.displayComponents[this.props.accordionIndex]["accordionrequired"] = event.target.checked; console.log("Display Components", this.context.displayComponents); }} /><br></br>
                </>
                : "" }
            </div> 
        );
    }
}