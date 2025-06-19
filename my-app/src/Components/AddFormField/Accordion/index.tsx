import React, { useEffect, useState } from "react";
import { Box, Typography, TextField, Button, Table, TableHead, TableRow, TableCell, TableBody, Paper, Select, MenuItem, Collapse, Switch, SelectChangeEvent, IconButton } from "@mui/material";
import { DragDropContext, Droppable, Draggable, DropResult, } from "@hello-pangea/dnd";
import { useSelector, useDispatch } from "react-redux";
import { FIELD_TEMPLATES } from "../../../FieldJson";
import FormField from "../FormField";
import { setFieldData } from "../../../Store/Slice/addFormFieldSlice";
import ListSubheader from "@mui/material/ListSubheader"
import DeleteIcon from '@mui/icons-material/Delete';
import FormControlLabel from '@mui/material/FormControlLabel';


type Field = {
    type: string;
    label: string;
    name: string;
    [key: string]: any;
};

type DropdownGroup = {
    d1: string;
    d2: string;
    d3: string;
    conditionOperator: 'And' | 'Or' | '';
}

type DropdownKey = keyof DropdownGroup;

const applyTemplateDefaults = (type: string): Partial<Field> => {
    const template = FIELD_TEMPLATES[type];
    if (!template) return {};

    const defaultValues: Record<string, any> = {};

    Object.entries(template).forEach(([key, cfg]: any) => {
        if (["type", "label", "name"].includes(key)) return;
        if (cfg.default !== undefined) {
            defaultValues[key] = cfg.default;
        }
    });

    return defaultValues;
};

export default function Accordion() {

    const dispatch = useDispatch();
    const reduxFields = useSelector((state: any) => state.config.FieldData || []);
    console.log('reduxFields', 'color: #00e600', reduxFields);
    const [fields, setFields] = useState<Field[]>(reduxFields);
    const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
    const [showCondition, setShowCondition] = useState(false);
    const [dropdownGroups, setDropdownGroups] = useState<DropdownGroup[]>([
        { d1: '', d2: '', d3: '', conditionOperator: '' }
    ]);

    console.log('dropdownGroups', 'color: #00e600', dropdownGroups);
    const syncToRedux = (updatedFields: Field[]) => {
        const structured = updatedFields.map((f, i) => ({ ...f, position: i + 1 }));
        dispatch(setFieldData(structured));
        setFields(updatedFields);
    };


    const toggleExpand = (index: number) =>
        setExpandedIndex(expandedIndex === index ? null : index);

    const updateField = (index: number, key: keyof Field, value: any) => {
        const updated = [...fields];

        if (key === "type") {
            const newDefaults = applyTemplateDefaults(value);
            const cleanField: Field = {
                type: value,
                label: updated[index].label || "",
                name: updated[index].name || "",
                ...newDefaults,
            };

            updated[index] = cleanField;
        } else {
            updated[index] = { ...updated[index], [key]: value };
        }

        syncToRedux(updated);
    };


    const addField = () => {
        const type = "";
        const defaultValues = applyTemplateDefaults(type);
        const updated = [...fields, { type, label: "", name: "", ...defaultValues }];

        syncToRedux(updated);
    };

    const deleteField = (index: number) => {
        const updated = fields.filter((_, i) => i !== index);
        syncToRedux(updated);
        if (expandedIndex === index) setExpandedIndex(null);
    };


    const onDragEnd = (result: DropResult) => {
        if (!result.destination) return;
        const updated = [...fields];
        const [moved] = updated.splice(result.source.index, 1);
        updated.splice(result.destination.index, 0, moved);
        syncToRedux(updated);
        if (expandedIndex !== null) {
            if (expandedIndex === result.source.index) setExpandedIndex(result.destination.index);
            else if (
                result.source.index < expandedIndex &&
                result.destination.index >= expandedIndex
            )
                setExpandedIndex(expandedIndex - 1);
            else if (
                result.source.index > expandedIndex &&
                result.destination.index <= expandedIndex
            )
                setExpandedIndex(expandedIndex + 1);
        }
    };

    useEffect(() => {
        setFields(reduxFields); // restore from Redux
    }, [reduxFields]);


    const DISPLAY_TO_TYPE_MAP: Record<string, string> = {
        Text: "textfield",
        Textarea: "textarea",
        Wysiwyg: "wysiwyg",
        Number: "number",
        Email: "email",
        Image: "image",
        Gallery: "gallery",

        File: "file",
        oEmbed: "oembed",
        ColorPicker: "colorpicker",
        DateTimePicker: "datetimepicker",
        Range: "range",
        Password: "password",

        Select: "select",
        Checkbox: "checkbox",
        Radio: "radio",
        ButtonGroup: "buttongroup",
        TrueFalse: "truefalse",
        GoogleMap: "googlemap",

        Link: "link",
        PostObject: "postobject",
        Url: "url",
        Relationship: "relationship",
        Taxonomy: "taxonomy",
        User: "user",

        Message: "message",
        Group: "group",
        Repeater: "repeater",
        Clone: "clone"
    };

    const TYPE_TO_DISPLAY_MAP: Record<string, string> = Object.fromEntries(
        Object.entries(DISPLAY_TO_TYPE_MAP).map(([label, type]) => [type, label])
    );
    const handleAddRuleGroup = () => {
        setDropdownGroups([...dropdownGroups, { d1: '', d2: '', d3: '', conditionOperator: 'And' }]); // Default to 'And' for new groups
    };

    const handleDropdownChange = (
        index: number,
        key: DropdownKey,
        event: SelectChangeEvent<string>
    ) => {
        const updated = [...dropdownGroups];
        updated[index] = {
            ...updated[index],
            [key]: event.target.value
        };
        setDropdownGroups(updated);
    };

    const handleConditionOperatorChange = (
        index: number,
        event: SelectChangeEvent<'And' | 'Or'>
    ) => {
        const updated = [...dropdownGroups];
        updated[index] = {
            ...updated[index],
            conditionOperator: event.target.value as 'And' | 'Or'
        };
        setDropdownGroups(updated);
    };
    const handleDeleteRuleGroup = (indexToDelete: number) => {
        if (dropdownGroups.length === 1) {
            alert("Cannot delete the last rule group.");
            return;
        }

        const updatedGroups = dropdownGroups.filter((_, index) => index !== indexToDelete);
        setDropdownGroups(updatedGroups);
    };

    return (
        <>
            <Paper variant="outlined">
                <DragDropContext onDragEnd={onDragEnd}>
                    <Droppable droppableId="fields">
                        {(provided) => (
                            <Table {...provided.droppableProps} ref={provided.innerRef}>
                                <TableHead sx={{ backgroundColor: "#e6f7ff" }}>
                                    <TableRow>
                                        <TableCell><b>Field Label</b></TableCell>
                                        <TableCell><b>Field Name</b></TableCell>
                                        <TableCell><b>Field Type</b></TableCell>
                                        <TableCell><b>Actions</b></TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {fields.map((field, idx) => (
                                        <Draggable key={idx} draggableId={idx.toString()} index={idx}>
                                            {(provided) => (
                                                <>
                                                    <TableRow
                                                        ref={provided.innerRef}
                                                        {...provided.draggableProps}
                                                        {...provided.dragHandleProps}
                                                        onClick={() => toggleExpand(idx)}
                                                        sx={{
                                                            cursor: "grab",
                                                            backgroundColor: expandedIndex === idx ? "#f5f5f5" : "inherit",
                                                        }}
                                                    >
                                                        <TableCell>{field.label || "(no label)"}</TableCell>
                                                        <TableCell>{field.name || "(no name)"}</TableCell>
                                                        <TableCell>{field.type}</TableCell>
                                                        <TableCell>
                                                            <Button
                                                                size="small"
                                                                color="error"
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    deleteField(idx);
                                                                }}
                                                            >
                                                                <DeleteIcon />
                                                            </Button>
                                                        </TableCell>
                                                    </TableRow>

                                                    <TableRow>
                                                        <TableCell colSpan={4} style={{ padding: 0, border: 0 }}>
                                                            <Collapse in={expandedIndex === idx} timeout="auto" unmountOnExit>
                                                                <Box p={3} bgcolor="#f9f9f9" borderTop="1px solid #ccc">
                                                                    {/* Field Type selector */}
                                                                    <Box display="flex" alignItems="center" mb={3}>
                                                                        <Typography sx={{ width: 160, fontWeight: "bold" }}>
                                                                            Field Type
                                                                        </Typography>
                                                                        <Select
                                                                            fullWidth
                                                                            size="small"
                                                                            value={TYPE_TO_DISPLAY_MAP[field.type] || field.type}
                                                                            onChange={(e) => {
                                                                                const selectedLabel = e.target.value;
                                                                                const internalType = DISPLAY_TO_TYPE_MAP[selectedLabel] || selectedLabel;
                                                                                updateField(idx, "type", internalType);
                                                                            }}
                                                                        >

                                                                            <ListSubheader>Basic</ListSubheader>
                                                                            {["Text", "Textarea", "Wysiwyg", "Number", "Email", "Image", "Gallery"].map((label) => (
                                                                                <MenuItem key={label} value={label}>{label}</MenuItem>
                                                                            ))}

                                                                            <ListSubheader>Advanced</ListSubheader>
                                                                            {["File", "oEmbed", "ColorPicker", "DateTimePicker", "Range", "Password"].map((label) => (
                                                                                <MenuItem key={label} value={label}>{label}</MenuItem>
                                                                            ))}

                                                                            <ListSubheader>Option</ListSubheader>
                                                                            {["Select", "Checkbox", "Radio", "ButtonGroup", "TrueFalse", "GoogleMap"].map((label) => (
                                                                                <MenuItem key={label} value={label}>{label}</MenuItem>
                                                                            ))}

                                                                            <ListSubheader>Relationship</ListSubheader>
                                                                            {["Link", "PostObject", "Url", "Relationship", "Taxonomy", "User"].map((label) => (
                                                                                <MenuItem key={label} value={label}>{label}</MenuItem>
                                                                            ))}

                                                                            <ListSubheader>Layout</ListSubheader>
                                                                            {["Message", "Group", "Repeater", "Clone"].map((label) => (
                                                                                <MenuItem key={label} value={label}>{label}</MenuItem>
                                                                            ))}
                                                                        </Select>

                                                                    </Box>

                                                                    {/* Label and Name inputs */}
                                                                    {["label", "name"].map((key) => (
                                                                        <Box key={key} display="flex" alignItems="center" mb={3}>
                                                                            <Typography sx={{ width: 160, fontWeight: "bold" }}>
                                                                                {key.charAt(0).toUpperCase() + key.slice(1)}
                                                                            </Typography>
                                                                            <TextField
                                                                                fullWidth
                                                                                size="small"
                                                                                value={field[key] || ""}
                                                                                onChange={(e) => updateField(idx, key as keyof Field, e.target.value)}
                                                                            />
                                                                        </Box>
                                                                    ))}
                                                                    <Box display="flex" alignItems="flex-start" mb={3}>
                                                                        <Typography sx={{ width: 160, fontWeight: "bold", mt: 1 }}>
                                                                            Instructions
                                                                        </Typography>
                                                                        <TextField
                                                                            fullWidth
                                                                            size="small"
                                                                            multiline
                                                                            rows={3} // use rows instead of minRows if you want a fixed height
                                                                            value={field.instructions || ""}
                                                                            onChange={(e) => updateField(idx, "instructions", e.target.value)}
                                                                        />
                                                                    </Box>


                                                                    {/* Extra fields */}
                                                                    <FormField
                                                                        field={field}
                                                                        index={idx}
                                                                        template={FIELD_TEMPLATES[field.type]}
                                                                        updateField={updateField}
                                                                    />
                                                                    <Box display="flex" alignItems="flex-start" mb={3}>
                                                                        <Typography sx={{ width: 160, fontWeight: "bold", mt: 1 }}>
                                                                            Condition
                                                                        </Typography>
                                                                        <Box>
                                                                            <FormControlLabel
                                                                                control={
                                                                                    <Switch
                                                                                        checked={showCondition}
                                                                                        onChange={(e) => setShowCondition(e.target.checked)}
                                                                                    />
                                                                                }
                                                                                label=""
                                                                            />
                                                                            {showCondition && (
                                                                                <Box>
                                                                                    {dropdownGroups.map((group, index) => (
                                                                                        <React.Fragment key={index}>
                                                                                            {index > 0 && (
                                                                                                <Box sx={{ mb: 2, width: '120px' }}> {/* Kept original width or slightly adjusted for 'And/Or' */}
                                                                                                    <Select
                                                                                                        value={group.conditionOperator}
                                                                                                        onChange={(e) => handleConditionOperatorChange(index, e as SelectChangeEvent<'And' | 'Or'>)}
                                                                                                        displayEmpty
                                                                                                        size="small"
                                                                                                        fullWidth
                                                                                                    >
                                                                                                        <MenuItem value="And">And</MenuItem>
                                                                                                        <MenuItem value="Or">Or</MenuItem>
                                                                                                    </Select>
                                                                                                </Box>
                                                                                            )}
                                                                                            <Box
                                                                                                display="flex"
                                                                                                gap={3} // Increased space between dropdowns (from 2 to 3)
                                                                                                mb={2}
                                                                                                alignItems="center"
                                                                                            >
                                                                                                {(['d1', 'd2', 'd3'] as DropdownKey[]).map((key) => (
                                                                                                    <Select
                                                                                                        key={key}
                                                                                                        value={group[key]}
                                                                                                        onChange={(e) => handleDropdownChange(index, key, e)}
                                                                                                        displayEmpty
                                                                                                        size="small"
                                                                                                        // fullWidth // Removed fullWidth to use specific minWidth
                                                                                                        sx={{
                                                                                                            // flex: 1, // Can remove if minWidth is used
                                                                                                            minWidth: '200px' // Increased minimum width for each field
                                                                                                        }}
                                                                                                    >
                                                                                                        <MenuItem value="">Select</MenuItem>
                                                                                                        <MenuItem value="Post Type">Post Type</MenuItem>
                                                                                                        <MenuItem value="is equal to">is equal to</MenuItem>
                                                                                                        <MenuItem value="Post">Post</MenuItem>
                                                                                                    </Select>
                                                                                                ))}

                                                                                                <IconButton
                                                                                                    aria-label="delete"
                                                                                                    onClick={() => handleDeleteRuleGroup(index)}
                                                                                                    disabled={dropdownGroups.length === 1}
                                                                                                >
                                                                                                    <DeleteIcon />
                                                                                                </IconButton>
                                                                                            </Box>
                                                                                        </React.Fragment>
                                                                                    ))}

                                                                                    <Button variant="outlined" onClick={handleAddRuleGroup}>
                                                                                        Add Rule Group
                                                                                    </Button>
                                                                                </Box>
                                                                            )}
                                                                        </Box>
                                                                    </Box>
                                                                </Box>
                                                            </Collapse>
                                                        </TableCell>
                                                    </TableRow>
                                                </>
                                            )}
                                        </Draggable>
                                    ))}
                                    {provided.placeholder}
                                </TableBody>
                            </Table>
                        )}
                    </Droppable>
                </DragDropContext>
            </Paper>

            <Box display="flex" justifyContent="space-between" mt={3}>
                <Button variant="contained" onClick={addField}>
                    Add Field
                </Button>
                <Button variant="contained" color="primary">
                    Save
                </Button>
            </Box>
        </>
    );
}
