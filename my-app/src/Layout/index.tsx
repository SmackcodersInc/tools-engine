import React, { useMemo } from 'react';
import { Card } from '@mui/material';
import AddFormFields from '../Components/AddFormField';
import PostType from '../Components/PostType';
import Taxonomies from '../Components/Taxonomies';
import ImportExport from '../Components/ImportExport';

const Layout: React.FC = () => {
  const { postTypeUrl, page, post, action } = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    return {
      postTypeUrl: params.get('post_type'),
      page: params.get('page'),
      post: params.get('post'),
      action: params.get('action')
    };
  }, []);

  const postTypeDOM = document.getElementById('post_type') as HTMLInputElement | null;
  const postType = postTypeUrl || (postTypeDOM ? postTypeDOM.value : null);

  const renderContent = () => {
    if (window.location.pathname.includes('post-new.php') && postType === 'tools-engine') {
      return <AddFormFields />;
    }
    if (
      postType === 'tools-engine-cpt' ||
      (window.location.pathname.includes('post.php') &&
        action === 'edit' &&
        post &&
        postType === 'tools-engine-cpt')
    ) {
      return <PostType />;
    }

    if (
      postType === 'tools-engine-tax' ||
      (window.location.pathname.includes('post.php') &&
        action === 'edit' &&
        post &&
        postType === 'tools-engine-tax')
    ) {
      return <Taxonomies />;
    }

    // if (postType === 'tools-engine' && page === 'tools') {
    //   return <ImportExport />;
    // }
    if (postType === 'tools-engine' && page === 'tools-engine-tools-page') {
      return <ImportExport />;
    }

    return <div><AddFormFields /></div>;
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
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
        {renderContent()}
      </Card>
    </div>
  );
};

export default Layout;
