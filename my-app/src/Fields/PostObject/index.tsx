import React, { useState, useEffect } from 'react';
import {
    Box,
    FormControl,
    FormLabel,
    Typography,
    FormHelperText,
    Table,
    TableBody,
    TableRow,
    TableCell,
} from '@mui/material';
import Select from 'react-select';

interface PostObjectOption {
    label: string;
    value: string;
}

interface PostObjectFieldProps {
    params: Record<string, any>;
}

const PostObjectField: React.FC<PostObjectFieldProps> = ({ params }) => {
    const {
        field_name,
        field_label,
        field_value = [],
        field_required,
        field_required_alert,
        field_instructions,
        field_multiple = false,
        field_null = false,
        field_params = [],
        field_pagetype,
    } = params;

    const formatLabel = (label: string) => {
        return label
            .replace(/_/g, ' ')
            .split(' ')
            .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    };

    const formattedLabel = formatLabel(field_label || field_name || 'Post Object Field');

    const getInitialSelectedValue = (): PostObjectOption | PostObjectOption[] | null => {
        if (field_multiple) {
            if (Array.isArray(field_value) && field_value.length > 0) {
                return field_value.map((v: any) => ({ label: String(v.label), value: String(v.value) }));
            }
            return [];
        } else {
            if (Array.isArray(field_value) && field_value.length > 0) {
                const val = field_value[0];
                return val ? { label: String(val.label), value: String(val.value) } : null;
            }
            return null;
        }
    };

    const [selectedOption, setSelectedOption] = useState<PostObjectOption | PostObjectOption[] | null>(
        getInitialSelectedValue()
    );

    useEffect(() => {
        setSelectedOption(getInitialSelectedValue());
    }, [field_value, field_multiple, field_params]);

    const handleSelectChange = (newValue: any) => {
        setSelectedOption(newValue);
    };

    const hasError = field_required && field_required_alert && (
        (field_multiple && (!selectedOption || (selectedOption as PostObjectOption[]).length === 0)) ||
        (!field_multiple && !selectedOption)
    );

    const hiddenInputValue = JSON.stringify(
        field_multiple
            ? (selectedOption as PostObjectOption[] || []).map(opt => ({ label: opt.label, value: opt.value }))
            : (selectedOption ? { label: (selectedOption as PostObjectOption).label, value: (selectedOption as PostObjectOption).value } : null)
    );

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

    const postObjectContent = (
        <div className="tools-engine mb-3" id={`post-object-${field_name}`}>
            {renderAlert()}
            {renderInstructions()}
            <input type="hidden" name={field_name} value={hiddenInputValue} />
            <Select
                onChange={handleSelectChange}
                options={field_params}
                isMulti={field_multiple}
                name={field_name}
                value={selectedOption}
                className="basic-multi-select"
                classNamePrefix="select"
                isClearable={field_null}
                placeholder="Select..."
                formatGroupLabel={(group: any) => (
                    <div style={{ fontWeight: 'bold', fontSize: '90%', color: '#555' }}>
                        {group.label}
                    </div>
                )}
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
                                {postObjectContent}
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
                                {postObjectContent}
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
                    {postObjectContent}
                </Box>
            );
    }
};

export default PostObjectField;