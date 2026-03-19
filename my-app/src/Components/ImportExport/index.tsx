import React, { useState } from 'react';
import { toast } from 'react-toastify';
import {
    Box,
    Typography,
    Button,
    Paper,
} from '@mui/material';

export default function ImportExport() {
    const [selectedFile, setSelectedFile] = useState<File | null>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files.length > 0) {
            setSelectedFile(event.target.files[0]);
        } else {
            setSelectedFile(null);
        }
    };

    const handleImportFile = () => {
        if (selectedFile) {
            console.log('Importing file:', selectedFile.name);
            toast.info(`Importing file: ${selectedFile.name}`);
            // Add actual file import logic here
        } else {
            toast.error('Please choose a file to import.');
        }
    };

    const handleMainImport = () => {
        toast.info('Main Import button clicked!');
        // Add import logic for the main import button
    };

    const handleMainExport = () => {
        toast.info('Main Export button clicked!');
        // Add export logic
    };

    return (
        <Box sx={{
            // Overall container for the page
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'flex-start', // Align items to the start (top)
            minHeight: '100vh',
            bgcolor: '#e9f1f8', // Very light blue background

            fontFamily: 'Inter, sans-serif', // Set Inter font
            width: '100%', // Ensure the Box itself takes full width
        }}>
            <Paper elevation={3} sx={{
                // Main content paper
                p: { xs: 3, sm: 6 }, // Responsive padding
                width: 'calc(100% - 64px)', // Take full width minus padding from parent Box
                // Removed maxWidth to make it use the full available page width
                borderRadius: 3,
                textAlign: 'center',
                bgcolor: '#ffffff',
                boxShadow: '0 10px 30px rgba(0, 70, 120, 0.1)', // More prominent blue-tinted shadow
            }}>
                <Typography
                    variant="body1"
                    sx={{
                        mb: 4, // Slightly reduced margin-bottom
                        fontSize: '1.0rem', // Slightly smaller font size for body text
                        color: '#34495e', // Darker, professional blue-gray text
                        lineHeight: 1.5,
                    }}
                >
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim
                </Typography>

                {/* Import/Export Main Buttons Section */}
                <Box sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: 0,
                    mb: 6, // Adjusted margin-bottom
                }}>
                    <Button
                        variant="contained"
                        sx={{
                            bgcolor: '#2196f3', // Mid-range blue
                            color: 'white',
                            px: 5,
                            py: 1.6, // Slightly reduced height
                            borderRadius: '8px 0 0 8px',
                            boxShadow: 'none',
                            textTransform: 'uppercase',
                            fontWeight: 'bold',
                            transition: 'background-color 0.3s ease-in-out, transform 0.2s ease-in-out, box-shadow 0.3s ease-in-out',
                            '&:hover': {
                                bgcolor: '#1976d2', // Darker blue on hover
                                transform: 'translateY(-3px)', // More pronounced lift
                                boxShadow: '0 6px 15px rgba(33, 150, 243, 0.3)', // Matching shadow for hover
                            },
                            '&:active': {
                                transform: 'translateY(0)',
                                boxShadow: 'none',
                            },
                        }}
                        onClick={handleMainImport}
                    >
                        IMPORT
                    </Button>
                    <Button
                        variant="outlined"
                        sx={{
                            borderColor: '#2196f3', // Border matches mid-range blue
                            color: '#2196f3', // Text matches mid-range blue
                            px: 5,
                            py: 1.6,
                            borderRadius: '0 8px 8px 0',
                            borderLeft: 'none',
                            textTransform: 'uppercase',
                            fontWeight: 'bold',
                            transition: 'background-color 0.3s ease-in-out, color 0.3s ease-in-out, transform 0.2s ease-in-out, border-color 0.3s ease-in-out',
                            '&:hover': {
                                bgcolor: '#e3f2fd', // Very light blue background on hover
                                color: '#1976d2', // Darker text on hover
                                borderColor: '#1976d2',
                                transform: 'translateY(-3px)',
                                boxShadow: '0 6px 15px rgba(33, 150, 243, 0.1)',
                            },
                            '&:active': {
                                transform: 'translateY(0)',
                                boxShadow: 'none',
                            },
                        }}
                        onClick={handleMainExport}
                    >
                        EXPORT
                    </Button>
                </Box>

                {/* Import the Field Groups Section */}
                <Typography
                    variant="h6"
                    sx={{
                        mb: 3, // Reduced margin-bottom
                        fontWeight: 'bold',
                        color: '#1e374d', // Even darker blue-gray for headings
                    }}
                >
                    Import the Field Groups
                </Typography>

                <Box sx={{
                    display: 'flex',
                    flexDirection: { xs: 'column', sm: 'row' },
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: { xs: 2, sm: 3 },
                    mb: 4, // Adjusted margin-bottom
                }}>
                    {/* Hidden file input */}
                    <input
                        type="file"
                        id="file-upload"
                        onChange={handleFileChange}
                        style={{ display: 'none' }}
                    />
                    {/* Custom styled "Choose File" button */}
                    <label htmlFor="file-upload" style={{ width: 'auto' }}>
                        <Button
                            variant="outlined"
                            component="span"
                            sx={{
                                borderColor: '#90caf9', // Light blue border
                                color: '#2196f3', // Mid-range blue text
                                px: 3,
                                py: 1.1, // Slightly reduced height
                                borderRadius: 1,
                                fontWeight: 'medium',
                                transition: 'background-color 0.3s ease-in-out, border-color 0.3s ease-in-out, color 0.3s ease-in-out',
                                '&:hover': {
                                    bgcolor: '#e3f2fd', // Light blue on hover
                                    borderColor: '#2196f3',
                                    color: '#1976d2',
                                },
                            }}
                        >
                            Choose File
                        </Button>
                    </label>
                    <Typography
                        variant="body2"
                        sx={{
                            color: '#5e728e', // Muted blue-gray for file name text
                            flexShrink: 0,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                            maxWidth: { xs: '100%', sm: '200px' },
                        }}
                    >
                        {selectedFile ? selectedFile.name : 'No File Chosen'}
                    </Typography>
                </Box>

                {/* Bottom Import button */}
                <Button
                    variant="contained"
                    sx={{
                        bgcolor: '#42a5f5', // Slightly lighter blue for this import button
                        color: 'white',
                        px: 6,
                        py: 1.6,
                        borderRadius: 2,
                        boxShadow: '0 6px 15px rgba(66, 165, 245, 0.25)', // Blue shadow
                        textTransform: 'uppercase',
                        fontWeight: 'bold',
                        transition: 'background-color 0.3s ease-in-out, transform 0.2s ease-in-out, box-shadow 0.3s ease-in-out',
                        '&:hover': {
                            bgcolor: '#2196f3', // Darker blue on hover
                            transform: 'translateY(-3px)',
                            boxShadow: '0 8px 20px rgba(66, 165, 245, 0.4)',
                        },
                        '&:active': {
                            transform: 'translateY(0)',
                            boxShadow: 'none',
                        },
                        mt: 4, // Adjusted margin top
                    }}
                    onClick={handleImportFile}
                >
                    Import
                </Button>
            </Paper>
        </Box>
    );
}
