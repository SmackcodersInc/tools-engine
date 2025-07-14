import React, { useState } from 'react';
import {
    Box,
    Typography,
    FormControl,
    InputLabel,
    MenuItem,
    Select,
    OutlinedInput,
    Checkbox,
    ListItemText,
    FormHelperText,
} from '@mui/material';

interface Option {
    label: string;
    value: string | number;
}

interface TaxonomyGroup {
    label: string;
    options: Option[];
}

interface RelationshipFieldProps {
    params: Record<string, any>;
}

const Relational: React.FC<RelationshipFieldProps> = ({ params }) => {
    const {
        field_label,
        field_name,
        field_instructions,
        field_required,
        field_required_alert,
    } = params;

    const postTypes: Option[] = JSON.parse(params['data-params'] || '[]');
    const taxonomies: TaxonomyGroup[] = JSON.parse(params['data-taxos'] || '[]');
    const filters: Option[] = JSON.parse(params['data-filters'] || '[]');

    const [selectedPostType, setSelectedPostType] = useState<string>('');
    const [selectedTaxonomyTerms, setSelectedTaxonomyTerms] = useState<(string | number)[]>([]);
    const [selectedFilter, setSelectedFilter] = useState<string>('');

    return (
        <Box sx={{ border: '1px solid #ccc', borderRadius: 2, p: 2, bgcolor: '#fdfdfd', mb: 2 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 2 }}>
                {field_label || field_name}
                {field_required && (
                    <Typography component="span" color="error">
                        *
                    </Typography>
                )}
            </Typography>

            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                {/* Post Type Dropdown */}
                <FormControl fullWidth sx={{ flex: 1 }} required={!!field_required}>
                    <InputLabel id="post-type-label">Post Type</InputLabel>
                    <Select
                        labelId="post-type-label"
                        value={selectedPostType}
                        onChange={(e) => setSelectedPostType(e.target.value)}
                        input={<OutlinedInput label="Post Type" />}
                    >
                        {postTypes.map((pt) => (
                            <MenuItem key={pt.value} value={pt.value}>
                                {pt.label}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>

                {/* Taxonomy Multi-select */}
                <FormControl fullWidth sx={{ flex: 1 }}>
                    <InputLabel id="taxonomy-label">Taxonomies</InputLabel>
                    <Select
                        labelId="taxonomy-label"
                        multiple
                        value={selectedTaxonomyTerms}
                        onChange={(e) =>
                            setSelectedTaxonomyTerms(e.target.value as (string | number)[])
                        }
                        input={<OutlinedInput label="Taxonomies" />}
                        renderValue={(selected) =>
                            selected
                                .map(
                                    (val) =>
                                        taxonomies
                                            .flatMap((t) => t.options)
                                            .find((opt) => opt.value === val)?.label || val
                                )
                                .join(', ')
                        }
                    >
                        {taxonomies.map((group) =>
                            group.options.map((opt) => (
                                <MenuItem key={opt.value} value={opt.value}>
                                    <Checkbox checked={selectedTaxonomyTerms.includes(opt.value)} />
                                    <ListItemText primary={opt.label} />
                                </MenuItem>
                            ))
                        )}
                    </Select>
                </FormControl>

                {/* Filter Dropdown */}
                <FormControl fullWidth sx={{ flex: 1 }}>
                    <InputLabel id="filter-label">Filters</InputLabel>
                    <Select
                        labelId="filter-label"
                        value={selectedFilter}
                        onChange={(e) => setSelectedFilter(e.target.value)}
                        input={<OutlinedInput label="Filters" />}
                    >
                        {filters.map((f) => (
                            <MenuItem key={f.label} value={f.label}>
                                {f.label}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
            </Box>

            {/* Instructions & Alerts */}
            {field_instructions && (
                <FormHelperText sx={{ mt: 1 }}>{field_instructions}</FormHelperText>
            )}
            {field_required_alert &&
                (selectedPostType === '' || selectedTaxonomyTerms.length === 0) && (
                    <Typography color="error" variant="caption" mt={1}>
                        Please select a post type and at least one taxonomy term.
                    </Typography>
                )}
        </Box>
    );
};

export default Relational;
