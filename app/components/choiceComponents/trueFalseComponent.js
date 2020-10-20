import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class TrueFalseComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showTrueFalseComponentFields: false,
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="truefalse">True False</label><br></br>
                <i class="fa fa-times float-right" aria-hidden="true" onClick={(event) => {this.context.displayComponents.splice(this.props.trueFalseIndex, 1); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <i className="fa fa-pencil float-right" aria-hidden="true" onClick={(event) => {(this.state.showTrueFalseComponentFields) ? this.setState({showTrueFalseComponentFields: false}) : this.setState({showTrueFalseComponentFields: true})}} ></i>
                <i class="fa fa-copy float-right" onClick={(event) => {this.context.displayComponents.splice(this.props.trueFalseIndex, 0, {"field_name": "truefalse"}); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <input type="text" id="truefalse" name="truefalse" style={{display: (this.state.showTrueFalseComponentFields) ? "none" : "block"}} />
                {(this.state.showTrueFalseComponentFields) ?
                <>
                    <label for="truefalselabel">Field Label</label>
                    <input type="text" id="truefalselabel" name="truefalselabel" onChange={(event) => {this.context.displayComponents[this.props.trueFalseIndex]["truefalselabel"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="truefalsename">Field Name</label>
                    <input type="text" id="truefalsename" name="truefalsename" onChange={(event) => {this.context.displayComponents[this.props.trueFalseIndex]["truefalsename"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="truefalserequired">Required</label>
                    <input type="checkbox" id="truefalserequired" name="truefalserequired" onClick={(event)=>{ this.context.displayComponents[this.props.trueFalseIndex]["truefalserequired"] = event.target.checked; console.log("Display Components", this.context.displayComponents);}} /><br></br>
                </>
                : "" }
            </div> 
        );
    }
}