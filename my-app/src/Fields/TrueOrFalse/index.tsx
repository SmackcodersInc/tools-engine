import React, { useState, useEffect } from 'react';
import {
    Box,
    FormControl,
    FormLabel,
    FormControlLabel,
    Checkbox,
    Typography,
    FormHelperText,
    Table,
    TableBody,
    TableRow,
    TableCell,
} from '@mui/material';

interface TrueFalseFieldProps {
    params: Record<string, any>;
}

const TrueFalseField: React.FC<TrueFalseFieldProps> = ({ params }) => {
    const {
        field_name,
        field_label,
        field_value,
        default_value = false,
        field_required,
        field_required_alert,
        field_instructions,
        field_message,
        field_pagetype, // Added field_pagetype to params
    } = params;

    const formatLabel = (label: string) => {
        return label
            .replace(/_/g, ' ')
            .split(' ')
            .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    };

    const formattedLabel = formatLabel(field_label || field_name || 'True/False Field');

    const getInitialCheckedState = (): boolean => {
        if (field_value !== undefined && field_value !== null && field_value !== '') {
            return String(field_value).toLowerCase() === 'true' || field_value === true;
        }
        return default_value === true;
    };

    const [isChecked, setIsChecked] = useState<boolean>(getInitialCheckedState());

    useEffect(() => {
        setIsChecked(getInitialCheckedState());
    }, [field_value, default_value]);

    const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setIsChecked(event.target.checked);
    };

    const hasError = field_required && field_required_alert && !isChecked;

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

    const renderMessage = () =>
        field_message ? (
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                {field_message}
            </Typography>
        ) : null;

    const trueFalseContent = (
        <div className="tools-engine mb-3" id={`true-false-${field_name}`}>
            {renderAlert()}
            {renderInstructions()}
            {renderMessage()}
            <FormControl component="fieldset" fullWidth error={hasError} required={!!field_required}>
                <FormControlLabel
                    control={
                        <Checkbox
                            checked={isChecked}
                            onChange={handleCheckboxChange}
                            name={field_name}
                            value={isChecked ? 'true' : 'false'}
                            size="small"
                        />
                    }
                    label={<Typography variant="body1">{ }</Typography>}
                    sx={{ mb: 1 }}
                />
            </FormControl>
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
                                {trueFalseContent}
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
                                {trueFalseContent}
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
                    {trueFalseContent}
                </Box>
            );
    }
};

export default TrueFalseField;