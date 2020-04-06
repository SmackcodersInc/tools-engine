import React, { Component } from 'react';
import { AppContext } from './context';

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

    defaultValueTextAreaArray: [""],
    placeHolderTextTextAreaArray: [""],
    characterLimitTextAreaArray: [""],
    rowsTextAreaArray: [""],
    newLinesTextAreaArray: [ { label: "No Formatting", value: "No Formatting" } ],
    wrapperAttributesTextAreaArray: [""],
    conditionalLogicTextAreaArray: [0],
    
    

    locationRuleArray: [],



    activeField: 0,
    styleField: { label: "Standard (WP metabox)", value: "Standard (WP metabox)" },
    positionField: {label: "Normal (after content)", value: "Normal (after content)"},
    labelPlacementField: { label: "Top aligned", value: "Top aligned" },
    instructionPlacementField: { label: "Below labels", value: "Below labels" },
    orderNumberField: "",
    descriptionField: "",
    toggleAllField: false,
    permalinkField: false,
    contentEditiorField: false,
    excerptField: false,
    discussionField: false,
    commentsField: false,
    revisionsField: false,
    slugField: false,
    authorField: false,
    formatField: false,
    pageAttributesField: false,
    featuredImageField: false,
    categoriesField: false,
    tagsField: false,
    sendTrackbacksField: false,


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
      this.setState({addedFieldsComponentArray: pushedComponent});
    },
    

    setDefaultValueTextAreaArray: (defaultValueTextArea) => {
      this.setState({defaultValueTextAreaArray: defaultValueTextArea});
    },
    setPlaceHolderTextTextAreaArray: (placeHolderTextTextArea) => {
      this.setState({placeHolderTextTextAreaArray: placeHolderTextTextArea});
    },
    setCharacterLimitTextAreaArray: (characterLimitTextArea) => {
      this.setState({characterLimitTextAreaArray: characterLimitTextArea});
    },
    setRowsTextAreaArray: (rowsTextArea) => {
      this.setState({rowsTextAreaArray: rowsTextArea});
    },
    setNewLinesTextAreaArray: (newLinesTextArea) => {
      this.setState({newLinesTextAreaArray: newLinesTextArea});
    },
    setConditionalLogicTextAreaArray: (conditionalLogicTextArea) => {
      this.setState({conditionalLogicTextAreaArray: conditionalLogicTextArea});
    },
    setWrapperAttributesTextAreaArray: (wrapperAttributesTextArea) => {
      this.setState({wrapperAttributesTextAreaArray: wrapperAttributesTextArea});
    },
    
    



    setLocationRuleArray: (locationArray) => {
        this.setState({locationRuleArray: locationArray});
    }, 
    
    

      setActiveField: (active) => {
        this.setState({activeField: active});
      },
      setStyleField: (style) => {
        this.setState({styleField: style});
      },
      setPositionField: (position) => {
        this.setState({positionField: position});
      },
      setLabelPlacementField: (labelPlacement) => {
        this.setState({labelPlacementField: labelPlacement});
      },
      setInstructionPlacementField: (instructionPlacement) => {
        this.setState({instructionPlacementField: instructionPlacement});
      },
      setOrderNumberField: (orderNumber) => {
        this.setState({orderNumberField: orderNumber});
      },
      setDescriptionField: (description) => {
        this.setState({descriptionField: description});
      },
      setToggleAllField: (toggleAll) => {
        this.setState({toggleAllField: toggleAll});
      },
      setPermalinkField: (permalink) => {
        this.setState({permalinkField: permalink});
      },
      setContentEditorField: (contentEditor) => {
        this.setState({contentEditorField: contentEditor});
      },
      setExcerptField: (excerpt) => {
        this.setState({excerptField: excerpt});
      },
      setDiscussionField: (discussion) => {
        this.setState({discussionField: discussion});
      },
      setCommentsField: (comments) => {
        this.setState({commentsField: comments});
      },
      setRevisionsField: (revisions) => {
        this.setState({revisionsField: revisions});
      },
      setSlugField: (slug) => {
        this.setState({slugField: slug});
      },
      setAuthorField: (author) => {
        this.setState({authorField: author});
      },
      setFormatField: (format) => {
        this.setState({formatField: format});
      },
      setPageAttributesField: (pageAttributes) => {
        this.setState({pageAttributesField: pageAttributes});
      },
      setFeaturedImageField: (featuredImage) => {
        this.setState({featuredImageField: featuredImage});
      },
      setCategoriesField: (categories) => {
        this.setState({categoriesField: categories});
      },
      setTagsField: (tags) => {
        this.setState({tagsField: tags});
      },
      setSendTrackbagsField: (sendTrackbags) => {
        this.setState({sendTrackbacksField: sendTrackbags});
      }          
  };

  render() {
    return (
      <AppContext.Provider value={this.state}>
        {this.props.children}
      </AppContext.Provider>
    );
  }
}
