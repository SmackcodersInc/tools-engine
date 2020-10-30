import React, { useState, Component } from 'react';
import { AppContext } from '../../context.js';
import Select from "react-select";

export default class PostObjectComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
	    	this.state = {
                selectedOption: "",
                postobjectField: JSON.parse(this.props.postobjectFieldOptions),
             //   postobjectFields: this.props.postobjectFieldOptions.map((field, index) => { return { label:{field}, value: {field} } }  ),
            }
        }

        


    render() {
        {console.log("Inside postobject Field", this.state.postobjectField)}
    
        return(
          <div className='form-group'>
            <label style={{fontWeight: "bold"}} for="postobject">postobject</label><br></br>
            <Select
                onChange={(value) => {this.setState({selectedOption: value})}}
                // defaultValue={this.state.postobjectField}
                isMulti = {false}
                name="colors"
                options={this.state.postobjectField}
                value = {this.state.selectedOption}
                className="basic-multi-select"
                classNamePrefix="select"
            />
          </div> 
        )
    }
}