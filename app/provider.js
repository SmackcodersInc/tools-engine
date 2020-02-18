import React, { Component } from 'react';
import { AppContext } from './context';

export default class AppProvider extends Component {
  state = {
    showComponent: 'form-manage',
    switchFormComponent: 'step1',
    btnLoader: (
      <div className='ball-beat'>
        <div />
        <div />
        <div />
      </div>
    ),
    loaderText: <div className='ajax-loader loading' />,
    checkAddons: { crmAddons: false, helpdeskAddons: false },
    defaultFormFields: {},
    mappingFields: {},
    formInfo: { formType: '', syncType: 'DATA_BUCKET_ONLY' },
    crmConfigData: {},
    isEditForm: false,
    resultData: {
      activeForm: [],
      module: [],
      duplicateOption: [],
      recordOwner: []
    },
    mandatoryFields: [],
    fieldCheck: {},
    mappingResult: {},
    isCRMConfigured: false,
    isHelpdeskConfigured: false,
    formSettingsData : {},
    userConfigurationStatus: false,
    woocommerceConfigurationstatus: false,
    dataBucketFormList: [],
    selectedDataBucketFormDetails: {},


    setShowComponent: value => {
      this.setState({ showComponent: value });
    },
    
    setSwitchFormComponent: steps => {
      this.setState({ switchFormComponent: steps });
    },
    setCheckAddons: value => {
      this.setState({ checkAddons: value });
    },
    setDefaultFormFields: (fields, callback) => {
      this.setState({ defaultFormFields: fields }, callback);
    },
    setMappingFields: (fields, callback) => {
      this.setState({ mappingFields: fields }, callback);
    },
    setFormInfo: (info, callback) => {
      this.setState({ formInfo: info }, callback);
    },
    setCRMConfigData: data => {
      this.setState({ crmConfigData: data });
    },
    setHelpdeskConfigData: data => {
      this.setState({ helpdeskConfigData: data });
    },
    setIsEditForm: value => {
      this.setState({ isEditForm: value });
    },
    setResultData: data => {
      this.setState({ resultData: data });
    },
    setMandatoryFields: fields => {
      this.setState({ mandatoryFields: fields });
    },
    setFieldCheck: fields => {
      this.setState({ fieldCheck: fields });
    },
    setMappingResult: fields => {
      this.setState({ mappingResult: fields });
    },
    setIsCRMConfigured: value => {
      this.setState({ isCRMConfigured: value });
    },
    setIsHelpdeskConfigured: value => {
      this.setState({ isHelpdeskConfigured: value });
    },
    setFormSettingsData: data => {
      this.setState({ formSettingsData: data });
    },
    setUserConfiguration: userConfStatus => {
      console.log("User Conf Set");
      this.setState({ userConfigurationStatus: userConfStatus});
    },
    setWoocommerceConfiguration: woocommerceConfStatus => {
      this.setState({ woocommerceConfigurationstatus: woocommerceConfStatus})
    },
    setDataBucketFormList: dataBucketList => {
      this.setState({dataBucketFormList: dataBucketList});
    },
    setSelectedDataBucketFormDetails: choossenDataBucketForm => {
      this.setState({selectedDataBucketFormDetails: choossenDataBucketForm})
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
