import { useState, useCallback } from 'react';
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

const PREDEFINED_SUPPORT_LABELS: { [key: string]: string } = {
    title: 'Title',
    author: 'Author',
    comments: 'Comments',
    trackbacks: 'Trackbacks',
    editor: 'Editor',
    excerpt: 'Excerpt',
    pageAttributes: 'Page Attributes',
    featuredImage: 'Featured Image',
    customFields: 'Custom Fields',
    postFormats: 'Post Formats',
};

const PostType = () => {
    const [postData, setPostData] = useState<any>({
        pluralLabel: '',
        singularLabel: '',
        postTypeKey: '',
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
            pageAttributes: false,
            featuredImage: false,
            customFields: false,
            postFormats: false,
        },
        description: '',
        active: true,
        // labels 
        menu_name: '',
        all_items: '',
        edit_item: '',
        viewItem: '',
        view_items: '',
        add_new_item: '',
        add_new: '',
        new_item: '',
        newItemSuffix: '',
        parentItemPrefix: false,
        search_items: false,
        noItemsFound: '',
        noItemsFoundInTrash: '',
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
        urlSlug: '',
        frontUrlPrefix: true,
        feedUrl: false,
        pagination: true,

        archive: false,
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
        postTypeKey: false
    });
    const [showCustomInput, setShowCustomInput] = useState(false);
    const [newCustomSupportLabel, setNewCustomSupportLabel] = useState('');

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
    
    const handleChange = useCallback((key: string, value: any) => {
        setPostData((prevData: any) => {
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

    const handleSupportChange = useCallback((key: string, checked: boolean) => {
        setPostData((prevData: any) => ({
            ...prevData,
            supports: {
                ...prevData.supports,
                [key]: checked,
            },
        }));
    }, []);

    const handleAddCustomSupport = useCallback(() => {
        const trimmedLabel = newCustomSupportLabel.trim();
        if (trimmedLabel === '') {
            return;
        }

        const existingKeysLower = Object.keys(postData.supports).map(key => key.toLowerCase());
        const newLabelLower = trimmedLabel.toLowerCase();

        if (existingKeysLower.includes(newLabelLower)) {
            setNewCustomSupportLabel('');
            setShowCustomInput(false);
            return;
        }

        setPostData((prevData: any) => ({
            ...prevData,
            supports: {
                ...prevData.supports,
                [trimmedLabel]: false,
            },
        }));
        setNewCustomSupportLabel('');
        setShowCustomInput(false);
    }, [newCustomSupportLabel, postData.supports]);

    const handleSave = () => {
        const newErrors = {
            pluralLabel: !postData.pluralLabel,
            singularLabel: !postData.singularLabel,
            postTypeKey: !postData.postTypeKey
        };

        setErrors(newErrors);

        const hasErrors = Object.values(newErrors).some(Boolean);
        if (hasErrors) {
            // alert("Please fill in all required fields.");
            return;
        }

        console.log("Saving Taxonomy Data:", postData);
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
                    />
                    <LabelledTextInput
                        label="Singular label"
                        value={postData.singularLabel}
                        error={errors.singularLabel}
                        required
                        helperText={errors.singularLabel ? 'This field is required' : ''}
                        onChange={(e:any) => handleChange('singularLabel', e.target.value)}
                    />
                    <LabelledTextInput
                        label="Post Type Key"
                        value={postData.postTypeKey || ''}
                        error={errors.postTypeKey}
                        required
                        helperText={errors.postTypeKey ? 'This field is required' : ''}
                        onChange={(e:any) => handleChange('postTypeKey', e.target.value)}
                    />
                    <LabelledTextInput
                        label="Taxonomies"
                        value={postData.taxonomies || ''}
                        onChange={(e:any) => handleChange('taxonomies', e.target.value)}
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
                                                                onChange={(e:any) => handleSupportChange(key, e.target.checked)}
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
                                        value={postData.menu_name || ''}
                                        onChange={(e:any) => handleChange('menu_name', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="All Items"
                                        value={postData.all_items || ''}
                                        onChange={(e:any) => handleChange('all_items', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Edit Item"
                                        value={postData.edit_item || ''}
                                        onChange={(e:any) => handleChange('edit_item', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="View Item"
                                        value={postData.viewItem || ''}
                                        onChange={(e:any) => handleChange('viewItem', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="View Items"
                                        value={postData.view_items || ''}
                                        onChange={(e:any) => handleChange('view_items', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Add New Item"
                                        value={postData.add_new_item || ''}
                                        onChange={(e:any) => handleChange('add_new_item', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Add New"
                                        value={postData.add_new || ''}
                                        onChange={(e:any) => handleChange('add_new', e.target.value)}
                                    />
                                    {/* New Item field - now only one number field */}
                                    <LabelledTextInput
                                        label="New Item"
                                        value={postData.new_item || ''}
                                        onChange={(e:any) => handleChange('new_item', e.target.value)}
                                        type="number"
                                    />

                                    {/* Switch fields using the new component */}
                                    <LabelledSwitchField
                                        label="Parent Item Prefix"
                                        checked={postData.parentItemPrefix || false}
                                        onChange={(e:any) => handleChange('parentItemPrefix', e.target.checked)}
                                    />
                                    <LabelledSwitchField
                                        label="Search Items"
                                        checked={postData.search_items || false}
                                        onChange={(e:any) => handleChange('search_items', e.target.checked)}
                                    />

                                    <LabelledTextInput
                                        label="No Items Found"
                                        value={postData.noItemsFound || ''}
                                        onChange={(e:any) => handleChange('noItemsFound', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="No Items Found in Trash"
                                        value={postData.noItemsFoundInTrash || ''}
                                        onChange={(e:any) => handleChange('noItemsFoundInTrash', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Archives Nav Menu"
                                        value={postData.archivesNavMenu || ''}
                                        onChange={(e:any) => handleChange('archivesNavMenu', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Attributes Meta Box"
                                        value={postData.attributesMetaBox || ''}
                                        onChange={(e:any) => handleChange('attributesMetaBox', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Featured Image Meta Box"
                                        value={postData.featured_image || ''}
                                        onChange={(e:any) => handleChange('featured_image', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Set Featured Image"
                                        value={postData.set_featured_image || ''}
                                        onChange={(e:any) => handleChange('set_featured_image', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Remove Featured Image"
                                        value={postData.remove_featured_image || ''}
                                        onChange={(e:any) => handleChange('remove_featured_image', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Use Featured Image"
                                        value={postData.use_featured_image || ''}
                                        onChange={(e:any) => handleChange('use_featured_image', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Insert Into Media Button"
                                        value={postData.insertIntoMediaButton || ''}
                                        onChange={(e:any) => handleChange('insertIntoMediaButton', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Upload To This Item"
                                        value={postData.uploaded_to_this_item || ''}
                                        onChange={(e:any) => handleChange('uploaded_to_this_item', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Filter Items List"
                                        value={postData.filter_items_list || ''}
                                        onChange={(e:any) => handleChange('filter_items_list', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Filter Items By Date"
                                        value={postData.filterItemsByDate || ''}
                                        onChange={(e:any) => handleChange('filterItemsByDate', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Items List Navigation"
                                        value={postData.items_list_navigation || ''}
                                        onChange={(e:any) => handleChange('items_list_navigation', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Items List"
                                        value={postData.items_list || ''}
                                        onChange={(e:any) => handleChange('items_list', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Item Published"
                                        value={postData.item_published || ''}
                                        onChange={(e:any) => handleChange('item_published', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Item Published Privately"
                                        value={postData.item_published_privately || ''}
                                        onChange={(e:any) => handleChange('item_published_privately', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Item Reverted To Draft"
                                        value={postData.item_reverted_to_draft || ''}
                                        onChange={(e:any) => handleChange('item_reverted_to_draft', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Item Scheduled"
                                        value={postData.item_scheduled || ''}
                                        onChange={(e:any) => handleChange('item_scheduled', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Item Upload"
                                        value={postData.itemUpload || ''}
                                        onChange={(e:any) => handleChange('itemUpload', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Item Link"
                                        value={postData.item_link || ''}
                                        onChange={(e:any) => handleChange('item_link', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Item Link Description"
                                        value={postData.item_link_description || ''}
                                        onChange={(e:any) => handleChange('item_link_description', e.target.value)}
                                    />
                                    <LabelledTextInput
                                        label="Title Placeholder"
                                        value={postData.title_placeholder || ''}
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
                                            value={postData.urlSlug || ''}
                                            onChange={(e:any) => handleChange('urlSlug', e.target.value)}
                                        />
                                    )}

                                    {postData.permalinkRewrite?.value !== 'nopermalink' && (
                                    <>
                                    <LabelledSwitchField
                                        label="Front URL Prefix"
                                        checked={postData.frontUrlPrefix}
                                        onChange={(e:any) => handleChange('frontUrlPrefix', e.target.checked)}
                                    />
                                    <LabelledSwitchField
                                        label="Feed URL"
                                        checked={postData.feedUrl}
                                        onChange={(e:any) => handleChange('feedUrl', e.target.checked)}
                                    />
                                    <LabelledSwitchField
                                        label="Pagination"
                                        checked={postData.pagination}
                                        onChange={(e:any) => handleChange('pagination', e.target.checked)}
                                    />
                                    </>
                                    )}

                                    <LabelledSwitchField
                                        label="Archive"
                                        checked={postData.archive}
                                        onChange={(e:any) => handleChange('archive', e.target.checked)}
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