import React, { useEffect, useState } from 'react';
import axios from 'axios';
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
        nonce,
        ajax_url,
    } = params;

    const parseJSON = (value: any, fallback: any = []) => {
        try {
            return JSON.parse(value || '[]');
        } catch (e) {
            console.error('JSON parse error for:', value);
            return fallback;
        }
    };

    const dataParams: Option[] = parseJSON(params['data-params']);
    const dataTaxos: TaxonomyGroup[] = parseJSON(params['data-taxos']);
    const dataFilters: Option[] = parseJSON(params['data-filters']);
    const postValue: string[] = parseJSON(params['post-value']);
    const taxoValue: (string | number)[] = parseJSON(params['taxo-value']);
    const filterValues: string[] = parseJSON(params['filter-values']);

    console.log('Post Types:', dataParams);
    console.log('Taxonomies:', dataTaxos);
    console.log('Filters:', dataFilters);

    const [postTypes] = useState<Option[]>(dataParams);
    const [taxonomies, setTaxonomies] = useState<TaxonomyGroup[]>(dataTaxos);
    const [filters, setFilters] = useState<Option[]>(dataFilters);

    const [selectedPostType, setSelectedPostType] = useState<string>(postValue[0] || '');
    const [selectedTaxonomyTerms, setSelectedTaxonomyTerms] = useState<(string | number)[]>(taxoValue);
    const [selectedFilter, setSelectedFilter] = useState<string>(filterValues[0] || '');

    useEffect(() => {
        if (selectedPostType) {
            fetchFiltersByPostType(selectedPostType);
        }
    }, [selectedPostType]);

    useEffect(() => {
        if (selectedPostType && selectedTaxonomyTerms.length > 0) {
            fetchFiltersByTaxonomy(selectedPostType, selectedTaxonomyTerms);
        }
    }, [selectedTaxonomyTerms]);

    const fetchFiltersByPostType = async (postType: string) => {
        const formData = new FormData();
        formData.set('action', 'smack_posttype_based_filter');
        formData.set('securekey', nonce);
        formData.set('post_type', postType);

        try {
            const response = await axios.post(ajax_url, formData);
            if (Array.isArray(response.data)) {
                setFilters(response.data);
            }
        } catch (error) {
            console.error('Error fetching filters by post type:', error);
        }
    };

    const fetchFiltersByTaxonomy = async (postType: string, taxoTerms: (string | number)[]) => {
        const formData = new FormData();
        formData.set('action', 'smack_taxo_based_filter');
        formData.set('securekey', nonce);
        formData.set('post_type', postType);
        formData.set('taxonomy_terms', JSON.stringify(taxoTerms));

        try {
            const response = await axios.post(ajax_url, formData);
            if (Array.isArray(response.data)) {
                setFilters(response.data);
            }
        } catch (error) {
            console.error('Error fetching filters by taxonomy:', error);
        }
    };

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
                        {taxonomies.map((group) => (
                            group.options.length > 0 ? (
                                group.options.map((opt) => (
                                    <MenuItem key={opt.value} value={opt.value}>
                                        <Checkbox checked={selectedTaxonomyTerms.includes(opt.value)} />
                                        <ListItemText primary={opt.label} />
                                    </MenuItem>
                                ))
                            ) : null
                        ))}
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
                            <MenuItem key={f.value} value={f.value}>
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
