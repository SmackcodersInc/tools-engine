import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class SelectComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showSelectComponentFields: false,
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="select">Select</label><br></br>
                <i class="fa fa-times float-right" aria-hidden="true" onClick={(event) => {this.context.displayComponents.splice(this.props.selectIndex, 1); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <i className="fa fa-pencil float-right" aria-hidden="true" onClick={(event) => {(this.state.showSelectComponentFields) ? this.setState({showSelectComponentFields: false}) : this.setState({showSelectComponentFields: true})}} ></i>
                <i class="fa fa-copy float-right" onClick={(event) => {this.context.displayComponents.splice(this.props.selectIndex, 0, {"field_name": "select"}); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <input type="text" id="select" name="select" style={{display: (this.state.showSelectComponentFields) ? "none" : "block"}} />
                {(this.state.showSelectComponentFields) ?
                <>
                    <label for="selectlabel">Field Label</label>
                    <input type="text" id="selectlabel" name="selectlabel" onChange={(event) => {this.context.displayComponents[this.props.selectIndex]["selectlabel"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="selectname">Field Name</label>
                    <input type="text" id="selectname" name="selectname" onChange={(event) => {this.context.displayComponents[this.props.selectIndex]["selectname"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="selectrequired">Required</label>
                    <input type="checkbox" id="selectrequired" name="selectrequired" onClick={(event)=>{ this.context.displayComponents[this.props.selectIndex]["selectrequired"] = event.target.checked; console.log("Display Components", this.context.displayComponents);}} /><br></br>
                </>
                : "" }
            </div> 
        );
    }
}