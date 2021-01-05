import React, { Component } from 'react';
import { components } from 'react-select';
import { AppContext } from './context';

export default class AppProviderFields extends Component {
  state = { 
    addNewFieldGroupName: "",
    fieldGroupNameStatus: false,
    editFieldGroupName: "",
    themeCode: {},
    url: "",
    fieldIdArray: [0],
    displayComponents: [],
    inputValue: "",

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
    wrapperAttributesArray: [[{width: ""}, {class: ""}, {id: ""}]],

    defaultValueTextAreaArray: [""],
    placeHolderTextTextAreaArray: [""],
    characterLimitTextAreaArray: [""],
    rowsTextAreaArray: [""],
    newLinesTextAreaArray: [ { label: "No Formatting", value: "No Formatting" } ],
    conditionalLogicTextAreaArray: [0],
    wrapperAttributesTextAreaArray: [[{width: ""}, {class: ""}, {id: ""}]],

    defaultValueNumberArray: [""],
    placeHolderTextNumberArray: [""],
    prependNumberArray: [""],
    appendNumberArray: [""],
    minimumValueNumberArray: [""],
    maximumValueNumberArray: [""],
    stepSizeNumberArray: [""],
    conditionalLogicNumberArray: [0],
    wrapperAttributesNumberArray: [[{width: ""}, {class: ""}, {id: ""}]],

    defaultValueRangeArray: [""],
    minimumValueRangeArray: [""],
    maximumValueRangeArray: [""],
    stepSizeRangeArray: [""],
    prependRangeArray: [""],
    appendRangeArray: [""],
    conditionalLogicRangeArray: [0],
    wrapperAttributesRangeArray: [[{width: ""}, {class: ""}, {id: ""}]],

    defaultValueEmailArray: [""],
    placeHolderTextEmailArray: [""],
    prependEmailArray: [""],
    appendEmailArray: [""],
    conditionalLogicEmailArray: [0],
    wrapperAttributesEmailArray: [[{width: ""}, {class: ""}, {id: ""}]],

    
    defaultValueUrlArray: [""],
    placeHolderTextUrlArray: [""],
    conditionalLogicUrlArray: [0],
    wrapperAttributesUrlArray: [""],

    placeHolderTextPasswordArray: [""],
    prependPasswordArray: [""],
    appendPasswordArray: [""],
    conditionalLogicPasswordArray: [0],
    wrapperAttributesPasswordArray: [[{width: ""}, {class: ""}, {id: ""}]], 

    imageArrayImageArray: [0],
    imageUrlImageArray: [0],
    imageIdImageArray: [0],
    returnFormatImageArray: [""],
    previewSizeImageArray: [{ label: "Medium (300 x 300)", value: "Medium (300 x 300)" }],
    allImageArray: [0],
    uploadedToPostImageArray: [0],
    libraryImageArray: [[{all: ""}, {uploadedToPost: ""}]],
    minimumImageArray: [[{width: ""}, {height: ""}, {filesize: ""}]],
    maximumImageArray: [[{width: ""}, {height: ""}, {filesize: ""}]],
    allowedFileTypesImageArray: [""],
    conditionalLogicImageArray: [0],
    wrapperAttributesImageArray: [[{width: ""}, {class: ""}, {id: ""}]],

    fileArrayFileArray: [0],
    fileUrlFileArray: [0],
    fileIdFileArray: [0],
    returnValueFileArray: [""],
    allFileArray: [0],
    uploadedToPostFileArray: [0],
    libraryFileArray: [[{all: ""}, {uploadedToPost: ""}]],
    minimumFileArray: [""],
    maximumFileArray: [""],
    allowedFileTypesFileArray: [""],
    conditionalLogicFileArray: [0],
    wrapperAttributesFileArray: [[{width: ""}, {class: ""}, {id: ""}]],

    defaultValueWysiwygArray: [""],
    tabsWysiwygArray: [{ label: "Visual & Text", value:"Visual & Text" }],
    toolBarWysiwygArray: [{ label: "Full", value: "Full"}],
    showMediaUploadButtonsWysiwygArray: [0],
    delayInitializationWysiwygArray: [0],
    conditionalLogicWysiwygArray: [0],
    wrapperAttributesWysiwygArray: [[{width: ""}, {class: ""}, {id: ""}]],

    embedSizeOembedArray: [[{width: ""}, {height: ""}]],
    conditionalLogicOembedArray: [0],
    wrapperAttributesOembedArray: [[{width: ""}, {class: ""}, {id: ""}]],
    
    choicesSelectArray: [""],
    defaultValueSelectArray: [""],
    allowNullSelectArray: [0],
    selectMultipleValuesSelectArray: [0],
    stylisedUiSelectArray: [0],
    returnFormatSelectArray: [{ label: "Value", value: "Value" }],
    conditionalLogicSelectArray: [0],
    wrapperAttributesSelectArray: [""],

    choicesCheckBoxArray: [""],
    allowCustomCheckBoxArray: [0],
    defaultValueCheckBoxArray: [""],
    verticalCheckBoxArray: [0],
    horizontalCheckBoxArray: [0],
    layoutCheckBoxArray: [""],
    toggleCheckBoxArray: [0],
    valueCheckBoxArray: [0],
    labelCheckBoxArray: [0],
    bothArrayCheckBoxArray: [0],
    returnValueCheckBoxArray: [""],
    conditionalLogicCheckBoxArray: [0],
    wrapperAttributesCheckBoxArray: [""],

    choicesRadioButtonArray: [""],
    allowNullRadioButtonArray: [0],
    otherRadioButtonArray: [0],
    defaultValueRadioButtonArray: [""],
    verticalRadioButtonArray: [0],
    horizontalRadioButtonArray: [0],
    layoutRadioButtonArray: [""],
    valueRadioButtonArray: [0],
    labelRadioButtonArray: [0],
    bothArrayRadioButtonArray: [0],
    returnValueRadioButtonArray: [""],
    conditionalLogicRadioButtonArray: [0],
    wrapperAttributesRadioButtonArray: [""],

    choicesButtonGroupArray: [""],
    allowNullButtonGroupArray: [0],
    defaultValueButtonGroupArray: [""],
    verticalButtonGroupArray: [0],
    horizontalButtonGroupArray: [0],
    layoutButtonGroupArray: [""],
    valueButtonGroupArray: [0],
    labelButtonGroupArray: [0],
    bothArrayButtonGroupArray: [0],
    returnValueButtonGroupArray: [""],
    conditionalLogicButtonGroupArray: [0],
    wrapperAttributesButtonGroupArray: [""],

    messageTrueFalseArray: [""],
    defaultTrueFalseArray: [0],
    stylisedUiTrueFalseArray: [0],
    conditionalLogicTrueFalseArray: [0],
    wrapperAttributesTrueFalseArray: [""],

    linkArrayLinkArray: [0],
    linkUrlLinkArray: [0],
    returnValueLinkArray: [""],
    conditionalLogicLinkArray: [0],
    wrapperAttributesLinkArray: [""],

    filterByPostTypePostObjectArray: [""],
    filterByTaxonomyPostObjectArray: [""],
    allowNullPostObjectArray: [0],
    selectMultipleValuesPostObjectArray: [0],
    postObjectPostObjectArray: [0],
    postIdPostObjectArray: [0],
    returnFormatPostObjectArray: [""],
    conditionalLogicPostObjectArray: [0],
    wrapperAttributesPostObjectArray: [""],

    filterByPostTypePageLinkArray: [""],
    filterByTaxonomyPageLinkArray: [""],
    allowNullPageLinkArray: [0],
    allowArchivesUrlsPageLinkArray: [0],
    selectMultipleValuesPageLinkArray: [0],
    conditionalLogicPageLinkArray: [0],
    wrapperAttributesPageLinkArray: [""],

    filterByPostTypeRelationshipArray: [""],
    filterByTaxonomyRelationshipArray: [""],
    searchRelationshipArray: [0],
    postTypeRelationshipArray: [0],
    taxonomyRelationshipArray: [0],
    filtersRelationshipArray: [""],
    featuredImageRelationshipArray: [0],
    elementsRelationshipArray: [""],
    minimumPostsRelationshipArray: [""],
    maximumPostsRelationshipArray: [""],
    postObjectRelationshipArray: [0],
    postIdRelationshipArray: [0],
    returnFormatRelationshipArray: [""],
    conditionalLogicRelationshipArray: [0],
    wrapperAttributesRelationshipArray: [""], 
    
    taxonomyTaxonomyArray: [""],
    appearanceTaxonomyArray: [""],
    createTermsTaxonomyArray: [0],
    saveTermsTaxonomyArray: [0],
    loadTermsTaxonomyArray: [0],
    termObjectTaxonomyArray: [0],
    termIdTaxonomyArray: [0],
    returnValueTaxonomyArray: [""],
    conditionalLogicTaxonomyArray: [0],
    wrapperAttributesTaxonomyArray: [""],

    filterByRoleUserArray: [""],
    allowNullUserArray: [0],
    selectMultipleValuesUserArray: [0],
    userArrayUserArray: [0],
    userObjectUserArray: [0],
    userIdUserArray: [0],
    returnFormatUserArray: [""],
    conditionalLogicUserArray: [0],
    wrapperAttributesUserArray: [""],

    latitudeGoogleMapArray: [""],
    longitudeGoogleMapArray: [""],
    centerGoogleMapArray: [""],
    zoomGoogleMapArray: [""],
    heightGoogleMapArray: [""],
    conditionalLogicGoogleMapArray: [0],
    wrapperAttributesGoogleMapArray: [""],

    dateMonthYearDisplayFormatDatePickerArray: ["d/m/y"],    
    checkedDateMonthYearDisplayFormatDatePickerArray: [false],
    checkedMonthDateYearDisplayFormatDatePickerArray: [false],
    checkedFullMonthDayYearDisplayFormatDatePickerArray: [false],
    checkedCustomDateMonthYearDisplayFormatDatePickerArray: [false],
    dateMonthYearReturnFormatDatePickerArray: ["d/m/y"],
    checkedDateMonthYearReturnFormatDatePickerArray: [false],
    checkedMonthDateYearReturnFormatDatePickerArray: [false],
    checkedFullMonthDayYearReturnFormatDatePickerArray: [false],
    checkedYearMonthDateReturnFormatDatePickerArray: [false],
    checkedCustomDateMonthYearReturnFormatDatePickerArray: [false],
    weekStartsOnDatePickerArray: [{ label: "Monday", value: "Monday" }],
    conditionalLogicDatePickerArray: [0],
    wrapperAttributesDatePickerArray: [""],

    dateMonthYearDisplayFormatDateTimePickerArray: ["d/m/y g:i a"],
    checkedDateMonthYearDisplayFormatDateTimePickerArray: [false],
    checkedMonthDateYearDisplayFormatDateTimePickerArray: [false],
    checkedFullMonthDayYearDisplayFormatDateTimePickerArray: [false],
    checkedYearMonthDateDisplayFormatDateTimePickerArray: [false],
    checkedCustomDateMonthYearDisplayFormatDateTimePickerArray: [false],
    dateMonthYearReturnFormatDateTimePickerArray: ["d/m/y g:i a"],
    checkedDateMonthYearReturnFormatDateTimePickerArray: [false],
    checkedMonthDateYearReturnFormatDateTimePickerArray: [false],
    checkedFullMonthDayYearReturnFormatDateTimePickerArray: [false],
    checkedYearMonthDateReturnFormatDateTimePickerArray: [false],
    checkedCustomDateMonthYearReturnFormatDateTimePickerArray: [false],
    weekStartsOnDateTimePickerArray: [{ label: "Monday", value: "Monday" }],
    conditionalLogicDateTimePickerArray: [0],
    wrapperAttributesDateTimePickerArray: [""],
    showTimePicker: false,
    showDateTimePicker: true,
    showDatePicker: false,

    hourMinuteSecondDisplayFormatTimePickerArray: ["g:i a"],
    checkedHourMinuteMeridiemDisplayFormatTimePickerArray: [false],
    checkedHourMinuteSecondDisplayFormatTimePickerArray: [false],
    checkedCustomHourMinuteSecondDisplayFormatTimePickerArray: [false],
    hourMinuteSecondReturnFormatTimePickerArray: ["g:i a"],
    checkedHourMinuteMeridiemReturnFormatTimePickerArray: [false],
    checkedHourMinuteSecondReturnFormatTimePickerArray: [false],
    checkedCustomHourMinuteSecondReturnFormatTimePickerArray: [false],
    conditionalLogicTimePickerArray: [0],
    wrapperAttributesTimePickerArray: [""],

    defaultValueColorPickerArray: [""],
    conditionalLogicColorPickerArray: [0],
    wrapperAttributesColorPickerArray: [""],

    messageMessageArray: [""],
    newLinesMessageArray: [{ label: "Automatically add paragraphs", value: "Automatically add paragraphs" }],
    escapeHtmlMessageArray: [0],
    conditionalLogicMessageArray: [0],
    wrapperAttributesMessageArray: [""],

    openAccordionArray: [0],
    multiExpandAccordionArray: [0],
    endPointAccordionArray: [0],
    conditionalLogicAccordionArray: [0],

    placementTabArray: [{ label: "Top aligned", value: "Top aligned"},],
    endPointTabArray: [0],
    conditionalLogicTabArray: [0],

    rules: {
      locationTableArray: [0],
      locationRule: [{ label: "Post Type", value: "Post Type" }],
      equateRule: [{ label: "is equal to", value: "is equal to"}],
      typeRule: [{ label: "All", value: "All"}],
      locationRuleOptions: [
          {
            label: "Post",
            options: [
              { label: "Post Type", value: "Post Type" },
              { label: "Post Template", value: "Post Template" },
              { label: "Post Status", value: "Post Status" },
              { label: "Post Format", value: "Post Format" },
              { label: "Post Category", value: "Post Category" },
              { label: "Post Taxonomy", value: "Post Taxonomy" },
              { label: "Post", value: "Post" },
          ]
          },
          {
              label: "Page",
              options: [                
                { label: "Page Template", value: "Page Template" },
                { label: "Page Type", value: "Page Type" },
                { label: "Page Parent", value: "Page Parent" },
                { label: "Page", value: "Page" }
              
              ]
          },
          {
              label: "User",
              options: [                
                { label: "Current User", value: "Current User" },
                { label: "Current User Role", value: "Current User Role" },
                { label: "User Form,", value: "User Form" },
                { label: "User Role", value: "User Role" }
              
              ]
          }, 
          {
              label: "Forms",
              options: [                
                { label: "Taxonomy", value: "Taxonomy" },
                { label: "Attachment", value: "Attachment" },
                { label: "Comment", value: "Comment" },
                { label: "Widget", value: "Widget" },
                { label: "Menu", value: "Menu" },
                { label: "Menu Item", value: "Menu Item" }                
              ]
          },
      ],
      equateOptions: [
          {
              options: [
                  { label: "is equal to", value: "is equal to"},
                  {label: "is not equal to", value: "is not equal to"}
              ]
          },
      ],
      typeOptions: [
          {
              options: [
                  { label: "All", value: "All"},
                  {label: "Post", value: "Post"},
                  {label: "Page", value: "Page"},
                  {label: "Media", value: "Media"},
                  {label: "Field Group", value: "Field Group"},
                  {label: "Field", value: "Field"}
              ]
          },
      ],
  },    
  locationRuleArray: [
      {
          locationTableArray: [0],
          locationRule: [{ label: "Post Type", value: "Post Type" }],
          equateRule: [{ label: "is equal to", value: "is equal to"}],
          typeRule: [{ label: "All", value: "All"}],
          locationRuleOptions: [
              {
                label: "Post",
                options: [
                  { label: "Post Type", value: "Post Type" },
                  { label: "Post Template", value: "Post Template" },
                  { label: "Post Status", value: "Post Status" },
                  { label: "Post Format", value: "Post Format" },
                  { label: "Post Category", value: "Post Category" },
                  { label: "Post Taxonomy", value: "Post Taxonomy" },
                  { label: "Post", value: "Post" },
               ]
              },
              {
                  label: "Page",
                  options: [                
                    { label: "Page Template", value: "Page Template" },
                    { label: "Page Type", value: "Page Type" },
                    { label: "Page Parent", value: "Page Parent" },
                    { label: "Page", value: "Page" }
                  
                  ]
              },
              {
                  label: "User",
                  options: [                
                    { label: "Current User", value: "Current User" },
                    { label: "Current User Role", value: "Current User Role" },
                    { label: "User Form,", value: "User Form" },
                    { label: "User Role", value: "User Role" }
                  
                  ]
              }, 
              {
                  label: "Forms",
                  options: [                
                    { label: "Taxonomy", value: "Taxonomy" },
                    { label: "Attachment", value: "Attachment" },
                    { label: "Comment", value: "Comment" },
                    { label: "Widget", value: "Widget" },
                    { label: "Menu", value: "Menu" },
                    { label: "Menu Item", value: "Menu Item" }                
                  ]
              },
          ],
          equateOptions: [
              {
                  options: [
                      { label: "is equal to", value: "is equal to"},
                      {label: "is not equal to", value: "is not equal to"}
                  ]
              },
          ],
          typeOptions: [
              {
                  options: [
                      { label: "All", value: "All"},
                      {label: "Post", value: "Post"},
                      {label: "Page", value: "Page"},
                      {label: "Media", value: "Media"},
                      {label: "Field Group", value: "Field Group"},
                      {label: "Field", value: "Field"}
                  ]
              },
          ],
      },
    ],
      
    activeField: 1,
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

    setAddNewFieldGroupName: (addNewFieldGroup) => {
      this.setState({addNewFieldGroupName: addNewFieldGroup})
    },
    setFieldGroupNameStatus: (fieldGroupStatus) => {
      this.setState({fieldGroupNameStatus: fieldGroupStatus});
    },
    setEditFieldGroupName: (editFieldGroup) => {
      this.setState({editFieldGroupName: editFieldGroup});
    },
    setThemeCode: (codeTheme) => {
      this.setState({themeCode: codeTheme});
    },
    setUrl: (urlReceived) => {
      this.setState({url: urlReceived});
    },
    setFieldIdArray: (fieldId) => {
      this.setState({fieldIdArray: fieldId});
    },
    setDisplayComponents: (componentsDisplay) => {
      this.setState({displayComponents: componentsDisplay});
    },
    setInputValue: (valueInput) => {
      this.setState({inputValue: valueInput});
    },

    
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


    setDefaultValueNumberArray: (defaultValueNumber) => {
      this.setState({defaultValueNumberArray: defaultValueNumber});
    },
    setPlaceHolderTextNumberArray: (placeHolderTextNumber) => {
      this.setState({placeHolderTextNumberArray: placeHolderTextNumber});
    },
    setPrependNumberArray: (prependNumber) => {
      this.setState({prependNumberArray: prependNumber});
    },
    setAppendNumberArray: (appendNumber) => {
      this.setState({appendNumberArray: appendNumber});
    },
    setMinimumValueNumberArray: (minimumValueNumber) => {
      this.setState({minimumValueNumberArray: minimumValueNumber});
    },
    setMaximumValueNumberArray: (maximumValueNumber) => {
      this.setState({maximumValueNumberArray: maximumValueNumber});
    },
    setStepSizeNumberArray: (stepSizeNumber) => {
      this.setState({stepSizeNumberArray: stepSizeNumber});
    },
    setConditionalLogicNumberArray: (conditionalLogicNumber) => {
      this.setState({conditionalLogicNumberArray: conditionalLogicNumber});
    },
    setWrapperAttributesNumberArray: (wrapperAttributesNumber) => {
      this.setState({wrapperAttributesNumberArray: wrapperAttributesNumber});
    },


    setDefaultValueRangeArray: (defaultValueRange) => {
      this.setState({defaultValueRangeArray: defaultValueRange});
    },
    setMinimumValueRangeArray: (minimumValueRange) => {
      this.setState({minimumValueRangeArray: minimumValueRange});
    },
    setMaximumValueRangeArray: (maximumValueRange) => {
      this.setState({maximumValueRangeArray: maximumValueRange});
    },
    setStepSizeRangeArray: (stepSizeRange) => {
      this.setState({stepSizeRangeArray: stepSizeRange});
    },
    setPrependRangeArray: (prependRange) => {
      this.setState({prependRangeArray: prependRange});
    },
    setAppendRangeArray: (appendRange) => {
      this.setState({appendRangeArray: appendRange});
    },
    setConditionalLogicRangeArray: (conditionalLogicRange) => {
      this.setState({conditionalLogicRangeArray: conditionalLogicRange});
    },
    setWrapperAttributesRangeArray: (wrapperAttributesRange) => {
      this.setState({wrapperAttributesRangeArray: wrapperAttributesRange});
    },


    setDefaultValueEmailArray: (defaultValueEmail) => {
      this.setState({defaultValueEmailArray: defaultValueEmail});
    },
    setPlaceHolderTextEmailArray: (placeHolderTextEmail) => {
      this.setState({placeHolderTextEmailArray: placeHolderTextEmail});
    },
    setPrependEmailArray: (prependEmail) => {
      this.setState({prependEmailArray: prependEmail});
    },
    setAppendEmailArray: (appendEmail) => {
      this.setState({appendEmailArray: appendEmail});
    },
    setConditionalLogicEmailArray: (conditionalLogicEmail) => {
      this.setState({conditionalLogicEmailArray: conditionalLogicEmail});
    },
    setWrapperAttributesEmailArray: (wrapperAttributesEmail) => {
      this.setState({wrapperAttributesEmailArray: wrapperAttributesEmail});
    },


    setDefaultValueUrlArray: (defaultValueUrl) => {
      this.setState({defaultValueUrlArray: defaultValueUrl});
    },
    setPlaceHolderTextUrlArray: (placeHolderTextUrl) => {
      this.setState({placeHolderTextUrlArray: placeHolderTextUrl});
    },
    setConditionalLogicUrlArray: (conditionalLogicUrl) => {
      this.setState({conditionalLogicUrlArray: conditionalLogicUrl});
    },
    setWrapperAttributesUrlArray: (wrapperAttributesUrl) => {
      this.setState({wrapperAttributesUrlArray: wrapperAttributesUrl});
    },


    setPlaceHolderTextPasswordArray: (placeHolderTextPassword) => {
      this.setState({placeHolderTextPasswordArray: placeHolderTextPassword});
    },
    setPrependPasswordArray: (prependPassword) => {
      this.setState({prependPasswordArray: prependPassword});
    },
    setAppendPasswordArray: (appendPassword) => {
      this.setState({appendPasswordArray: appendPassword});
    },
    setConditionalLogicPasswordArray: (conditionalLogicPassword) => {
      this.setState({conditionalLogicPasswordArray: conditionalLogicPassword});
    },
    setWrapperAttributesPasswordArray: (wrapperAttributesPassword) => {
      this.setState({wrapperAttributesPasswordArray: wrapperAttributesPassword});
    },


    setImageArrayImageArray: (imageArrayImage) => {
      this.setState({imageArrayImageArray: imageArrayImage});
    },
    setImageUrlImageArray: (imageUrlImage) => {
      this.setState({imageUrlImageArray: imageUrlImage});
    },
    setImageIdImageArray: (imageIdImage) => {
      this.setState({imageIdImageArray: imageIdImage});
    },
    setReturnFormatImageArray: (returnFormatImage) => {
      this.setState({returnFormatImageArray: returnFormatImage});
    },
    setPreviewSizeImageArray: (previewSizeImage) => {
      this.setState({previewSizeImageArray: previewSizeImage})
    },
    setAllImageArray: (allImage) => {
      this.setState({allImageArray: allImage});
    },
    setUploadedToPostImageArray: (uploadedToPostImage) => {
      this.setState({uploadedToPostImageArray: uploadedToPostImage});
    },
    setLibraryImageArray: (libraryImage) => {
      this.setState({libraryImageArray: libraryImage});
    },
    setMinimumImageArray: (minimumImage) => {
      this.setState({minimumImageArray: minimumImage});
    },
    setMaximumImageArray: (maximumImage) => {
      this.setState({maximumImageArray: maximumImage});
    },
    setAllowedFileTypesFileArray: (allowedFileTypesFile) => {
      this.setState({allowedFileTypesFileArray: allowedFileTypesFile});
    },
    setAllowedFileTypesImageArray: (allowedFileTypesImage) => {
      this.setState({allowedFileTypesImageArray: allowedFileTypesImage});
    },
    setConditionalLogicImageArray: (conditionalLogicImage) => {
      this.setState({conditionalLogicImageArray: conditionalLogicImage});
    },
    setWrapperAttributesImageArray: (wrapperAttributesImage) => {
      this.setState({wrapperAttributesImageArray: wrapperAttributesImage});
    },


    setFileArrayFileArray: (fileArrayFile) => {
      this.setState({fileArrayFileArray: fileArrayFile});
    },
    setFileUrlFileArray: (fileUrlFile) => {
      this.setState({fileUrlFileArray: fileUrlFile});
    },
    setFileIdFileArray: (fileIdFile) => {
      this.setState({fileIdFileArray: fileIdFile});
    },
    setReturnValueFileArray: (returnValueFile) => {
      this.setState({returnValueFileArray: returnValueFile});
    },
    setAllFileArray: (allFile) => {
      this.setState({allFileArray: allFile});
    },
    setUploadedToPostFileArray: (uploadedToPostFile) => {
      this.setState({uploadedToPostFileArray: uploadedToPostFile})
    },
    setLibraryFileArray: (libraryFile) => {
      this.setState({libraryFileArray: libraryFile});
    },
    setMinimumFileArray: (minimumFile) => {
      this.setState({minimumFileArray: minimumFile});
    },
    setMaximumFileArray: (maximumFile) => {
      this.setState({maximumFileArray: maximumFile});
    },
    setConditionalLogicFileArray: (conditionalLogicFile) => {
      this.setState({conditionalLogicFileArray: conditionalLogicFile});
    },
    setWrapperAttributesFileArray: (wrapperAttributesFile) => {
      this.setState({wrapperAttributesFileArray: wrapperAttributesFile});
    },


    setDefaultValueWysiwygArray: (defaultValueWysiwyg) => {
      this.setState({defaultValueWysiwygArray: defaultValueWysiwyg});
    },
    setTabsWysiwygArray: (tabsWysiwyg) => {
      this.setState({tabsWysiwygArray: tabsWysiwyg});
    },
    setToolBarWysiwygArray: (toolBarWysiwyg) => {
      this.setState({toolBarWysiwygArray: toolBarWysiwyg});
    },
    setShowMediaUploadButtonsWysiwygArray: (showMediaUploadButtonsWysiwyg) => {
      this.setState({showMediaUploadButtonsWysiwygArray: showMediaUploadButtonsWysiwyg});
    },
    setDelayInitializationWysiwygArray: (delayInitializationWysiwyg) => {
      this.setState({delayInitializationWysiwygArray: delayInitializationWysiwyg});
    },
    setConditionalLogicWysiwygArray: (conditionalLogicWysiwyg) => {
      this.setState({conditionalLogicWysiwygArray: conditionalLogicWysiwyg});
    },
    setWrapperAttributesWysiwygArray: (wrapperAttributesWysiwyg) => {
      this.setState({wrapperAttributesWysiwygArray: wrapperAttributesWysiwyg});
    },

    setEmbedSizeOembedArray: (embedSizeOembed) => {
      this.setState({embedSizeOembedArray: embedSizeOembed});
    },
    setConditionalLogicOembedArray: (conditionalLogicOembed) => {
      this.setState({conditionalLogicOembedArray: conditionalLogicOembed});
    },
    setWrapperAttributesOembedArray: (wrapperAttributesOembed) => {
      this.setState({wrapperAttributesOembedArray: wrapperAttributesOembed});
    },
    
    
    setChoicesSelectArray: (choicesSelect) => {
      this.setState({choicesSelectArray: choicesSelect});
    },
    setDefaultValueSelectArray: (defaultValueSelect) => {
      this.setState({defaultValueSelectArray: defaultValueSelect})
    },    
    setAllowNullSelectArray: (allowNullSelect) => {
      this.setState({allowNullSelectArray: allowNullSelect});
    },   
    setSelectMultipleValuesSelectArray: (selectMultipleValuesSelect) => {
      this.setState({ selectMultipleValuesSelectArray: selectMultipleValuesSelect});
    },
    setStylisedUiSelectArray: (stylisedUiSelect) => {
      this.setState({stylisedUiSelectArray: stylisedUiSelect});
    },
    setReturnFormatSelectArray: (returnFormatSelect) => {
      this.setState({returnFormatSelectArray: returnFormatSelect});
    },
    setConditionalLogicSelectArray: (conditionalLogicSelect) => {
      this.setState({conditionalLogicSelectArray: conditionalLogicSelect});
    },
    setWrapperAttributesSelectArray: (wrapperAttributesSelect) => {
      this.setState({wrapperAttributesSelectArray:  wrapperAttributesSelect});
    },


    setChoicesCheckBoxArray: (choicesCheckBox) => {
      this.setState({choicesCheckBoxArray: choicesCheckBox});
    },
    setAllowCustomCheckBoxArray: (allowCustomCheckBox) => {
      this.setState({allowCustomCheckBoxArray: allowCustomCheckBox});
    },
    setDefaultValueCheckBoxArray: (defaultValueCheckBox) => {
      this.setState({defaultValueCheckBoxArray: defaultValueCheckBox});
    },
    setVerticalCheckBoxArray: (verticalCheckBox) => {
      this.setState({verticalCheckBoxArray: verticalCheckBox});
    },
    setHorizontalCheckBoxArray: (horizontalCheckBox) => {
      this.setState({horizontalCheckBoxArray: horizontalCheckBox});
    },
    setLayoutCheckBoxArray: (layoutCheckBox) => {
      this.setState({layoutCheckBoxArray: layoutCheckBox});
    },
    setToggleCheckBoxArray: (toggleCheckBox) => {
      this.setState({toggleCheckBoxArray: toggleCheckBox});
    },
    setValueCheckBoxArray: (valueCheckBox) => {
      this.setState({valueCheckBoxArray: valueCheckBox})
    },
    setLabelCheckBoxArray: (labelCheckBox) => {
      this.setState({labelCheckBoxArray: labelCheckBox});
    }, 
    setBothArrayCheckBoxArray: (bothArrayCheckBox) => {
      this.setState({bothArrayCheckBoxArray: bothArrayCheckBox});
    },
    setReturnValueCheckBoxArray: (returnValueCheckBox) => {
      this.setState({returnValueCheckBoxArray: returnValueCheckBox});
    },
    setConditionalLogicCheckBoxArray: (conditionalLogicCheckBox) => {
      this.setState({conditionalLogicCheckBoxArray: conditionalLogicCheckBox});
    },
    setWrapperAttributesCheckBoxArray: (wrapperAttributesCheckBox) => {
      this.setState({wrapperAttributesCheckBoxArray: wrapperAttributesCheckBox});
    },


    setChoicesRadioButtonArray: (choicesRadioButton) => {
      this.setState({choicesRadioButtonArray: choicesRadioButton});
    },
    setAllowNullRadioButtonArray: (allowNullRadioButton) => {
      this.setState({allowNullRadioButtonArray: allowNullRadioButton});
    },
    setOtherRadioButtonArray: (otherRadioButton) => {
      this.setState({otherRadioButtonArray: otherRadioButton});
    },
    setDefaultValueRadioButtonArray: (defaultValueRadioButton) => {
      this.setState({defaultValueRadioButtonArray: defaultValueRadioButton});
    },
    setVerticalRadioButtonArray: (verticalRadioButton) => {
      this.setState({verticalRadioButtonArray: verticalRadioButton});
    },
    setHorizontalRadioButtonArray: (horizontalRadioButton) => {
      this.setState({horizontalRadioButtonArray: horizontalRadioButton});
    },
    setLayoutRadioButtonArray: (layoutRadioButton) => {
      this.setState({layoutRadioButtonArray: layoutRadioButton});
    },
    setValueRadioButtonArray: (valueRadioButton) => {
      this.setState({valueRadioButtonArray: valueRadioButton});
    },
    setLabelRadioButtonArray: (labelRadioButton) => {
      this.setState({labelRadioButtonArray: labelRadioButton});
    },
    setBothArrayRadioButtonArray: (bothArrayRadioButton) => {
      this.setState({bothArrayRadioButtonArray: bothArrayRadioButton});
    },
    setReturnValueRadioButtonArray: (returnValueRadioButton) => {
      this.setState({returnValueRadioButtonArray: returnValueRadioButton});
    },
    setConditionalLogicRadioButtonArray: (conditionalLogicRadioButton) => {
      this.setState({conditionalLogicRadioButtonArray: conditionalLogicRadioButton});
    },
    setWrapperAttributesRadioButtonArray: (wrapperAttributesRadioButton) => {
      this.setState({wrapperAttributesRadioButtonArray: wrapperAttributesRadioButton});
    },


    setChoicesButtonGroupArray: (choicesButtonGroup) => {
      this.setState({choicesButtonGroupArray: choicesButtonGroup});
    },
    setAllowNullButtonGroupArray: (allowNullButtonGroup) => {
      this.setState({allowNullButtonGroupArray: allowNullButtonGroup});
    },
    setDefaultValueButtonGroupArray: (defaultValueButtonGroup) => {
      this.setState({defaultValueButtonGroupArray: defaultValueButtonGroup});
    },
    setVerticalButtonGroupArray: (verticalButtonGroup) => {
      this.setState({verticalButtonGroupArray: verticalButtonGroup});
    },
    setHorizontalButtonGroupArray: (horizontalButtonGroup) => {
      this.setState({horizontalButtonGroupArray: horizontalButtonGroup});
    },
    setLayoutButtonGroupArray: (layoutButtonGroup) => {
      this.setState({layoutButtonGroupArray: layoutButtonGroup});
    },
    setValueButtonGroupArray: (valueButtonGroup) => {
      this.setState({valueButtonGroupArray: valueButtonGroup});
    },
    setLabelButtonGroupArray: (labelButtonGroup) => {
      this.setState({labelButtonGroupArray: labelButtonGroup});
    },
    setBothArrayButtonGroupArray: (bothArrayButtonGroup) => {
      this.setState({bothArrayButtonGroupArray: bothArrayButtonGroup});
    },
    setReturnValueButtonGroupArray: (returnValueButtonGroup) => {
      this.setState({returnValueButtonGroupArray: returnValueButtonGroup});
    },
    setConditionalLogicButtonGroupArray: (conditionalLogicButtonGroup) => {
      this.setState({conditionalLogicButtonGroupArray: conditionalLogicButtonGroup});
    },
    setWrapperAttributesButtonGroupArray: (wrapperAttributesButtonGroup) => {
      this.setState({wrapperAttributesButtonGroupArray: wrapperAttributesButtonGroup});
    },


    setMessageTrueFalseArray: (messageTrueFalse) => {
      this.setState({messageTrueFalseArray: messageTrueFalse});
    },
    setDefaultTrueFalseArray: (defaultTrueFalse) => {
      this.setState({defaultTrueFalseArray: defaultTrueFalse});
    },
    setStylisedUiTrueFalseArray: (stylisedUiTrueFalse) => {
      this.setState({stylisedUiTrueFalseArray: stylisedUiTrueFalse});
    },    
    setConditionalLogicTrueFalseArray: (conditionalLogicTrueFalse) => {
      this.setState({conditionalLogicTrueFalseArray: conditionalLogicTrueFalse});
    },
    setWrapperAttributesTrueFalseArray: (wrapperAttributesTrueFalse) => {
      this.setState({wrapperAttributesTrueFalseArray: wrapperAttributesTrueFalse});
    },


    setLinkArrayLinkArray: (linkArrayLink) => {
      this.setState({linkArrayLinkArray: linkArrayLink});
    },
    setLinkUrlLinkArray: (linkUrlLink) => {
      this.setState({linkUrlLinkArray: linkUrlLink});
    },
    setReturnValueLinkArray: (returnValueLink) => {
      this.setState({returnValueLinkArray: returnValueLink});
    },
    setConditionalLogicLinkArray: (conditionalLogicLink) => {
      this.setState({conditionalLogicLinkArray: conditionalLogicLink});
    },
    setWrapperAttributesLinkArray: (wrapperAttributesLink) => {
      this.setState({wrapperAttributesLinkArray: wrapperAttributesLink});
    },
    setSelectMultipleValuesPageLinkArray: (selectMultipleValuesPageLink) => {
      this.setState({selectMultipleValuesPageLinkArray: selectMultipleValuesPageLink})
    },


    setFilterByPostTypePostObjectArray: (filterByPostTypePostObject) => {
      this.setState({filterByPostTypePostObjectArray: filterByPostTypePostObject});
    },
    setFilterByTaxonomyPostObjectArray: (filterByTaxonomyPostObject) => {
      this.setState({filterByTaxonomyPostObjectArray: filterByTaxonomyPostObject});
    },
    setAllowNullPostObjectArray: (allowNullPostObject) => {
      this.setState({allowNullPostObjectArray: allowNullPostObject});
    },
    setSelectMultipleValuesPostObjectArray: (selectMultipleValuesPostObject) => {
      this.setState({selectMultipleValuesPostObjectArray: selectMultipleValuesPostObject});
    },
    setPostObjectPostObjectArray: (postObjectPostObject) => {
      this.setState({postObjectPostObjectArray: postObjectPostObject});
    },
    setPostIdPostObjectArray: (postIdPostObject) => {
      this.setState({postIdPostObjectArray: postIdPostObject});
    },
    setReturnFormatPostObjectArray: (returnFormatPostObject) => {
      this.setState({returnFormatPostObjectArray: returnFormatPostObject});
    },
    setConditionalLogicPostObjectArray: (conditionalLogicPostObject) => {
      this.setState({conditionalLogicPostObjectArray: conditionalLogicPostObject});
    },
    setWrapperAttributesPostObjectArray: (wrapperAttributesPostObject) => {
      this.setState({wrapperAttributesPostObjectArray: wrapperAttributesPostObject});
    },


    setFilterByPostTypePageLinkArray: (filterByPostTypePageLink) => {
      this.setState({filterByPostTypePageLinkArray: filterByPostTypePageLink});
    },
    setFilterByTaxonomyPageLinkArray: (filterByTaxonomyPageLink) => {
      this.setState({filterByTaxonomyPageLinkArray: filterByTaxonomyPageLink});
    },
    setAllowNullPageLinkArray: (allowNullPageLink) => {
      this.setState({allowNullPageLinkArray: allowNullPageLink});
    },
    setAllowArchivesUrlsPageLinkArray: (allowArchivesUrlsPageLink) => {
      this.setState({allowArchivesUrlsPageLinkArray: allowArchivesUrlsPageLink}); 
    },
    setConditionalLogicPageLinkArray: (conditionalLogicPageLink) => {
      this.setState({conditionalLogicPageLinkArray: conditionalLogicPageLink});
    },
    setWrapperAttributesPageLinkArray: (wrapperAttributesPageLink) => {
      this.setState({wrapperAttributesPageLinkArray: wrapperAttributesPageLink});
    },


    setFilterByPostTypeRelationshipArray: (filterByPostTypeRelationship) => {
      this.setState({filterByPostTypeRelationshipArray: filterByPostTypeRelationship});
    },
    setFilterByTaxonomyRelationshipArray: (filterByTaxonomyRelationship) => {
      this.setState({filterByTaxonomyRelationshipArray: filterByTaxonomyRelationship});
    },
    setSearchRelationshipArray: (searchRelationship) => {
      this.setState({searchRelationshipArray: searchRelationship});
    },
    setPostTypeRelationshipArray: (postTypeRelationship) => {
      this.setState({postTypeRelationshipArray: postTypeRelationship})
    },
    setTaxonomyRelationshipArray: (taxonomyRelationship) => {
      this.setState({taxonomyRelationshipArray: taxonomyRelationship});
    },
    setFiltersRelationshipArray: (filtersRelationship) => {
      this.setState({filtersRelationshipArray: filtersRelationship});
    },
    setFeaturedImageRelationshipArray: (featuredImageRelationship) => {
      this.setState({featuredImageRelationshipArray: featuredImageRelationship});
    },
    setElementsRelationshipArray: (elementsRelationship) => {
      this.setState({elementsRelationshipArray: elementsRelationship});
    },
    setMinimumPostsRelationshipArray: (minimumPostsRelationship) => {
      this.setState({minimumPostsRelationshipArray: minimumPostsRelationship});
    },
    setMaximumPostsRelationshipArray: (maximumPostsRelationship) => {
      this.setState({maximumPostsRelationshipArray: maximumPostsRelationship});
    },
    setPostObjectRelationshipArray: (postObjectRelationship) => {
      this.setState({postObjectRelationshipArray: postObjectRelationship});
    },
    setPostIdRelationshipArray: (postIdRelationship) => {
      this.setState({postIdRelationshipArray: postIdRelationship});
    },
    setReturnFormatRelationshipArray: (returnFormatRelationship) => {
      this.setState({returnFormatRelationshipArray: returnFormatRelationship});
    },
    setConditionalLogicRelationshipArray: (conditionalLogicRelationship) => {
      this.setState({conditionalLogicRelationshipArray: conditionalLogicRelationship});
    },
    setWrapperAttributesRelationshipArray: (wrapperAttributesRelationship) => {
      this.setState({wrapperAttributesRelationshipArray: wrapperAttributesRelationship});
    },    


    setTaxonomyTaxonomyArray: (taxonomyTaxonomy) => {
      this.setState({taxonomyTaxonomyArray: taxonomyTaxonomy});
    },
    setAppearanceTaxonomyArray: (appearanceTaxonomy) => {
      this.setState({appearanceTaxonomyArray: appearanceTaxonomy});
    },
    setCreateTermsTaxonomyArray: (createTermsTaxonomy) => {
      this.setState({createTermsTaxonomyArray: createTermsTaxonomy})
    },
    setSaveTermsTaxonomyArray: (saveTermsTaxonomy) => {
      this.setState({saveTermsTaxonomyArray: saveTermsTaxonomy});
    },
    setLoadTermsTaxonomyArray: (loadTermsTaxonomy) => {
      this.setState({loadTermsTaxonomyArray: loadTermsTaxonomy});
    },
    setTermObjectTaxonomyArray: (termObjectTaxonomy) => {
      this.setState({termObjectTaxonomyArray: termObjectTaxonomy});
    },
    setTermIdTaxonomyArray: (termIdTaxonomy) => {
      this.setState({termIdTaxonomyArray: termIdTaxonomy});
    },
    setReturnValueTaxonomyArray: (returnValueTaxonomy) => {
      this.setState({returnValueTaxonomyArray: returnValueTaxonomy});
    },
    setConditionalLogicTaxonomyArray: (conditionalLogicTaxonomy) => {
      this.setState({conditionalLogicTaxonomyArray: conditionalLogicTaxonomy});
    },
    setWrapperAttributesTaxonomyArray: (wrapperAttributesTaxonomy) => {
      this.setState({wrapperAttributesTaxonomyArray: wrapperAttributesTaxonomy});
    },


    setFilterByRoleUserArray: (filterByRoleUser) => {
      this.setState({filterByRoleUserArray: filterByRoleUser});
    },
    setAllowNullUserArray: (allowNullUser) => {
      this.setState({allowNullUserArray: allowNullUser});
    },
    setSelectMultipleValuesUserArray: (selectMultipleValuesUser) => {
      this.setState({selectMultipleValuesUserArray: selectMultipleValuesUser});
    },
    setUserArrayUserArray: (userArrayUser) => {
      this.setState({userArrayUserArray: userArrayUser});
    },
    setUserObjectUserArray: (userObjectUser) => {
      this.setState({userObjectUserArray: userObjectUser});
    },
    setUserIdUserArray: (userIdUser) => {
      this.setState({userIdUserArray: userIdUser});
    },
    setReturnFormatUserArray: (returnFormatUser) => {
      this.setState({returnFormatUserArray: returnFormatUser});
    },
    setConditionalLogicUserArray: (conditionalLogicUser) => {
      this.setState({conditionalLogicUserArray: conditionalLogicUser});
    },
    setWrapperAttributesUserArray: (wrapperAttributesUser) => {
      this.setState({wrapperAttributesUserArray: wrapperAttributesUser});
    },


    setLatitudeGoogleMapArray:(latitudeGoogleMap) => {
      this.setState({latitudeGoogleMapArray: latitudeGoogleMap});
    },
    setLongitudeGoogleMapArray: (longitudeGoogleMap) => {
      this.setState({longitudeGoogleMapArray: longitudeGoogleMap});
    },
    setCenterGoogleMapArray: (centerGoogleMap) => {
      this.setState({centerGoogleMapArray: centerGoogleMap});
    },
    setZoomGoogleMapArray: (zoomGoogleMap) => {
      this.setState({zoomGoogleMapArray: zoomGoogleMap});
    },
    setHeightGoogleMapArray: (heightGoogleMap) => {
      this.setState({heightGoogleMapArray: heightGoogleMap});
    },
    setConditionalLogicGoogleMapArray: (conditionalLogicGoogleMap) => {
      this.setState({conditionalLogicGoogleMapArray: conditionalLogicGoogleMap});
    },
    setWrapperAttributesGoogleMapArray: (wrapperAttributesGoogleMap) => {
      this.setState({wrapperAttributesGoogleMapArray: wrapperAttributesGoogleMap});
    },


    setDateMonthYearDisplayFormatDatePickerArray: (dateMonthYearDisplayFormatDatePicker) => {
      this.setState({dateMonthYearDisplayFormatDatePickerArray: dateMonthYearDisplayFormatDatePicker});
    },    
    setCheckedDateMonthYearDisplayFormatDatePickerArray: (checkedDateMonthYearDisplayFormatDatePicker) => {
      this.setState({checkedDateMonthYearDisplayFormatDatePickerArray: checkedDateMonthYearDisplayFormatDatePicker});
    },
    setCheckedMonthDateYearDisplayFormatDatePickerArray: (checkedMonthDateYearDisplayFormatDatePicker) => {
      this.setState({checkedMonthDateYearDisplayFormatDatePickerArray: checkedMonthDateYearDisplayFormatDatePicker});
    },
    setCheckedFullMonthDayYearDisplayFormatDatePickerArray: (checkedFullMonthDayYearDisplayFormatDatePicker) => {
      this.setState({checkedFullMonthDayYearDisplayFormatDatePickerArray: checkedFullMonthDayYearDisplayFormatDatePicker});
    },
    setCheckedCustomDateMonthYearDisplayFormatDatePickerArray: (checkedCustomDateMonthYearDisplayFormatDatePicker) => {
      this.setState({checkedCustomDateMonthYearDisplayFormatDatePickerArray: checkedCustomDateMonthYearDisplayFormatDatePicker});
    },
    setDateMonthYearReturnFormatDatePickerArray: (dateMonthYearReturnFormatDatePicker) => {
      this.setState({dateMonthYearReturnFormatDatePickerArray: dateMonthYearReturnFormatDatePicker});
    },
    setCheckedDateMonthYearReturnFormatDatePickerArray:(checkedDateMonthYearReturnFormatDatePicker) => {
      this.setState({checkedDateMonthYearReturnFormatDatePickerArray: checkedDateMonthYearReturnFormatDatePicker})
    },
    setCheckedMonthDateYearReturnFormatDatePickerArray: (checkedMonthDateYearReturnFormatDatePicker) => {
      this.setState({checkedMonthDateYearReturnFormatDatePickerArray: checkedMonthDateYearReturnFormatDatePicker});
    },
    setCheckedFullMonthDayYearReturnFormatDatePickerArray: (checkedFullMonthDayYearReturnFormatDatePicker) => {
      this.setState({checkedFullMonthDayYearReturnFormatDatePickerArray: checkedFullMonthDayYearReturnFormatDatePicker});
    },
    setCheckedYearMonthDateReturnFormatDatePickerArray: (checkedYearMonthDateReturnFormatDatePicker) => {
      this.setState({checkedYearMonthDateReturnFormatDatePickerArray: checkedYearMonthDateReturnFormatDatePicker});
    },
    setCheckedCustomDateMonthYearReturnFormatDatePickerArray: (checkedCustomDateMonthYearReturnFormatDatePicker) => {
      this.setState({checkedCustomDateMonthYearReturnFormatDatePickerArray: checkedCustomDateMonthYearReturnFormatDatePicker})
    },
    setWeekStartsOnDatePickerArray: ( weekStartsOnDatePicker ) => {
      this.setState({ weekStartsOnDatePickerArray:  weekStartsOnDatePicker});
    },
    setConditionalLogicDatePickerArray: (conditionalLogicDatePicker) => {
      this.setState({conditionalLogicDatePickerArray: conditionalLogicDatePicker});
    },
    setWrapperAttributesDatePickerArray: (wrapperAttributesDatePicker) => {
      this.setState({wrapperAttributesDatePickerArray: wrapperAttributesDatePicker});
    },


    setDateMonthYearDisplayFormatDateTimePickerArray: (dateMonthYearDisplayFormatDateTimePicker) => {
      this.setState({dateMonthYearDisplayFormatDateTimePickerArray: dateMonthYearDisplayFormatDateTimePicker});
    },
    setCheckedDateMonthYearDisplayFormatDateTimePickerArray: (checkedDateMonthYearDisplayFormatDateTimePicker) => {
      this.setState({checkedDateMonthYearDisplayFormatDateTimePickerArray: checkedDateMonthYearDisplayFormatDateTimePicker});
    },
    setCheckedMonthDateYearDisplayFormatDateTimePickerArray: (checkedMonthDateYearDisplayFormatDateTimePicker) => {
      this.setState({checkedMonthDateYearDisplayFormatDateTimePickerArray: checkedMonthDateYearDisplayFormatDateTimePicker});
    },
    setCheckedFullMonthDayYearDisplayFormatDateTimePickerArray: (checkedFullMonthDayYearDisplayFormatDateTimePicker) => {
      this.setState({checkedFullMonthDayYearDisplayFormatDateTimePickerArray: checkedFullMonthDayYearDisplayFormatDateTimePicker});
    },
    setCheckedYearMonthDateDisplayFormatDateTimePickerArray: (checkedYearMonthDateDisplayFormatDateTimePicker) => {
      this.setState({checkedYearMonthDateDisplayFormatDateTimePickerArray: checkedYearMonthDateDisplayFormatDateTimePicker});
    },
    setCheckedCustomDateMonthYearDisplayFormatDateTimePickerArray: (checkedCustomDateMonthYearDisplayFormatDateTimePicker) => {
      this.setState({checkedCustomDateMonthYearDisplayFormatDateTimePickerArray: checkedCustomDateMonthYearDisplayFormatDateTimePicker});
    },
    setDateMonthYearReturnFormatDateTimePickerArray: (dateMonthYearReturnFormatDateTimePicker) => {
      this.setState({dateMonthYearReturnFormatDateTimePickerArray: dateMonthYearReturnFormatDateTimePicker});
    },
    setCheckedDateMonthYearReturnFormatDateTimePickerArray: (checkedDateMonthYearReturnFormatDateTimePicker) => {
      this.setState({checkedDateMonthYearReturnFormatDateTimePickerArray: checkedDateMonthYearReturnFormatDateTimePicker});
    },
    setCheckedMonthDateYearReturnFormatDateTimePickerArray: (checkedMonthDateYearReturnFormatDateTimePicker) => {
      this.setState({checkedMonthDateYearReturnFormatDateTimePickerArray: checkedMonthDateYearReturnFormatDateTimePicker});
    },
    setCheckedFullMonthDayYearReturnFormatDateTimePickerArray: (checkedFullMonthDayYearReturnFormatDateTimePicker) => {
      this.setState({checkedFullMonthDayYearReturnFormatDateTimePickerArray: checkedFullMonthDayYearReturnFormatDateTimePicker})
    },
    setCheckedYearMonthDateReturnFormatDateTimePickerArray: (checkedYearMonthDateReturnFormatDateTimePicker) => {
      this.setState({checkedYearMonthDateReturnFormatDateTimePickerArray: checkedYearMonthDateReturnFormatDateTimePicker});
    },
    setCheckedCustomDateMonthYearReturnFormatDateTimePickerArray: (checkedCustomDateMonthYearReturnFormatDateTimePicker) => {
      this.setState({checkedCustomDateMonthYearReturnFormatDateTimePickerArray: checkedCustomDateMonthYearReturnFormatDateTimePicker});
    },
    setWeekStartsOnDateTimePickerArray: (weekStartsOnDateTimePicker) => {
      this.setState({weekStartsOnDateTimePickerArray: weekStartsOnDateTimePicker});
    },
    setConditionalLogicDateTimePickerArray: (conditionalLogicDateTimePicker) => {
      this.setState({conditionalLogicDateTimePickerArray: conditionalLogicDateTimePicker});
    },
    setWrapperAttributesDateTimePickerArray: (wrapperAttributesDateTimePicker) => {
      this.setState({wrapperAttributesDateTimePickerArray: wrapperAttributesDateTimePicker});
    },
    setDateTimePicker: (pickerDateTime) => {
      this.setState({showDateTimePicker: pickerDateTime});
    },
    setDatePicker: (pickerDate) => {
      this.setState({showDatePicker: pickerDate});
    },
    setTimePicker: (pickerTime) => {
      this.setState({showTimePicker: pickerTime});
    },


    setHourMinuteSecondDisplayFormatTimePickerArray: (hourMinuteSecondDisplayFormatTimePicker) => {
      this.setState({hourMinuteSecondDisplayFormatTimePickerArray: hourMinuteSecondDisplayFormatTimePicker});
    },
    setCheckedHourMinuteMeridiemDisplayFormatTimePickerArray: (checkedHourMinuteMeridiemDisplayFormatTimePicker) => {
      this.setState({checkedHourMinuteMeridiemDisplayFormatTimePickerArray: checkedHourMinuteMeridiemDisplayFormatTimePicker});
    },
    setCheckedHourMinuteSecondDisplayFormatTimePickerArray: (checkedHourMinuteSecondDisplayFormatTimePicker) => {
      this.setState({checkedHourMinuteSecondDisplayFormatTimePickerArray: checkedHourMinuteSecondDisplayFormatTimePicker});
    },
    setCheckedCustomHourMinuteSecondDisplayFormatTimePickerArray: (checkedCustomHourMinuteSecondDisplayFormatTimePicker) => {
      this.setState({checkedCustomHourMinuteSecondDisplayFormatTimePickerArray: checkedCustomHourMinuteSecondDisplayFormatTimePicker});
    },
    setHourMinuteSecondReturnFormatTimePickerArray: (hourMinuteSecondReturnFormatTimePicker) => {
      this.setState({hourMinuteSecondReturnFormatTimePickerArray: hourMinuteSecondReturnFormatTimePicker});
    },
    setCheckedHourMinuteMeridiemReturnFormatTimePickerArray: (checkedHourMinuteMeridiemReturnFormatTimePicker) => {
      this.setState({checkedHourMinuteMeridiemReturnFormatTimePickerArray: checkedHourMinuteMeridiemReturnFormatTimePicker});
    },
    setCheckedHourMinuteSecondReturnFormatTimePickerArray: (checkedHourMinuteSecondReturnFormatTimePicker) => {
      this.setState({checkedHourMinuteSecondReturnFormatTimePickerArray: checkedHourMinuteSecondReturnFormatTimePicker});
    },
    setCheckedCustomHourMinuteSecondReturnFormatTimePickerArray: (checkedCustomHourMinuteSecondReturnFormatTimePicker) => {
      this.setState({checkedCustomHourMinuteSecondReturnFormatTimePickerArray: checkedCustomHourMinuteSecondReturnFormatTimePicker});
    },
    setConditionalLogicTimePickerArray: (conditionalLogicTimePicker) => {
      this.setState({conditionalLogicTimePickerArray: conditionalLogicTimePicker});
    },
    setWrapperAttributesTimePickerArray: (wrapperAttributesTimePicker) => {
      this.setState({wrapperAttributesTimePickerArray: wrapperAttributesTimePicker});
    },


    setDefaultValueColorPickerArray: (defaultValueColorPicker) => {
      this.setState({defaultValueColorPickerArray: defaultValueColorPicker});
    },
    setConditionalLogicColorPickerArray: (conditionalLogicColorPicker) => {
      this.setState({conditionalLogicColorPickerArray: conditionalLogicColorPicker});
    },
    setWrapperAttributesColorPickerArray:(wrapperAttributesColorPicker) => {
      this.setState({wrapperAttributesColorPickerArray: wrapperAttributesColorPicker});
    },    


    setMessageMessageArray: (messageMessage) => {
      this.setState({messageMessageArray: messageMessage});
    },
    setNewLinesMessageArray: (newLinesMessage) => {
      this.setState({newLinesMessageArray: newLinesMessage});
    },
    setEscapeHtmlMessageArray: (escapeHtmlMessage) => {
      this.setState({escapeHtmlMessageArray: escapeHtmlMessage});
    },
    setConditionalLogicMessageArray: (conditionalLogicMessage) => {
      this.setState({conditionalLogicMessageArray: conditionalLogicMessage});
    },
    setWrapperAttributesMessageArray: (wrapperAttributesMessage) => {
      this.setState({wrapperAttributesMessageArray: wrapperAttributesMessage});
    },

    setOpenAccordionArray: (openAccordion) => {
      this.setState({openAccordionArray: openAccordion});
    },
    setMultiExpandAccordionArray: (multiExpandAccordion) => {
      this.setState({multiExpandAccordionArray: multiExpandAccordion});
    },
    setEndPointAccordionArray: (endPointAccordion) => {
      this.setState({endPointAccordionArray: endPointAccordion});
    },
    setConditionalLogicAccordionArray: (conditionalLogicAccordion) => {
      this.setState({conditionalLogicAccordionArray: conditionalLogicAccordion});
    },

    setPlacementTabArray: (placementTab) => {
      this.setState({placementTabArray: placementTab});
    },
    setEndPointTabArray: (endPointTab) => {
      this.setState({endPointTabArray: endPointTab});
    },
    setConditionalLogicTabArray: (conditionalLogicTab) => {
      this.setState({conditionalLogicTabArray: conditionalLogicTab});
    },
    
    setLocationRuleArray: (locationArray) => {
      this.setState({locationRuleArray: locationArray});
    }, 
    setRules: (rulesSet) => {
      this.setState({rules: rulesSet});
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
    setSendTrackbacksField: (sendTrackbacks) => {
      this.setState({sendTrackbacksField: sendTrackbacks});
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
