import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppBar, Tabs, Tab, Card } from '@mui/material';
import AddFormFields from '../Components/AddFormField';
// import FormManagement from '../Components/FormManagement';
// import Configuration from '../Components/Configuration';
// import DataBuckets from '../Components/DataBucket';
// import UserSync from '../Components/UserSync';
// import WooCommerceSync from '../Components/WooCommerceSync';
// import Settings from '../Components/Settings';
// import Marketplace from '../Components/Marketplace';
import { setTab } from '../Store/Slice/layoutSlice';

const Layout: React.FC = () => {
  const tabValue = useSelector((state: any) => state.tabs.activeTab);
  const dispatch = useDispatch();

  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    dispatch(setTab(newValue));
  };

  return (
    <div style={{ backgroundColor: '#fff', height: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* <Card
        sx={{
          marginBottom: '20px',
          boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.2)',
          border: '2px solid #ddd',
          width: '97%',
        }}
      >
        <AppBar position="static" sx={{ backgroundColor: '#fff', boxShadow: 'none' }}>
          <Tabs
            value={tabValue}
            onChange={handleChange}
            textColor="primary"
            indicatorColor="primary"
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              '.MuiTab-root': {
                textTransform: 'none',
                fontSize: '16px',
                fontWeight: 600,
                minWidth: '135px',
                '&:hover': {
                  color: '#1976d2',
                  backgroundColor: '#f0f0f0',
                },
              },
            }}
          >
            <Tab label="Forms" />
            <Tab label="Log" />
            <Tab label="User Sync" />
            <Tab label="WooCommerce Sync" />
            <Tab label="Configuration" />
            <Tab label="Settings" />
            <Tab label="Marketplace" />
          </Tabs>
        </AppBar>
      </Card> */}

      <Card
        sx={{
          flex: 1,
          marginTop: '5px',
          padding: '16px',
          boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.2)',
          border: '2px solid #ddd',
          overflow: 'auto',
          maxWidth: '1200px',
          width: '94%',
          margin: '0 auto',
          maxHeight: 'calc(100vh - 64px - 40px)',
          marginLeft: '2px'
        }}
      >
        <TabPanel value={tabValue} index={0}> <AddFormFields /></TabPanel>
        {/* <TabPanel value={tabValue} index={0}><FormManagement /></TabPanel>
        <TabPanel value={tabValue} index={1}><DataBuckets /></TabPanel>
        <TabPanel value={tabValue} index={2}><UserSync /></TabPanel>
        <TabPanel value={tabValue} index={3}><WooCommerceSync /></TabPanel>
        <TabPanel value={tabValue} index={4}><Configuration /></TabPanel>
        <TabPanel value={tabValue} index={5}><Settings /></TabPanel>
        <TabPanel value={tabValue} index={6}><Marketplace /></TabPanel> */}
      </Card>
    </div>
    // <>
    //   <AddFormFields />
    // </>
  );
};

interface TabPanelProps {
  children?: React.ReactNode;
  value: number;
  index: number;
}

const TabPanel: React.FC<TabPanelProps> = ({ children, value, index }) => {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`tabpanel-${index}`}
      aria-labelledby={`tab-${index}`}
      aria-hidden={value !== index}
    >
      {value === index && <div>{children}</div>}
    </div>
  );
};

export default Layout;
