import React, { useState, useCallback, useEffect } from 'react';
import { toast } from 'react-toastify';
import {
    Box,
    Typography,
    TextField,
    FormControlLabel,
    Switch,
    Accordion,
    AccordionSummary,
    AccordionDetails,
    Tabs,
    Tab,
    Button,
    Divider
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { styled } from '@mui/material/styles';
import LabelledTextInput from '../Common/LabelledTextInput';
import LabelledSelectField from '../Common/LabelledSelectField';
import LabelledTextArea from '../Common/LabelledTextArea';
import LabelledAutoCompleteField from '../Common/LabelledAutoCompleteField';
import LabelledMultiSelectField from '../Common/LabelledMultiSelectField';
import axios from 'axios';
import { ajaxUrl, nonce } from '../../Constant';


const CustomIOSSwitch = styled(Switch)(({ theme }) => ({
    width: 38,
    height: 20,
    padding: 0,
    '& .MuiSwitch-switchBase': {
        padding: 0,
        margin: 2,
        transitionDuration: '300ms',
        '&.Mui-checked': {
            transform: 'translateX(18px)',
            color: '#fff',
            '& + .MuiSwitch-track': {
                backgroundColor: '#2563eb',
                opacity: 1,
                border: 0,
            },
            '&.Mui-disabled + .MuiSwitch-track': {
                opacity: 0.5,
            },
        },
        '&.Mui-focusVisible .MuiSwitch-thumb': {
            color: '#33cf4d',
            border: '6px solid #fff',
        },
        '&.Mui-disabled .MuiSwitch-thumb': {
            color:
                theme.palette.mode === 'light'
                    ? theme.palette.grey[100]
                    : theme.palette.grey[600],
        },
        '&.Mui-disabled + .MuiSwitch-track': {
            opacity: theme.palette.mode === 'light' ? 0.7 : 0.3,
        },
    },
    '& .MuiSwitch-thumb': {
        boxSizing: 'border-box',
        width: 16,
        height: 16,
    },
    '& .MuiSwitch-track': {
        borderRadius: 20 / 2,
        backgroundColor: theme.palette.mode === 'light' ? '#E9E9EA' : '#39393D',
        opacity: 1,
        transition: theme.transitions.create(['background-color'], {
            duration: 500,
        }),
    },
}));

const Taxonomies = () => {
    const [taxonomyData, setTaxonomyData] = useState<any>({
        plural_label: '',
        singular_label: '',
        taxonomy_key: '',
        post_types: [],

        public: true,
        hierarchical: false,
        advanced_configuration: false,
        // General section
        sort: true,
        defaultTerm: false,
        default_term: {
            name: 'Uncategorized',
            slug: 'uncategorized',
            description: 'Default genre'
        },
        description: 'Genre taxonomy for classifying books',
        active: true,
        // Labels section
        labels: {
            menu_name: '',
            all_items: '',
            edit_item: '',
            view_item: '',
            update_item: '',
            add_new_item: '',
            new_item_name: '',
            search_items: false,
            popular_items: false,
            separate_items_with_commas: false,
            add_or_remove_items: '',
            choose_from_most_used: '',
            most_used: '',
            not_found: '',
            no_terms: '',
            name_field_description: '',
            slug_field_description: '',
            description_field_description: '',
            items_list_navigation: '',
            items_list: '',
            back_to_items: '',
            item_link: '',
            item_link_description: '',
        },
        // Visibility section
        show_ui: true,
        show_in_admin_menu: true,

        meta_box_cb: true,

        registerMetaBoxCallback: '',
        metaBoxSanitizationCallback: '',

        show_in_nav_menus: true,
        show_tagcloud: true,
        show_in_quick_edit: true,
        show_admin_column: false,

        // URLs section
        permalinkRewrite: '',
        rewrite: {
            slug: '',
            with_front: true,
            hierarchical: true,
            feeds: true,
            pages: true
        },

        publicly_queryable: true,
        queryVariableSupport: '',
        query_var: true,

        // Permissions section
        capabilities: {
            manage_terms: 'manage_categories',
            edit_terms: 'edit_categories',
            delete_terms: 'delete_categories',
            assign_terms: 'assign_categories'
        },

        //REST API section
        showInRestApi: true,
        baseUrl: '',
        namespaceRoute: 'wp/v2',
        controllerClass: 'WP_REST_Posts_Controller'
    });

    const [activeTab, setActiveTab] = useState(0);

    const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
        setActiveTab(newValue);
    };

    const [errors, setErrors] = React.useState({
        plural_label: false,
        singular_label: false,
        taxonomy_key: false
    });
    const [postTypeOptions, setPostTypeOptions] = useState([
        { value: 'tagsmetabox', label: 'Tags Meta Box' },
        { value: 'custommetabox', label: 'Custom Meta Box' },
        { value: 'nometabox', label: 'No Meta Box' },
    ]);

    const metaBoxOptions = [
        { value: 'tagsmetabox', label: 'Tags Meta Box' },
        { value: 'custommetabox', label: 'Custom Meta Box' },
        { value: 'nometabox', label: 'No Meta Box' },
    ];
    const permalinkRewriteOptions = [
        { value: 'posttypekey', label: 'Post Type Key' },
        { value: 'custompermalink', label: 'Custom Permalink' },
        { value: 'nopermalink', label: 'No Permalink (prevent URL writing)' },
    ];
    const queryVariableSupportOptions = [
        { value: 'posttypekey', label: 'Post Type Key' },
        { value: 'customqueryvariable', label: 'Custom Query Variable' },
        { value: 'noqueryvariablesupport', label: 'No Query Variable Support' },
    ];

    const [manageTermsCapabilityOptions, setManageTermsCapabilityOptions] = useState([
        { value: 'posttypekey', label: 'Post Type Key' }
    ]);
    const [editTermsCapabilityOptions, setEditTermsCapabilityOptions] = useState([
        { value: 'posttypekey', label: 'Post Type Key' }
    ]);
    const [deleteTermsCapabilityOptions, setDeleteTermsCapabilityOptions] = useState([
        { value: 'posttypekey', label: 'Post Type Key' }
    ]);
    const [assignTermsCapabilityOptions, setAssignTermsCapabilityOptions] = useState([
        { value: 'posttypekey', label: 'Post Type Key' }
    ]);

    const getPostIdFromUrl = () => {
        const params = new URLSearchParams(window.location.search);
        return params.get('post');
    };

    useEffect(() => {
        const postId = getPostIdFromUrl();
        const action = new URLSearchParams(window.location.search).get('action');
        if (postId && action === 'edit') {
            fetchTaxonomyData(postId);
        }
        fetchPostTypeOptions();
    }, []);

    const prevPluralRef = React.useRef(taxonomyData.plural_label);
    const prevSingularRef = React.useRef(taxonomyData.singular_label);

    useEffect(() => {
        const prevPlural = prevPluralRef.current;
        const prevSingular = prevSingularRef.current;
        const plural = taxonomyData.plural_label;
        const singular = taxonomyData.singular_label;

        if (plural === prevPlural && singular === prevSingular) return;

        setTaxonomyData((prevData: any) => {
            const newData = { ...prevData };
            const newLabels = { ...newData.labels };

            const updateLabel = (key: string, oldGen: string, newGen: string) => {
                if (!newLabels[key] || newLabels[key] === oldGen) {
                    newLabels[key] = newGen;
                }
            };

            updateLabel('menu_name', prevPlural, plural);
            updateLabel('all_items', prevPlural ? `All ${prevPlural}` : '', plural ? `All ${plural}` : '');
            updateLabel('edit_item', prevSingular ? `Edit ${prevSingular}` : '', singular ? `Edit ${singular}` : '');
            updateLabel('view_item', prevSingular ? `View ${prevSingular}` : '', singular ? `View ${singular}` : '');
            updateLabel('update_item', prevSingular ? `Update ${prevSingular}` : '', singular ? `Update ${singular}` : '');
            updateLabel('add_new_item', prevSingular ? `Add New ${prevSingular}` : '', singular ? `Add New ${singular}` : '');
            updateLabel('new_item_name', prevSingular ? `New ${prevSingular} Name` : '', singular ? `New ${singular} Name` : '');
            updateLabel('add_or_remove_items', prevPlural ? `Add or remove ${prevPlural}` : '', plural ? `Add or remove ${plural}` : '');
            updateLabel('choose_from_most_used', prevPlural ? `Choose from the most used ${prevPlural}` : '', plural ? `Choose from the most used ${plural}` : '');
            updateLabel('not_found', prevPlural ? `No ${prevPlural.toLowerCase()} found` : '', plural ? `No ${plural.toLowerCase()} found` : '');
            updateLabel('no_terms', prevPlural ? `No ${prevPlural.toLowerCase()}` : '', plural ? `No ${plural.toLowerCase()}` : '');
            updateLabel('items_list_navigation', prevPlural ? `${prevPlural} list navigation` : '', plural ? `${plural} list navigation` : '');
            updateLabel('items_list', prevPlural ? `${prevPlural} list` : '', plural ? `${plural} list` : '');
            updateLabel('back_to_items', prevPlural ? `← Back to ${prevPlural}` : '', plural ? `← Back to ${plural}` : '');
            updateLabel('item_link', prevSingular ? `${prevSingular} Link` : '', singular ? `${singular} Link` : '');
            updateLabel('item_link_description', prevSingular ? `A link to a ${prevSingular.toLowerCase()}` : '', singular ? `A link to a ${singular.toLowerCase()}` : '');

            newData.labels = newLabels;

            const oldKeyGen = prevSingular ? prevSingular.toLowerCase().replace(/[^a-z0-9]/g, '_') : '';
            const newKeyGen = singular ? singular.toLowerCase().replace(/[^a-z0-9]/g, '_') : '';
            if (!newData.taxonomy_key || newData.taxonomy_key === oldKeyGen) {
                newData.taxonomy_key = newKeyGen;
            }

            return newData;
        });

        prevPluralRef.current = plural;
        prevSingularRef.current = singular;

    }, [taxonomyData.plural_label, taxonomyData.singular_label]);


    const fetchTaxonomyData = async (postId: string) => {
        const formData = new FormData();
        formData.set('action', 'sendTAXIdAction');
        formData.set('securekey', nonce);
        formData.set('post_id', postId);
        formData.set('action_type', 'edit');

        try {
            const { data } = await axios.post(ajaxUrl, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            if (data.success) {
                setTaxonomyData(data.data); // assuming your PHP returns the same structure
            } else {
                console.error('Failed to fetch post type data:', data.data);
            }
        } catch (err) {
            console.error('AJAX error:', err);
        }
    };

    const fetchPostTypeOptions = async () => {
        const formData = new FormData();
        formData.set('action', 'get_post_type_options');
        formData.set('securekey', nonce);

        try {
            const { data } = await axios.post(ajaxUrl, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            if (data.success) {
                setPostTypeOptions(data.data);
            } else {
                console.error('Failed to fetch post type options:', data.data);
            }
        } catch (err) {
            console.error('AJAX error:', err);
        }
    };

    const handlePermissionsAccordionChange = async (
        event: React.SyntheticEvent,
        isExpanded: boolean
    ) => {
        if (!isExpanded) return; // run only on open

        const postId = new URLSearchParams(window.location.search).get("post");
        if (!postId) return;

        const sendRequest = async (action: string) => {
            const formData = new FormData();
            formData.append("action", action);
            formData.append("post_id", postId);

            const res = await fetch(ajaxUrl, {
                method: "POST",
                body: formData
            });

            if (!res.ok) throw new Error(`Failed to fetch for ${action}`);
            return res.json();
        };

        try {
            const [
                manageData,
                editData,
                deleteData,
                assignData
            ] = await Promise.all([
                sendRequest("get_manage_terms_capability_options"),
                sendRequest("get_edit_terms_capability_options"),
                sendRequest("get_delete_terms_capability_options"),
                sendRequest("get_assign_terms_capability_options")
            ]);

            // Assign responses directly to respective arrays
            setManageTermsCapabilityOptions(manageData);
            setEditTermsCapabilityOptions(editData);
            setDeleteTermsCapabilityOptions(deleteData);
            setAssignTermsCapabilityOptions(assignData);

        } catch (error) {
            console.error("Error loading capability options:", error);
        }
    };

    const handleChange = useCallback((key: string, value: any) => {
        setTaxonomyData((prevData: any) => {
            const newData = { ...prevData };

            const keys = key.split('.');
            if (keys.length === 1) {
                newData[keys[0]] = value;
            } else {
                // Handle nested fields like "default_term.name"
                const [parentKey, childKey] = keys;
                newData[parentKey] = {
                    ...prevData[parentKey],
                    [childKey]: value
                };
            }

            return newData;
        });

        setErrors((prevErrors: any) => {
            const newErrors = { ...prevErrors };
            if (key in newErrors) {
                newErrors[key] = false;
            }
            return newErrors;
        });
    }, []);

    const handleSave = async () => {
        const newErrors = {
            plural_label: !taxonomyData.plural_label,
            singular_label: !taxonomyData.singular_label,
            taxonomy_key: !taxonomyData.taxonomy_key
        };

        setErrors(newErrors);


        if (Object.values(newErrors).some(Boolean)) return;

        const formData = new FormData();
        formData.set('action', 'saveTaxonomy');
        formData.set('securekey', nonce);
        formData.set('post_ID', getPostIdFromUrl() || '');

        const dataToSave = { ...taxonomyData };
        if (!dataToSave.rewrite.slug && dataToSave.taxonomy_key) {
            dataToSave.rewrite = {
                ...dataToSave.rewrite,
                slug: dataToSave.taxonomy_key
            };
        }

        // Flatten post_types from [{label, value}] to [value]
        if (Array.isArray(dataToSave.post_types)) {
            dataToSave.post_types = dataToSave.post_types.map((pt: any) =>
                typeof pt === 'object' ? pt.value : pt
            );
        }

        // Flatten capabilities from {manage_terms: {label, value}} to {manage_terms: value}
        if (dataToSave.capabilities && typeof dataToSave.capabilities === 'object') {
            const flattenedCaps: any = {};
            Object.entries(dataToSave.capabilities).forEach(([key, val]: [string, any]) => {
                flattenedCaps[key] = (val && typeof val === 'object') ? val.value : (val || "");
            });
            dataToSave.capabilities = flattenedCaps;
        }

        Object.entries(dataToSave).forEach(([key, value]) => {
            if (Array.isArray(value) || (typeof value === "object" && value !== null)) {
                formData.set(key, JSON.stringify(value));
            } else {
                formData.set(key, String(value ?? ""));
            }
        });

        try {
            const { data } = await axios.post(ajaxUrl, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            if (data.success) {
                toast.success('Taxonomy saved successfully!');
            } else {
                console.error('Failed to save taxonomy:', data.data);
            }
        } catch (err) {
            console.error('AJAX error:', err);
        }
    };

    return (
        <Box>
            <Box sx={{ p: 3 }}>For Taxonomies

                <Box mb={4} sx={{ border: '1px solid #e0e0e0', borderRadius: '12px', overflow: 'hidden', p: 2 }}>
                    <Box sx={{ width: '50%' }}>
                        <LabelledTextInput
                            label="Plural Label"
                            value={taxonomyData.plural_label || ''}
                            onChange={(e: any) => handleChange('plural_label', e.target.value)}
                            error={errors.plural_label}
                            required
                            helperText={errors.plural_label ? 'This field is required' : ''}
                        />
                    </Box>
                    <Box sx={{ width: '50%' }}>
                        <LabelledTextInput
                            label="Singular Label"
                            value={taxonomyData.singular_label || ''}
                            onChange={(e: any) => handleChange('singular_label', e.target.value)}
                            error={errors.singular_label}
                            required
                            helperText={errors.singular_label ? 'This field is required' : ''}
                        />
                    </Box>
                    <Box sx={{ width: '50%' }}>
                        <LabelledTextInput
                            label="Taxonomy Key"
                            value={taxonomyData.taxonomy_key || ''}
                            onChange={(e: any) => handleChange('taxonomy_key', e.target.value)}
                            error={errors.taxonomy_key}
                            required
                            helperText={errors.taxonomy_key ? 'This field is required' : ''}
                            description="Lower case letters and underscores only, Max 20 characters."
                        />
                        <LabelledMultiSelectField
                            label="Post Types"
                            value={taxonomyData.post_types || []}
                            onChange={(newValue: any) => handleChange('post_types', newValue)}
                            options={postTypeOptions || []}
                            description="Select the post types for this taxonomy."
                        />
                    </Box>
                </Box>

                <Box mb={4} sx={{ border: '1px solid #e0e0e0', borderRadius: '12px', overflow: 'hidden', p: 0 }}>
                    <Box sx={{ p: 3, pb: 2 }}>
                        <Typography variant="h6" sx={{ fontWeight: 'bold', fontSize: '1.1rem', color: '#1a1a1a' }}>
                            Settings
                        </Typography>
                    </Box>
                    <Divider sx={{ mx: 3 }} />

                    {/* Public Setting */}
                    <Box sx={{ p: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <Box>
                            <Typography sx={{ fontWeight: 'bold', mb: 0.5, color: '#1a1a1a' }}>Public</Typography>
                            <Typography variant="body2" color="text.secondary">
                                Visible on the frontend and in the admin dashboard.
                            </Typography>
                        </Box>
                        <CustomIOSSwitch
                            checked={taxonomyData.public || false}
                            onChange={(e: any) => handleChange('public', e.target.checked)}
                        />
                    </Box>
                    <Divider sx={{ mx: 3 }} />

                    {/* Hierarchical Setting */}
                    <Box sx={{ p: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <Box>
                            <Typography sx={{ fontWeight: 'bold', mb: 0.5, color: '#1a1a1a' }}>Hierarchical</Typography>
                            <Typography variant="body2" color="text.secondary">
                                Hierarchical post types can have descendants (like pages).
                            </Typography>
                        </Box>
                        <CustomIOSSwitch
                            checked={taxonomyData.hierarchical || false}
                            onChange={(e: any) => handleChange('hierarchical', e.target.checked)}
                        />
                    </Box>
                    <Divider sx={{ mx: 3 }} />

                    {/* Advanced Configuration Setting */}
                    <Box sx={{ p: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <Box>
                            <Typography sx={{ fontWeight: 'bold', mb: 0.5, color: '#1a1a1a' }}>Advanced Configuration</Typography>
                            <Typography variant="body2" color="text.secondary">
                                Visible on the frontend and in the admin dashboard.
                            </Typography>
                        </Box>
                        <CustomIOSSwitch
                            checked={taxonomyData.advanced_configuration || false}
                            onChange={(e: any) => {
                                const isChecked = e.target.checked;
                                handleChange('advanced_configuration', isChecked);
                                if (isChecked) {
                                    setTimeout(() => {
                                        const el = document.getElementById('smack-advanced-section');
                                        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                    }, 100);
                                }
                            }}
                        />
                    </Box>
                </Box>

                {taxonomyData.advanced_configuration && (
                    <Box mb={4} sx={{ border: '1px solid #e0e0e0', borderRadius: '12px', overflow: 'hidden', bgcolor: '#fff' }}>
                        <Box id="smack-advanced-section" sx={{ borderBottom: 1, borderColor: '#e4e7ec', px: 2, bgcolor: '#F8FAFC' }}>
                            <Tabs
                                value={activeTab}
                                onChange={handleTabChange}
                                variant="scrollable"
                                scrollButtons="auto"
                                sx={{
                                    '& .MuiTab-root': {
                                        textTransform: 'none',
                                        fontWeight: 600,
                                        minHeight: 52,
                                        fontSize: '0.925rem',
                                        color: '#64748b',
                                        '&.Mui-selected': { color: '#2563eb' }
                                    },
                                    '& .MuiTabs-indicator': { backgroundColor: '#2563eb', height: 3, borderRadius: '3px 3px 0 0' }
                                }}
                            >
                                <Tab label="General" />
                                <Tab label="Labels" />
                                <Tab label="Visibility" />
                                <Tab label="URLs" />
                                <Tab label="Permissions" />
                                {/* <Tab label="REST API" /> */}
                            </Tabs>
                        </Box>

                        <Box sx={{ p: 0 }}>
                            {/* Panel 0: General */}
                            {activeTab === 0 && (
                                <Box sx={{ border: '0px solid #e4e7ec', borderRadius: 0, overflow: 'hidden', bgcolor: '#fff' }}>
                                    <Box sx={{ p: 3 }}>
                                        <FormControlLabel
                                            control={
                                                <CustomIOSSwitch
                                                    checked={taxonomyData.sort}
                                                    onChange={(e: any) => handleChange('sort', e.target.checked)}
                                                />
                                            }
                                            label="Sort Terms"
                                            sx={{ mb: 2, width: '100%', '& .MuiFormControlLabel-label': { ml: 1.5 } }}
                                        />
                                        <FormControlLabel
                                            control={
                                                <CustomIOSSwitch
                                                    checked={!!taxonomyData.default_term}
                                                    onChange={(e: any) => {
                                                        const checked = e.target.checked;
                                                        handleChange(
                                                            "default_term",
                                                            checked ? { name: "", slug: "", description: "" } : false
                                                        );
                                                    }}
                                                />
                                            }
                                            label="Default Term"
                                            sx={{ mb: 2, width: '100%', '& .MuiFormControlLabel-label': { ml: 1.5 } }}
                                        />

                                        {taxonomyData.default_term && (
                                            <>
                                                <LabelledTextInput
                                                    label="Term Name"
                                                    value={taxonomyData.default_term.name}
                                                    onChange={(e: any) =>
                                                        handleChange("default_term.name", e.target.value)
                                                    }
                                                />
                                                <LabelledTextInput
                                                    label="Term Slug"
                                                    value={taxonomyData.default_term.slug}
                                                    onChange={(e: any) =>
                                                        handleChange("default_term.slug", e.target.value)
                                                    }
                                                />
                                                <LabelledTextInput
                                                    label="Term Description"
                                                    value={taxonomyData.default_term.description}
                                                    onChange={(e: any) =>
                                                        handleChange("default_term.description", e.target.value)
                                                    }
                                                />
                                            </>
                                        )}

                                        <Typography variant="body1" sx={{ mt: 3, mb: 1, fontWeight: 'bold' }}>Description</Typography>
                                        <TextField
                                            fullWidth
                                            multiline
                                            rows={4}
                                            variant="outlined"
                                            value={taxonomyData.description}
                                            onChange={(e: any) => handleChange('description', e.target.value)}
                                            sx={{ mb: 3 }}
                                        />
                                        <FormControlLabel
                                            control={
                                                <CustomIOSSwitch
                                                    checked={taxonomyData.active}
                                                    onChange={(e: any) => handleChange('active', e.target.checked)}
                                                />
                                            }
                                            label="Active"
                                            sx={{ mt: 2, '& .MuiFormControlLabel-label': { ml: 1.5 } }}
                                        />
                                    </Box>
                                </Box>
                            )}

                            {/* Panel 1: Labels */}
                            {activeTab === 1 && (
                                <Box sx={{ border: '0px solid #e0e0e0', borderRadius: 0, p: 3, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 3 }}>
                                    <LabelledTextInput
                                        label="Menu Label"
                                        value={taxonomyData.labels.menu_name || ''}
                                        onChange={(e: any) => handleChange('labels.menu_name', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="All Items"
                                        value={taxonomyData.labels.all_items || ''}
                                        onChange={(e: any) => handleChange('labels.all_items', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Edit Item"
                                        value={taxonomyData.labels.edit_item || ''}
                                        onChange={(e: any) => handleChange('labels.edit_item', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="View Item"
                                        value={taxonomyData.labels.view_item || ''}
                                        onChange={(e: any) => handleChange('labels.view_item', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Update Item"
                                        value={taxonomyData.labels.update_item || ''}
                                        onChange={(e: any) => handleChange('labels.update_item', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Add New Item"
                                        value={taxonomyData.labels.add_new_item || ''}
                                        onChange={(e: any) => handleChange('labels.add_new_item', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="New Item Name"
                                        value={taxonomyData.labels.new_item_name || ''}
                                        onChange={(e: any) => handleChange('labels.new_item_name', e.target.value)}
                                        type="number"
                                    />
                                    <FormControlLabel
                                        control={
                                            <CustomIOSSwitch
                                                checked={taxonomyData.labels.search_items || false}
                                                onChange={(e: any) => handleChange('labels.search_items', e.target.checked)}
                                            />
                                        }
                                        label="Search Items"
                                        sx={{ mb: 2, '& .MuiFormControlLabel-label': { ml: 1.5 } }}
                                    />
                                    <FormControlLabel
                                        control={
                                            <CustomIOSSwitch
                                                checked={taxonomyData.labels.popular_items || false}
                                                onChange={(e: any) => handleChange('labels.popular_items', e.target.checked)}
                                            />
                                        }
                                        label="Popular Item"
                                        sx={{ mb: 2, '& .MuiFormControlLabel-label': { ml: 1.5 } }}
                                    />
                                    <FormControlLabel
                                        control={
                                            <CustomIOSSwitch
                                                checked={taxonomyData.labels.separate_items_with_commas || false}
                                                onChange={(e: any) => handleChange('labels.separate_items_with_commas', e.target.checked)}
                                            />
                                        }
                                        label="Separate Items with Commas"
                                        sx={{ mb: 2, '& .MuiFormControlLabel-label': { ml: 1.5 } }}
                                    />
                                    <LabelledTextInput
                                        label="Add Or Remove Items"
                                        value={taxonomyData.labels.add_or_remove_items || ''}
                                        onChange={(e: any) => handleChange('labels.add_or_remove_items', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Choose From Most Used"
                                        value={taxonomyData.labels.choose_from_most_used || ''}
                                        onChange={(e: any) => handleChange('labels.choose_from_most_used', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Most Used"
                                        value={taxonomyData.labels.most_used || ''}
                                        onChange={(e: any) => handleChange('labels.most_used', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Not Found"
                                        value={taxonomyData.labels.not_found || ''}
                                        onChange={(e: any) => handleChange('labels.not_found', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="No Terms"
                                        value={taxonomyData.labels.no_terms || ''}
                                        onChange={(e: any) => handleChange('labels.no_terms', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Name Field Description"
                                        value={taxonomyData.labels.name_field_description || ''}
                                        onChange={(e: any) => handleChange('labels.name_field_description', e.target.value)}
                                    />
                                    <LabelledTextArea
                                        label="Slug Field Description"
                                        multiline
                                        rows={5}
                                        value={taxonomyData.labels.slug_field_description || ''}
                                        onChange={(e: any) => handleChange('labels.slug_field_description', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Description Field Description"
                                        value={taxonomyData.labels.description_field_description || ''}
                                        onChange={(e: any) => handleChange('labels.description_field_description', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Items List Navigation"
                                        value={taxonomyData.labels.items_list_navigation || ''}
                                        onChange={(e: any) => handleChange('labels.items_list_navigation', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Items List"
                                        value={taxonomyData.labels.items_list || ''}
                                        onChange={(e: any) => handleChange('labels.items_list', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Back To Items"
                                        value={taxonomyData.labels.back_to_items || ''}
                                        onChange={(e: any) => handleChange('labels.back_to_items', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Item Link"
                                        value={taxonomyData.labels.item_link || ''}
                                        onChange={(e: any) => handleChange('labels.item_link', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Item Link Description"
                                        value={taxonomyData.labels.item_link_description || ''}
                                        onChange={(e: any) => handleChange('labels.item_link_description', e.target.value)}
                                    />
                                </Box>
                            )}

                            {/* Panel 2: Visibility */}
                            {activeTab === 2 && (
                                <Box sx={{ border: '0px solid #e0e0e0', borderRadius: 0, p: 3 }}>
                                    <FormControlLabel
                                        control={
                                            <CustomIOSSwitch
                                                checked={taxonomyData.show_ui || false}
                                                onChange={(e: any) => handleChange('show_ui', e.target.checked)}
                                            />
                                        }
                                        label="Show In UI"
                                        sx={{ mb: 2, width: '100%', '& .MuiFormControlLabel-label': { ml: 1.5 } }}
                                    />
                                    {taxonomyData.show_ui && (
                                        <>
                                            <FormControlLabel
                                                control={
                                                    <CustomIOSSwitch
                                                        checked={taxonomyData.show_in_admin_menu || false}
                                                        onChange={(e: any) => handleChange('show_in_admin_menu', e.target.checked)}
                                                    />
                                                }
                                                label="Show In Admin Menu"
                                                sx={{ mb: 2, width: '100%', '& .MuiFormControlLabel-label': { ml: 1.5 } }}
                                            />
                                            <LabelledSelectField
                                                label="Meta Box"
                                                value={taxonomyData.meta_box_cb || metaBoxOptions[0]}
                                                onChange={(selectedOption: any) =>
                                                    handleChange('meta_box_cb', selectedOption)
                                                }
                                                options={metaBoxOptions}
                                            />
                                            {taxonomyData.meta_box_cb?.value === 'custommetabox' && (
                                                <>
                                                    <LabelledTextInput
                                                        label="Register Meta Box Callback"
                                                        value={taxonomyData.registerMetaBoxCallback || ''}
                                                        onChange={(e: any) => handleChange('registerMetaBoxCallback', e.target.value)}
                                                    />
                                                    <LabelledTextInput
                                                        label="Meta Box Sanitization Callback"
                                                        value={taxonomyData.metaBoxSanitizationCallback || ''}
                                                        onChange={(e: any) => handleChange('metaBoxSanitizationCallback', e.target.value)}
                                                    />
                                                </>
                                            )}
                                        </>
                                    )}

                                    <FormControlLabel
                                        control={
                                            <CustomIOSSwitch
                                                checked={taxonomyData.show_in_nav_menus}
                                                onChange={(e: any) => handleChange('show_in_nav_menus', e.target.checked)}
                                            />
                                        }
                                        label="Show in Nav Menus"
                                        sx={{ mb: 2, width: '100%', '& .MuiFormControlLabel-label': { ml: 1.5 } }}
                                    />
                                    <FormControlLabel
                                        control={
                                            <CustomIOSSwitch
                                                checked={taxonomyData.show_tagcloud}
                                                onChange={(e: any) => handleChange('show_tagcloud', e.target.checked)}
                                            />
                                        }
                                        label="Tag Cloud"
                                        sx={{ mb: 2, width: '100%', '& .MuiFormControlLabel-label': { ml: 1.5 } }}
                                    />
                                    <FormControlLabel
                                        control={
                                            <CustomIOSSwitch
                                                checked={taxonomyData.show_in_quick_edit}
                                                onChange={(e: any) => handleChange('show_in_quick_edit', e.target.checked)}
                                            />
                                        }
                                        label="Quick Edit"
                                        sx={{ mb: 2, width: '100%', '& .MuiFormControlLabel-label': { ml: 1.5 } }}
                                    />
                                    <FormControlLabel
                                        control={
                                            <CustomIOSSwitch
                                                checked={taxonomyData.show_admin_column}
                                                onChange={(e: any) => handleChange('show_admin_column', e.target.checked)}
                                            />
                                        }
                                        label="Show Admin column"
                                        sx={{ mb: 2, width: '100%', '& .MuiFormControlLabel-label': { ml: 1.5 } }}
                                    />
                                </Box>
                            )}

                            {/* Panel 3: URLs */}
                            {activeTab === 3 && (
                                <Box sx={{ border: '0px solid #e0e0e0', borderRadius: 0, p: 3 }}>
                                    <LabelledSelectField
                                        label="Permalink Rewrite"
                                        vertical={true}
                                        value={
                                            taxonomyData.permalinkRewrite ||
                                            (taxonomyData.rewrite?.slug
                                                ? permalinkRewriteOptions[1]
                                                : permalinkRewriteOptions[0])
                                        }
                                        onChange={(selectedOption: any) => handleChange('permalinkRewrite', selectedOption)}
                                        options={permalinkRewriteOptions}
                                    />

                                    {taxonomyData.permalinkRewrite?.value === 'custompermalink' && (
                                        <LabelledTextInput
                                            label="URL Slug"
                                            value={taxonomyData.rewrite.slug || ''}
                                            onChange={(e: any) => handleChange('rewrite.slug', e.target.value)}
                                        />
                                    )}

                                    <FormControlLabel
                                        control={
                                            <CustomIOSSwitch
                                                checked={taxonomyData.rewrite?.with_front}
                                                onChange={(e: any) => handleChange('rewrite.with_front', e.target.checked)}
                                            />
                                        }
                                        label="Front URL Prefix"
                                        sx={{ mb: 2, width: '100%', '& .MuiFormControlLabel-label': { ml: 1.5 } }}
                                    />
                                    <FormControlLabel
                                        control={
                                            <CustomIOSSwitch
                                                checked={taxonomyData.rewrite?.hierarchical}
                                                onChange={(e: any) => handleChange('rewrite.hierarchical', e.target.checked)}
                                            />
                                        }
                                        label="Hierarchical"
                                        sx={{ mb: 2, width: '100%', '& .MuiFormControlLabel-label': { ml: 1.5 } }}
                                    />
                                    <FormControlLabel
                                        control={
                                            <CustomIOSSwitch
                                                checked={taxonomyData.publicly_queryable}
                                                onChange={(e: any) => handleChange('publicly_queryable', e.target.checked)}
                                            />
                                        }
                                        label="Publicly Queryable"
                                        sx={{ mb: 2, width: '100%', '& .MuiFormControlLabel-label': { ml: 1.5 } }}
                                    />
                                    <LabelledSelectField
                                        label="Query Variable Support"
                                        vertical={true}
                                        value={taxonomyData.queryVariableSupport || queryVariableSupportOptions[0]}
                                        onChange={(selectedOption: any) =>
                                            handleChange('queryVariableSupport', selectedOption)
                                        }
                                        options={queryVariableSupportOptions}
                                    />

                                    {taxonomyData.queryVariableSupport?.value === 'customqueryvariable' && (
                                        <LabelledTextInput
                                            label="Query Variable"
                                            value={taxonomyData.query_var || ''}
                                            onChange={(e: any) => handleChange('query_var', e.target.value)}
                                        />
                                    )}
                                </Box>
                            )}

                            {/* Panel 4: Permissions */}
                            {activeTab === 4 && (
                                <Box sx={{ border: '0px solid #e0e0e0', borderRadius: 0, p: 3 }}>
                                    <LabelledAutoCompleteField
                                        label="Manage Terms Capability"
                                        value={taxonomyData.capabilities.manage_terms || manageTermsCapabilityOptions[0]}
                                        onChange={(selectedOption: any) =>
                                            handleChange('capabilities.manage_terms', selectedOption)
                                        }
                                        options={manageTermsCapabilityOptions}
                                    />
                                    <LabelledAutoCompleteField
                                        label="Edit Terms Capability"
                                        value={taxonomyData.capabilities.edit_terms || editTermsCapabilityOptions[0]}
                                        onChange={(selectedOption: any) =>
                                            handleChange('capabilities.edit_terms', selectedOption)
                                        }
                                        options={editTermsCapabilityOptions}
                                    />
                                    <LabelledAutoCompleteField
                                        label="Delete Terms Capability"
                                        value={taxonomyData.capabilities.delete_terms || deleteTermsCapabilityOptions[0]}
                                        onChange={(selectedOption: any) =>
                                            handleChange('capabilities.delete_terms', selectedOption)
                                        }
                                        options={deleteTermsCapabilityOptions}
                                    />
                                    <LabelledAutoCompleteField
                                        label="Assign Terms Capability"
                                        value={taxonomyData.capabilities.assign_terms || assignTermsCapabilityOptions[0]}
                                        onChange={(selectedOption: any) =>
                                            handleChange('capabilities.assign_terms', selectedOption)
                                        }
                                        options={assignTermsCapabilityOptions}
                                    />
                                </Box>
                            )}

                            {/* Panel 5: REST API */}
                            {activeTab === 5 && (
                                <Box sx={{ border: '0px solid #e0e0e0', borderRadius: 0, p: 3 }}>
                                    <Box sx={{ border: '1px solid #e0e0e0', borderRadius: 1, p: 2 }}>
                                        <FormControlLabel
                                            control={
                                                <CustomIOSSwitch
                                                    checked={taxonomyData.showInRestApi}
                                                    onChange={(e: any) => handleChange('showInRestApi', e.target.checked)}
                                                />
                                            }
                                            label="Show in REST API"
                                            sx={{ mb: 2, width: '100%', '& .MuiFormControlLabel-label': { ml: 1.5 } }}
                                        />
                                        {taxonomyData.showInRestApi && (
                                            <>
                                                <LabelledTextInput
                                                    label="Base URL"
                                                    value={taxonomyData.baseUrl}
                                                    onChange={(e: any) => handleChange('baseUrl', e.target.value)}
                                                />
                                                <LabelledTextInput
                                                    label="Namespace Route"
                                                    value={taxonomyData.namespaceRoute}
                                                    onChange={(e: any) => handleChange('namespaceRoute', e.target.value)}
                                                />
                                                <LabelledTextInput
                                                    label="Controller Class"
                                                    value={taxonomyData.controllerClass}
                                                    onChange={(e: any) => handleChange('controllerClass', e.target.value)}
                                                />
                                            </>
                                        )}
                                    </Box>
                                </Box>
                            )}
                        </Box>
                    </Box>
                )}
                {/* Save Button */}
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3, pr: 2 }}>
                    <Button variant="contained" color="primary" onClick={handleSave}>
                        Save
                    </Button>
                </Box>
            </Box>
        </Box >
    );
}
export default Taxonomies;
