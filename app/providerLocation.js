import React, { Component } from 'react';
import { AppContextLocation } from './context';

export default class AppProviderLocation extends Component {
  state = {
    locationRuleArray: [],

    setLocationRuleArray: (locationArray) => {
      this.setState({locationRuleArray: locationArray});
    }    
  };

  render() {
    return (
      <AppContextLocation.Provider value={this.state}>
        {this.props.children}
      </AppContextLocation.Provider>
    );
  }
}
