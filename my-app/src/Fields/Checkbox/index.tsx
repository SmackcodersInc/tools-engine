import React, { useState, useEffect } from 'react';
import {
    FormControl,
    FormLabel,
    FormGroup,
    FormControlLabel,
    Checkbox,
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

interface CheckboxFieldProps {
    params: Record<string, any>;
}

const CheckboxField: React.FC<CheckboxFieldProps> = ({ params }) => {
    const {
        field_name,
        field_label,
        field_value = [],
        default_value = [],
        field_required,
        field_required_alert,
        field_instructions,
        field_params = [],
        field_layout = 'false',
        field_pagetype, // Added field_pagetype to params
    } = params;

    const formatLabel = (label: string) => {
        return label
            .replace(/_/g, ' ')
            .split(' ')
            .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    };

    const formattedLabel = formatLabel(field_label || field_name || 'Checkbox Field');

    const parseFieldParams = (rawParams: string[]): Option[] => {
        let options: Option[] = [];
        rawParams.forEach(param => {
            if (param.toLowerCase() === 'toggle all') {
                // Skip control options
            } else if (param.includes(',')) {
                param.split(',').forEach(item => {
                    const trimmedItem = item.trim();
                    if (trimmedItem) {
                        options.push({ label: trimmedItem, value: trimmedItem.toLowerCase() });
                    }
                });
            } else {
                const trimmedParam = param.trim();
                if (trimmedParam) {
                    options.push({ label: trimmedParam, value: trimmedParam.toLowerCase() });
                }
            }
        });
        return options;
    };

    const [dynamicOptions, setDynamicOptions] = useState<Option[]>([]);

    useEffect(() => {
        setDynamicOptions(parseFieldParams(field_params));
    }, [field_params]);

    const getInitialSelectedValues = (values: string[]): Set<string> => {
        const initialSet = new Set<string>();
        if (Array.isArray(values)) {
            values.forEach(val => initialSet.add(String(val).toLowerCase()));
        }
        return initialSet;
    };

    const [selectedCheckboxes, setSelectedCheckboxes] = useState<Set<string>>(
        getInitialSelectedValues(field_value.length ? field_value : default_value)
    );

    useEffect(() => {
        setSelectedCheckboxes(getInitialSelectedValues(field_value.length ? field_value : default_value));
    }, [field_value, default_value]);

    const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { value, checked } = event.target;
        setSelectedCheckboxes(prev => {
            const newSet = new Set(prev);
            if (checked) {
                newSet.add(value);
            } else {
                newSet.delete(value);
            }
            return newSet;
        });
    };

    const handleToggleAll = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.checked) {
            const newSelected = new Set<string>();
            dynamicOptions.forEach(option => newSelected.add(option.value));
            setSelectedCheckboxes(newSelected);
        } else {
            setSelectedCheckboxes(new Set<string>());
        }
    };

    const isAllSelected = dynamicOptions.length > 0 && selectedCheckboxes.size === dynamicOptions.length;
    const hasToggleAllOption = field_params.some((param: string) => param.toLowerCase() === 'toggle all');

    const [newOptionText, setNewOptionText] = useState<string>('');

    const handleAddOption = () => {
        if (newOptionText.trim()) {
            const newOption: Option = {
                label: newOptionText.trim(),
                value: newOptionText.trim().toLowerCase(),
            };
            setDynamicOptions(prev => [...prev, newOption]);
            setSelectedCheckboxes(prev => new Set(prev).add(newOption.value));
            setNewOptionText('');
        }
    };

    const hasError = field_required && field_required_alert && selectedCheckboxes.size === 0;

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

    const checkboxFieldContent = (
        <div className="tools-engine mb-3" id={`checkbox-${field_name}`}>
            {renderAlert()}
            {renderInstructions()}
            <FormControl component="fieldset" fullWidth error={hasError}>
                <FormGroup row={isHorizontalLayout}>
                    {hasToggleAllOption && dynamicOptions.length > 0 && (
                        <FormControlLabel
                            control={
                                <Checkbox
                                    checked={isAllSelected}
                                    onChange={handleToggleAll}
                                    name="toggle-all"
                                    value="toggle-all"
                                    size="small"
                                />
                            }
                            label={<Typography variant="body2">Toggle All</Typography>}
                            sx={{ mb: isHorizontalLayout ? 0 : 1 }}
                        />
                    )}

                    {dynamicOptions.map(option => (
                        <FormControlLabel
                            key={option.value}
                            control={
                                <Checkbox
                                    checked={selectedCheckboxes.has(option.value)}
                                    onChange={handleCheckboxChange}
                                    name={field_name}
                                    value={option.value}
                                    size="small"
                                />
                            }
                            label={<Typography variant="body2">{option.label}</Typography>}
                            sx={{
                                mb: isHorizontalLayout ? 0 : 0.5,
                                mr: isHorizontalLayout ? 2 : 0,
                                alignItems: 'center',
                                display: 'flex',
                                '& .MuiTypography-root': {
                                    fontSize: '14px',
                                },
                            }}
                        />
                    ))}
                </FormGroup>

                {params.create_options !== false && (
                    <Box sx={{ display: 'flex', alignItems: 'center', mt: 2, gap: 1 }}>
                        <TextField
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
                                {checkboxFieldContent}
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
                                {checkboxFieldContent}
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
                    {checkboxFieldContent}
                </Box>
            );
    }
};

export default CheckboxField;