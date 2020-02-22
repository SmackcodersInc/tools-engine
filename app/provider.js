import React, { Component } from 'react';
import { AppContext } from './context';

export default class AppProvider extends Component {
  state = {
    addedFieldsComponentArray: [],

    setAddedFieldsComponentArray: pushedComponent => {
      this.setState({addedFieldsComponentArray: pushedComponent});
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
