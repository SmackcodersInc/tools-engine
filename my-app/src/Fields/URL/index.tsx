import React, { useState, useEffect } from 'react';
import {
    Box,
    FormControl,
    FormLabel,
    Typography,
    FormHelperText,
    TextField,
    Table,
    TableBody,
    TableRow,
    TableCell,
} from '@mui/material';

interface UrlFieldProps {
    params: Record<string, any>;
}

const UrlField: React.FC<UrlFieldProps> = ({ params }) => {
    const {
        field_name,
        field_label,
        field_value = '',
        default_value = '',
        field_required,
        field_required_alert,
        field_instructions,
        field_placeholder,
        field_pagetype, // Added field_pagetype to params
    } = params;

    const formatLabel = (label: string) => {
        return label
            .replace(/_/g, ' ')
            .split(' ')
            .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    };

    const formattedLabel = formatLabel(field_label || field_name || 'URL Field');

    const getInitialUrlValue = (): string => {
        if (field_value !== undefined && field_value !== null && field_value !== '') {
            return String(field_value);
        }
        return String(default_value || '');
    };

    const [url, setUrl] = useState<string>(getInitialUrlValue());

    useEffect(() => {
        setUrl(getInitialUrlValue());
    }, [field_value, default_value]);

    const handleUrlChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setUrl(event.target.value);
    };

    const hasError = field_required && field_required_alert && url.trim() === '';

    const label = (
        <Typography
            variant="subtitle2"
            fontWeight="bold"
            component="label"
            htmlFor={field_name}
        >
            {formattedLabel}
            {field_required && <span style={{ color: 'red' }}> *</span>}
        </Typography>
    );

    const renderAlert = () =>
        field_required_alert && hasError ? (
            <FormHelperText error>{`${formattedLabel} is required`}</FormHelperText>
        ) : null;

    const renderInstructions = () =>
        field_instructions ? (
            <FormHelperText sx={{ mt: 0, mb: 1 }}>{field_instructions}</FormHelperText>
        ) : null;

    const urlFieldContent = (
        <div className="tools-engine mb-3" id={`url-${field_name}`}>
            {renderAlert()}
            {renderInstructions()}
            <TextField
                variant="outlined"
                size="small"
                fullWidth
                name={field_name}
                value={url}
                onChange={handleUrlChange}
                placeholder={field_placeholder || ''}
                type="url"
                error={hasError}
            />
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
                                {urlFieldContent}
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
                                {urlFieldContent}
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
                    {urlFieldContent}
                </Box>
            );
    }
};

export default UrlField;