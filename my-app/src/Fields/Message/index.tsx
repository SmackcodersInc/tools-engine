import React from 'react';

interface MessageFieldProps {
    params: {
        field_label?: string;
        field_value?: string;
        field_escapehtml?: boolean | string;
        field_pagetype?: string;
    };
}

const Message: React.FC<MessageFieldProps> = ({ params }) => {
    const {
        field_label = 'Message',
        field_value = '',
        field_escapehtml = false,
    } = params;

    const labelFormatted = field_label
        .replace(/_/g, ' ')
        .replace(/\b\w/g, (char) => char.toUpperCase());

    const shouldEscape =
        typeof field_escapehtml === 'string'
            ? field_escapehtml === 'true'
            : field_escapehtml;

    return (
        <div style={{ marginBottom: '1rem', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '6px', backgroundColor: '#f9f9f9' }}>
            <strong>{labelFormatted}</strong>
            <div style={{ marginTop: '0.5rem' }}>
                {shouldEscape ? (
                    <pre style={{ whiteSpace: 'pre-wrap', wordWrap: 'break-word' }}>
                        {field_value}
                    </pre>
                ) : (
                    <div dangerouslySetInnerHTML={{ __html: field_value || '' }} />
                )}
            </div>
        </div>
    );
};

export default Message;
