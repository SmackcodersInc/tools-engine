import React, { useState } from 'react';
import {
    Box,
    Typography,
    Table,
    TableBody,
    TableRow,
    TableCell,
} from '@mui/material';

interface RangeFieldProps {
    params: Record<string, any>;
}

const RangeField: React.FC<RangeFieldProps> = ({ params }) => {
    const {
        field_name,
        field_label,
        field_value,
        default_value,
        field_required,
        field_required_alert,
        field_instructions,
        field_prepend,
        field_append,
        field_min = 0,
        field_max = 100,
        field_stepsize = 1,
        field_pagetype, // Added field_pagetype to params
    } = params;

    const initialValue = field_value || default_value || field_min;
    const [value, setValue] = useState(initialValue);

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

    const rangeFieldContent = (
        <div className="tools-engine mb-3" id={`range-${field_name}`}>
            {renderAlert()}
            {renderInstructions()}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '10px' }}>
                {field_prepend && <span>{field_prepend}</span>}
                <input
                    type="range"
                    name={field_name}
                    min={field_min}
                    max={field_max}
                    step={field_stepsize}
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                />
                {field_append && <span>{field_append}</span>}
                <span style={{ fontSize: '13px', marginLeft: '8px' }}>{value}</span>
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
                                {rangeFieldContent}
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
                                {rangeFieldContent}
                            </TableCell>
                        </TableRow>
                    </TableBody>
                </Table>
            );
        case "taxonomy":
            return (
                <Table>
                    <TableBody>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 'bold', width: '200px' }}>
                                {label}
                            </TableCell>
                            <TableCell>
                                {rangeFieldContent}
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
                    {rangeFieldContent}
                </Box>
            );
    }
};

export default RangeField;