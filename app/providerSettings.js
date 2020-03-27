import React, { Component } from 'react';
import { AppContextSettings } from './contextSettings';

export default class AppProviderSettings extends Component {
  state = {
    
  };

  render() {
    return (
      <AppContextSettings.Provider value={this.state}>
        {this.props.children}
      </AppContextSettings.Provider>
    );
  }
}