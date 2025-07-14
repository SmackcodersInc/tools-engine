import React, { useState, useEffect } from 'react';
import {
    Box,
    FormControl,
    FormLabel,
    Typography,
    FormHelperText,
    TextField,
} from '@mui/material';

interface UrlFieldProps {
    params: Record<string, any>;
}

const UrlField: React.FC<UrlFieldProps> = ({ params }) => {
    const {
        field_name,
        field_label,
        field_value = '', // Initial value for the URL input
        default_value = '', // Default value if field_value is empty
        field_required,
        field_required_alert,
        field_instructions,
        field_placeholder,
        // field_pagetype is present in params but not directly used for UI rendering here
    } = params;

    // Helper function to format labels consistently
    const formatLabel = (label: string) => {
        return label
            .replace(/_/g, ' ')
            .split(' ')
            .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    };

    const formattedLabel = formatLabel(field_label || field_name || 'URL Field');

    // Function to get the initial URL value
    const getInitialUrlValue = (): string => {
        // Prioritize field_value, then default_value
        if (field_value !== undefined && field_value !== null && field_value !== '') {
            return String(field_value);
        }
        return String(default_value || ''); // Ensure it's a string, default to empty
    };

    const [url, setUrl] = useState<string>(getInitialUrlValue());

    // Update state if params (especially field_value or default_value) change externally
    useEffect(() => {
        setUrl(getInitialUrlValue());
    }, [field_value, default_value]);

    const handleUrlChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setUrl(event.target.value);
    };

    // Determine if there's an error for styling purposes
    // An error exists if the field is required and the URL is empty
    const hasError = field_required && field_required_alert && url.trim() === '';

    return (
        <Box sx={{ mb: 2, p: 2, border: '1px solid #e0e0e0', borderRadius: '4px', bgcolor: '#fafafa' }}>
            <FormLabel
                component="legend" // Use 'legend' for accessibility with FormControl
                sx={{
                    fontWeight: 'bold',
                    display: 'block',
                    marginBottom: '8px',
                    color: 'text.primary',
                }}
            >
                {formattedLabel}
                {field_required && (
                    <Typography component="span" sx={{ color: 'error.main', ml: 0.5 }}>
                        *
                    </Typography>
                )}
            </FormLabel>

            <FormControl component="fieldset" fullWidth error={hasError} required={!!field_required}>
                {field_instructions && (
                    <FormHelperText sx={{ mt: 0, mb: 1 }}>{field_instructions}</FormHelperText>
                )}

                <TextField
                   
                    variant="outlined"
                    size="small"
                    fullWidth
                    name={field_name}
                    value={url}
                    onChange={handleUrlChange}
                    placeholder={field_placeholder || ''}
                    type="url" // HTML5 type for URL input, provides basic browser validation
                    error={hasError} // Pass error state to TextField
                // helperText can be used for instructions or error messages directly on TextField
                // but we are using FormHelperText outside for consistency with other fields
                />

                {field_required_alert && hasError && (
                    <FormHelperText error>{`${formattedLabel} is required`}</FormHelperText>
                )}
            </FormControl>
        </Box>
    );
};

export default UrlField;
