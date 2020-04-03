import React, { Component } from 'react';
import { AppContextFields, AppContextLocation, AppContextSettings } from './context';

export default class AppProviderSettings extends Component {
  state = {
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
      <AppContextFields>
          <AppContextLocation>
              <AppContextSettings.Provider value={this.state}>
                  {this.props.children}
              </AppContextSettings.Provider>
          </AppContextLocation>
      </AppContextFields>
    );
  }
}