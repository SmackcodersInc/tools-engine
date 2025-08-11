import { useState, useCallback, useEffect } from 'react';
import {
    Box,
    Typography,
    TextField,
    FormControlLabel,
    Switch,
    Divider,
    Accordion,
    AccordionSummary,
    AccordionDetails,
    Checkbox,
    Button
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import LabelledSwitchField from '../Common/LabelledSwitchField';
import LabelledTextInput from '../Common/LabelledTextInput';
import LabelledSelectField from '../Common/LabelledSelectField';
import React from 'react';

import axios from "axios";
import { ajaxUrl, nonce } from '../../Constant';
import LabelledMultiSelectField from '../Common/LabelledMultiSelectField';

const PREDEFINED_SUPPORT_LABELS: { [key: string]: string } = {
    title: 'Title',
    author: 'Author',
    comments: 'Comments',
    trackbacks: 'Trackbacks',
    editor: 'Editor',
    excerpt: 'Excerpt',
    pageattributes: 'Page Attributes',
    featuredimage: 'Featured Image',
    customfields: 'Custom Fields',
    postformats: 'Post Formats',
};

const PostType = () => {
    const [postData, setPostData] = useState<any>({
        pluralLabel: '',
        singularLabel: '',
        post_type: '',
        taxonomies: '',
        public: true,
        hierarchical: false,
        advanced_configuration: false,
        // general
        supports: {
            title: false,
            author: false,
            comments: false,
            trackbacks: false,
            editor: false,
            excerpt: false,
            pageattributes: false,
            featuredimage: false,
            customfields: false,
            postformats: false,
        },
        description: '',
        active: true,
        // labels 
        labels: {
            menu_name: '',
            all_items: '',
            edit_item: '',
            view_item: '',
            view_items: '',
            add_new_item: '',
            add_new: '',
            new_item: '',
            newItemSuffix: '',
            parentItemPrefix: false,
            search_items: false,
            not_found: '',
            not_found_in_trash: '',
            archivesNavMenu: '',
            attributesMetaBox: '',
            featured_image: '',
            set_featured_image: '',
            remove_featured_image: '',
            use_featured_image: '',
            insertIntoMediaButton: '',
            uploaded_to_this_item: '',
            filter_items_list: '',
            filterItemsByDate: '',
            items_list_navigation: '',
            items_list: '',
            item_published: '',
            item_published_privately: '',
            item_reverted_to_draft: '',
            item_scheduled: '',
            itemUpload: '',
            item_link: '',
            item_link_description: '',
            title_placeholder: '',
        },
        // New states for Visibility section
        show_ui: true,
        show_in_menu: true,
        adminMenuParent: '',
        menu_position: '',
        menu_icon: '',
        customMetaBoxCallback: '',
        show_in_admin_bar: true,
        appearanceMenusSupport: true,
        exclude_from_search: false,

        // New states for URLs section
        permalinkRewrite: '',
        rewrite: {
            slug: '',
            with_front: true,
            hierarchical: false,
            feeds: true,
            pages: true
        },

        has_archive: false,
        publicly_queryable: true,
        queryVariableSupport: '',
        query_var: '',
        
        // New states for Permissions section
        rename_capabilities: false,
        singularCapability: 'post',
        pluralCapability: 'post',
        can_export: true,
        delete_with_user: false,

        //REST API section
        showInRestApi: true,
        baseUrl: '',
        namespaceRoute: 'wp/v2',
        controllerClass: 'WP_REST_Posts_Controller'
    });
    const [errors, setErrors] = React.useState({
        pluralLabel: false,
        singularLabel: false,
        post_type: false
    });
    const [showCustomInput, setShowCustomInput] = useState(false);
    const [newCustomSupportLabel, setNewCustomSupportLabel] = useState('');
    const taxonomiesOptions: any = [
        'test1', 'Test2', 'test3'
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
    
    const getPostIdFromUrl = () => {
        const params = new URLSearchParams(window.location.search);
        return params.get('post');
    };

    useEffect(() => {
        const postId = getPostIdFromUrl();
        const action = new URLSearchParams(window.location.search).get('action');
        if (postId && action === 'edit') {
            fetchPostTypeData(postId);
        }
        fetchTaxonomies();
    }, []);
    const fetchPostTypeData = async (postId: string) => {
        const formData = new FormData();
        formData.set('action', 'get_post_type_data'); // You'll register this in PHP
        formData.set('securekey', nonce);
        formData.set('post_id', postId);

        try {
        const { data } = await axios.post(ajaxUrl, formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });

        if (data.success) {
            setPostData(data.data); // assuming your PHP returns the same structure
        } else {
            console.error('Failed to fetch post type data:', data.data);
        }
        } catch (err) {
        console.error('AJAX error:', err);
        }
    };
    const fetchTaxonomies = async () => {
        const formData = new FormData();
        formData.set("action", "get_taxonomies");
        formData.set("securekey", nonce);

        try {
            const { data } = await axios.post(ajaxUrl, formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });

            if (data.success) {
                console.log(data); // assuming your PHP returns the same structure
            } else {
                console.error("Failed to fetch post type data:", data.data);
            }
        } catch (err) {
            console.error("AJAX error:", err);
        }
    };

    
    const applySpecialRules = (key: string, value: any, newData: any) => {
        if (key === "pluralLabel") {
            if (!newData.menu_name) newData.labels.menu_name = value;
            if (!newData.all_items) newData.labels.all_items = `All ${value}`;
            if (!newData.view_items) newData.labels.view_items = `View ${value}`;
            if (!newData.labels.search_items) newData.labels.search_items = `Search ${value}`;
            if (!newData.labels.not_found) newData.labels.not_found = `No ${value} found`;
            if (!newData.labels.not_found_in_trash) newData.labels.not_found_in_trash = `No ${value} found in Trash`;
            if (!newData.labels.filter_items_list) newData.labels.filter_items_list = `Filter ${value} list`;
            if (!newData.labels.filterItemsByDate) newData.labels.filterItemsByDate = `Filter ${value} by date`;
            if (!newData.labels.items_list_navigation) newData.labels.items_list_navigation = `${value} list navigation`;
            if (!newData.labels.items_list) newData.labels.items_list = `${value} list`;
        }

        if (key === "singularLabel") {
            if (!newData.singularCapability) newData.singularCapability = value.toLowerCase();
            if (!newData.post_type) newData.post_type = value;
            if (!newData.labels.all_items) newData.labels.edit_item = `Edit ${value}`;
            if (!newData.labels.view_items) newData.labels.view_item = `View ${value}`;
            if (!newData.labels.add_new_item) newData.labels.add_new_item = `Add New ${value}`;
            if (!newData.labels.new_item) newData.labels.new_item = `New ${value}`;
            if (!newData.labels.parentItemPrefix) newData.labels.parentItemPrefix = `Parent ${value} :`;
            if (!newData.labels.archivesNavMenu) newData.labels.archivesNavMenu = `${value} Archives`;
            if (!newData.labels.attributesMetaBox) newData.labels.attributesMetaBox = `${value} Attributes`;
            if (!newData.labels.insertIntoMediaButton) newData.labels.insertIntoMediaButton = `Insert into ${value}`;
            if (!newData.labels.uploaded_to_this_item) newData.labels.uploaded_to_this_item = `Uploaded to this ${value}`;
            if (!newData.labels.item_published) newData.labels.item_published = `${value} published`;
            if (!newData.labels.item_published_privately) newData.labels.item_published_privately = `${value}  published privately.`;
            if (!newData.labels.item_reverted_to_draft) newData.labels.item_reverted_to_draft = `${value} reverted to draft`;
            if (!newData.labels.item_scheduled) newData.labels.item_scheduled = `${value} scheduled`;
            if (!newData.labels.itemUpload) newData.labels.itemUpload = `${value} updated`;
            if (!newData.labels.item_link) newData.labels.item_link = `${value} Link`;
            if (!newData.labels.item_link_description) newData.labels.item_link_description = `A link to a ${value}`;
        }
    };

    const handleChange = useCallback((key: string, value: any) => {
        setPostData((prevData: any) => {
            const newData = { ...prevData };

            const keys = key.split(".");
            if (keys.length === 1) {
                newData[keys[0]] = value;
            } else {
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

    const handleBlur = useCallback((key: string, value: any) => {
        console.log(key, value);
        if (value && (key === "pluralLabel" || key === "singularLabel")) {
            setPostData((prevData: any) => {
                const newData = { ...prevData };
                applySpecialRules(key, value, newData);
                return newData;
            });
        }
    }, []);

    const handleAddCustomSupport = useCallback(() => {
        const trimmedLabel = newCustomSupportLabel.trim();
        if (trimmedLabel === '') {
            return;
        }

        const formattedKey = trimmedLabel.replace(/\s+/g, '-');
        const formattedKeyLower = formattedKey.toLowerCase();

        // Existing keys in lowercase for case-insensitive comparison
        const existingKeysLower = Object.keys(postData.supports).map(key => key.toLowerCase());

        if (existingKeysLower.includes(formattedKeyLower)) {
            setNewCustomSupportLabel('');
            setShowCustomInput(false);
            return;
        }

        setPostData((prevData: any) => ({
            ...prevData,
            supports: {
                ...prevData.supports,
                [formattedKeyLower]: false,
            },
        }));

        setNewCustomSupportLabel('');
        setShowCustomInput(false);
    }, [newCustomSupportLabel, postData.supports]);

    const handleSave = async () => {
        const newErrors = {
            pluralLabel: !postData.pluralLabel,
            singularLabel: !postData.singularLabel,
            post_type: !postData.post_type
        };

        setErrors(newErrors);

        if (Object.values(newErrors).some(Boolean)) return;

        const formData = new FormData();
        formData.set('action', 'saveCPT');
        formData.set('securekey', nonce);
        formData.set('post_id', getPostIdFromUrl() || '');
        
        Object.entries(postData).forEach(([key, value]) => {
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
                console.error('Failed to save post type:', data.data);
            }
        } catch (err) {
            console.error('AJAX error:', err);
        }
    };


    return (
        <Box sx={{ minHeight: '65vh'}}>
            <Box sx={{ p: 3 }}>
                <Box mb={4}>
                    <LabelledTextInput
                        label="Plural label"
                        value={postData.pluralLabel}
                        error={errors.pluralLabel}
                        required
                        helperText={errors.pluralLabel ? 'This field is required' : ''}
                        onChange={(e:any) => handleChange('pluralLabel', e.target.value)}
                        onBlur={(e:any) => handleBlur("pluralLabel", e.target.value)}
                    />
                    <LabelledTextInput
                        label="Singular label"
                        value={postData.singularLabel}
                        error={errors.singularLabel}
                        required
                        helperText={errors.singularLabel ? 'This field is required' : ''}
                        onChange={(e:any) => handleChange('singularLabel', e.target.value)}
                        onBlur={(e:any) => handleBlur("singularLabel", e.target.value)}
                    />
                    <LabelledTextInput
                        label="Post Type Key"
                        value={postData.post_type || ''}
                        error={errors.post_type}
                        required
                        helperText={errors.post_type ? 'This field is required' : ''}
                        onChange={(e:any) => handleChange('post_type', e.target.value)}
                    />
                    <LabelledMultiSelectField
                        label="Taxonomies"
                        value={postData.taxonomies}
                        onChange={(newValue: any) => handleChange('taxonomies', newValue)}
                        options={taxonomiesOptions}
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
                                checked={postData.public || false}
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
                                checked={postData.hierarchical || false}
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
                                checked={postData.advanced_configuration || false}
                                onChange={(e: any) => {
                                    const isChecked = e.target.checked;
                                    handleChange('advanced_configuration', isChecked);
                                    if (isChecked) {
                                    setTimeout(() => {
                                        const el = document.getElementById('smack-advanced-section');
                                        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                    }, 100); // delay to ensure DOM is updated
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
                {postData.advanced_configuration && (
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
                                <Box sx={{ display: 'flex', border: '1px solid #e0e0e0', borderRadius: 1 }}>
                                    {/* Left Column - Labels */}
                                    <Box sx={{ width: '30%', bgcolor: '#f5f5f5', p: 2, borderRight: '1px solid #e0e0e0' }}>
                                        <Typography variant="body1" sx={{ mb: 2, fontWeight: 'bold' }}>Supports</Typography>
                                    </Box>

                                    {/* Right Column - Checkboxes */}
                                    <Box sx={{ width: '70%', p: 2 }}>
                                        <Box sx={{ border: '1px solid #ddd', borderRadius: 1, p: 2, mb: 3 }}>
                                            {/* Render all supports from postData.supports */}
                                            {Object.keys(postData.supports).map((key) => {
                                                const displayLabel = PREDEFINED_SUPPORT_LABELS[key] || key; // Use predefined label or the key itself
                                                return (
                                                    <FormControlLabel
                                                        key={key}
                                                        control={
                                                            <Checkbox
                                                                checked={postData.supports[key]}
                                                                onChange={(e:any) => handleChange(`supports.${key}`, e.target.checked)}
                                                            />
                                                        }
                                                        label={displayLabel}
                                                        sx={{ display: 'block' }}
                                                    />
                                                );
                                            })}

                                            {/* Add Custom Button/Input */}
                                            {!showCustomInput ? (
                                                <Typography
                                                    variant="body2"
                                                    color="primary"
                                                    sx={{ mt: 1, cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                                                    onClick={() => setShowCustomInput(true)}
                                                >
                                                    <AddCircleOutlineIcon sx={{ mr: 0.5 }} /> Add Custom
                                                </Typography>
                                            ) : (
                                                <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                                                    <TextField
                                                        fullWidth
                                                        size="small"
                                                        label="Custom Support Label"
                                                        value={newCustomSupportLabel}
                                                        onChange={(e:any) => setNewCustomSupportLabel(e.target.value)}
                                                        onKeyPress={(e:any) => {
                                                            if (e.key === 'Enter') {
                                                                handleAddCustomSupport();
                                                            }
                                                        }}
                                                        sx={{ mr: 1 }}
                                                    />
                                                    <Button
                                                        variant="contained"
                                                        size="small"
                                                        onClick={handleAddCustomSupport}
                                                        disabled={newCustomSupportLabel.trim() === ''}
                                                    >
                                                        Add
                                                    </Button>
                                                </Box>
                                            )}
                                        </Box>

                                        {/* Description TextField */}
                                        <Typography variant="body1" sx={{ mt: 3, mb: 1, fontWeight: 'bold' }}>Description</Typography>
                                        <TextField
                                            fullWidth
                                            multiline
                                            rows={4}
                                            variant="outlined"
                                            value={postData.description}
                                            onChange={(e:any) => handleChange('description', e.target.value)}
                                            sx={{ mb: 3 }}
                                        />

                                        {/* Active Switch */}
                                        <Typography variant="body1" sx={{ mb: 1, fontWeight: 'bold' }}>Active</Typography>
                                        <FormControlLabel
                                            control={
                                                <Switch
                                                    checked={postData.active}
                                                    onChange={(e:any) => handleChange('active', e.target.checked)}
                                                />
                                            }
                                            label="" // Empty label as per the image
                                        />
                                    </Box>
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
                                        label="Menu Name"
                                        value={postData.labels.menu_name || ''}
                                        onChange={(e:any) => handleChange('labels.menu_name', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="All Items"
                                        value={postData.labels.all_items || ''}
                                        onChange={(e:any) => handleChange('labels.all_items', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Edit Item"
                                        value={postData.labels.edit_item || ''}
                                        onChange={(e:any) => handleChange('labels.edit_item', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="View Item"
                                        value={postData.labels.view_item || ''}
                                        onChange={(e:any) => handleChange('labels.view_item', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="View Items"
                                        value={postData.labels.view_items || ''}
                                        onChange={(e:any) => handleChange('labels.view_items', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Add New Item"
                                        value={postData.labels.add_new_item || ''}
                                        onChange={(e:any) => handleChange('labels.add_new_item', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Add New"
                                        value={postData.labels.add_new || ''}
                                        onChange={(e:any) => handleChange('labels.add_new', e.target.value)}
                                    />
                                    {/* New Item field - now only one number field */}
                                    <LabelledTextInput
                                        label="New Item"
                                        value={postData.labels.new_item || ''}
                                        onChange={(e:any) => handleChange('labels.new_item', e.target.value)}
                                        type="number"
                                    />

                                    {/* Switch fields using the new component */}
                                    <LabelledTextInput
                                        label="Parent Item Prefix"
                                        checked={postData.labels.parentItemPrefix || false}
                                        onChange={(e:any) => handleChange('parentItemPrefix', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Search Items"
                                        checked={postData.labels.search_items}
                                        onChange={(e:any) => handleChange('search_items', e.target.value)}
                                    />

                                    <LabelledTextInput
                                        label="No Items Found"
                                        value={postData.labels.not_found || ''}
                                        onChange={(e:any) => handleChange('not_found', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="No Items Found in Trash"
                                        value={postData.labels.not_found_in_trash || ''}
                                        onChange={(e:any) => handleChange('not_found_in_trash', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Archives Nav Menu"
                                        value={postData.labels.archivesNavMenu || ''}
                                        onChange={(e:any) => handleChange('archivesNavMenu', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Attributes Meta Box"
                                        value={postData.labels.attributesMetaBox || ''}
                                        onChange={(e:any) => handleChange('attributesMetaBox', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Featured Image Meta Box"
                                        value={postData.labels.featured_image || ''}
                                        onChange={(e:any) => handleChange('featured_image', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Set Featured Image"
                                        value={postData.labels.set_featured_image || ''}
                                        onChange={(e:any) => handleChange('set_featured_image', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Remove Featured Image"
                                        value={postData.labels.remove_featured_image || ''}
                                        onChange={(e:any) => handleChange('remove_featured_image', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Use Featured Image"
                                        value={postData.labels.use_featured_image || ''}
                                        onChange={(e:any) => handleChange('use_featured_image', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Insert Into Media Button"
                                        value={postData.labels.insertIntoMediaButton || ''}
                                        onChange={(e:any) => handleChange('insertIntoMediaButton', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Upload To This Item"
                                        value={postData.labels.uploaded_to_this_item || ''}
                                        onChange={(e:any) => handleChange('uploaded_to_this_item', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Filter Items List"
                                        value={postData.labels.filter_items_list || ''}
                                        onChange={(e:any) => handleChange('filter_items_list', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Filter Items By Date"
                                        value={postData.labels.filterItemsByDate || ''}
                                        onChange={(e:any) => handleChange('filterItemsByDate', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Items List Navigation"
                                        value={postData.labels.items_list_navigation || ''}
                                        onChange={(e:any) => handleChange('items_list_navigation', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Items List"
                                        value={postData.labels.items_list || ''}
                                        onChange={(e:any) => handleChange('items_list', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Item Published"
                                        value={postData.labels.item_published || ''}
                                        onChange={(e:any) => handleChange('item_published', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Item Published Privately"
                                        value={postData.labels.item_published_privately || ''}
                                        onChange={(e:any) => handleChange('item_published_privately', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Item Reverted To Draft"
                                        value={postData.labels.item_reverted_to_draft || ''}
                                        onChange={(e:any) => handleChange('item_reverted_to_draft', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Item Scheduled"
                                        value={postData.labels.item_scheduled || ''}
                                        onChange={(e:any) => handleChange('item_scheduled', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Item Upload"
                                        value={postData.labels.itemUpload || ''}
                                        onChange={(e:any) => handleChange('itemUpload', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Item Link"
                                        value={postData.labels.item_link || ''}
                                        onChange={(e:any) => handleChange('item_link', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Item Link Description"
                                        value={postData.labels.item_link_description || ''}
                                        onChange={(e:any) => handleChange('item_link_description', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Title Placeholder"
                                        value={postData.labels.title_placeholder || ''}
                                        onChange={(e:any) => handleChange('title_placeholder', e.target.value)}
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
                                    {/* Use LabelledSwitchField for consistent alignment */}
                                    <LabelledSwitchField
                                        label="Show In UI"
                                        checked={postData.show_ui}
                                        onChange={(e:any) => handleChange('show_ui', e.target.checked)}
                                    />
                                    {postData.show_ui && (
                                    <>
                                        <LabelledSwitchField
                                            label="Show In Admin Menu"
                                            checked={postData.show_in_menu}
                                            onChange={(e: any) => handleChange('show_in_menu', e.target.checked)}
                                        />

                                        {postData.show_in_menu && (
                                        <>
                                            <LabelledTextInput
                                                label="Admin Menu Parent"
                                                value={postData.adminMenuParent || ''}
                                                onChange={(e:any) => handleChange('adminMenuParent', e.target.value)}
                                            />
                                            <LabelledTextInput
                                                label="Menu Position"
                                                value={postData.menu_position || ''}
                                                onChange={(e:any) => handleChange('menu_position', e.target.value)}
                                            />
                                            <LabelledTextInput
                                                label="Menu Icon"
                                                value={postData.menu_icon || ''}
                                                onChange={(e:any) => handleChange('menu_icon', e.target.value)}
                                            />
                                        </>
                                        )}
                                        <LabelledTextInput
                                            label="Custom Meta Box Callback"
                                            value={postData.customMetaBoxCallback || ''}
                                            onChange={(e:any) => handleChange('customMetaBoxCallback', e.target.value)}
                                        />
                                        <LabelledSwitchField
                                            label="Show In Admin Bar"
                                            checked={postData.show_in_admin_bar}
                                            onChange={(e:any) => handleChange('show_in_admin_bar', e.target.checked)}
                                        />
                                        </>
                                    )}
                                    <LabelledSwitchField
                                        label="Appearance Menus Support"
                                        checked={postData.appearanceMenusSupport}
                                        onChange={(e:any) => handleChange('appearanceMenusSupport', e.target.checked)}
                                    />

                                    <LabelledSwitchField
                                        label="Exclude From Search"
                                        checked={postData.exclude_from_search || false}
                                        onChange={(e:any) => handleChange('exclude_from_search', e.target.checked)}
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
                                        value={postData.permalinkRewrite || permalinkRewriteOptions[0]}
                                        onChange={(selectedOption: any) =>
                                            handleChange('permalinkRewrite', selectedOption)
                                        }
                                        options={permalinkRewriteOptions}
                                    />
                                    {postData.permalinkRewrite?.value === 'custompermalink' && (
                                        <LabelledTextInput
                                            label="URL Slug"
                                            value={postData.rewrite.slug || ''}
                                            onChange={(e:any) => handleChange('rewrite.slug', e.target.value)}
                                        />
                                    )}

                                    {postData.permalinkRewrite?.value !== 'nopermalink' && (
                                    <>
                                    <LabelledSwitchField
                                        label="Front URL Prefix"
                                        checked={postData.rewrite.with_front}
                                        onChange={(e:any) => handleChange('with_front', e.target.checked)}
                                    />
                                    <LabelledSwitchField
                                        label="Feed URL"
                                        checked={postData.rewrite.feeds}
                                        onChange={(e:any) => handleChange('feeds', e.target.checked)}
                                    />
                                    <LabelledSwitchField
                                        label="Pagination"
                                        checked={postData.rewrite.pages}
                                        onChange={(e:any) => handleChange('pages', e.target.checked)}
                                    />
                                    </>
                                    )}

                                    <LabelledSwitchField
                                        label="Archive"
                                        checked={postData.has_archive}
                                        onChange={(e:any) => handleChange('has_archive', e.target.checked)}
                                    />
                                    <LabelledSwitchField
                                        label="Publicly Queryable"
                                        checked={postData.publicly_queryable}
                                        onChange={(e:any) => handleChange('publicly_queryable', e.target.checked)}
                                    />
                                    <LabelledSelectField
                                        label="Query Variable Support"
                                        value={postData.queryVariableSupport || queryVariableSupportOptions[0]}
                                        onChange={(selectedOption: any) =>
                                            handleChange('queryVariableSupport', selectedOption)
                                        }
                                        options={queryVariableSupportOptions}
                                    />


                                    {postData.queryVariableSupport?.value === 'customqueryvariable' && (
                                        <LabelledTextInput
                                            label="Query Variable"
                                            value={postData.query_var || ''}
                                            onChange={(e:any) => handleChange('query_var', e.target.value)}
                                        />
                                    )}
                                </Box>
                            </AccordionDetails>
                        </Accordion>

                        {/* Permissions Accordion */}
                        <Accordion elevation={0} sx={{ border: '1px solid #ddd', mb: 1, '&:before': { display: 'none' }, borderRadius: 1 }}>
                            <AccordionSummary
                                expandIcon={<ExpandMoreIcon />}
                                aria-controls="permissions-content"
                                id="permissions-header"
                            >
                                <Typography variant="subtitle1" sx={{ fontWeight: 'medium' }}>Permissions</Typography>
                            </AccordionSummary>
                            <AccordionDetails>
                                <Box sx={{ border: '1px solid #e0e0e0', borderRadius: 1, p: 2 }}>
                                    <LabelledSwitchField
                                        label="Rename Capabilities"
                                        checked={postData.rename_capabilities}
                                        onChange={(e:any) => handleChange('rename_capabilities', e.target.checked)}
                                    />
                                    {postData.rename_capabilities && (
                                        <>
                                        <LabelledTextInput
                                            label="Singular Capability Name"
                                            value={postData.singularCapability || 'post'}
                                            onChange={(e:any) => handleChange('singularCapability', e.target.value)}
                                        />
                                        <LabelledTextInput
                                            label="Plural Capability Name"
                                            value={postData.pluralCapability || 'post'}
                                            onChange={(e:any) => handleChange('pluralCapability', e.target.value)}
                                        />
                                        </>
                                    )}

                                    <LabelledSwitchField
                                        label="Can Export"
                                        checked={postData.can_export}
                                        onChange={(e:any) => handleChange('can_export', e.target.checked)}
                                    />
                                    <LabelledSwitchField
                                        label="Delete With User"
                                        checked={postData.delete_with_user}
                                        onChange={(e:any) => handleChange('delete_with_user', e.target.checked)}
                                    />
                                </Box>
                            </AccordionDetails>
                        </Accordion>

                        {/* REST API Accordion */}
                        <Accordion elevation={0} sx={{ border: '1px solid #ddd', mb: 1, '&:before': { display: 'none' }, borderRadius: 1 }}>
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
                                        checked={postData.showInRestApi}
                                        onChange={(e:any) => handleChange('showInRestApi', e.target.checked)}
                                    />
                                    {postData.showInRestApi && (
                                        <>
                                        <LabelledTextInput
                                            label="Base URL"
                                            value={postData.baseUrl}
                                            onChange={(e:any) => handleChange('baseUrl', e.target.value)}
                                        />
                                        <LabelledTextInput
                                            label="Namespace Route"
                                            value={postData.namespaceRoute}
                                            onChange={(e:any) => handleChange('namespaceRoute', e.target.value)}
                                        />
                                        <LabelledTextInput
                                            label="Controller Class"
                                            value={postData.controllerClass}
                                            onChange={(e:any) => handleChange('controllerClass', e.target.value)}
                                        />
                                        </>
                                    )}
                                </Box>
                            </AccordionDetails>
                        </Accordion>
                    </Box>
                )}

                {/* Save Button at the bottom right */}
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3, pr: 2 }}>
                    <Button variant="contained" color="primary" onClick={handleSave}>
                        Save
                    </Button>
                </Box>
            </Box>
        </Box>
    );
}

export default PostType;
