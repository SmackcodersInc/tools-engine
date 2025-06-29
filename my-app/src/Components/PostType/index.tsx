import React, { useState, useCallback } from 'react';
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
    Button,
    Select,
    MenuItem,
    FormControl,
    InputLabel,
    SelectChangeEvent, // Import SelectChangeEvent
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';

// Define the interface for LabelledTextInput props (for TextField components)
interface LabelledTextInputProps {
    label: string;
    value: string | number;
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    type?: 'text' | 'number'; // Only text or number for this component
    sx?: object; // Optional styling
}

// Component for a text or number input with a label on the left
const LabelledTextInput: React.FC<LabelledTextInputProps> = ({ label, value, onChange, type = 'text', sx }) => (
    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, ...sx }}>
        <Typography variant="body1" sx={{ minWidth: '150px', mr: 2 }}>{label}</Typography>
        <TextField
            fullWidth
            size="small"
            value={value}
            onChange={onChange}
            type={type}
            sx={{ flexGrow: 1 }}
        />
    </Box>
);

// Define the interface for LabelledSelectField props (for Select components)
interface LabelledSelectFieldProps {
    label: string;
    value: string | number;
    onChange: (event: SelectChangeEvent<string | number>) => void; // Corrected type for Select onChange
    options: { value: string | number; label: string }[];
}

// Component for a select dropdown with a label on the left
const LabelledSelectField: React.FC<LabelledSelectFieldProps> = ({ label, value, onChange, options }) => (
    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
        <Typography variant="body1" sx={{ minWidth: '150px', mr: 2 }}>{label}</Typography>
        <FormControl fullWidth size="small" sx={{ flexGrow: 1 }}>
            <InputLabel>{label}</InputLabel>
            <Select
                value={value}
                onChange={onChange}
                label={label}
            >
                {options.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                        {option.label}
                    </MenuItem>
                ))}
            </Select>
        </FormControl>
    </Box>
);

// Define the interface for LabelledSwitchField props
interface LabelledSwitchFieldProps {
    label: string;
    checked: boolean;
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    sx?: object; // Optional styling
}

// Component for a label on the left, switch on the right, aligned with text fields
const LabelledSwitchField: React.FC<LabelledSwitchFieldProps> = ({ label, checked, onChange, sx }) => (
    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, ...sx }}>
        <Typography variant="body1" sx={{ minWidth: '150px', mr: 2 }}>{label}</Typography>
        {/* This inner Box will ensure the switch aligns with the start of text fields */}
        <Box sx={{ flexGrow: 1, display: 'flex', justifyContent: 'flex-start', pl: 0.5 }}> {/* Added padding-left for fine-tuning */}
            <FormControlLabel
                control={
                    <Switch
                        checked={checked}
                        onChange={onChange}
                    />
                }
                label="" // Empty label as Typography handles it
            />
        </Box>
    </Box>
);

// Define a map for predefined support keys to their display labels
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

export default function PostType() {
    const [postData, setPostDataState] = useState<any>({
        pluralLabel: '',
        singularLabel: '',
        postTypeKey: '',
        taxonomies: '',
        public: true,
        hierarchical: false,
        advancedConfiguration: false,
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
        menuName: '',
        allItems: '',
        editItem: '',
        viewItem: '',
        viewItems: '',
        addNewItem: '',
        addNew: '',
        newItem: '',
        newItemSuffix: '', // This state will no longer be explicitly rendered
        parentItemPrefix: false,
        searchItems: false,
        noItemsFound: '',
        noItemsFoundInTrash: '',
        archivesNavMenu: '',
        attributesMetaBox: '',
        featuredImageMetaBox: '',
        setFeaturedImage: '',
        removeFeaturedImage: '',
        useFeaturedImage: '',
        insertIntoMediaButton: '',
        uploadToThisItem: '',
        filterItemsList: '',
        filterItemsByDate: '',
        itemsListNavigation: '',
        itemsList: '',
        itemPublished: '',
        itemPublishedPrivately: '',
        itemRevertedToDraft: '',
        itemScheduled: '',
        itemUpload: '',
        itemLink: '',
        itemLinkDescription: '',
        titlePlaceholder: '',
        // New states for Visibility section
        showInUi: false,
        showInAdminMenu: false,
        adminMenuParent: '',
        menuPosition: '',
        menuIcon: '',
        customMetaBoxCallback: '',
        showInAdminBar: false,
        appearanceMenusSupport: false,
        excludeFromSearch: false,
        // New states for URLs section
        permalinkRewrite: '',
        frontUrlPrefix: false,
        feedUrl: false,
        pagination: false,
        archive: false,
        publiclyQueryable: false,
        queryVariableSupport: '',
        // New states for Permissions section
        renameCapabilities: false,
        canExport: false,
        deleteWithUser: false,
    });

    const [showCustomInput, setShowCustomInput] = useState(false);
    const [newCustomSupportLabel, setNewCustomSupportLabel] = useState('');

    const menuNameOptions = [
        { value: '', label: 'Default' },
        { value: 'posts', label: 'Posts' },
        { value: 'products', label: 'Products' },
        { value: 'services', label: 'Services' },
    ];

    console.log('postData', 'color: #1d5673', postData);

    const handleChange = useCallback((key: string, value: any) => {
        setPostDataState((prevData: any) => ({
            ...prevData,
            [key]: value
        }));
    }, []);

    const handleSupportChange = useCallback((key: string, checked: boolean) => {
        setPostDataState((prevData: any) => ({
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

        setPostDataState((prevData: any) => ({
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
        // In a real application, you would send postData to a backend API
        // or handle its persistence here.
        console.log("Saving Post Data:", postData);
        alert("Post data saved! (Check console for details)"); // Using alert for demonstration
    };

    return (
        <Box sx={{ p: 2, bgcolor: 'white', minHeight: '100vh', border: '1px solid #ddd', borderRadius: 1 }}>
            <Box sx={{ p: 3 }}>
                <Box mb={4}>
                    <LabelledTextInput
                        label="Plural label"
                        value={postData.pluralLabel || ''}
                        onChange={(e) => handleChange('pluralLabel', e.target.value)}
                    />
                    <LabelledTextInput
                        label="Singular label"
                        value={postData.singularLabel || ''}
                        onChange={(e) => handleChange('singularLabel', e.target.value)}
                    />
                    <LabelledTextInput
                        label="Post Type Key"
                        value={postData.postTypeKey || ''}
                        onChange={(e) => handleChange('postTypeKey', e.target.value)}
                    />
                    <LabelledTextInput
                        label="Taxonomies"
                        value={postData.taxonomies || ''}
                        onChange={(e) => handleChange('taxonomies', e.target.value)}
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
                                onChange={(e) => handleChange('public', e.target.checked)}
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
                                onChange={(e) => handleChange('hierarchical', e.target.checked)}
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
                                checked={postData.advancedConfiguration || false}
                                onChange={(e) => handleChange('advancedConfiguration', e.target.checked)}
                            />
                        }
                        label="Advanced Configuration"
                        sx={{ display: 'block', mb: 1 }}
                    />
                    <Typography variant="body2" color="text.secondary" sx={{ ml: 4, mb: 2 }}>
                        Visible on the frontend and in the admin dashboard.
                    </Typography>
                </Box>

                <Box>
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
                                <LabelledSelectField
                                    label="Menu Name"
                                    value={postData.menuName || ''}
                                    onChange={(e) => handleChange('menuName', e.target.value)}
                                    options={menuNameOptions}
                                />
                                <LabelledTextInput
                                    label="All Items"
                                    value={postData.allItems || ''}
                                    onChange={(e) => handleChange('allItems', e.target.value)}
                                />
                                <LabelledTextInput
                                    label="Edit Item"
                                    value={postData.editItem || ''}
                                    onChange={(e) => handleChange('editItem', e.target.value)}
                                />
                                <LabelledTextInput
                                    label="View Item"
                                    value={postData.viewItem || ''}
                                    onChange={(e) => handleChange('viewItem', e.target.value)}
                                />
                                <LabelledTextInput
                                    label="View Items"
                                    value={postData.viewItems || ''}
                                    onChange={(e) => handleChange('viewItems', e.target.value)}
                                />
                                <LabelledTextInput
                                    label="Add New Item"
                                    value={postData.addNewItem || ''}
                                    onChange={(e) => handleChange('addNewItem', e.target.value)}
                                />
                                <LabelledTextInput
                                    label="Add New"
                                    value={postData.addNew || ''}
                                    onChange={(e) => handleChange('addNew', e.target.value)}
                                />
                                {/* New Item field - now only one number field */}
                                <LabelledTextInput
                                    label="New Item"
                                    value={postData.newItem || ''}
                                    onChange={(e) => handleChange('newItem', e.target.value)}
                                    type="number"
                                />

                                {/* Switch fields using the new component */}
                                <LabelledSwitchField
                                    label="Parent Item Prefix"
                                    checked={postData.parentItemPrefix || false}
                                    onChange={(e) => handleChange('parentItemPrefix', e.target.checked)}
                                />
                                <LabelledSwitchField
                                    label="Search Items"
                                    checked={postData.searchItems || false}
                                    onChange={(e) => handleChange('searchItems', e.target.checked)}
                                />

                                <LabelledTextInput
                                    label="No Items Found"
                                    value={postData.noItemsFound || ''}
                                    onChange={(e) => handleChange('noItemsFound', e.target.value)}
                                />
                                <LabelledTextInput
                                    label="No Items Found in Trash"
                                    value={postData.noItemsFoundInTrash || ''}
                                    onChange={(e) => handleChange('noItemsFoundInTrash', e.target.value)}
                                />
                                <LabelledTextInput
                                    label="Archives Nav Menu"
                                    value={postData.archivesNavMenu || ''}
                                    onChange={(e) => handleChange('archivesNavMenu', e.target.value)}
                                />
                                <LabelledTextInput
                                    label="Attributes Meta Box"
                                    value={postData.attributesMetaBox || ''}
                                    onChange={(e) => handleChange('attributesMetaBox', e.target.value)}
                                />
                                <LabelledTextInput
                                    label="Featured Image Meta Box"
                                    value={postData.featuredImageMetaBox || ''}
                                    onChange={(e) => handleChange('featuredImageMetaBox', e.target.value)}
                                />
                                <LabelledTextInput
                                    label="Set Featured Image"
                                    value={postData.setFeaturedImage || ''}
                                    onChange={(e) => handleChange('setFeaturedImage', e.target.value)}
                                />
                                <LabelledTextInput
                                    label="Remove Featured Image"
                                    value={postData.removeFeaturedImage || ''}
                                    onChange={(e) => handleChange('removeFeaturedImage', e.target.value)}
                                />
                                <LabelledTextInput
                                    label="Use Featured Image"
                                    value={postData.useFeaturedImage || ''}
                                    onChange={(e) => handleChange('useFeaturedImage', e.target.value)}
                                />
                                <LabelledTextInput
                                    label="Insert Into Media Button"
                                    value={postData.insertIntoMediaButton || ''}
                                    onChange={(e) => handleChange('insertIntoMediaButton', e.target.value)}
                                />
                                <LabelledTextInput
                                    label="Upload To This Item"
                                    value={postData.uploadToThisItem || ''}
                                    onChange={(e) => handleChange('uploadToThisItem', e.target.value)}
                                />
                                <LabelledTextInput
                                    label="Filter Items List"
                                    value={postData.filterItemsList || ''}
                                    onChange={(e) => handleChange('filterItemsList', e.target.value)}
                                />
                                <LabelledTextInput
                                    label="Filter Items By Date"
                                    value={postData.filterItemsByDate || ''}
                                    onChange={(e) => handleChange('filterItemsByDate', e.target.value)}
                                />
                                <LabelledTextInput
                                    label="Items List Navigation"
                                    value={postData.itemsListNavigation || ''}
                                    onChange={(e) => handleChange('itemsListNavigation', e.target.value)}
                                />
                                <LabelledTextInput
                                    label="Items List"
                                    value={postData.itemsList || ''}
                                    onChange={(e) => handleChange('itemsList', e.target.value)}
                                />
                                <LabelledTextInput
                                    label="Item Published"
                                    value={postData.itemPublished || ''}
                                    onChange={(e) => handleChange('itemPublished', e.target.value)}
                                />
                                <LabelledTextInput
                                    label="Item Published Privately"
                                    value={postData.itemPublishedPrivately || ''}
                                    onChange={(e) => handleChange('itemPublishedPrivately', e.target.value)}
                                />
                                <LabelledTextInput
                                    label="Item Reverted To Draft"
                                    value={postData.itemRevertedToDraft || ''}
                                    onChange={(e) => handleChange('itemRevertedToDraft', e.target.value)}
                                />
                                <LabelledTextInput
                                    label="Item Scheduled"
                                    value={postData.itemScheduled || ''}
                                    onChange={(e) => handleChange('itemScheduled', e.target.value)}
                                />
                                <LabelledTextInput
                                    label="Item Upload"
                                    value={postData.itemUpload || ''}
                                    onChange={(e) => handleChange('itemUpload', e.target.value)}
                                />
                                <LabelledTextInput
                                    label="Item Link"
                                    value={postData.itemLink || ''}
                                    onChange={(e) => handleChange('itemLink', e.target.value)}
                                />
                                <LabelledTextInput
                                    label="Item Link Description"
                                    value={postData.itemLinkDescription || ''}
                                    onChange={(e) => handleChange('itemLinkDescription', e.target.value)}
                                />
                                <LabelledTextInput
                                    label="Title Placeholder"
                                    value={postData.titlePlaceholder || ''}
                                    onChange={(e) => handleChange('titlePlaceholder', e.target.value)}
                                />
                            </Box>
                        </AccordionDetails>
                    </Accordion>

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
                                                            onChange={(e) => handleSupportChange(key, e.target.checked)}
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
                                                    onChange={(e) => setNewCustomSupportLabel(e.target.value)}
                                                    onKeyPress={(e) => {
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
                                        onChange={(e) => handleChange('description', e.target.value)}
                                        sx={{ mb: 3 }}
                                    />

                                    {/* Active Switch */}
                                    <Typography variant="body1" sx={{ mb: 1, fontWeight: 'bold' }}>Active</Typography>
                                    <FormControlLabel
                                        control={
                                            <Switch
                                                checked={postData.active}
                                                onChange={(e) => handleChange('active', e.target.checked)}
                                            />
                                        }
                                        label="" // Empty label as per the image
                                    />
                                </Box>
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
                                    checked={postData.showInUi || false}
                                    onChange={(e) => handleChange('showInUi', e.target.checked)}
                                />
                                <LabelledSwitchField
                                    label="Show In Admin Menu"
                                    checked={postData.showInAdminMenu || false}
                                    onChange={(e) => handleChange('showInAdminMenu', e.target.checked)}
                                />
                                <LabelledTextInput
                                    label="Admin Menu Parent"
                                    value={postData.adminMenuParent || ''}
                                    onChange={(e) => handleChange('adminMenuParent', e.target.value)}
                                />
                                <LabelledTextInput
                                    label="Menu Position"
                                    value={postData.menuPosition || ''}
                                    onChange={(e) => handleChange('menuPosition', e.target.value)}
                                />
                                <LabelledTextInput
                                    label="Menu Icon"
                                    value={postData.menuIcon || ''}
                                    onChange={(e) => handleChange('menuIcon', e.target.value)}
                                />
                                <LabelledTextInput
                                    label="Custom Meta Box Callback"
                                    value={postData.customMetaBoxCallback || ''}
                                    onChange={(e) => handleChange('customMetaBoxCallback', e.target.value)}
                                />
                                <LabelledSwitchField
                                    label="Show In Admin Bar"
                                    checked={postData.showInAdminBar || false}
                                    onChange={(e) => handleChange('showInAdminBar', e.target.checked)}
                                />
                                <LabelledSwitchField
                                    label="Appearance Menus Support"
                                    checked={postData.appearanceMenusSupport || false}
                                    onChange={(e) => handleChange('appearanceMenusSupport', e.target.checked)}
                                />
                                <LabelledSwitchField
                                    label="Exclude From Search"
                                    checked={postData.excludeFromSearch || false}
                                    onChange={(e) => handleChange('excludeFromSearch', e.target.checked)}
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
                                <LabelledTextInput
                                    label="Permalink Rewrite"
                                    value={postData.permalinkRewrite || ''}
                                    onChange={(e) => handleChange('permalinkRewrite', e.target.value)}
                                />
                                <LabelledSwitchField
                                    label="Front URL Prefix"
                                    checked={postData.frontUrlPrefix || false}
                                    onChange={(e) => handleChange('frontUrlPrefix', e.target.checked)}
                                />
                                <LabelledSwitchField
                                    label="Feed URL"
                                    checked={postData.feedUrl || false}
                                    onChange={(e) => handleChange('feedUrl', e.target.checked)}
                                />
                                <LabelledSwitchField
                                    label="Pagination"
                                    checked={postData.pagination || false}
                                    onChange={(e) => handleChange('pagination', e.target.checked)}
                                />
                                <LabelledSwitchField
                                    label="Archive"
                                    checked={postData.archive || false}
                                    onChange={(e) => handleChange('archive', e.target.checked)}
                                />
                                <LabelledSwitchField
                                    label="Publicly Queryable"
                                    checked={postData.publiclyQueryable || false}
                                    onChange={(e) => handleChange('publiclyQueryable', e.target.checked)}
                                />
                                <LabelledTextInput
                                    label="Query Variable Support"
                                    value={postData.queryVariableSupport || ''}
                                    onChange={(e) => handleChange('queryVariableSupport', e.target.value)}
                                />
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
                                    checked={postData.renameCapabilities || false}
                                    onChange={(e) => handleChange('renameCapabilities', e.target.checked)}
                                />
                                <LabelledSwitchField
                                    label="Can Export"
                                    checked={postData.canExport || false}
                                    onChange={(e) => handleChange('canExport', e.target.checked)}
                                />
                                <LabelledSwitchField
                                    label="Delete With User"
                                    checked={postData.deleteWithUser || false}
                                    onChange={(e) => handleChange('deleteWithUser', e.target.checked)}
                                />
                            </Box>
                        </AccordionDetails>
                    </Accordion>
                </Box>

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
