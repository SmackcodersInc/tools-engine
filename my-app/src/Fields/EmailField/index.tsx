// src/Fields/EmailField.tsx
import React from 'react';
import { TextField, Typography, Box, InputAdornment } from '@mui/material';

interface EmailFieldProps {
    params: Record<string, any>;
}

const EmailField: React.FC<EmailFieldProps> = ({ params }) => {
    const {
        field_name,
        field_label,
        field_value,
        field_placeholder,
        field_required,
        field_instructions,
        field_prepend,
        field_append
    } = params;

    const formattedLabel = (field_label || field_name || 'Email Field')
        .replace(/_/g, ' ')
        .split(' ')
        .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');

    return (
        <Box
            sx={{
                mb: 3,
                p: 2,
                border: '1px solid #e0e0e0',
                borderRadius: 1,
                bgcolor: '#fafafa',
                boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
            }}
        >
            <Typography variant="subtitle2" sx={{ mt: 1, fontWeight: 'bold' }}>
                {formattedLabel}
                {field_required && <span style={{ color: 'red', marginLeft: 4 }}>*</span>}
            </Typography>

            {field_instructions && (
                <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
                    {field_instructions}
                </Typography>
            )}
            <TextField
                id={field_name}
                name={field_name}
                type="email"
                defaultValue={field_value || ''}
                placeholder={field_placeholder || ''}
                required={field_required || false}
                fullWidth
                variant="outlined"
                size="small"
                InputProps={{
                    startAdornment: field_prepend ? (
                        <InputAdornment position="start">{field_prepend}</InputAdornment>
                    ) : undefined,
                    endAdornment: field_append ? (
                        <InputAdornment position="end">{field_append}</InputAdornment>
                    ) : undefined
                }}
            />


        </Box>
    );
};

export default EmailField;
