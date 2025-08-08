// src/Fields/Message.tsx
import React from 'react';
import {
    Typography,
    Box,
    Table,
    TableBody,
    TableRow,
    TableCell,
} from '@mui/material';

interface MessageFieldProps {
    params: {
        field_label?: string;
        field_value?: string;
        field_escapehtml?: boolean | string;
        field_pagetype?: string; // Add the pagetype prop here
    };
}

const Message: React.FC<MessageFieldProps> = ({ params }) => {
    const {
        field_label = 'Message',
        field_value = '',
        field_escapehtml = false,
        field_pagetype, // Destructure the pagetype
    } = params;

    const labelFormatted = field_label
        .replace(/_/g, ' ')
        .replace(/\b\w/g, (char) => char.toUpperCase());

    const shouldEscape =
        typeof field_escapehtml === 'string'
            ? field_escapehtml === 'true'
            : field_escapehtml;

    const messageContent = (
        <div style={{ marginTop: '0.5rem' }}>
            {shouldEscape ? (
                <pre style={{ whiteSpace: 'pre-wrap', wordWrap: 'break-word' }}>
                    {field_value}
                </pre>
            ) : (
                <div dangerouslySetInnerHTML={{ __html: field_value || '' }} />
            )}
        </div>
    );

    const labelComponent = (
        <Typography variant="subtitle2" fontWeight="bold">
            {labelFormatted}
        </Typography>
    );

    // Use a switch statement to render different layouts based on pagetype
    switch (field_pagetype) {
        case 'user':
            return (
                <Table>
                    <TableBody>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 'bold', width: '200px' }}>
                                {labelComponent}
                            </TableCell>
                            <TableCell>
                                <Box sx={{ width: '100%' }}>
                                    {messageContent}
                                </Box>
                            </TableCell>
                        </TableRow>
                    </TableBody>
                </Table>
            );
        case 'taxonomy-edit':
            return (
                <Table>
                    <TableBody>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 'bold', width: '200px' }}>
                                {labelComponent}
                            </TableCell>
                            <TableCell>
                                <Box sx={{ width: '100%' }}>
                                    {messageContent}
                                </Box>
                            </TableCell>
                        </TableRow>
                    </TableBody>
                </Table>
            );
        default:
            // Default layout
            return (
                <Box sx={{ mb: 3, p: 2, border: '1px solid #eee', borderRadius: 1, bgcolor: '#fafafa' }}>
                    {labelComponent}
                    {messageContent}
                </Box>
            );
    }
};

export default Message;