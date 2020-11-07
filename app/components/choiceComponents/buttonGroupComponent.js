import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class ButtonGroupComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showButtonGroupComponentFields: false,
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="buttongroup">Button Group</label><br></br>
                <i class="fa fa-times float-right" aria-hidden="true" onClick={(event) => {this.context.displayComponents.splice(this.props.buttonGroupIndex, 1); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <i className="fa fa-pencil float-right" aria-hidden="true" onClick={(event) => {(this.state.showButtonGroupComponentFields) ? this.setState({showButtonGroupComponentFields: false}) : this.setState({showButtonGroupComponentFields: true})}} ></i>
                <i class="fa fa-copy float-right" onClick={(event) => {this.context.displayComponents.splice(this.props.buttonGroupIndex, 0, {"field_name": "buttongroup"}); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <input className="form-control" type="text" id="buttongroup" name="buttongroup" style={{display: (this.state.showButtonGroupComponentFields) ? "none" : "block"}} />
                {(this.state.showButtonGroupComponentFields) ?
                    <div className="container">
                        <div className="row justify-content-md-center">
                            <div className="col-md-12 text-center">
                                <div className="form-group">
                                    <label for="buttongrouplabel">Field Label</label>
                                    <input className="form-control" type="text" id="buttongrouplabel" name="buttongrouplabel" onChange={(event) => {this.context.displayComponents[this.props.buttonGroupIndex]["buttongrouplabel"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                                </div>
                                <div className="form-group">
                                    <label for="buttongroupname">Field Name</label>
                                    <input className="form-control" type="text" id="buttongroupname" name="buttongroupname" onChange={(event) => {this.context.displayComponents[this.props.buttonGroupIndex]["buttongroupname"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                                </div>
                                <div className="form-group">
                                    <label for="buttongrouprequired">Required</label>
                                    <input className="form-control" type="checkbox" id="buttongrouprequired" name="buttongrouprequired" onClick={(event)=>{ this.context.displayComponents[this.props.buttonGroupIndex]["buttongrouprequired"] = event.target.checked; console.log("Display Components", this.context.displayComponents);}} /><br></br>
                                </div> 
                            </div>
                        </div>
                    </div>  
                : "" }
            </div> 
        );
    }
}