import React from 'react';
import {
    Box,
    TextField,
    Typography,
    Table,
    TableBody,
    TableRow,
    TableCell,
} from '@mui/material';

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
        field_pagetype,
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

    const datePickerContent = (
        <div className="tools-engine mb-3" id={`date-picker-${field_name}`}>
            {renderAlert()}
            {renderInstructions()}
            <TextField
                type={inputType}
                name={field_name}
                defaultValue={formatValue(field_value)}
                size="small"
                InputLabelProps={{ shrink: true }}
                sx={{
                    width: '200px',
                    '& input': {
                        cursor: 'pointer',
                    },
                }}
                onClick={(e) => {
                    (e.target as HTMLInputElement).showPicker?.();
                }}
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
                                {datePickerContent}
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
                                {datePickerContent}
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
                        boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
                    }}
                >
                    {label}
                    {datePickerContent}
                </Box>
            );
    }
};

export default DatePicker;