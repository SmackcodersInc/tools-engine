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
    SelectChangeEvent,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';

// Re-using helper components for consistency

// Component for a text or number input with a label on the left
interface LabelledTextInputProps {
    label: string;
    value: string | number;
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    type?: 'text' | 'number';
    sx?: object;
}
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

// Component for a select dropdown with a label on the left
interface LabelledSelectFieldProps {
    label: string;
    value: string | number;
    onChange: (event: SelectChangeEvent<string | number>) => void;
    options: { value: string | number; label: string }[];
}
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

// Component for a label on the left, switch on the right, aligned with text fields
interface LabelledSwitchFieldProps {
    label: string;
    checked: boolean;
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    sx?: object;
}
const LabelledSwitchField: React.FC<LabelledSwitchFieldProps> = ({ label, checked, onChange, sx }) => (
    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, ...sx }}>
        <Typography variant="body1" sx={{ minWidth: '150px', mr: 2 }}>{label}</Typography>
        {/* Removed pl: 0.5 to align consistently with the text fields */}
        <Box sx={{ flexGrow: 1, display: 'flex', justifyContent: 'flex-start' }}>
            <FormControlLabel
                control={
                    <Switch
                        checked={checked}
                        onChange={onChange}
                    />
                }
                label=""
            />
        </Box>
    </Box>
);

// Define a map for predefined support keys to their display labels (similar to PostType, but for taxonomies)
const PREDEFINED_GENERAL_LABELS: { [key: string]: string } = {
    sortTerms: 'Sort Terms',
    defaultTerm: 'Default Term',
};


export default function Taxonomies() {
    const [taxonomyData, setTaxonomyData] = useState<any>({
        pluralLabel: '',
        singularLabel: '',
        taxonomyKey: '',
        postTypes: '',
        // General section
        sortTerms: false,
        defaultTerm: '',
        description: '',
        active: true,
        // Labels section
        menuLabel: '',
        allItems: '',
        editItem: '',
        viewItem: '',
        updateItem: '',
        addNewItem: '',
        newItemName: '', // For the number field
        searchItems: false,
        popularItem: false,
        separateItemsWithCommas: false,
        addOrRemoveItems: '',
        chooseFromMostUsed: '',
        notFound: '',
        noTerms: '',
        nameFieldDescription: '',
        slugFieldDescription: '',
        descriptionFieldDescription: '',
        itemsListNavigation: '',
        itemsList: '',
        backToItems: '',
        itemLink: '',
        itemLinkDescription: '',
        // Visibility section
        showInUi: false,
        showInAdminMenu: false,
        adminMenuParent: '',
        menuPosition: '',
        menuIcon: '',
        customMetaBoxCallback: '',
        showInAdminBar: false,
        appearanceMenusSupport: false,
        excludeFromSearch: false,
        // URLs section
        permalinkRewrite: '',
        frontUrlPrefix: false,
        feedUrl: false,
        pagination: false,
        archive: false,
        publiclyQueryable: false,
        queryVariableSupport: '',
        // Permissions section
        renameCapabilities: false,
        canExport: false,
        deleteWithUser: false,
    });

    const menuLabelOptions = [
        { value: '', label: 'Default' },
        { value: 'categories', label: 'Categories' },
        { value: 'tags', label: 'Tags' },
    ];

    const handleFieldChange = useCallback((key: string, value: any) => {
        setTaxonomyData((prevData: any) => ({
            ...prevData,
            [key]: value
        }));
    }, []);

    const handleSave = () => {
        console.log("Saving Taxonomy Data:", taxonomyData);
        alert("Taxonomy data saved! (Check console for details)");
    };

    return (
        <Box sx={{ p: 2, bgcolor: 'white', minHeight: '100vh', border: '1px solid #ddd', borderRadius: 1 }}>
            <Box sx={{ p: 3 }}>
                {/* Top input fields */}
                <Box mb={4}>
                    <LabelledTextInput
                        label="Plural Label"
                        value={taxonomyData.pluralLabel || ''}
                        onChange={(e) => handleFieldChange('pluralLabel', e.target.value)}
                    />
                    <LabelledTextInput
                        label="Singular Label"
                        value={taxonomyData.singularLabel || ''}
                        onChange={(e) => handleFieldChange('singularLabel', e.target.value)}
                    />
                    <LabelledTextInput
                        label="Taxonomy Key"
                        value={taxonomyData.taxonomyKey || ''}
                        onChange={(e) => handleFieldChange('taxonomyKey', e.target.value)}
                    />
                    <LabelledTextInput
                        label="Post Types"
                        value={taxonomyData.postTypes || ''}
                        onChange={(e) => handleFieldChange('postTypes', e.target.value)}
                    />
                </Box>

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
                                checked={taxonomyData.sortTerms || false}
                                onChange={(e) => handleFieldChange('sortTerms', e.target.checked)}
                            />
                            <LabelledTextInput
                                label="Default Term"
                                value={taxonomyData.defaultTerm || ''}
                                onChange={(e) => handleFieldChange('defaultTerm', e.target.value)}
                            />
                            <Typography variant="body1" sx={{ mt: 3, mb: 1, fontWeight: 'bold' }}>Description</Typography>
                            <TextField
                                fullWidth
                                multiline
                                rows={4}
                                variant="outlined"
                                value={taxonomyData.description}
                                onChange={(e) => handleFieldChange('description', e.target.value)}
                                sx={{ mb: 3 }}
                            />
                            <Typography variant="body1" sx={{ mb: 1, fontWeight: 'bold' }}>Active</Typography>
                            <FormControlLabel
                                control={
                                    <Switch
                                        checked={taxonomyData.active}
                                        onChange={(e) => handleFieldChange('active', e.target.checked)}
                                    />
                                }
                                label=""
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
                            <LabelledSelectField
                                label="Menu Label"
                                value={taxonomyData.menuLabel || ''}
                                onChange={(e) => handleFieldChange('menuLabel', e.target.value)}
                                options={menuLabelOptions}
                            />
                            <LabelledTextInput
                                label="All Items"
                                value={taxonomyData.allItems || ''}
                                onChange={(e) => handleFieldChange('allItems', e.target.value)}
                            />
                            <LabelledTextInput
                                label="Edit Item"
                                value={taxonomyData.editItem || ''}
                                onChange={(e) => handleFieldChange('editItem', e.target.value)}
                            />
                            <LabelledTextInput
                                label="View Item"
                                value={taxonomyData.viewItem || ''}
                                onChange={(e) => handleFieldChange('viewItem', e.target.value)}
                            />
                            <LabelledTextInput
                                label="Update Item"
                                value={taxonomyData.updateItem || ''}
                                onChange={(e) => handleFieldChange('updateItem', e.target.value)}
                            />
                            <LabelledTextInput
                                label="Add New Item"
                                value={taxonomyData.addNewItem || ''}
                                onChange={(e) => handleFieldChange('addNewItem', e.target.value)}
                            />
                            <LabelledTextInput
                                label="New Item Name"
                                value={taxonomyData.newItemName || ''}
                                onChange={(e) => handleFieldChange('newItemName', e.target.value)}
                                type="number" // This is the number field
                            />
                            <LabelledSwitchField
                                label="Search Items"
                                checked={taxonomyData.searchItems || false}
                                onChange={(e) => handleFieldChange('searchItems', e.target.checked)}
                            />
                            <LabelledSwitchField
                                label="Popular Item"
                                checked={taxonomyData.popularItem || false}
                                onChange={(e) => handleFieldChange('popularItem', e.target.checked)}
                            />
                            <LabelledSwitchField
                                label="Separate Items with Commas"
                                checked={taxonomyData.separateItemsWithCommas || false}
                                onChange={(e) => handleFieldChange('separateItemsWithCommas', e.target.checked)}
                            />
                            <LabelledTextInput
                                label="Add Or Remove Items"
                                value={taxonomyData.addOrRemoveItems || ''}
                                onChange={(e) => handleFieldChange('addOrRemoveItems', e.target.value)}
                            />
                            <LabelledTextInput
                                label="Choose From Most Used"
                                value={taxonomyData.chooseFromMostUsed || ''}
                                onChange={(e) => handleFieldChange('chooseFromMostUsed', e.target.value)}
                            />
                            <LabelledTextInput
                                label="Not Found"
                                value={taxonomyData.notFound || ''}
                                onChange={(e) => handleFieldChange('notFound', e.target.value)}
                            />
                            <LabelledTextInput
                                label="No Terms"
                                value={taxonomyData.noTerms || ''}
                                onChange={(e) => handleFieldChange('noTerms', e.target.value)}
                            />
                            <LabelledTextInput
                                label="Name Field Description"
                                value={taxonomyData.nameFieldDescription || ''}
                                onChange={(e) => handleFieldChange('nameFieldDescription', e.target.value)}
                            />
                            <LabelledTextInput
                                label="Slug Field Description"
                                value={taxonomyData.slugFieldDescription || ''}
                                onChange={(e) => handleFieldChange('slugFieldDescription', e.target.value)}
                            />
                            <LabelledTextInput
                                label="Description Field Description"
                                value={taxonomyData.descriptionFieldDescription || ''}
                                onChange={(e) => handleFieldChange('descriptionFieldDescription', e.target.value)}
                            />
                            <LabelledTextInput
                                label="Items List Navigation"
                                value={taxonomyData.itemsListNavigation || ''}
                                onChange={(e) => handleFieldChange('itemsListNavigation', e.target.value)}
                            />
                            <LabelledTextInput
                                label="Items List"
                                value={taxonomyData.itemsList || ''}
                                onChange={(e) => handleFieldChange('itemsList', e.target.value)}
                            />
                            <LabelledTextInput
                                label="Back To Items"
                                value={taxonomyData.backToItems || ''}
                                onChange={(e) => handleFieldChange('backToItems', e.target.value)}
                            />
                            <LabelledTextInput
                                label="Item Link"
                                value={taxonomyData.itemLink || ''}
                                onChange={(e) => handleFieldChange('itemLink', e.target.value)}
                            />
                            <LabelledTextInput
                                label="Item Link Description"
                                value={taxonomyData.itemLinkDescription || ''}
                                onChange={(e) => handleFieldChange('itemLinkDescription', e.target.value)}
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
                                checked={taxonomyData.showInUi || false}
                                onChange={(e) => handleFieldChange('showInUi', e.target.checked)}
                            />
                            <LabelledSwitchField
                                label="Show In Admin Menu"
                                checked={taxonomyData.showInAdminMenu || false}
                                onChange={(e) => handleFieldChange('showInAdminMenu', e.target.checked)}
                            />
                            <LabelledTextInput
                                label="Admin Menu Parent"
                                value={taxonomyData.adminMenuParent || ''}
                                onChange={(e) => handleFieldChange('adminMenuParent', e.target.value)}
                            />
                            <LabelledTextInput
                                label="Menu Position"
                                value={taxonomyData.menuPosition || ''}
                                onChange={(e) => handleFieldChange('menuPosition', e.target.value)}
                            />
                            <LabelledTextInput
                                label="Menu Icon"
                                value={taxonomyData.menuIcon || ''}
                                onChange={(e) => handleFieldChange('menuIcon', e.target.value)}
                            />
                            <LabelledTextInput
                                label="Custom Meta Box Callback"
                                value={taxonomyData.customMetaBoxCallback || ''}
                                onChange={(e) => handleFieldChange('customMetaBoxCallback', e.target.value)}
                            />
                            <LabelledSwitchField
                                label="Show In Admin Bar"
                                checked={taxonomyData.showInAdminBar || false}
                                onChange={(e) => handleFieldChange('showInAdminBar', e.target.checked)}
                            />
                            <LabelledSwitchField
                                label="Appearance Menus Support"
                                checked={taxonomyData.appearanceMenusSupport || false}
                                onChange={(e) => handleFieldChange('appearanceMenusSupport', e.target.checked)}
                            />
                            <LabelledSwitchField
                                label="Exclude From Search"
                                checked={taxonomyData.excludeFromSearch || false}
                                onChange={(e) => handleFieldChange('excludeFromSearch', e.target.checked)}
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
                                value={taxonomyData.permalinkRewrite || ''}
                                onChange={(e) => handleFieldChange('permalinkRewrite', e.target.value)}
                            />
                            <LabelledSwitchField
                                label="Front URL Prefix"
                                checked={taxonomyData.frontUrlPrefix || false}
                                onChange={(e) => handleFieldChange('frontUrlPrefix', e.target.checked)}
                            />
                            <LabelledSwitchField
                                label="Feed URL"
                                checked={taxonomyData.feedUrl || false}
                                onChange={(e) => handleFieldChange('feedUrl', e.target.checked)}
                            />
                            <LabelledSwitchField
                                label="Pagination"
                                checked={taxonomyData.pagination || false}
                                onChange={(e) => handleFieldChange('pagination', e.target.checked)}
                            />
                            <LabelledSwitchField
                                label="Archive"
                                checked={taxonomyData.archive || false}
                                onChange={(e) => handleFieldChange('archive', e.target.checked)}
                            />
                            <LabelledSwitchField
                                label="Publicly Queryable"
                                checked={taxonomyData.publiclyQueryable || false}
                                onChange={(e) => handleFieldChange('publiclyQueryable', e.target.checked)}
                            />
                            <LabelledTextInput
                                label="Query Variable Support"
                                value={taxonomyData.queryVariableSupport || ''}
                                onChange={(e) => handleFieldChange('queryVariableSupport', e.target.value)}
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
                                checked={taxonomyData.renameCapabilities || false}
                                onChange={(e) => handleFieldChange('renameCapabilities', e.target.checked)}
                            />
                            <LabelledSwitchField
                                label="Can Export"
                                checked={taxonomyData.canExport || false}
                                onChange={(e) => handleFieldChange('canExport', e.target.checked)}
                            />
                            <LabelledSwitchField
                                label="Delete With User"
                                checked={taxonomyData.deleteWithUser || false}
                                onChange={(e) => handleFieldChange('deleteWithUser', e.target.checked)}
                            />
                        </Box>
                    </AccordionDetails>
                </Accordion>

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
