import { useState, useCallback, useEffect } from 'react';
import { toast } from 'react-toastify';
import {
    Box,
    Typography,
    TextField,
    FormControlLabel,
    Switch,
    Divider,

    Checkbox,
    Button,
    FormControl,
    Select,
    MenuItem,
    Tabs,
    Tab
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { styled } from '@mui/material/styles';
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

const CustomIOSSwitch = styled(Switch)(({ theme }) => ({
    width: 38, // Reduced from 44
    height: 20, // Reduced from 24
    padding: 0,
    '& .MuiSwitch-switchBase': {
        padding: 0,
        margin: 2,
        transitionDuration: '300ms',
        '&.Mui-checked': {
            transform: 'translateX(18px)', // Adjusted for smaller width
            color: '#fff',
            '& + .MuiSwitch-track': {
                backgroundColor: '#2563eb', // Vibrant blue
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
        width: 16, // Reduced from 20
        height: 16, // Reduced from 20
    },
    '& .MuiSwitch-track': {
        borderRadius: 20 / 2, // Adjusted for smaller height
        backgroundColor: theme.palette.mode === 'light' ? '#E9E9EA' : '#39393D',
        opacity: 1,
        transition: theme.transitions.create(['background-color'], {
            duration: 500,
        }),
    },
}));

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
    const [activeTab, setActiveTab] = useState(0);

    const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
        setActiveTab(newValue);
    };
    const [errors, setErrors] = React.useState({
        pluralLabel: false,
        singularLabel: false,
        post_type: false
    });
    const [showCustomInput, setShowCustomInput] = useState(false);
    const [newCustomSupportLabel, setNewCustomSupportLabel] = useState('');
    const [taxonomiesOptions, setTaxonomiesOptions] = useState<any>([]);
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
        formData.set('action', 'sendCPTIdAction');
        formData.set('securekey', nonce);
        formData.set('post_id', postId);
        formData.set('action_type', 'edit');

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
                setTaxonomiesOptions(data.data);
            } else {
                console.error("Failed to fetch taxonomy options:", data.data);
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
                toast.success('Post type saved successfully!');
            } else {
                console.error('Failed to save post type:', data.data);
            }
        } catch (err) {
            console.error('AJAX error:', err);
        }
    };


    return (
        <Box sx={{ minHeight: '65vh' }}>
            <Box sx={{ p: 3 }}>
                <Box mb={4} sx={{ border: '1px solid #e0e0e0', borderRadius: '12px', overflow: 'hidden', p: 2 }}>
                    <Box sx={{ width: '50%' }}>
                        <LabelledTextInput
                            label="Plural label"
                            value={postData.pluralLabel}
                            error={errors.pluralLabel}
                            required
                            helperText={errors.pluralLabel ? 'This field is required' : ''}
                            onChange={(e: any) => handleChange('pluralLabel', e.target.value)}
                            onBlur={(e: any) => handleBlur("pluralLabel", e.target.value)}
                        />
                    </Box> <Box sx={{ width: '50%' }}>
                        <LabelledTextInput
                            label="Singular label"
                            value={postData.singularLabel}
                            error={errors.singularLabel}
                            required
                            helperText={errors.singularLabel ? 'This field is required' : ''}
                            onChange={(e: any) => handleChange('singularLabel', e.target.value)}
                            onBlur={(e: any) => handleBlur("singularLabel", e.target.value)}
                        /></Box>
                    <Box sx={{ width: '50%' }}>
                        <LabelledTextInput
                            label="Post Type Key"
                            value={postData.post_type || ''}
                            error={errors.post_type}
                            required
                            helperText={errors.post_type ? 'This field is required' : ''}
                            description="Lower case letters, underscores and dashes only, Max 20 characters."
                            onChange={(e: any) => handleChange('post_type', e.target.value)}
                        />
                        <LabelledMultiSelectField
                            label="Taxonomies"
                            value={postData.taxonomies}
                            onChange={(newValue: any) => handleChange('taxonomies', newValue)}
                            options={taxonomiesOptions}
                            description="Select existing taxonomies to classify items of the post type."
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
                            checked={postData.public || false}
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
                            checked={postData.hierarchical || false}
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
                            checked={postData.advanced_configuration || false}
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
                {postData.advanced_configuration && (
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
                                <Tab label="REST API" />
                            </Tabs>
                        </Box>

                        <Box sx={{ p: 0 }}>
                            {/* Panel 0: General */}
                            {activeTab === 0 && (
                                <Box sx={{ border: '0px solid #e4e7ec', borderRadius: 0, overflow: 'hidden', bgcolor: '#fff' }}>
                                    {/* ── SUPPORTS ROW ── */}
                                    <Box sx={{ display: 'flex', alignItems: 'flex-start', py: 3, px: 3, gap: 4 }}>
                                        <Box sx={{ width: '220px', minWidth: '220px', flexShrink: 0 }}>
                                            <Typography sx={{ fontWeight: 700, fontSize: '0.72rem', letterSpacing: '0.08em', color: '#374151', textTransform: 'uppercase', mb: 0.75 }}>
                                                Supports
                                            </Typography>
                                        </Box>
                                        <Box sx={{ flex: 1, border: '1px solid #e4e7ec', backgroundColor: '#F8FAFC', borderRadius: '8px', p: 2 }}>
                                            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px 16px', mb: 1.5 }}>
                                                {Object.keys(postData.supports).map((key) => {
                                                    const displayLabel = PREDEFINED_SUPPORT_LABELS[key] || key;
                                                    return (
                                                        <FormControlLabel
                                                            key={key}
                                                            control={
                                                                <Checkbox
                                                                    checked={postData.supports[key]}
                                                                    onChange={(e: any) => handleChange(`supports.${key}`, e.target.checked)}
                                                                    size="small"
                                                                    sx={{ '&.Mui-checked': { color: '#2563eb' }, p: '5px' }}
                                                                />
                                                            }
                                                            label={<Typography variant="body2" sx={{ color: '#1f2937' }}>{displayLabel}</Typography>}
                                                            sx={{ m: 0 }}
                                                        />
                                                    );
                                                })}
                                            </Box>
                                            {!showCustomInput ? (
                                                <Typography
                                                    variant="body2"
                                                    color="primary"
                                                    sx={{ mt: 0.5, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', fontWeight: 500, color: '#2563eb' }}
                                                    onClick={() => setShowCustomInput(true)}
                                                >
                                                    <AddCircleOutlineIcon sx={{ mr: 0.5, fontSize: '1rem' }} /> Add Custom Support Field
                                                </Typography>
                                            ) : (
                                                <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                                                    <TextField
                                                        fullWidth
                                                        size="small"
                                                        label="Custom Support Label"
                                                        value={newCustomSupportLabel}
                                                        onChange={(e: any) => setNewCustomSupportLabel(e.target.value)}
                                                        onKeyPress={(e: any) => {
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
                                    </Box>
                                    <Divider />
                                    {/* ── DESCRIPTION ROW ── */}
                                    <Box sx={{ display: 'flex', alignItems: 'flex-start', py: 3, px: 3, gap: 4 }}>
                                        <Box sx={{ width: '220px', minWidth: '220px', flexShrink: 0 }}>
                                            <Typography sx={{ fontWeight: 700, fontSize: '0.72rem', letterSpacing: '0.08em', color: '#374151', textTransform: 'uppercase', mb: 0.75 }}>
                                                Description
                                            </Typography>
                                        </Box>
                                        <Box sx={{ flex: 1 }}>
                                            <TextField
                                                fullWidth
                                                multiline
                                                rows={4}
                                                variant="outlined"
                                                placeholder="Enter a description..."
                                                value={postData.description}
                                                onChange={(e: any) => handleChange('description', e.target.value)}
                                                sx={{ backgroundColor: '#F8FAFC', '& .MuiOutlinedInput-root': { borderRadius: '8px', fontSize: '0.875rem' } }}
                                            />
                                        </Box>
                                    </Box>
                                    <Divider />
                                    {/* ── ACTIVE ROW ── */}
                                    <Box sx={{ display: 'flex', alignItems: 'flex-start', py: 3, px: 3, gap: 4 }}>
                                        <Box sx={{ width: '220px', minWidth: '220px', flexShrink: 0 }}>
                                            <Typography sx={{ fontWeight: 700, fontSize: '0.72rem', letterSpacing: '0.08em', color: '#374151', textTransform: 'uppercase', mb: 0.75 }}>
                                                Active
                                            </Typography>
                                        </Box>
                                        <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', gap: 1.5, pt: 0.5 }}>
                                            <CustomIOSSwitch
                                                checked={postData.active}
                                                onChange={(e: any) => handleChange('active', e.target.checked)}
                                            />
                                            <Typography variant="body2" sx={{ fontWeight: 600, color: postData.active ? '#2563eb' : '#9ca3af' }}>
                                                {postData.active ? 'Enabled' : 'Disabled'}
                                            </Typography>
                                        </Box>
                                    </Box>
                                </Box>
                            )}

                            {/* Panel 1: Labels */}
                            {activeTab === 1 && (
                                <Box sx={{ border: '0px solid #e0e0e0', borderRadius: 0, p: 3, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 3 }}>
                                    <LabelledTextInput
                                        label="Menu Name"
                                        value={postData.labels.menu_name || ''}
                                        onChange={(e: any) => handleChange('labels.menu_name', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="All Items"
                                        value={postData.labels.all_items || ''}
                                        onChange={(e: any) => handleChange('labels.all_items', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Edit Item"
                                        value={postData.labels.edit_item || ''}
                                        onChange={(e: any) => handleChange('labels.edit_item', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="View Item"
                                        value={postData.labels.view_item || ''}
                                        onChange={(e: any) => handleChange('labels.view_item', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="View Items"
                                        value={postData.labels.view_items || ''}
                                        onChange={(e: any) => handleChange('labels.view_items', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Add New Item"
                                        value={postData.labels.add_new_item || ''}
                                        onChange={(e: any) => handleChange('labels.add_new_item', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Add New"
                                        value={postData.labels.add_new || ''}
                                        onChange={(e: any) => handleChange('labels.add_new', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="New Item"
                                        value={postData.labels.new_item || ''}
                                        onChange={(e: any) => handleChange('labels.new_item', e.target.value)}
                                        type="number"
                                    />
                                    <LabelledTextInput
                                        label="Parent Item Prefix"
                                        checked={postData.labels.parentItemPrefix || false}
                                        onChange={(e: any) => handleChange('parentItemPrefix', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Search Items"
                                        checked={postData.labels.search_items}
                                        onChange={(e: any) => handleChange('search_items', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="No Items Found"
                                        value={postData.labels.not_found || ''}
                                        onChange={(e: any) => handleChange('not_found', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="No Items Found in Trash"
                                        value={postData.labels.not_found_in_trash || ''}
                                        onChange={(e: any) => handleChange('not_found_in_trash', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Archives Nav Menu"
                                        value={postData.labels.archivesNavMenu || ''}
                                        onChange={(e: any) => handleChange('archivesNavMenu', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Attributes Meta Box"
                                        value={postData.labels.attributesMetaBox || ''}
                                        onChange={(e: any) => handleChange('attributesMetaBox', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Featured Image Meta Box"
                                        value={postData.labels.featured_image || ''}
                                        onChange={(e: any) => handleChange('featured_image', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Set Featured Image"
                                        value={postData.labels.set_featured_image || ''}
                                        onChange={(e: any) => handleChange('set_featured_image', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Remove Featured Image"
                                        value={postData.labels.remove_featured_image || ''}
                                        onChange={(e: any) => handleChange('remove_featured_image', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Use Featured Image"
                                        value={postData.labels.use_featured_image || ''}
                                        onChange={(e: any) => handleChange('use_featured_image', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Insert Into Media Button"
                                        value={postData.labels.insertIntoMediaButton || ''}
                                        onChange={(e: any) => handleChange('insertIntoMediaButton', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Upload To This Item"
                                        value={postData.labels.uploaded_to_this_item || ''}
                                        onChange={(e: any) => handleChange('uploaded_to_this_item', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Filter Items List"
                                        value={postData.labels.filter_items_list || ''}
                                        onChange={(e: any) => handleChange('filter_items_list', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Filter Items By Date"
                                        value={postData.labels.filterItemsByDate || ''}
                                        onChange={(e: any) => handleChange('filterItemsByDate', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Items List Navigation"
                                        value={postData.labels.items_list_navigation || ''}
                                        onChange={(e: any) => handleChange('items_list_navigation', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Items List"
                                        value={postData.labels.items_list || ''}
                                        onChange={(e: any) => handleChange('items_list', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Item Published"
                                        value={postData.labels.item_published || ''}
                                        onChange={(e: any) => handleChange('item_published', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Item Published Privately"
                                        value={postData.labels.item_published_privately || ''}
                                        onChange={(e: any) => handleChange('item_published_privately', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Item Reverted To Draft"
                                        value={postData.labels.item_reverted_to_draft || ''}
                                        onChange={(e: any) => handleChange('item_reverted_to_draft', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Item Scheduled"
                                        value={postData.labels.item_scheduled || ''}
                                        onChange={(e: any) => handleChange('item_scheduled', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Item Upload"
                                        value={postData.labels.itemUpload || ''}
                                        onChange={(e: any) => handleChange('itemUpload', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Item Link"
                                        value={postData.labels.item_link || ''}
                                        onChange={(e: any) => handleChange('item_link', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Item Link Description"
                                        value={postData.labels.item_link_description || ''}
                                        onChange={(e: any) => handleChange('item_link_description', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Title Placeholder"
                                        value={postData.labels.title_placeholder || ''}
                                        onChange={(e: any) => handleChange('title_placeholder', e.target.value)}
                                    />
                                </Box>
                            )}

                            {/* Panel 2: Visibility */}
                            {activeTab === 2 && (
                                <Box sx={{ px: 3, py: 2.5, display: 'flex', flexDirection: 'column', gap: 2 }}>

                                    {/* Show In UI toggle */}
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                        <CustomIOSSwitch
                                            checked={postData.show_ui}
                                            onChange={(e: any) => handleChange('show_ui', e.target.checked)}
                                        />
                                        <Typography variant="body2" sx={{ fontWeight: 500, color: '#1f2937' }}>Show In UI</Typography>
                                    </Box>

                                    {postData.show_ui && (
                                        <>
                                            {/* Show In Admin Menu toggle */}
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                                <CustomIOSSwitch
                                                    checked={postData.show_in_menu}
                                                    onChange={(e: any) => handleChange('show_in_menu', e.target.checked)}
                                                />
                                                <Typography variant="body2" sx={{ fontWeight: 500, color: '#1f2937' }}>Show In Admin Menu</Typography>
                                            </Box>

                                            {postData.show_in_menu && (
                                                <>
                                                    {/* Admin Menu Parent + Menu Position side by side */}
                                                    <Box sx={{ display: 'flex', gap: 2 }}>
                                                        <Box sx={{ flex: 1 }}>
                                                            <Typography variant="body2" sx={{ fontWeight: 500, mb: 0.75, color: '#374151' }}>Admin Menu Parent</Typography>
                                                            <TextField
                                                                fullWidth
                                                                size="small"
                                                                placeholder="e.g. edit.php"
                                                                value={postData.adminMenuParent || ''}
                                                                onChange={(e: any) => handleChange('adminMenuParent', e.target.value)}
                                                                sx={{ bgcolor: '#F8FAFC', '& .MuiOutlinedInput-root': { borderRadius: '8px', fontSize: '0.875rem' } }}
                                                            />
                                                        </Box>
                                                        <Box sx={{ flex: 1 }}>
                                                            <Typography variant="body2" sx={{ fontWeight: 500, mb: 0.75, color: '#374151' }}>Menu Position</Typography>
                                                            <TextField
                                                                fullWidth
                                                                size="small"
                                                                placeholder="e.g. 5"
                                                                value={postData.menu_position || ''}
                                                                onChange={(e: any) => handleChange('menu_position', e.target.value)}
                                                                sx={{ bgcolor: '#F8FAFC', '& .MuiOutlinedInput-root': { borderRadius: '8px', fontSize: '0.875rem' } }}
                                                            />
                                                        </Box>
                                                    </Box>

                                                    {/* Menu Icon full width */}
                                                    <Box>
                                                        <Typography variant="body2" sx={{ fontWeight: 500, mb: 0.75, color: '#374151' }}>Menu Icon</Typography>
                                                        <TextField
                                                            fullWidth
                                                            size="small"
                                                            placeholder="dashicons-admin-post"
                                                            value={postData.menu_icon || ''}
                                                            onChange={(e: any) => handleChange('menu_icon', e.target.value)}
                                                            sx={{ bgcolor: '#F8FAFC', '& .MuiOutlinedInput-root': { borderRadius: '8px', fontSize: '0.875rem' } }}
                                                        />
                                                    </Box>
                                                </>
                                            )}

                                            {/* Custom Meta Box Callback */}
                                            <Box>
                                                <Typography variant="body2" sx={{ fontWeight: 500, mb: 0.75, color: '#374151' }}>Custom Meta Box Callback</Typography>
                                                <TextField
                                                    fullWidth
                                                    size="small"
                                                    placeholder="Enter function name..."
                                                    value={postData.customMetaBoxCallback || ''}
                                                    onChange={(e: any) => handleChange('customMetaBoxCallback', e.target.value)}
                                                    sx={{ bgcolor: '#F8FAFC', fontFamily: 'monospace', '& .MuiOutlinedInput-root': { borderRadius: '8px', fontSize: '0.875rem', fontFamily: 'monospace' } }}
                                                />
                                            </Box>

                                            {/* Show In Admin Bar toggle */}
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                                <CustomIOSSwitch
                                                    checked={postData.show_in_admin_bar}
                                                    onChange={(e: any) => handleChange('show_in_admin_bar', e.target.checked)}
                                                />
                                                <Typography variant="body2" sx={{ fontWeight: 500, color: '#1f2937' }}>Show In Admin Bar</Typography>
                                            </Box>
                                        </>
                                    )}

                                    {/* Appearance Menus Support toggle */}
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                        <CustomIOSSwitch
                                            checked={postData.appearanceMenusSupport}
                                            onChange={(e: any) => handleChange('appearanceMenusSupport', e.target.checked)}
                                        />
                                        <Typography variant="body2" sx={{ fontWeight: 500, color: '#1f2937' }}>Appearance Menus Support</Typography>
                                    </Box>

                                    {/* Exclude From Search toggle */}
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                        <CustomIOSSwitch
                                            checked={postData.exclude_from_search || false}
                                            onChange={(e: any) => handleChange('exclude_from_search', e.target.checked)}
                                        />
                                        <Typography variant="body2" sx={{ fontWeight: 500, color: '#1f2937' }}>Exclude From Search</Typography>
                                    </Box>

                                </Box>
                            )}


                            {/* Panel 3: URLs */}
                            {activeTab === 3 && (
                                <Box sx={{ px: 3, py: 2.5, display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                                    <Box>
                                        <Typography variant="body2" sx={{ fontWeight: 500, mb: 0.75, color: '#374151' }}>Permalink Rewrite</Typography>
                                        <FormControl fullWidth size="small">
                                            <Select
                                                value={postData.permalinkRewrite?.value || permalinkRewriteOptions[0].value}
                                                onChange={(e: any) => {
                                                    const selected = permalinkRewriteOptions.find((opt: any) => opt.value === e.target.value);
                                                    handleChange('permalinkRewrite', selected);
                                                }}
                                                sx={{ bgcolor: '#F8FAFC', '& .MuiOutlinedInput-root': { borderRadius: '8px', fontSize: '0.875rem' } }}
                                            >
                                                {permalinkRewriteOptions.map((option: any) => (
                                                    <MenuItem key={option.value} value={option.value}>
                                                        {option.label}
                                                    </MenuItem>
                                                ))}
                                            </Select>
                                        </FormControl>
                                    </Box>

                                    {postData.permalinkRewrite?.value === 'custompermalink' && (
                                        <Box>
                                            <Typography variant="body2" sx={{ fontWeight: 500, mb: 0.75, color: '#374151' }}>URL Slug</Typography>
                                            <TextField
                                                fullWidth
                                                size="small"
                                                placeholder="Enter URL slug..."
                                                value={postData.rewrite.slug || ''}
                                                onChange={(e: any) => handleChange('rewrite.slug', e.target.value)}
                                                sx={{ bgcolor: '#F8FAFC', '& .MuiOutlinedInput-root': { borderRadius: '8px', fontSize: '0.875rem' } }}
                                            />
                                        </Box>
                                    )}

                                    {postData.permalinkRewrite?.value !== 'nopermalink' && (
                                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, my: 0.5 }}>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                                <CustomIOSSwitch
                                                    checked={postData.rewrite.with_front}
                                                    onChange={(e: any) => handleChange('rewrite.with_front', e.target.checked)}
                                                />
                                                <Typography variant="body2" sx={{ fontWeight: 500, color: '#1f2937' }}>Front URL Prefix</Typography>
                                            </Box>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                                <CustomIOSSwitch
                                                    checked={postData.rewrite.feeds}
                                                    onChange={(e: any) => handleChange('rewrite.feeds', e.target.checked)}
                                                />
                                                <Typography variant="body2" sx={{ fontWeight: 500, color: '#1f2937' }}>Feed URL</Typography>
                                            </Box>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                                <CustomIOSSwitch
                                                    checked={postData.rewrite.pages}
                                                    onChange={(e: any) => handleChange('rewrite.pages', e.target.checked)}
                                                />
                                                <Typography variant="body2" sx={{ fontWeight: 500, color: '#1f2937' }}>Pagination</Typography>
                                            </Box>
                                        </Box>
                                    )}

                                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                            <CustomIOSSwitch
                                                checked={postData.has_archive}
                                                onChange={(e: any) => handleChange('has_archive', e.target.checked)}
                                            />
                                            <Typography variant="body2" sx={{ fontWeight: 500, color: '#1f2937' }}>Archive</Typography>
                                        </Box>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                            <CustomIOSSwitch
                                                checked={postData.publicly_queryable}
                                                onChange={(e: any) => handleChange('publicly_queryable', e.target.checked)}
                                            />
                                            <Typography variant="body2" sx={{ fontWeight: 500, color: '#1f2937' }}>Publicly Queryable</Typography>
                                        </Box>
                                    </Box>

                                    <Box>
                                        <Typography variant="body2" sx={{ fontWeight: 500, mb: 0.75, color: '#374151' }}>Query Variable Support</Typography>
                                        <FormControl fullWidth size="small">
                                            <Select
                                                value={postData.queryVariableSupport?.value || queryVariableSupportOptions[0].value}
                                                onChange={(e: any) => {
                                                    const selected = queryVariableSupportOptions.find((opt: any) => opt.value === e.target.value);
                                                    handleChange('queryVariableSupport', selected);
                                                }}
                                                sx={{ bgcolor: '#F8FAFC', '& .MuiOutlinedInput-root': { borderRadius: '8px', fontSize: '0.875rem' } }}
                                            >
                                                {queryVariableSupportOptions.map((option: any) => (
                                                    <MenuItem key={option.value} value={option.value}>
                                                        {option.label}
                                                    </MenuItem>
                                                ))}
                                            </Select>
                                        </FormControl>
                                    </Box>

                                    {postData.queryVariableSupport?.value === 'customqueryvariable' && (
                                        <Box>
                                            <Typography variant="body2" sx={{ fontWeight: 500, mb: 0.75, color: '#374151' }}>Query Variable</Typography>
                                            <TextField
                                                fullWidth
                                                size="small"
                                                placeholder="Enter query variable..."
                                                value={postData.query_var || ''}
                                                onChange={(e: any) => handleChange('query_var', e.target.value)}
                                                sx={{ bgcolor: '#F8FAFC', '& .MuiOutlinedInput-root': { borderRadius: '8px', fontSize: '0.875rem' } }}
                                            />
                                        </Box>
                                    )}
                                </Box>
                            )}

                            {/* Panel 4: Permissions */}
                            {activeTab === 4 && (
                                <Box sx={{ px: 3, py: 2.5, display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                        <CustomIOSSwitch
                                            checked={postData.rename_capabilities}
                                            onChange={(e: any) => handleChange('rename_capabilities', e.target.checked)}
                                        />
                                        <Typography variant="body2" sx={{ fontWeight: 500, color: '#1f2937' }}>Rename Capabilities</Typography>
                                    </Box>

                                    {postData.rename_capabilities && (
                                        <>
                                            <Box>
                                                <Typography variant="body2" sx={{ fontWeight: 500, mb: 0.75, color: '#374151' }}>Singular Capability Name</Typography>
                                                <TextField
                                                    fullWidth
                                                    size="small"
                                                    placeholder="e.g. post"
                                                    value={postData.singularCapability || 'post'}
                                                    onChange={(e: any) => handleChange('singularCapability', e.target.value)}
                                                    sx={{ bgcolor: '#F8FAFC', '& .MuiOutlinedInput-root': { borderRadius: '8px', fontSize: '0.875rem' } }}
                                                />
                                            </Box>
                                            <Box>
                                                <Typography variant="body2" sx={{ fontWeight: 500, mb: 0.75, color: '#374151' }}>Plural Capability Name</Typography>
                                                <TextField
                                                    fullWidth
                                                    size="small"
                                                    placeholder="e.g. posts"
                                                    value={postData.pluralCapability || 'post'}
                                                    onChange={(e: any) => handleChange('pluralCapability', e.target.value)}
                                                    sx={{ bgcolor: '#F8FAFC', '& .MuiOutlinedInput-root': { borderRadius: '8px', fontSize: '0.875rem' } }}
                                                />
                                            </Box>
                                        </>
                                    )}

                                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                            <CustomIOSSwitch
                                                checked={postData.can_export}
                                                onChange={(e: any) => handleChange('can_export', e.target.checked)}
                                            />
                                            <Typography variant="body2" sx={{ fontWeight: 500, color: '#1f2937' }}>Can Export</Typography>
                                        </Box>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                            <CustomIOSSwitch
                                                checked={postData.delete_with_user}
                                                onChange={(e: any) => handleChange('delete_with_user', e.target.checked)}
                                            />
                                            <Typography variant="body2" sx={{ fontWeight: 500, color: '#1f2937' }}>Delete With User</Typography>
                                        </Box>
                                    </Box>
                                </Box>
                            )}

                            {/* Panel 5: REST API */}
                            {activeTab === 5 && (
                                <Box sx={{ px: 3, py: 2.5, display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                        <CustomIOSSwitch
                                            checked={postData.showInRestApi}
                                            onChange={(e: any) => handleChange('showInRestApi', e.target.checked)}
                                        />
                                        <Typography variant="body2" sx={{ fontWeight: 500, color: '#1f2937' }}>Show in REST API</Typography>
                                    </Box>

                                    {postData.showInRestApi && (
                                        <>
                                            <Box>
                                                <Typography variant="body2" sx={{ fontWeight: 500, mb: 0.75, color: '#374151' }}>Base URL</Typography>
                                                <TextField
                                                    fullWidth
                                                    size="small"
                                                    placeholder="Enter base URL..."
                                                    value={postData.baseUrl}
                                                    onChange={(e: any) => handleChange('baseUrl', e.target.value)}
                                                    sx={{ bgcolor: '#F8FAFC', '& .MuiOutlinedInput-root': { borderRadius: '8px', fontSize: '0.875rem' } }}
                                                />
                                            </Box>
                                            <Box>
                                                <Typography variant="body2" sx={{ fontWeight: 500, mb: 0.75, color: '#374151' }}>Namespace Route</Typography>
                                                <TextField
                                                    fullWidth
                                                    size="small"
                                                    placeholder="e.g. wp/v2"
                                                    value={postData.namespaceRoute}
                                                    onChange={(e: any) => handleChange('namespaceRoute', e.target.value)}
                                                    sx={{ bgcolor: '#F8FAFC', '& .MuiOutlinedInput-root': { borderRadius: '8px', fontSize: '0.875rem' } }}
                                                />
                                            </Box>
                                            <Box>
                                                <Typography variant="body2" sx={{ fontWeight: 500, mb: 0.75, color: '#374151' }}>Controller Class</Typography>
                                                <TextField
                                                    fullWidth
                                                    size="small"
                                                    placeholder="e.g. WP_REST_Posts_Controller"
                                                    value={postData.controllerClass}
                                                    onChange={(e: any) => handleChange('controllerClass', e.target.value)}
                                                    sx={{ bgcolor: '#F8FAFC', fontFamily: 'monospace', '& .MuiOutlinedInput-root': { borderRadius: '8px', fontSize: '0.875rem', fontFamily: 'monospace' } }}
                                                />
                                            </Box>
                                        </>
                                    )}
                                </Box>
                            )}
                        </Box>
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
