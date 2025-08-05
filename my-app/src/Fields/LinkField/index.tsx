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
    Link as MuiLink,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    IconButton,
    MenuItem,
    Select as MuiSelect,
    SelectChangeEvent,
    ListSubheader,
} from '@mui/material';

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
    target: string;
}

interface LinkFieldProps {
    params: Record<string, any>;
}

const LinkField: React.FC<LinkFieldProps> = ({ params }) => {
    const {
        field_name,
        field_label,
        field_instructions,
        field_value: raw_field_value = [],
        field_required,
        field_required_alert,
        field_params: raw_field_params = [],
    } = params;

    const [staticFieldParams] = useState(params || []);
    console.log('params', 'color: #ffa640', params);

    const formatLabel = (label: string) => {
        return label
            .replace(/_/g, ' ')
            .split(' ')
            .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    };

    const formattedLabel = formatLabel(field_label || field_name || 'Link Field');

    const parseRawLinkValue = (valueArray: any[]): LinkValue => {
        const parsedLink: LinkValue = { url: '', title: '', target: '' };
        if (Array.isArray(valueArray)) {
            valueArray.forEach((item: any) => {
                if (item?.url !== undefined) parsedLink.url = item.url;
                if (item?.title !== undefined) parsedLink.title = item.title;
                if (item?.target !== undefined) parsedLink.target = item.target;
            });
        }
        return parsedLink;
    };

    const initialParsedLinkValue = parseRawLinkValue(raw_field_value);

    const [showModal, setShowModal] = useState(false);
    const [linkUrl, setLinkUrl] = useState(initialParsedLinkValue.url);
    const [linkText, setLinkText] = useState(initialParsedLinkValue.title);
    const [openInNewTab, setOpenInNewTab] = useState(initialParsedLinkValue.target === '_blank');
    const [currentLinkData, setCurrentLinkData] = useState<LinkValue>(initialParsedLinkValue);

    useEffect(() => {
        const newParsedValue = parseRawLinkValue(raw_field_value);
        if (JSON.stringify(newParsedValue) !== JSON.stringify(currentLinkData)) {
            setCurrentLinkData(newParsedValue);
            setLinkUrl(newParsedValue.url);
            setLinkText(newParsedValue.title);
            setOpenInNewTab(newParsedValue.target === '_blank');
        }
    }, [raw_field_value, currentLinkData]);

    const handleOpenModal = () => {
        console.log("Opening modal with staticFieldParams:", staticFieldParams);
        setLinkUrl(currentLinkData.url);
        setLinkText(currentLinkData.title);
        setOpenInNewTab(currentLinkData.target === '_blank');
        setShowModal(true);
    };

    const handleCloseModal = () => setShowModal(false);

    const handleApplyLink = () => {
        const updatedLink: LinkValue = {
            url: linkUrl.trim(),
            title: linkText.trim() || linkUrl.trim(), // fallback to URL if no title
            target: openInNewTab ? '_blank' : '',
        };

        // Only update if values have changed
        const hasChanged =
            updatedLink.url !== currentLinkData.url ||
            updatedLink.title !== currentLinkData.title ||
            updatedLink.target !== currentLinkData.target;

        if (hasChanged) {
            setCurrentLinkData(updatedLink);
        }

        setShowModal(false);
    };


    const handleClearLink = () => {
        setCurrentLinkData({ url: '', title: '', target: '' });
        setLinkUrl('');
        setLinkText('');
        setOpenInNewTab(false);
    };

    const handleSelectChange = (event: SelectChangeEvent<string>) => {
        const selectedValue = event.target.value;

        let selectedLabel = '';
        staticFieldParams.forEach((group: any) => {
            const found = group.options.find((opt: any) => opt.value === selectedValue);
            if (found) selectedLabel = found.label;
        });

        setLinkUrl(selectedValue);
        setLinkText(selectedLabel);
    };


    const hasError = field_required && field_required_alert && !currentLinkData.url;
    const isLinkSet = currentLinkData.url !== '';

    return (
        <Box sx={{ mb: 2, p: 2, border: '1px solid #e0e0e0', borderRadius: '4px', bgcolor: '#fafafa' }}>
            <FormLabel component="legend" sx={{ fontWeight: 'bold', display: 'block', mb: 1, color: 'text.primary' }}>
                {formattedLabel}
                {field_required && (
                    <Typography component="span" sx={{ color: 'error.main', ml: 0.5 }}>*</Typography>
                )}
            </FormLabel>

            <FormControl component="fieldset" fullWidth error={hasError} required={!!field_required}>
                {field_instructions && (
                    <FormHelperText sx={{ mt: 0, mb: 1 }}>{field_instructions}</FormHelperText>
                )}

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
                        sx={{ textTransform: 'none', borderRadius: '8px', borderColor: '#1976d2', color: '#1976d2', '&:hover': { backgroundColor: 'rgba(25, 118, 210, 0.04)', borderColor: '#1565c0' } }}
                    >
                        Select Link
                    </Button>
                ) : (
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', p: 1.5, border: '1px solid #e0e0e0', borderRadius: '8px', bgcolor: '#f5f5f5' }}>
                        <Box sx={{ flexGrow: 1, textAlign: 'left' }}>
                            <Typography variant="body2" fontWeight="bold">{currentLinkData.title || currentLinkData.url}</Typography>
                            <MuiLink href={currentLinkData.url} target={currentLinkData.target || '_self'} rel={currentLinkData.target === '_blank' ? 'noopener noreferrer' : undefined} variant="caption" color="text.secondary" sx={{ wordBreak: 'break-all' }}>
                                {currentLinkData.url}
                            </MuiLink>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', ml: 2 }}>
                            <IconButton onClick={handleOpenModal} size="small" sx={{ p: 0.5 }}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" /><path d="m15 5 4 4" /></svg>
                            </IconButton>
                            <IconButton onClick={handleClearLink} size="small" sx={{ p: 0.5, ml: 1 }}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                            </IconButton>
                        </Box>
                    </Box>
                )}

                <Dialog open={showModal} onClose={handleCloseModal} aria-labelledby="select-link-dialog-title"
                    PaperProps={{
                        sx: {
                            width: '90%', maxWidth: '600px', borderRadius: '8px',
                            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)', p: 2,
                            display: 'flex', flexDirection: 'column', gap: '16px',
                        }
                    }}>
                    <DialogTitle id="select-link-dialog-title" sx={{ p: 0, pb: 2 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Typography variant="h6">Select Link</Typography>
                            <IconButton onClick={handleCloseModal} sx={{ p: 0.5 }}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                            </IconButton>
                        </Box>
                    </DialogTitle>

                    <DialogContent dividers sx={{ p: 0, '&::-webkit-scrollbar': { display: 'none' } }}>
                        <Typography variant="subtitle1" sx={{ mb: 1 }}>Enter the destination URL</Typography>
                        <TextField variant="outlined" size="small" fullWidth value={linkUrl} onChange={(e) => setLinkUrl(e.target.value)} sx={{ mb: 2 }} />
                        <TextField variant="outlined" size="small" fullWidth value={linkText} onChange={(e) => setLinkText(e.target.value)} sx={{ mb: 2 }} />
                        <FormControlLabel
                            control={<Checkbox checked={openInNewTab} onChange={(e) => setOpenInNewTab(e.target.checked)} size="small" />}
                            label={<Typography variant="body2">Open link in a new tab</Typography>}
                            sx={{ mb: 2 }}
                        />
                        <Typography variant="subtitle1" sx={{ mb: 1 }}>Or link to existing content</Typography>
                        <FormControl fullWidth size="small">
                            <MuiSelect
                                value={linkUrl}
                                onChange={handleSelectChange}
                                displayEmpty
                                inputProps={{ 'aria-label': 'Select existing content' }}
                                renderValue={(selected) => {
                                    if (!selected) return <em>None</em>;
                                    const matchedGroup = staticFieldParams.find((group: any) =>
                                        group.options.some((opt: any) => opt.value === selected)
                                    );
                                    const matchedOption = matchedGroup?.options.find((opt: any) => opt.value === selected);
                                    return matchedOption?.label || selected;
                                }}
                            >
                                <MenuItem value="">
                                    <em>None</em>
                                </MenuItem>

                                {staticFieldParams.map((group: any, groupIndex: number) => (
                                    [
                                        <ListSubheader key={`group-header-${groupIndex}`}>{group.label}</ListSubheader>,
                                        ...group.options.map((opt: any, optionIndex: number) => (
                                            <MenuItem key={`option-${groupIndex}-${optionIndex}`} value={opt.value}>
                                                {opt.label}
                                            </MenuItem>
                                        ))
                                    ]
                                ))}
                            </MuiSelect>
                        </FormControl>

                    </DialogContent>

                    <DialogActions sx={{ pt: 2, pr: 0, pb: 0, pl: 0, justifyContent: 'flex-end' }}>
                        <Button
                            variant="contained"
                            onClick={handleApplyLink}
                            sx={{ backgroundColor: '#1976d2', '&:hover': { backgroundColor: '#1565c0' }, borderRadius: '8px', textTransform: 'none' }}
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
