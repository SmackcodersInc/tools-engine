import React, { useState, useCallback, useEffect } from 'react';
import {
    Box,
    Typography,
    TextField,
    FormControlLabel,
    Switch,
    Accordion,
    AccordionSummary,
    AccordionDetails,
    Button,
    Divider
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import LabelledTextInput from '../Common/LabelledTextInput';
import LabelledSwitchField from '../Common/LabelledSwitchField';
import LabelledSelectField from '../Common/LabelledSelectField';
import LabelledTextArea from '../Common/LabelledTextArea';
import LabelledAutoCompleteField from '../Common/LabelledAutoCompleteField';
import LabelledMultiSelectField from '../Common/LabelledMultiSelectField';
import axios from 'axios';
import { ajaxUrl, nonce } from '../../Constant';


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
        sort: false,
        defaultTerm: false,
        default_term: '',
        // default_term: {name: '', slug: '', description: ''},
        description: '',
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

        appearanceMenusSupport: true,
        show_tagcloud: true,
        show_in_quick_edit: true,
        show_admin_column: false,

        // URLs section
        permalinkRewrite: '',
        rewrite: {
            slug: '',
            with_front: true,
            hierarchical: false,
            feeds: true,
            pages: true
        },
        
        publicly_queryable: true,
        queryVariableSupport: '',
        query_var: '',

        // Permissions section
        capabilities: {
            manage_terms: '',
            edit_terms: '',
            delete_terms: '',
            assign_terms: ''
        },

        //REST API section
        // showInRestApi: true,
        // baseUrl: '',
        // namespaceRoute: 'wp/v2',
        // controllerClass: 'WP_REST_Posts_Controller'
    });
    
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
    

    const fetchTaxonomyData = async (postId: string) => {
        const formData = new FormData();
        formData.set('action', 'get_post_type_data');
        formData.set('securekey', nonce);
        formData.set('post_id', postId);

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
        formData.set('post_id', getPostIdFromUrl() || '');
        
        Object.entries(taxonomyData).forEach(([key, value]) => {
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
                alert('Post type saved successfully!');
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
                
                <Box mb={4}>
                    <LabelledTextInput
                        label="Plural Label"
                        value={taxonomyData.plural_label || ''}
                        onChange={(e: any) => handleChange('plural_label', e.target.value)}
                        error={errors.plural_label}
                        required
                        helperText={errors.plural_label ? 'This field is required' : ''}
                    />
                    <LabelledTextInput
                        label="Singular Label"
                        value={taxonomyData.singular_label || ''}
                        onChange={(e: any) => handleChange('singular_label', e.target.value)}
                        error={errors.singular_label}
                        required
                        helperText={errors.singular_label ? 'This field is required' : ''}
                    />
                    <LabelledTextInput
                        label="Taxonomy Key"
                        value={taxonomyData.taxonomy_key || ''}
                        onChange={(e: any) => handleChange('taxonomy_key', e.target.value)}
                        error={errors.taxonomy_key}
                        required
                        helperText={errors.taxonomy_key ? 'This field is required' : ''}
                    />
                    <LabelledMultiSelectField
                        label="Post Types"
                        value={taxonomyData.post_types || []}
                        onChange={(newValue: any) => handleChange('post_types', newValue)}
                        options={postTypeOptions || []}
                    />

                </Box>

                <Box mb={4}>
                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                        Settings
                    </Typography>
                    <Divider sx={{ mb: 2 }} />

                    <FormControlLabel
                        control={
                            <Switch
                                checked={taxonomyData.public || false}
                                onChange={(e:any) => handleChange('public', e.target.checked)}
                            />
                        }
                        label="Public"
                        sx={{ display: 'block', mb: 1 }}
                    />
                    <Typography variant="body2" color="text.secondary" sx={{ ml: 4, mb: 2 }}>
                        Visible on the frontend and in the admin dashboard.
                    </Typography>

                    <FormControlLabel
                        control={
                            <Switch
                                checked={taxonomyData.hierarchical || false}
                                onChange={(e:any) => handleChange('hierarchical', e.target.checked)}
                            />
                        }
                        label="Hierarchical"
                        sx={{ display: 'block', mb: 1 }}
                    />
                    <Typography variant="body2" color="text.secondary" sx={{ ml: 4, mb: 2 }}>
                        Hierarchical post types can have descendants (like pages).
                    </Typography>

                    <FormControlLabel
                        control={
                            <Switch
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
                        }
                        label="Advanced Configuration"
                        sx={{ display: 'block', mb: 1 }}
                    />
                    <Typography variant="body2" color="text.secondary" sx={{ ml: 4, mb: 2 }}>
                        Visible on the frontend and in the admin dashboard.
                    </Typography>
                </Box>

                {taxonomyData.advanced_configuration && (
                <Box id="smack-advanced-section">
                    {/* General Accordion */}
                    <Accordion elevation={0} sx={{ border: '1px solid #ddd', mb: 1, '&:before': { display: 'none' }, borderRadius: 1 }}>
                        <AccordionSummary
                            expandIcon={<ExpandMoreIcon />}
                            aria-controls="general-content"
                            id="general-header"
                        >
                            <Typography variant="subtitle1" sx={{ fontWeight: 'medium' }}>General</Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                            <Box sx={{ border: '1px solid #e0e0e0', borderRadius: 1, p: 2 }}>
                                <LabelledSwitchField
                                    label="Sort Terms"
                                    checked={taxonomyData.sort}
                                    onChange={(e: any) => handleChange('sort', e.target.checked)}
                                />
                                <LabelledSwitchField
                                    label="Default Term"
                                    value={!!taxonomyData.default_term}
                                    onChange={(e: any) => {
                                        const checked = e.target.checked;
                                        handleChange(
                                        "default_term",
                                        checked ? { name: "", slug: "", description: "" } : false
                                        );
                                    }}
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
                                {/* <Typography variant="body1" sx={{ mb: 1, fontWeight: 'bold' }}>Active</Typography> */}
                                <FormControlLabel
                                    control={
                                        <Switch
                                            checked={taxonomyData.active}
                                            onChange={(e: any) => handleChange('active', e.target.checked)}
                                        />
                                    }
                                    label="Active"
                                />
                            </Box>
                        </AccordionDetails>
                    </Accordion>

                    {/* Labels Accordion */}
                    <Accordion elevation={0} sx={{ border: '1px solid #ddd', mb: 1, '&:before': { display: 'none' }, borderRadius: 1 }}>
                        <AccordionSummary
                            expandIcon={<ExpandMoreIcon />}
                            aria-controls="labels-content"
                            id="labels-header"
                        >
                            <Typography variant="subtitle1" sx={{ fontWeight: 'medium' }}>Labels</Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                            <Box sx={{ border: '1px solid #e0e0e0', borderRadius: 1, p: 2 }}>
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
                                <LabelledSwitchField
                                    label="Search Items"
                                    checked={taxonomyData.labels.search_items || false}
                                    onChange={(e: any) => handleChange('labels.search_items', e.target.checked)}
                                />
                                <LabelledSwitchField
                                    label="Popular Item"
                                    checked={taxonomyData.labels.popular_items || false}
                                    onChange={(e: any) => handleChange('labels.popular_items', e.target.checked)}
                                />
                                <LabelledSwitchField
                                    label="Separate Items with Commas"
                                    checked={taxonomyData.labels.separate_items_with_commas || false}
                                    onChange={(e: any) => handleChange('labels.separate_items_with_commas', e.target.checked)}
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
                                    label="Choose From Most Used"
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
                        </AccordionDetails>
                    </Accordion>

                    {/* Visibility Accordion */}
                    <Accordion elevation={0} sx={{ border: '1px solid #ddd', mb: 1, '&:before': { display: 'none' }, borderRadius: 1 }}>
                        <AccordionSummary
                            expandIcon={<ExpandMoreIcon />}
                            aria-controls="visibility-content"
                            id="visibility-header"
                        >
                            <Typography variant="subtitle1" sx={{ fontWeight: 'medium' }}>Visibility</Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                            <Box sx={{ border: '1px solid #e0e0e0', borderRadius: 1, p: 2 }}>
                                <LabelledSwitchField
                                    label="Show In UI"
                                    checked={taxonomyData.show_ui || false}
                                    onChange={(e: any) => handleChange('show_ui', e.target.checked)}
                                />
                                {taxonomyData.show_ui && (
                                    <>
                                        <LabelledSwitchField
                                            label="Show In Admin Menu"
                                            checked={taxonomyData.show_in_admin_menu || false}
                                            onChange={(e: any) => handleChange('show_in_admin_menu', e.target.checked)}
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
                                                    onChange={(e:any) => handleChange('registerMetaBoxCallback', e.target.value)}
                                                />
                                                <LabelledTextInput
                                                    label="Meta Box Sanitization Callback"
                                                    value={taxonomyData.metaBoxSanitizationCallback || ''}
                                                    onChange={(e:any) => handleChange('metaBoxSanitizationCallback', e.target.value)}
                                                />
                                            </>
                                        )}
                                    </>
                                )}
                                
                                <LabelledSwitchField
                                    label="Appearance Menus Support"
                                    checked={taxonomyData.appearanceMenusSupport}
                                    onChange={(e: any) => handleChange('appearanceMenusSupport', e.target.checked)}
                                />
                                <LabelledSwitchField
                                    label="Tag Cloud"
                                    checked={taxonomyData.show_tagcloud}
                                    onChange={(e: any) => handleChange('show_tagcloud', e.target.checked)}
                                />
                                <LabelledSwitchField
                                    label="Quick Edit"
                                    checked={taxonomyData.show_in_quick_edit}
                                    onChange={(e: any) => handleChange('show_in_quick_edit', e.target.checked)}
                                />                                
                                <LabelledSwitchField
                                    label="Show Admin column"
                                    checked={taxonomyData.show_admin_column}
                                    onChange={(e: any) => handleChange('show_admin_column', e.target.checked)}
                                />
                            </Box>
                        </AccordionDetails>
                    </Accordion>

                    {/* URLs Accordion */}
                    <Accordion elevation={0} sx={{ border: '1px solid #ddd', mb: 1, '&:before': { display: 'none' }, borderRadius: 1 }}>
                        <AccordionSummary
                            expandIcon={<ExpandMoreIcon />}
                            aria-controls="urls-content"
                            id="urls-header"
                        >
                            <Typography variant="subtitle1" sx={{ fontWeight: 'medium' }}>URLs</Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                            <Box sx={{ border: '1px solid #e0e0e0', borderRadius: 1, p: 2 }}>

                                <LabelledSelectField
                                    label="Permalink Rewrite"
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

                                <LabelledSwitchField
                                    label="Front URL Prefix"
                                    checked={taxonomyData.rewrite?.with_front}
                                    onChange={(e: any) => handleChange('rewrite.with_front', e.target.checked)}
                                />

                                <LabelledSwitchField
                                    label="Hierarchical"
                                    checked={taxonomyData.rewrite?.hierarchical}
                                    onChange={(e: any) => handleChange('rewrite.hierarchical', e.target.checked)}
                                />
                                
                                <LabelledSwitchField
                                    label="Publicly Queryable"
                                    checked={taxonomyData.publicly_queryable}
                                    onChange={(e: any) => handleChange('publicly_queryable', e.target.checked)}
                                />
                                <LabelledSelectField
                                    label="Query Variable Support"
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
                                        onChange={(e:any) => handleChange('query_var', e.target.value)}
                                    />
                                )}
                            </Box>
                        </AccordionDetails>
                    </Accordion>

                    {/* Permissions Accordion */}
                    <Accordion onChange={handlePermissionsAccordionChange} elevation={0} sx={{ border: '1px solid #ddd', mb: 1, '&:before': { display: 'none' }, borderRadius: 1 }}>
                        <AccordionSummary
                            expandIcon={<ExpandMoreIcon />}
                            aria-controls="permissions-content"
                            id="permissions-header"
                        >
                            <Typography variant="subtitle1" sx={{ fontWeight: 'medium' }}>Permissions</Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                            <Box sx={{ border: '1px solid #e0e0e0', borderRadius: 1, p: 2 }}>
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
                        </AccordionDetails>
                    </Accordion>

                    {/* REST API Accordion */}
                    {/* <Accordion elevation={0} sx={{ border: '1px solid #ddd', mb: 1, '&:before': { display: 'none' }, borderRadius: 1 }}>
                        <AccordionSummary
                            expandIcon={<ExpandMoreIcon />}
                            aria-controls="resapi-content"
                                id="resapi-header"
                            >
                                <Typography variant="subtitle1" sx={{ fontWeight: 'medium' }}>REST API</Typography>
                            </AccordionSummary>
                            <AccordionDetails>
                                <Box sx={{ border: '1px solid #e0e0e0', borderRadius: 1, p: 2 }}>
                                    <LabelledSwitchField
                                        label="Show in REST API"
                                        checked={taxonomyData.showInRestApi}
                                        onChange={(e:any) => handleChange('showInRestApi', e.target.checked)}
                                    />
                                    {taxonomyData.showInRestApi && (
                                        <>
                                        <LabelledTextInput
                                            label="Base URL"
                                            value={taxonomyData.baseUrl}
                                            onChange={(e:any) => handleChange('baseUrl', e.target.value)}
                                        />
                                        <LabelledTextInput
                                            label="Namespace Route"
                                            value={taxonomyData.namespaceRoute}
                                            onChange={(e:any) => handleChange('namespaceRoute', e.target.value)}
                                        />
                                        <LabelledTextInput
                                            label="Controller Class"
                                            value={taxonomyData.controllerClass}
                                            onChange={(e:any) => handleChange('controllerClass', e.target.value)}
                                        />
                                        </>
                                    )}
                                </Box>
                            </AccordionDetails>
                    </Accordion> */}
                </Box>
                )}
                {/* Save Button */}
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3, pr: 2 }}>
                    <Button variant="contained" color="primary" onClick={handleSave}>
                        Save
                    </Button>
                </Box>
            </Box>
        </Box>
    );
}
export default Taxonomies;
