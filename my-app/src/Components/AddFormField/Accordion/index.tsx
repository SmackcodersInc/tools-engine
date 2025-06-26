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
import ConditionField from "../Condition";
import Settings from "../Settings";
import AccordionSubFields from "../RepeaterSubField";
import AccordionGroupFields from "../GroupField";
import FlexibleContentFields from "../FlexibleContent";
import axios from "axios";
import { ajaxUrl, nonce } from "../../../Constant";


type Field = {
    type: string;
    label: string;
    name: string;
    [key: string]: any;
};

type Rule = {
    field: string;
    operator: string;
    value: string;
};
type RuleGroup = {
    rules: Rule[];
    logicOperator?: 'or';
};
declare const smack_ccp_data: { ajax_url: string; nonce: string; admin_page_url: string; imagePath: string; callback_url: string } | undefined;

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
    const [ruleGroups, setRuleGroups] = useState<RuleGroup[]>([
        {
            rules: [{ field: 'Post Type', operator: 'is equal to', value: 'Post' }],
        },
    ]);
    console.log('rules', 'color: #00a3cc', ruleGroups);
    const syncToRedux = (updatedFields: Field[]) => {
        const structured = updatedFields.map((f, i) => ({ ...f, position: i + 1 }));
        dispatch(setFieldData(structured));
        setFields(updatedFields);
    };


    const toggleExpand = (index: number) =>
        setExpandedIndex(expandedIndex === index ? null : index);

    const updateField = (index: number, key: keyof Field, value: any) => {
        const updated = [...fields];

        // Handle type change separately
        if (key === "type") {
            const newDefaults = applyTemplateDefaults(value);
            const newFieldIndex = `${value}-${Math.random().toString(36).substring(2, 7)}`;

            const cleanField: Field = {
                type: value,
                label: updated[index].label || "",
                name: updated[index].name || "",
                field_index: newFieldIndex,
                ...newDefaults,
            };

            updated[index] = cleanField;
        } else {
            updated[index] = {
                ...updated[index],
                [key]: value,
            };

            // Also: if field_index doesn't exist yet, assign one (in case it was missed)
            if (!updated[index].field_index && updated[index].type) {
                updated[index].field_index = `${updated[index].type}-${Math.random().toString(36).substring(2, 7)}`;
            }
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
        Clone: "clone",
        FlexibleContent: "flexiblecontent"
    };

    const TYPE_TO_DISPLAY_MAP: Record<string, string> = Object.fromEntries(
        Object.entries(DISPLAY_TO_TYPE_MAP).map(([label, type]) => [type, label])
    );

    const handleRuleGroupsChange = (updatedRuleGroups: RuleGroup[]) => {
        setRuleGroups(updatedRuleGroups);
    };


    const handleSave = async () => {
        const currentUrl = window.location.href;
        const autoKey = Math.random().toString(36).substring(2, 7).toUpperCase();
        const formData = new FormData();
        formData.set("action", "saveFields");
        formData.set("field_group_name", "Titile");
        formData.set("ultimate_smack_fields", JSON.stringify(reduxFields));
        formData.set("ultimate_field_group", JSON.stringify(ruleGroups));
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

            const postIdMatch = res.url.match(/post=(\d+)/);
            const postId = postIdMatch ? postIdMatch[1] : null;

            if (res.success && postId) {

                const data = new FormData();
                data.set("action", "sendIdAction");
                data.set("post_id", postId);
                data.set("action_type", "edit");
                data.set("securekey", nonce);

                const followUpResponse = await axios.post(ajaxUrl, data, {
                    headers: { "Content-Type": "multipart/form-data" },
                });

                console.log("Follow-up response:", followUpResponse.data);

                window.location.href = res.url;
            } else {
                console.error("Could not extract post ID or request failed.");
            }
        } catch (error) {
            console.error("Save failed:", error);
        }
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
                                                                            {["Message", "Group", "Repeater", "Clone", "FlexibleContent"].map((label) => (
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
                                                                            {/* Pass props to ConditionField */}
                                                                            <ConditionField
                                                                                conditionGroups={field.conditionGroups || [{ d1: '', d2: '', d3: '', conditionOperator: '' }]} // Default empty array if not set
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
                <Button variant="contained" onClick={addField}>
                    Add Field
                </Button>
                <Button variant="contained" color="primary" onClick={handleSave}>
                    Save
                </Button>
            </Box>

            <Box p={3} bgcolor="#f9f9f9">
                <Box
                    sx={{
                        mb: 1,
                        mt: 1,
                        pb: 1
                    }}
                >
                    <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                        Settings
                    </Typography>
                </Box>
                <Box
                    sx={{
                        p: 2,
                        bgcolor: '#fff',
                        border: '1px solid #ccc',
                        borderRadius: 2,
                        boxShadow: 1,
                        ml: 5
                    }}
                >
                    <Settings
                        ruleGroups={ruleGroups} // Changed from 'rules' to 'ruleGroups'
                        onRuleGroupsChange={handleRuleGroupsChange} // Changed from 'onRulesChange' to 'onRuleGroupsChange'
                    />
                </Box>
            </Box>

        </>
    );
}
