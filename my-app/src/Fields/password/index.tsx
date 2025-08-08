import React, { useState } from 'react';
import {
    Typography,
    Box,
    Table,
    TableBody,
    TableRow,
    TableCell,
} from '@mui/material';

interface PasswordProps {
    params: Record<string, any>;
}

const Password: React.FC<PasswordProps> = ({ params }) => {
    const {
        field_name,
        field_label,
        field_value = '',
        field_required,
        field_required_alert,
        field_instructions,
        field_placeholder = '',
        field_prepend,
        field_append,
        field_pagetype, // Added field_pagetype to params
    } = params;

    const [value, setValue] = useState(field_value);

    const formatLabel = (label: string) =>
        label
            ?.replace(/_/g, ' ')
            .split(' ')
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');

    const label = (
        <Typography
            variant="subtitle2"
            fontWeight="bold"
            component="label"
            htmlFor={field_name}
        >
            {formatLabel(field_label || field_name)}
            {field_required && <span style={{ color: 'red' }}> *</span>}
        </Typography>
    );

    const renderAlert = () =>
        field_required_alert ? (
            <Box
                sx={{
                    borderLeft: '4px solid red',
                    padding: '6px',
                    backgroundColor: '#fdecea',
                    color: 'red',
                    fontSize: '13px',
                    marginBottom: '8px',
                }}
            >
                {formatLabel(field_label)} value is required
            </Box>
        ) : null;

    const renderInstructions = () =>
        field_instructions ? (
            <Typography variant="caption" color="text.secondary" sx={{ mb: 1 }}>
                {field_instructions}
            </Typography>
        ) : null;

    const passwordFieldContent = (
        <div className="tools-engine mb-3" id={`password-${field_name}`}>
            {renderAlert()}
            {renderInstructions()}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '10px' }}>
                {field_prepend && <span>{field_prepend}</span>}
                <input
                    type="password"
                    name={field_name}
                    placeholder={field_placeholder}
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    required={!!field_required}
                    style={{
                        padding: '6px 8px',
                        fontSize: '14px',
                        border: '1px solid #ccc',
                        borderRadius: '4px',
                        flex: 1,
                        minWidth: '200px',
                    }}
                />
                {field_append && <span>{field_append}</span>}
            </div>
        </div>
    );

    switch (field_pagetype) {
        case 'user':
            return (
                <Table>
                    <TableBody>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 'bold', width: '200px' }}>
                                {label}
                            </TableCell>
                            <TableCell>
                                {passwordFieldContent}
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
                                {label}
                            </TableCell>
                            <TableCell>
                                {passwordFieldContent}
                            </TableCell>
                        </TableRow>
                    </TableBody>
                </Table>
            );
        default:
            return (
                <Box
                    sx={{
                        mb: 3,
                        p: 2,
                        border: '1px solid #e0e0e0',
                        borderRadius: 1,
                        bgcolor: '#fafafa',
                        boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
                    }}
                >
                    {label}
                    {passwordFieldContent}
                </Box>
            );
    }
};

export default Password;