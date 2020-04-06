import React, { Component } from 'react';
import { AppContextFields } from './context';

export default class AppProviderFields extends Component {
  state = { 
    fieldLabelArray: [""],
    fieldNameArray: [""],
    fieldTypeArray: [{label: "Text", value: "Text"}],
    addedFieldsComponentArray: [],
    instructionsArray: [""],
    requiredArray: [0],
    defaultValueArray: [""],
    placeHolderTextArray: [""],
    prependArray: [""],
    appendArray: [""],
    characterLimitArray: [""],
    conditionalLogicArray: [0],
    wrapperAttributesArray: [""],


    setFieldLabelArray: (labelArray) => {
        this.setState({fieldLabelArray: labelArray})
    },
    setFieldNameArray: (nameArray) => {
        this.setState({fieldNameArray: nameArray})
    },
    setFieldTypeArray: (fieldType) => {
        this.setState({fieldTypeArray: fieldType})
    },
    setInstructionsArray: (instructions) => {
        this.setState({instructionsArray: instructions})
    },
    setRequiredArray: (required) => {
        this.setState({requiredArray: required})
    },
    setDefaultValueArray: (defaultValue) => {
        this.setState({defaultValueArray: defaultValue})
    },
    setPlaceHolderTextArray: (placeHolderText) => {
        this.setState({placeHolderTextArray: placeHolderText})
    },
    setPrependArray: (prepend) => {
        this.setState({prependArray: prepend})
    },
    setAppendArray: (append) => {
        this.setState({appendArray: append})
    },
    setCharacterLimitArray: (characterLimit) => {
      this.setState({characterLimitArray: characterLimit})
    },
    setConditionalLogicArray: (conditionalLogic) => {
      this.setState({conditionalLogicArray: conditionalLogic})
    },
    setWrapperAttributesArray: (wrapperAttributes) => {
      this.setState({wrapperAttributesArray: wrapperAttributes})
    },
    setAddedFieldsComponentArray: (pushedComponent) => {
      // console.log("Pushing Field Components Added");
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
