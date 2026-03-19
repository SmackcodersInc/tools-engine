import React, { useEffect, useState, useCallback } from "react";
import { Box, Typography, TextField, Button, Table, TableHead, TableRow, TableCell, TableBody, Paper, Select, MenuItem, Collapse, ListSubheader, FormControlLabel, Switch } from "@mui/material";
import { DragDropContext, Droppable, Draggable, DropResult } from "@hello-pangea/dnd";
import { useSelector, useDispatch } from "react-redux";
import { FIELD_TEMPLATES } from "../../../FieldJson";
import FormField from "../FormField";
import { setFieldData, setFormTitle, setSettingsData } from "../../../Store/Slice/addFormFieldSlice";
import DeleteIcon from '@mui/icons-material/Delete';
import { CustomIOSSwitch } from "../CustomSwitch";
import ConditionField from "../Condition";
import Settings from "../Settings";
import AccordionSubFields from "../RepeaterSubField";
import AccordionGroupFields from "../GroupField";
import FlexibleContentFields from "../FlexibleContent";
import axios from "axios";
import { ajaxUrl, nonce } from "../../../Constant";
import { Snackbar, Alert } from '@mui/material';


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
    console.log('reduxFields', 'color: #33cc99', reduxFields);
    const settingsData = useSelector((state: any) => state.config.SettingsData);
    const title = useSelector((state: any) => state.config.FormTitle || '');
    const [fields, setFields] = useState<Field[]>(reduxFields);
    const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState('');
    const [snackbarSeverity, setSnackbarSeverity] = useState<'success' | 'error'>('success');

    const syncToRedux = (updatedFields: Field[]) => {
        const structured = updatedFields.map((f, i) => ({ ...f, position: i + 1 }));
        dispatch(setFieldData(structured));
        setFields(updatedFields);
    };
    const toggleExpand = (index: number) =>
        setExpandedIndex(expandedIndex === index ? null : index);
    const updateField = (index: number, key: keyof Field, value: any) => {
        const updated = [...fields];

        // if (key === "type") {
        //     const newDefaults = applyTemplateDefaults(value);
        //     const newFieldIndex = `${value}-${Math.random().toString(36).substring(2, 7)}`;
        //     const cleanField: Field = {
        //         ...updated[index], // ✅ Keep existing values like ID, parent, etc.
        //         type: value,
        //         field_index: newFieldIndex,
        //         ...newDefaults     // Override with defaults for the new type
        //     };
        //     updated[index] = cleanField;
        // }
        if (key === "type") {
            const newDefaults = applyTemplateDefaults(value);
            const newFieldIndex = `${value}-${Math.random().toString(36).substring(2, 7)}`;

            const existing = updated[index];
            console.log('existing', 'color: #f200e2', existing);

            const cleanField: Field = {
                ID: existing.ID ?? undefined,
                parent: existing.parent ?? undefined,
                label: "", // fallback to required string
                name: "",  // fallback to required string
                type: value,
                field_index: newFieldIndex,
                ...newDefaults,
            };
            updated[index] = cleanField;
        }
        else {
            updated[index] = {
                ...updated[index],
                [key]: value,
            };

            // Auto-generate `name` from `label` (only when key === "label")
            if (key === "label") {
                const base = value
                    .toLowerCase()
                    .replace(/[^\w\s]/gi, "") // remove special characters
                    .trim()
                    .replace(/\s+/g, "_");   // replace spaces with underscores

                let unique = base || "field";
                let suffix = 1;
                const usedNames = fields
                    .filter((_, i) => i !== index)
                    .map((f) => f.name);

                while (usedNames.includes(unique)) {
                    unique = `${base}_${suffix++}`;
                }

                updated[index].name = unique;
            }


            if (!updated[index].field_index && updated[index].type) {
                updated[index].field_index = `${updated[index].type}-${Math.random().toString(36).substring(2, 7)}`;
            }
        }

        syncToRedux(updated);
    };

    const addField = () => {
        const DEFAULT_FIELD = "Post Type";
        const updatedSettings = settingsData.map((group: any) => ({
            ...group,
            rules: group.rules.map((rule: any) => ({
                ...rule,
                field: rule.field?.trim() === "" ? DEFAULT_FIELD : rule.field,
            })),
        }));
        dispatch(setSettingsData(updatedSettings));
        const type = "";
        const defaultValues = applyTemplateDefaults(type);
        const updated = [...fields, { type, label: "", name: "", ...defaultValues }];
        syncToRedux(updated);
    };
    const deleteField = (index: number) => {
        const deletedField = fields[index]; // Get the field before removing
        const updated = fields.filter((_, i) => i !== index);
        handleDelete(deletedField.ID)
        syncToRedux(updated);

        if (expandedIndex === index) setExpandedIndex(null);
    };

    const handleDelete = async (fieldId: number) => {
        if (fieldId === null || fieldId === undefined) return;

        const formData = new FormData();
        formData.set("action", "deleteFieldIdAction");
        formData.set("field_id", String(fieldId)); // Convert number to string
        formData.set("securekey", nonce);
        try {
            const response = await axios.post(ajaxUrl, formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });
            if (response.data.success) {
                setSnackbarOpen(true)
                setSnackbarMessage(response.data.data?.message || 'Field deleted successfully');
                setSnackbarSeverity('success');
            } else {
                setSnackbarMessage('Failed to delete field');
                setSnackbarSeverity('error');
            }
        } catch (error) {
            console.error("Save failed:", error);
        }

    }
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
        setFields(reduxFields);
    }, [reduxFields]);




    useEffect(() => {
        const currentUrl = window.location.href;
        const postId = currentUrl.match(/post=(\d+)/)?.[1];
        if (!postId) {
            dispatch(setFormTitle(''));
            localStorage.removeItem("FormTitle");

        } else {
            console.log("Skipping clear logic: postId found.");
        }
    }, [dispatch]); // Keep dispatch here, but consider adding URL if it can change without remount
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
        Clone: "clone",
        FlexibleContent: "flexiblecontent"
    };
    const TYPE_TO_DISPLAY_MAP: Record<string, string> = Object.fromEntries(
        Object.entries(DISPLAY_TO_TYPE_MAP).map(([label, type]) => [type, label])
    );

    const handleSave = async () => {
        const currentUrl = window.location.href;
        const autoKey = Math.random().toString(36).substring(2, 7).toUpperCase();
        const formData = new FormData();
        formData.set("action", "saveFields");
        formData.set("field_group_name", title);
        formData.set("ultimate_smack_fields", JSON.stringify(reduxFields));
        const transformedRuleGroups = (settingsData ?? []).map((group: any, index: any) => {
            const obj: Record<string, any> = { [`group_${index}`]: group.rules };
            if (group.logicOperator) obj.logicOperator = group.logicOperator;
            return obj;
        });
        formData.set("ultimate_field_group", JSON.stringify(transformedRuleGroups));

        formData.set("active", "Publish");
        formData.set("type_rule", "advanced")
        formData.set("key", autoKey);
        formData.set("url", currentUrl);
        formData.set("securekey", nonce);
        try {
            const response = await axios.post(ajaxUrl, formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });
            const res = response.data;
            console.log('res', 'color: #e50000', res);
            const isSuccess = res.success === true || res.success === 'true' || res.success === 1;
            const postId = res.url?.match(/post=(\d+)/)?.[1];
            if (isSuccess && postId) {
                setSnackbarMessage(res.message || 'Saved successfully!');
                setSnackbarSeverity('success');
                setSnackbarOpen(true);
                window.location.href = res.url
            }
            else {
                setSnackbarMessage(res.message || 'Failed to save.');
                setSnackbarSeverity('error');
                setSnackbarOpen(true);
            }
        } catch (error) {
            console.error("Save failed:", error);
        }
    };
    const handlePostID = useCallback(async (postId: string) => {
        const data = new FormData();
        data.set("action", "sendIdAction");
        data.set("post_id", postId);
        data.set("action_type", "edit");
        data.set("securekey", nonce);

        try {
            const { data: responseData } = await axios.post(ajaxUrl, data, {
                headers: { "Content-Type": "multipart/form-data" }
            });

            if (responseData.success) {
                dispatch(setFieldData(responseData.fields));

                const reverseOperatorMap: Record<string, string> = {
                    "is equal to": "is equal to",
                    "is not equal to": "is not equal to",
                    "is greater than": ">",
                    "is less than": "<"
                };
                const reverseFieldMap: Record<string, string> = {
                    "Post Type": "Post Type",
                    "Post Status": "Post Status",
                    "Post Taxonomy": "Post Taxonomy"
                };

                const convertedLocation = responseData.location
                    .map((group: any) => {
                        const gKey = Object.keys(group).find(k => k.startsWith("group_"));
                        if (!gKey) return null;

                        const rules = group[gKey].map((rule: any) => ({
                            field: reverseFieldMap[rule.field] || rule.field,
                            operator: reverseOperatorMap[rule.operator] || rule.operator,
                            value: rule.value
                        }));

                        return { rules };
                    })
                    .filter(Boolean);

                dispatch(setSettingsData(convertedLocation));

            } else {
                console.warn("Follow-up failed:", responseData);
            }
        } catch (err) {
            console.error("Error in handlePostID:", err);
        }
    }, [ajaxUrl, nonce, dispatch]);
    useEffect(() => {
        const currentUrl = window.location.href;
        const postId = currentUrl.match(/post=(\d+)/)?.[1];

        if (postId) {
            handlePostID(postId);
        }
    }, [handlePostID]);

    return (
        <>

            <Paper variant="outlined" sx={{ borderRadius: '8px' }}>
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
                                                            '&:hover': {
                                                                backgroundColor: '#e0e0e0',
                                                            },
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
                                                                sx={{ borderRadius: '8px' }}
                                                            >
                                                                <DeleteIcon />
                                                            </Button>
                                                        </TableCell>
                                                    </TableRow>
                                                    <TableRow>
                                                        <TableCell colSpan={4} style={{ padding: 0, border: 0 }}>
                                                            <Collapse in={expandedIndex === idx} timeout="auto" unmountOnExit>
                                                                <Box p={3} bgcolor="#f9f9f9" borderTop="1px solid #ccc" borderRadius="0 0 8px 8px">
                                                                    <Box mb={3}>
                                                                        <Typography sx={{ fontWeight: "bold", mb: 1 }}>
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
                                                                            sx={{ borderRadius: '8px' }}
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
                                                                            {["Message", "Group", "Repeater", "Clone", "FlexibleContent"].map((label) => (
                                                                                <MenuItem key={label} value={label}>{label}</MenuItem>
                                                                            ))}
                                                                        </Select>
                                                                    </Box>

                                                                    <Box display="flex" gap={2} mb={3}>
                                                                        <Box flex={1}>
                                                                            <Typography sx={{ fontWeight: "bold", mb: 1 }}>
                                                                                Label
                                                                            </Typography>
                                                                            <TextField
                                                                                fullWidth
                                                                                size="small"
                                                                                value={field.label || ""}
                                                                                onChange={(e) => updateField(idx, "label", e.target.value)}
                                                                                sx={{ borderRadius: '8px' }}
                                                                            />
                                                                        </Box>
                                                                        <Box flex={1}>
                                                                            <Typography sx={{ fontWeight: "bold", mb: 1 }}>
                                                                                Name
                                                                            </Typography>
                                                                            <TextField
                                                                                fullWidth
                                                                                size="small"
                                                                                value={field.name || ""}
                                                                                onChange={(e) => updateField(idx, "name", e.target.value)}
                                                                                sx={{ borderRadius: '8px' }}
                                                                                InputProps={{ readOnly: true }}
                                                                            />
                                                                            <Typography variant="caption" color="textSecondary" sx={{ mt: 0.5, display: 'block' }}>
                                                                                Unique identifier used for API and logic.
                                                                            </Typography>
                                                                        </Box>
                                                                    </Box>

                                                                    <Box mb={3}>
                                                                        <Typography sx={{ fontWeight: "bold", mb: 1 }}>
                                                                            Instructions
                                                                        </Typography>
                                                                        <TextField
                                                                            fullWidth
                                                                            size="small"
                                                                            multiline
                                                                            rows={3}
                                                                            placeholder="Enter instructions for the user..."
                                                                            value={field.instructions || ""}
                                                                            onChange={(e) => updateField(idx, "instructions", e.target.value)}
                                                                            sx={{ borderRadius: '8px' }}
                                                                        />
                                                                    </Box>
                                                                    {field.type === "clone" && (
                                                                        <Box display="flex" alignItems="center" mb={3}>
                                                                            <Typography sx={{ width: 160, fontWeight: "bold", mt: 1 }}>
                                                                                Fields
                                                                            </Typography>

                                                                            <Select
                                                                                fullWidth
                                                                                size="small"
                                                                                value={field.clone_field || ""}
                                                                                onChange={(e) => updateField(idx, "clone_field", e.target.value)}
                                                                                sx={{ borderRadius: '8px' }}
                                                                            >
                                                                                <MenuItem value="">Select a field</MenuItem>
                                                                                {reduxFields
                                                                                    .filter((f: any) => f.type !== "clone") // 🔥 EXCLUDE 'clone'
                                                                                    .map((f: any, i: number) => (
                                                                                        <MenuItem key={i} value={f.field_index}>
                                                                                            {f.label || f.name || f.field_index}
                                                                                        </MenuItem>
                                                                                    ))}
                                                                            </Select>
                                                                        </Box>
                                                                    )}

                                                                    <FormField
                                                                        field={field}
                                                                        index={idx}
                                                                        template={FIELD_TEMPLATES[field.type]}
                                                                        updateField={updateField}
                                                                    />
                                                                    <Box mb={3}>
                                                                        <Typography sx={{ fontWeight: "bold", mb: 1 }}>
                                                                            Mandatory
                                                                        </Typography>

                                                                        <FormControlLabel
                                                                            control={
                                                                                <CustomIOSSwitch
                                                                                    checked={Boolean(field.required)}
                                                                                    onChange={(e) => updateField(idx, "required", e.target.checked)}
                                                                                    size="small"
                                                                                />
                                                                            }
                                                                            label={field.required ? "True" : "False"}
                                                                            sx={{ ml: 0, '& .MuiFormControlLabel-label': { ml: 1.5 } }}
                                                                        />
                                                                    </Box>

                                                                    <Box mb={4}>
                                                                        <Typography sx={{ fontWeight: "bold", mb: 1 }}>
                                                                            Condition
                                                                        </Typography>
                                                                        <Box>
                                                                            <ConditionField
                                                                                conditionGroups={field.conditionGroups || [{ d1: '', d2: '', d3: '', conditionOperator: '' }]}
                                                                                onUpdateConditionGroups={(newGroups) => updateField(idx, "conditionGroups", newGroups)}
                                                                                showCondition={field.showCondition || false}
                                                                                onToggleShowCondition={(checked) => updateField(idx, "showCondition", checked)}
                                                                                excludeLabels={[field.label]}
                                                                            />
                                                                        </Box>
                                                                    </Box>
                                                                    {field.type === "repeater" && (
                                                                        <Box mt={3} ml={4}>
                                                                            <Typography fontWeight="bold" mb={1}>
                                                                                Repeater Sub Fields
                                                                            </Typography>
                                                                            <AccordionSubFields
                                                                                fields={field.subfields || []}
                                                                                onChange={(updatedSubfields) =>
                                                                                    updateField(idx, "subfields", updatedSubfields)
                                                                                }
                                                                            />
                                                                        </Box>
                                                                    )}
                                                                    {field.type === "group" && (
                                                                        <Box mt={3} ml={4}>
                                                                            <Typography fontWeight="bold" mb={1}>
                                                                                Group Sub Fields
                                                                            </Typography>
                                                                            <AccordionGroupFields
                                                                                fields={field.subfields || []}
                                                                                onChange={(updatedSubfields) =>
                                                                                    updateField(idx, "subfields", updatedSubfields)
                                                                                }
                                                                            />
                                                                        </Box>
                                                                    )}
                                                                    {field.type === "flexiblecontent" && (
                                                                        <Box mt={3} ml={4}>
                                                                            <Typography fontWeight="bold" mb={1}>
                                                                                Flexible Content Fields
                                                                            </Typography>
                                                                            <FlexibleContentFields
                                                                                fields={field.subfields || []}
                                                                                onChange={(updatedSubfields) =>
                                                                                    updateField(idx, "subfields", updatedSubfields)
                                                                                }
                                                                            />
                                                                        </Box>
                                                                    )}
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
                <Button variant="contained" onClick={addField}
                    sx={{ borderRadius: '8px' }}
                >
                    Add Field
                </Button>
                <Button variant="contained" color="primary" onClick={handleSave}
                    sx={{ borderRadius: '8px' }}
                >
                    Save
                </Button>
            </Box>
            <Box sx={{ bgcolor: "#fff", borderRadius: 2, border: "1px solid #f0f0f0", mt: 4, overflow: "hidden" }}>
                <Box sx={{ px: 3, py: 2.5, borderBottom: "1px solid #f0f0f0" }}>
                    <Typography variant="h6" fontWeight={700} sx={{ color: "#1e293b", mb: 0.5 }}>
                        Settings
                    </Typography>
                </Box>
                <Box sx={{ p: 4 }}>
                    <Settings />
                </Box>
            </Box>

            <Snackbar
                open={snackbarOpen}
                autoHideDuration={3000}
                onClose={() => setSnackbarOpen(false)}
                anchorOrigin={{ vertical: 'top', horizontal: 'right' }} // 👈 Top-right position
            >
                <Alert
                    onClose={() => setSnackbarOpen(false)}
                    severity={snackbarSeverity}
                    sx={{ width: '100%' }}
                >
                    {snackbarMessage}
                </Alert>
            </Snackbar>


        </>
    );
}
