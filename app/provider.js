import React, { Component } from 'react';
import { components } from 'react-select';
import { AppContext } from './context';

export default class AppProviderFields extends Component {
  state = { 
    addNewFieldGroupName: "",
    addNewFieldGroupPostName: "",
    fieldGroupNameStatus: false,
    editFieldGroupName: "",
    themeCode: "",
    url: "",
    fieldIdArray: [0],
    displayComponents: [],
    displayGroupComponents: [],
    displayRepeaterComponents:[],
    inputValue: "",
    groupFields: [],

    
    showTimePicker: false,
    showDateTimePicker: true,
    showDatePicker: false,

    showBasicLocationComponent: true,
    showAdvancedLocationComponent: false,
    showPostTypes: true,
    showUsers: false,
    showTaxonomies: false,
    postTypesFields: [
      {label: "All", selected: false},
      {label: "Post", selected: true},
      {label: "Page", selected: false},
    ],
    users: [
      { label: "Administrator", selected: false },
      { label: "Editor", selected: false },
      { label: "Author", selected: false },
      { label: "Contributor", selected: false },
      { label: "Subscriber", selected: false }
    ],
    taxonomies: [
      { label: "category", selected: false },
      { label: "post_tag", selected: false }
    ],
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
                { label: "User Form", value: "User Form" },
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
      
    activeField: [{label:"Publish",value:"Publish"}],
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
    activeOptions : [
      {label:"Publish",value:"Publish"},
      {label: "Draft", value: "Draft"},
    ],

    setAddNewFieldGroupName: (addNewFieldGroup) => {
      this.setState({addNewFieldGroupName: addNewFieldGroup});
    },
    setAddNewFieldGroupPostName: (addNewFieldGroupPost) => {
      this.setState({addNewFieldGroupPostName: addNewFieldGroupPost});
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
    setDisplayGroupComponents: (componentsGroupDisplay) => {
      this.setState({displayGroupComponents: componentsGroupDisplay});
    },
    setDisplayRepeaterComponents: (componentsRepeaterDisplay) => {
      this.setState({displayRepeaterComponents: componentsRepeaterDisplay});
    },
    setInputValue: (valueInput) => {
      this.setState({inputValue: valueInput});
    },
    setFieldGroupFields: (fieldsGroup) => {
      this.setState({groupFields: fieldsGroup});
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

    setShowBasicLocationComponent: (showBasicLocation) => {
      this.setState({showBasicLocationComponent: showBasicLocation});
    },
    setShowAdvancedLocationComponent: (showAdvancedLocation) => {
      this.setState({showAdvancedLocationComponent: showAdvancedLocation});
    },
    setShowPostTypes: (postTypes) => {
      this.setState({showPostTypes: postTypes});
    },
    setShowUsers: (users) => {
      this.setState({showUsers: users});
    },
    setShowTaxonomies: (taxonomies) => {
      this.setState({showTaxonomies: taxonomies});
    },
    setPostTypesFields: (postTypes) => {
      this.setState({postTypesFields: postTypes});
    },
    setUsers: (usersSet) => {
      this.setState({users: usersSet});
    },
    setTaxonomies: (taxonomiesSet) => {
      this.setState({taxonomies: taxonomiesSet});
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
    },
    setActiveOptions: (selectedOptions) => {
      this.setState({activeOptions: selectedOptions});
    },
  };

  render() {
    return (
      <AppContext.Provider value={this.state}>
        {this.props.children}
      </AppContext.Provider>
    );
  }
}
