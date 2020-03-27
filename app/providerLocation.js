import React, { Component } from 'react';
import { AppContextLocation } from './contextLocation';

export default class AppProviderLocation extends Component {
  state = {
    
  };

  render() {
    return (
      <AppContextLocation.Provider value={this.state}>
        {this.props.children}
      </AppContextLocation.Provider>
    );
  }
}
