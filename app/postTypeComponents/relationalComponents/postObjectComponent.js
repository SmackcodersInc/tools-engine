import React, { useState, Component } from 'react';
import { AppContext } from '../../context.js';
import Select from "react-select";

const groupBadgeStyles = {
    backgroundColor: '#EBECF0',
    borderRadius: '2em',
    color: '#172B4D',
    display: 'inline-block',
    fontSize: 12,
    fontWeight: 'normal',
    lineHeight: '1',
    minWidth: 1,
    padding: '0.16666666666667em 0.5em',
    textAlign: 'center',
  };
  
  const formatGroupLabel = data => (
    <div style={groupStyles}>
      <span>{data.label}</span>
      <span style={groupBadgeStyles}>{data.options.length}</span>
    </div>
  );
  

export default class PostObjectComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
	    	this.state = {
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
            defaultValue={colourOptions[1]}
            options={groupedOptions}
            formatGroupLabel={formatGroupLabel}
         />
          </div> 
        )
    }
}