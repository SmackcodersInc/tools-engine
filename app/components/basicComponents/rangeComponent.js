import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class RangeComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showRangeComponentFields: false,
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="range">Range</label><br></br>
                <i class="fa fa-times float-right" aria-hidden="true" onClick={(event) => {this.context.displayComponents.splice(this.props.rangeIndex, 1); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <i className="fa fa-pencil float-right" aria-hidden="true" onClick={(event) => {(this.state.showRangeComponentFields) ? this.setState({showRangeComponentFields: false}) : this.setState({showRangeComponentFields: true})}} ></i>
                <i class="fa fa-copy float-right" onClick={(event) => {this.context.displayComponents.splice(this.props.rangeIndex, 0, {"field_name": "number"}); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <input type="text" id="range" name="range" style={{display: (this.state.showRangeComponentFields) ? "none" : "block"}} />
                {(this.state.showRangeComponentFields) ?
                <>
                    <label for="rangelabel">Field Label</label>
                    <input type="text" id="rangelabel" name="rangelabel" onChange={(event) => { this.context.displayComponents[this.props.rangeIndex]["rangelabel"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="rangename">Field Name</label>
                    <input type="text" id="rangename" name="rangename" onChange={(event) => { this.context.displayComponents[this.props.rangeIndex]["rangename"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="rangerequired">Required</label>
                    <input type="checkbox" id="rangerequired" name="rangerequired" onClick={(event)=>{ this.context.displayComponents[this.props.rangeIndex]["rangerequired"] = event.target.checked; console.log("Display Components", this.context.displayComponents); }} /><br></br>
                </>
                : "" }
            </div> 
        );
    }
}