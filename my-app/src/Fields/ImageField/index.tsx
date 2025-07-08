import React from 'react';
import { Box, Button, Typography } from '@mui/material';

interface ImageFieldProps {
    params: Record<string, any>;
}

const ImageField: React.FC<ImageFieldProps> = ({ params }) => {
    const {
        field_name,
        field_label,
        field_required,
        field_instructions,
        field_width,
        field_height,
        file_types,
    } = params;

    const formattedLabel = (field_label || field_name || 'Image Upload')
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
                boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
            }}
        >
            <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                {formattedLabel}
                {field_required && <span style={{ color: 'red', marginLeft: 4 }}>*</span>}
            </Typography>

            {field_instructions && (
                <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ display: 'block', mt: 0.5, mb: 1 }}
                >
                    {field_instructions}
                </Typography>
            )}

            <Button
                component="label"
                variant="contained"
                color="primary"
                sx={{
                    width: field_width || 'auto',
                    height: field_height || 'auto',
                }}
            >
                Upload Image
                <input
                    type="file"
                    hidden
                    name={field_name}
                    accept={file_types || 'image/*'}
                />
            </Button>
        </Box>
    );
};

export default ImageField;
