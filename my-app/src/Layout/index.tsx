import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {  Card } from '@mui/material';
import AddFormFields from '../Components/AddFormField';
import { setTab } from '../Store/Slice/layoutSlice';
import PostType from '../Components/PostType';
import Taxonomies from '../Components/Taxonomies';
import ImportExport from '../Components/ImportExport';
const Layout: React.FC = () => {
  const tabValue = useSelector((state: any) => state.tabs.activeTab);
  const dispatch = useDispatch();

  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    dispatch(setTab(newValue));
  };

  return (
    <div style={{ backgroundColor: '#fff', display: 'flex', flexDirection: 'column' }}>

      <Card
        sx={{
          flex: 1,
          padding: '16px',
          boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.2)',
          border: '2px solid #ddd',
          maxWidth: '1200px',
          width: '94%',
          margin: '0 auto',
          height: "100%"
        }}
      >
        <TabPanel value={tabValue} index={0}> <AddFormFields /></TabPanel>
        {/* <TabPanel value={tabValue} index={0}> <PostType /></TabPanel> */}
        {/* <TabPanel value={tabValue} index={0}> <Taxonomies /></TabPanel> */}
        {/* <TabPanel value={tabValue} index={0}> <ImportExport /></TabPanel> */}

      </Card>
    </div>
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
