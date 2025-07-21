import React from 'react';
import { Box, TextField } from '@mui/material';

interface DatePickerProps {
    params: Record<string, any>;
}

const DatePicker: React.FC<DatePickerProps> = ({ params }) => {
    const {
        field_name,
        field_label,
        field_required,
        field_required_alert,
        field_instructions,
        field_value = '',
        field_display_type = 'datetime', // can be 'date', 'time', or 'datetime'
    } = params;

    // Determine input type
    let inputType: 'date' | 'time' | 'datetime-local' = 'datetime-local';
    if (field_display_type === 'date') inputType = 'date';
    else if (field_display_type === 'time') inputType = 'time';

    const formatValue = (value: string): string => {
        const date = new Date(value);
        if (isNaN(date.getTime())) return '';
        if (inputType === 'date') return date.toISOString().split('T')[0];
        if (inputType === 'time') return date.toISOString().split('T')[1]?.slice(0, 5) || '';
        return date.toISOString().slice(0, 16);
    };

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
        <div className="tools-engine mb-3" id={`date-picker-${field_name}`}>
            <label htmlFor={field_name} style={{ fontWeight: 'bold', display: 'block', marginBottom: '4px' }}>
                {field_label}
                {field_required && <span style={{ color: 'red' }}> *</span>}
            </label>

            {field_required_alert && (
                <div
                    style={{
                        borderLeft: '4px solid red',
                        padding: '6px',
                        backgroundColor: '#fdecea',
                        color: 'red',
                        fontSize: '13px',
                        marginBottom: '8px',
                    }}
                >
                    {field_label} value is required
                </div>
            )}

            {field_instructions && (
                <p style={{ color: '#666', fontSize: '13px', marginBottom: '4px' }}>{field_instructions}</p>
            )}

            <TextField
                type={inputType}
                name={field_name}
                defaultValue={formatValue(field_value)}
                size="small"
                InputLabelProps={{ shrink: true }}
                sx={{
                    width: '200px', // ✅ reduced width
                    '& input': {
                        cursor: 'pointer',
                    },
                }}
                onClick={(e) => {
                    // ✅ This focuses the input and opens calendar (browser default)
                    (e.target as HTMLInputElement).showPicker?.();
                }}
            />
        </div>
        </Box>
    );
};

export default DatePicker;
