import React, { useEffect, useState } from "react";
import {
    Box,
    Typography,
    TextField,
    Button,
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    Paper,
    Select,
    MenuItem,
    Collapse,
} from "@mui/material";
import {
    DragDropContext,
    Droppable,
    Draggable,
    DropResult,
} from "@hello-pangea/dnd";
import { useSelector, useDispatch } from "react-redux";
import { FIELD_TEMPLATES } from "../../../FieldJson";
import FormField from "../FormField";
import { setFieldData } from "../../../Store/Slice/addFormFieldSlice";
import ListSubheader from "@mui/material/ListSubheader"
type Field = {
    type: string;
    label: string;
    name: string;
    [key: string]: any;
};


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



    const syncToRedux = (updatedFields: Field[]) => {
        const structured = updatedFields.map((f, i) => ({ position: i + 1, ...f }));
        dispatch(setFieldData(structured));
        setFields(updatedFields);
    };

    const toggleExpand = (index: number) =>
        setExpandedIndex(expandedIndex === index ? null : index);

    const updateField = (index: number, key: keyof Field, value: any) => {
        const updated = [...fields];

        if (key === "type") {
            // If changing type, remove old keys, apply new defaults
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
        const type = "Text";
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
                                                                🗑️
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
                                                                            value={field.type}
                                                                            onChange={(e) => updateField(idx, "type", e.target.value)}
                                                                        >
                                                                            <ListSubheader>Basic</ListSubheader>
                                                                            {["Text", "Textarea", "Wysiwyg", "Number", "Email", "Image", "Gallery"].map((type) => (
                                                                                <MenuItem key={type} value={type}>{type}</MenuItem>
                                                                            ))}

                                                                            <ListSubheader>Advanced</ListSubheader>
                                                                            {["File", "oEmbed", "ColorPicker", "DateTimePicker", "Range", "Password"].map((type) => (
                                                                                <MenuItem key={type} value={type}>{type}</MenuItem>
                                                                            ))}

                                                                            <ListSubheader>Option</ListSubheader>
                                                                            {["Select", "Checkbox", "Radio", "ButtonGroup", "TrueFalse", "GoogleMap"].map((type) => (
                                                                                <MenuItem key={type} value={type}>{type}</MenuItem>
                                                                            ))}

                                                                            <ListSubheader>Relationship</ListSubheader>
                                                                            {["Link", "PostObject", "Url", "Relationship", "Taxonomy", "User"].map((type) => (
                                                                                <MenuItem key={type} value={type}>{type}</MenuItem>
                                                                            ))}

                                                                            <ListSubheader>Layout</ListSubheader>
                                                                            {["Message", "Group", "Repeater", "Clone"].map((type) => (
                                                                                <MenuItem key={type} value={type}>{type}</MenuItem>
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
                                                                            Description
                                                                        </Typography>
                                                                        <TextField
                                                                            fullWidth
                                                                            minRows={2}
                                                                            size="small"
                                                                            value={field.description || ""}
                                                                            onChange={(e) => updateField(idx, "description", e.target.value)}
                                                                        />
                                                                    </Box>

                                                                    {/* Extra fields */}
                                                                    <FormField
                                                                        field={field}
                                                                        index={idx}
                                                                        template={FIELD_TEMPLATES[field.type]}
                                                                        updateField={updateField}
                                                                    />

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
