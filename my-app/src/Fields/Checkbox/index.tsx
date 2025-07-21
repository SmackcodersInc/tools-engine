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
    TextField, // Import TextField
    Button,    // Import Button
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
        field_value = [], // Expected as string[]
        default_value = [], // Expected as string[]
        field_required,
        field_required_alert,
        field_instructions,
        field_params = [], // Expected as string[], e.g., ["Toggle all", "Option1,Option2"]
        field_layout = "false", // "true" for horizontal, "false" for vertical (string boolean)
    } = params;

    const formatLabel = (label: string) => {
        return label
            .replace(/_/g, ' ')
            .split(' ')
            .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    };

    const formattedLabel = formatLabel(field_label || field_name || 'Checkbox Field');

    // Parse field_params into a consistent Option[] format, excluding "Toggle all"
    const parseFieldParams = (rawParams: string[]): Option[] => {
        let options: Option[] = [];
        rawParams.forEach(param => {
            if (param.toLowerCase() === 'toggle all') {
                // This is a control, not an actual selectable option, so we skip it here.
                // Its presence will be checked separately.
            } else if (param.includes(',')) {
                // If a string contains commas, split it into multiple options
                param.split(',').forEach(item => {
                    const trimmedItem = item.trim();
                    if (trimmedItem) {
                        options.push({ label: trimmedItem, value: trimmedItem.toLowerCase() });
                    }
                });
            } else {
                // Otherwise, treat it as a single option
                const trimmedParam = param.trim();
                if (trimmedParam) {
                    options.push({ label: trimmedParam, value: trimmedParam.toLowerCase() });
                }
            }
        });
        return options;
    };

    // State to hold the dynamically modifiable list of options
    const [dynamicOptions, setDynamicOptions] = useState<Option[]>([]);

    // Effect to initialize dynamicOptions from field_params
    useEffect(() => {
        setDynamicOptions(parseFieldParams(field_params));
    }, [field_params]);


    // Function to get initial selected values from field_value or default_value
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

    // Update internal state if field_value or default_value changes from outside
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
            dynamicOptions.forEach(option => newSelected.add(option.value)); // Use dynamicOptions
            setSelectedCheckboxes(newSelected);
        } else {
            setSelectedCheckboxes(new Set<string>());
        }
    };

    const isAllSelected = dynamicOptions.length > 0 && selectedCheckboxes.size === dynamicOptions.length; // Use dynamicOptions
    const hasToggleAllOption = field_params.some((param: string) => param.toLowerCase() === 'toggle all');

    // State for the new option text field
    const [newOptionText, setNewOptionText] = useState<string>('');

    const handleAddOption = () => {
        if (newOptionText.trim()) {
            const newOption: Option = {
                label: newOptionText.trim(),
                value: newOptionText.trim().toLowerCase(),
            };
            setDynamicOptions(prev => [...prev, newOption]);
            setSelectedCheckboxes(prev => new Set(prev).add(newOption.value)); // Select the newly added option
            setNewOptionText(''); // Clear the input field
        }
    };

    // Determine if there's an error for styling purposes
    const hasError = field_required && field_required_alert && selectedCheckboxes.size === 0;

    const isHorizontalLayout = field_layout === "true";


    return (
        <Box sx={{ mb: 2, p: 2, border: '1px solid #e0e0e0', borderRadius: '4px', bgcolor: '#fafafa' }}>
            <FormLabel
                component="legend" // Use legend for accessibility with FormControl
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

            <FormControl component="fieldset" fullWidth error={hasError}>
                {field_instructions && (
                    <FormHelperText sx={{ mt: 0, mb: 1 }}>{field_instructions}</FormHelperText>
                )}

                <FormGroup row={isHorizontalLayout}>
                    {hasToggleAllOption && dynamicOptions.length > 0 && ( // Use dynamicOptions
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

                    {dynamicOptions.map((option, index) => ( // Map over dynamicOptions
                        <FormControlLabel
                            key={option.value} // Use option.value as key for stability
                            control={
                                <Checkbox
                                    checked={selectedCheckboxes.has(option.value)}
                                    onChange={handleCheckboxChange}
                                    name={field_name} // Use the main field name for individual checkboxes
                                    value={option.value}
                                    size="small"
                                />
                            }
                            label={<Typography variant="body2">{option.label}</Typography>}
                            sx={{
                                mb: isHorizontalLayout ? 0 : 0.5,
                                mr: isHorizontalLayout ? 2 : 0,
                                alignItems: 'center', // ✅ Fixes vertical alignment
                                display: 'flex',      // ✅ Ensures proper box/label layout
                                '& .MuiTypography-root': {
                                    fontSize: '14px',
                                },
                            }}
                        />
                    ))}
                </FormGroup>

                {field_required_alert && hasError && (
                    <FormHelperText error>{`${formattedLabel} is required`}</FormHelperText>
                )}

                {/* New: Text field and button to add options */}
                {params.create_options !== false && (
                    <Box sx={{ display: 'flex', alignItems: 'center', mt: 2, gap: 1 }}>
                        <TextField
                            variant="outlined"
                            size="small"
                            fullWidth
                            value={newOptionText}
                            onChange={(e) => setNewOptionText(e.target.value)}
                            onKeyPress={(e) => {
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
        </Box>
    );
};

export default CheckboxField;
