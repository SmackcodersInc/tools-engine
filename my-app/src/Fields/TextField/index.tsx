// src/fields/TextField.tsx
import React from 'react';
import {
    TextField as MUITextField,
    Typography,
    Box,
    FormLabel,
    InputAdornment
} from '@mui/material';

interface TextFieldProps {
    params: Record<string, any>;
    type?: string;
}

const TextField: React.FC<TextFieldProps> = ({ params, type = 'text' }) => {
    const {
        field_name,
        field_label,
        field_value,
        field_placeholder,
        field_required,
        field_instructions,
        field_min,
        field_max,
        field_stepsize,
        field_prepend,
        field_append,
    } = params;

    const formatLabel = (label: string) => {
        return label
            .replace(/_/g, ' ')
            .split(' ')
            .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    };

    const inputType =
        ['email', 'password', 'url', 'number', 'range'].includes(type) ? type : 'text';

    const formattedLabel = formatLabel(field_label || field_name || 'Field');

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
            {/* Label */}
            <Typography variant="subtitle2" sx={{ mt: 1, fontWeight: 'bold' }}>
                {formattedLabel}
                {field_required && (
                    <span style={{ color: 'red', marginLeft: 4 }}>*</span>
                )}
            </Typography>

            {/* Instructions */}
            {field_instructions && (
                <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ mt: 0.5, display: 'block' }}
                >
                    {field_instructions}
                </Typography>
            )}

            <MUITextField
                id={field_name}
                name={field_name}
                type={inputType}
                defaultValue={field_value !== undefined ? String(field_value) : ''}
                placeholder={field_placeholder || ''}
                required={field_required || false}
                fullWidth
                variant="outlined"
                size="small"
                inputProps={{
                    min: inputType === 'number' || inputType === 'range' ? field_min : undefined,
                    max: inputType === 'number' || inputType === 'range' ? field_max : undefined,
                    step: inputType === 'number' || inputType === 'range' ? field_stepsize : undefined,
                }}
                InputProps={{
                    startAdornment: field_prepend ? (
                        <InputAdornment position="start">{field_prepend}</InputAdornment>
                    ) : null,
                    endAdornment: field_append ? (
                        <InputAdornment position="end">{field_append}</InputAdornment>
                    ) : null,
                }}
            />
            {field_instructions && (
                <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                    {field_instructions}
                </Typography>
            )}
        </Box>
    );
};

export default TextField;
