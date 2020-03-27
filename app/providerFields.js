import React, { Component } from 'react';
import { AppContextFields } from './contextFields';

export default class AppProviderFields extends Component {
  state = {    
    fieldLabelArray: [],
    fieldNameArray: [],
    addedFieldsComponentArray: [],

    setFieldLabelArray: (labelArray) => {
        console.log("Field Label Array Setting");
        this.setState({fieldLabelArray: labelArray})
    },
    setFieldNameArray: (nameArray) => {
        this.setState({fieldNameArray: nameArray})
    },
    setAddedFieldsComponentArray: pushedComponent => {
      this.setState({addedFieldsComponentArray: pushedComponent});
    },    
  };

  render() {
    return (
      <AppContextFields.Provider value={this.state}>
        {this.props.children}
      </AppContextFields.Provider>
    );
  }
}
