import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class NumberComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showNumberComponentFields: false,
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="number">Number</label><br></br>
                <i class="fa fa-times float-right" aria-hidden="true" onClick={(event) => {this.context.displayComponents.splice(this.props.numberIndex, 1); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <i className="fa fa-pencil float-right" aria-hidden="true" onClick={(event) => {(this.state.showNumberComponentFields) ? this.setState({showNumberComponentFields: false}) : this.setState({showNumberComponentFields: true})}} ></i>
                <i class="fa fa-copy float-right" onClick={(event) => {this.context.displayComponents.splice(this.props.numberIndex, 0, {"field_name": "number"}); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <input type="text" id="number" name="number" style={{display: (this.state.showNumberComponentFields) ? "none" : "block"}} />
                {(this.state.showNumberComponentFields) ?
                <>
                    <label for="numberlabel">Field Label</label>
                    <input type="text" id="numberlabel" name="numberlabel" onChange={(event) => { this.context.displayComponents[this.props.numberIndex]["numberlabel"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="numbername">Field Name</label>
                    <input type="text" id="numbername" name="numbername" onChange={(event) => { this.context.displayComponents[this.props.numberIndex]["numbername"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="numberrequired">Required</label>
                    <input type="checkbox" id="numberrequired" name="numberrequired" onClick={(event)=>{ this.context.displayComponents[this.props.numberIndex]["numberrequired"] = event.target.checked; console.log("Display Components", this.context.displayComponents); }} /><br></br>
                </>
                : "" }
            </div> 
        );
    }
}