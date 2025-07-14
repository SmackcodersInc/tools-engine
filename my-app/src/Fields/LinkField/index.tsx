import React, { useState, useEffect } from 'react';
import {
    Box,
    FormControl,
    FormLabel,
    Typography,
    FormHelperText,
    TextField,
    Button,
    Checkbox,
    FormControlLabel,
    Link as MuiLink, // Alias Link from MUI to avoid conflict
    Dialog,          // Import Dialog from MUI
    DialogTitle,     // Import DialogTitle from MUI
    DialogContent,   // Import DialogContent from MUI
    DialogActions,   // Import DialogActions from MUI
    IconButton,      // Import IconButton from MUI for icons
} from '@mui/material';
// import Modal from 'react-modal'; // Removed react-modal
import Select from 'react-select'; // For the existing content dropdown

// Modal.setAppElement('#root'); // Removed react-modal specific setup

interface LinkOption {
    label: string;
    value: string;
}

interface LinkGroupedOption {
    label: string;
    options: LinkOption[];
}

interface LinkValue {
    url: string;
    title: string;
    target: string; // "_blank" or ""
}

interface LinkFieldProps {
    params: Record<string, any>;
}

// Removed customModalStyles as Material-UI Dialog handles styling internally

const LinkField: React.FC<LinkFieldProps> = ({ params }) => {
    const {
        field_name,
        field_label,
        field_instructions,
        field_value: raw_field_value = [], // Comes as [{"url":""},{"title":""},{"target":""}]
        field_required,
        field_required_alert,
        field_params: raw_field_params = [], // Comes as [{"label":"group","options":[]}]
        field_pagetype, // Not directly used for UI, but kept for context if needed later
    } = params;

    // Helper function to format labels consistently
    const formatLabel = (label: string) => {
        return label
            .replace(/_/g, ' ')
            .split(' ')
            .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    };

    const formattedLabel = formatLabel(field_label || field_name || 'Link Field');

    // --- State Management ---
    const [showModal, setShowModal] = useState(false);
    const [linkUrl, setLinkUrl] = useState('');
    const [linkText, setLinkText] = useState('');
    const [openInNewTab, setOpenInNewTab] = useState(false);

    // Consolidated state for the link data
    const [currentLinkData, setCurrentLinkData] = useState<LinkValue>({ url: '', title: '', target: '' });

    // Format options for react-select from raw_field_params
    const formattedSelectOptions: LinkGroupedOption[] = raw_field_params.map((group: any) => ({
        label: group.label,
        options: group.options.map((opt: any) => ({
            label: opt.label,
            value: opt.value,
        })),
    }));

    // --- Initialization and Update Effects ---
    useEffect(() => {
        // Parse raw_field_value into a single LinkValue object
        const parsedLinkValue: LinkValue = { url: '', title: '', target: '' };
        if (Array.isArray(raw_field_value)) {
            raw_field_value.forEach((item: any) => {
                if (item && item.url !== undefined) parsedLinkValue.url = item.url;
                if (item && item.title !== undefined) parsedLinkValue.title = item.title;
                if (item && item.target !== undefined) parsedLinkValue.target = item.target;
            });
        }
        setCurrentLinkData(parsedLinkValue);
        setLinkUrl(parsedLinkValue.url);
        setLinkText(parsedLinkValue.title);
        setOpenInNewTab(parsedLinkValue.target === '_blank');
    }, [raw_field_value]);

    // --- Handlers ---
    const handleOpenModal = () => setShowModal(true);
    const handleCloseModal = () => {
        // When closing modal, update currentLinkData from the modal's input states
        const updatedLink: LinkValue = {
            url: linkUrl,
            title: linkText,
            target: openInNewTab ? '_blank' : '',
        };
        setCurrentLinkData(updatedLink);
        setShowModal(false);
    };

    const handleClearLink = () => {
        setCurrentLinkData({ url: '', title: '', target: '' });
        setLinkUrl('');
        setLinkText('');
        setOpenInNewTab(false);
    };

    const handleSelectChange = (selectedOption: any) => {
        if (selectedOption) {
            setLinkUrl(selectedOption.value);
            setLinkText(selectedOption.label);
            // Do not change openInNewTab based on select, keep current setting or default
        }
    };

    // Determine if there's an error for styling purposes.
    // A link is required if field_required is true and no URL is set.
    const hasError = field_required && field_required_alert && !currentLinkData.url;

    const isLinkSet = currentLinkData.url !== '';

    return (
        <Box sx={{ mb: 2, p: 2, border: '1px solid #e0e0e0', borderRadius: '4px', bgcolor: '#fafafa' }}>
            <FormLabel
                component="legend"
                sx={{
                    fontWeight: 'bold',
                    display: 'block',
                    marginBottom: '8px',
                    color: 'text.primary',
                }}
            >
                {formattedLabel}
                {field_required && (
                    <Typography component="span" sx={{ color: 'error.main', ml: 0.5 }}>
                        *
                    </Typography>
                )}
            </FormLabel>

            <FormControl component="fieldset" fullWidth error={hasError} required={!!field_required}>
                {field_instructions && (
                    <FormHelperText sx={{ mt: 0, mb: 1 }}>{field_instructions}</FormHelperText>
                )}

                {/* Hidden input to store the JSON string value for the form submission */}
                <input
                    type="hidden"
                    name={field_name}
                    value={JSON.stringify([
                        { url: currentLinkData.url },
                        { title: currentLinkData.title },
                        { target: currentLinkData.target }
                    ])}
                />

                {!isLinkSet ? (
                    <Button
                        variant="outlined"
                        onClick={handleOpenModal}
                        sx={{
                            textTransform: 'none',
                            borderRadius: '8px',
                            borderColor: '#1976d2',
                            color: '#1976d2',
                            '&:hover': {
                                backgroundColor: 'rgba(25, 118, 210, 0.04)',
                                borderColor: '#1565c0',
                            },
                        }}
                    >
                        Select Link
                    </Button>
                ) : (
                    <Box sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        p: 1.5,
                        border: '1px solid #e0e0e0',
                        borderRadius: '8px',
                        bgcolor: '#f5f5f5',
                    }}>
                        <Box sx={{ flexGrow: 1, textAlign: 'left' }}>
                            <Typography variant="body2" fontWeight="bold">
                                {currentLinkData.title || currentLinkData.url}
                            </Typography>
                            <MuiLink
                                href={currentLinkData.url}
                                target={currentLinkData.target || '_self'}
                                rel={currentLinkData.target === '_blank' ? 'noopener noreferrer' : undefined}
                                variant="caption"
                                color="text.secondary"
                                sx={{ wordBreak: 'break-all' }}
                            >
                                {currentLinkData.url}
                            </MuiLink>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', ml: 2 }}>
                            <IconButton
                                onClick={handleOpenModal}
                                size="small"
                                sx={{ p: 0.5 }} // Adjust padding for IconButton
                            >
                                {/* Using Lucide React icon for pencil */}
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-pencil">
                                    <path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
                                    <path d="m15 5 4 4" />
                                </svg>
                            </IconButton>
                            <IconButton
                                onClick={handleClearLink}
                                size="small"
                                sx={{ p: 0.5, ml: 1 }} // Adjust padding and margin
                            >
                                {/* Using Lucide React icon for X (close) */}
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x">
                                    <path d="M18 6 6 18" />
                                    <path d="m6 6 12 12" />
                                </svg>
                            </IconButton>
                        </Box>
                    </Box>
                )}

                <Dialog
                    open={showModal}
                    onClose={handleCloseModal}
                    aria-labelledby="select-link-dialog-title"
                    PaperProps={{
                        sx: {
                            width: '90%',
                            maxWidth: '600px',
                            borderRadius: '8px',
                            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                            p: 2, // Add padding to the PaperProps
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '16px',
                        }
                    }}
                >
                    <DialogTitle id="select-link-dialog-title" sx={{ p: 0, pb: 2 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Typography variant="h6">Select Link</Typography>
                            <IconButton onClick={handleCloseModal} sx={{ p: 0.5 }}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x">
                                    <path d="M18 6 6 18" />
                                    <path d="m6 6 12 12" />
                                </svg>
                            </IconButton>
                        </Box>
                    </DialogTitle>
                    <DialogContent dividers sx={{ p: 0, '&::-webkit-scrollbar': { display: 'none' } }}> {/* Added dividers and removed default padding */}
                        <Typography variant="subtitle1" sx={{ mb: 1 }}>Enter the destination URL</Typography>
                        <TextField
                            label="URL"
                            variant="outlined"
                            size="small"
                            fullWidth
                            value={linkUrl}
                            onChange={(e) => setLinkUrl(e.target.value)}
                            sx={{ mb: 2 }}
                        />

                        <TextField
                            label="Link Text"
                            variant="outlined"
                            size="small"
                            fullWidth
                            value={linkText}
                            onChange={(e) => setLinkText(e.target.value)}
                            sx={{ mb: 2 }}
                        />

                        <FormControlLabel
                            control={
                                <Checkbox
                                    checked={openInNewTab}
                                    onChange={(e) => setOpenInNewTab(e.target.checked)}
                                    size="small"
                                />
                            }
                            label={<Typography variant="body2">Open link in a new tab</Typography>}
                            sx={{ mb: 2 }}
                        />

                        <Typography variant="subtitle1" sx={{ mb: 1 }}>Or link to existing content</Typography>
                        <Select
                            onChange={handleSelectChange}
                            options={formattedSelectOptions}
                            isMulti={false}
                            name={`${field_name}-select`}
                            className="basic-single-select"
                            classNamePrefix="select"
                            maxMenuHeight={230}
                            // Set value for react-select if currentLinkData.url matches an option
                            value={formattedSelectOptions.flatMap(group => group.options).find(option => option.value === linkUrl)}
                        />
                    </DialogContent>
                    <DialogActions sx={{ pt: 2, pr: 0, pb: 0, pl: 0, justifyContent: 'flex-end' }}> {/* Adjusted padding */}
                        <Button
                            variant="contained"
                            onClick={handleCloseModal}
                            sx={{
                                backgroundColor: '#1976d2',
                                '&:hover': { backgroundColor: '#1565c0' },
                                borderRadius: '8px',
                                textTransform: 'none',
                            }}
                        >
                            Apply Link
                        </Button>
                    </DialogActions>
                </Dialog>

                {field_required_alert && hasError && (
                    <FormHelperText error>{`${formattedLabel} requires a URL.`}</FormHelperText>
                )}
            </FormControl>
        </Box>
    );
};

export default LinkField;
