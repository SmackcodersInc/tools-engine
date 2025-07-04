import React, { useEffect } from 'react';

const HelloComponent: React.FC = () => {
    useEffect(() => {
        alert('het');
    }, []);

    return <div>vankamdampula</div>;
};

export default HelloComponent;
