import React, { useState, useEffect } from 'react';
import {
    FormControl,
    FormLabel,
    RadioGroup,
    FormControlLabel,
    Radio,
    FormHelperText,
    Typography,
    Box,
    TextField,
    Button,
    Table,
    TableBody,
    TableRow,
    TableCell,
} from '@mui/material';

interface Option {
    label: string;
    value: string;
}

interface RadioButtonFieldProps {
    params: Record<string, any>;
}

const RadioButtonField: React.FC<RadioButtonFieldProps> = ({ params }) => {
    const {
        field_name,
        field_label,
        field_value = '',
        default_value = '',
        field_required,
        field_required_alert,
        field_instructions,
        field_params = [],
        field_layout = 'false',
        create_options = false,
        field_pagetype, // Added field_pagetype to params
    } = params;

    const formatLabel = (label: string) => {
        return label
            .replace(/_/g, ' ')
            .split(' ')
            .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    };

    const formattedLabel = formatLabel(field_label || field_name || 'Radio Button Field');

    const parseFieldParams = (rawParams: string[]): Option[] => {
        return rawParams
            .map(param => {
                const trimmedParam = param.trim();
                return { label: trimmedParam, value: trimmedParam.toLowerCase() };
            })
            .filter(option => option.label !== '');
    };

    const [dynamicOptions, setDynamicOptions] = useState<Option[]>([]);

    useEffect(() => {
        setDynamicOptions(parseFieldParams(field_params));
    }, [field_params]);

    const getInitialSelectedValue = (): string => {
        const initialVal = field_value || default_value;
        if (initialVal) {
            return String(initialVal).toLowerCase();
        }
        return '';
    };

    const [selectedValue, setSelectedValue] = useState<string>(getInitialSelectedValue());

    useEffect(() => {
        setSelectedValue(getInitialSelectedValue());
    }, [field_value, default_value, dynamicOptions]);

    const handleRadioChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSelectedValue(event.target.value);
    };

    const [newOptionText, setNewOptionText] = useState<string>('');

    const handleAddOption = () => {
        if (newOptionText.trim()) {
            const newOption: Option = {
                label: newOptionText.trim(),
                value: newOptionText.trim().toLowerCase(),
            };
            setDynamicOptions(prev => [...prev, newOption]);
            setNewOptionText('');
        }
    };

    const hasError = field_required && field_required_alert && selectedValue === '';
    const isHorizontalLayout = field_layout === 'true';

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
                {formattedLabel} is required
            </Box>
        ) : null;

    const renderInstructions = () =>
        field_instructions ? (
            <FormHelperText sx={{ mt: 0, mb: 1 }}>{field_instructions}</FormHelperText>
        ) : null;

    const radioButtonContent = (
        <div className="tools-engine mb-3" id={`radio-${field_name}`}>
            {renderAlert()}
            {renderInstructions()}
            <FormControl component="fieldset" fullWidth error={hasError} required={!!field_required}>
                <RadioGroup
                    row={isHorizontalLayout}
                    name={field_name}
                    value={selectedValue}
                    onChange={handleRadioChange}
                >
                    {dynamicOptions.map(option => (
                        <FormControlLabel
                            key={option.value}
                            value={option.value}
                            control={<Radio size="small" />}
                            label={<Typography variant="body2">{option.label}</Typography>}
                            sx={{ mb: isHorizontalLayout ? 0 : 1 }}
                        />
                    ))}
                </RadioGroup>

                {field_required_alert && hasError && (
                    <FormHelperText error>{`${formattedLabel} is required`}</FormHelperText>
                )}

                {create_options && (
                    <Box sx={{ display: 'flex', alignItems: 'center', mt: 2, gap: 1 }}>
                        <TextField
                            label="Add New Option"
                            variant="outlined"
                            size="small"
                            fullWidth
                            value={newOptionText}
                            onChange={e => setNewOptionText(e.target.value)}
                            onKeyPress={e => {
                                if (e.key === 'Enter') {
                                    handleAddOption();
                                    e.preventDefault();
                                }
                            }}
                        />
                        <Button
                            variant="contained"
                            onClick={handleAddOption}
                            disabled={!newOptionText.trim()}
                            sx={{
                                backgroundColor: '#1976d2',
                                '&:hover': {
                                    backgroundColor: '#1565c0',
                                },
                                borderRadius: '8px',
                                boxShadow: '0 3px 5px 2px rgba(25, 118, 210, .3)',
                                textTransform: 'none',
                                minWidth: 'auto',
                                padding: '8px 16px',
                            }}
                        >
                            Add
                        </Button>
                    </Box>
                )}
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
                                {radioButtonContent}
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
                                {radioButtonContent}
                            </TableCell>
                        </TableRow>
                    </TableBody>
                </Table>
            );

        case 'taxonomy':
            return (
                <Table>
                    <TableBody>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 'bold', width: '200px' }}>
                                {label}
                            </TableCell>
                            <TableCell>
                                {radioButtonContent}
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
                    {radioButtonContent}
                </Box>
            );
    }
};

export default RadioButtonField;