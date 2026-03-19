import {
    Box,
    Button,
    FormControlLabel,
    IconButton,
    MenuItem,
    Select,
    SelectChangeEvent,
    Switch,
    TextField,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import React from "react";
import { toast } from 'react-toastify';
import { useSelector } from "react-redux";
import { CustomIOSSwitch } from "../CustomSwitch";

type DropdownGroup = {
    d1: string;
    d2: string;
    d3: string;
    conditionOperator: "And" | "Or" | "";
};

type DropdownKey = keyof Omit<DropdownGroup, "conditionOperator">;

interface ConditionFieldProps {
    conditionGroups: DropdownGroup[];
    onUpdateConditionGroups: (newGroups: DropdownGroup[]) => void;
    showCondition: boolean;
    onToggleShowCondition: (checked: boolean) => void;
    excludeLabels?: string[];
}

const ConditionField: React.FC<ConditionFieldProps> = ({
    conditionGroups,
    onUpdateConditionGroups,
    showCondition,
    onToggleShowCondition,
    excludeLabels = [],
}) => {
    const reduxFields = useSelector((state: any) => state.config.FieldData || []);

    const normalizeConditionOperators = (groups: DropdownGroup[]): DropdownGroup[] => {
        return groups.map((group, index) => {
            const isLast = index === groups.length - 1;
            return {
                ...group,
                conditionOperator: isLast ? "" : group.conditionOperator || "And",
            };
        });
    };

    const handleAddRuleGroup = () => {
        const newGroup: DropdownGroup = { d1: "", d2: "", d3: "", conditionOperator: "And" };
        const updated = [...conditionGroups, newGroup];
        onUpdateConditionGroups(normalizeConditionOperators(updated));
    };

    const handleDropdownChange = (index: number, key: DropdownKey, event: SelectChangeEvent<string>) => {
        const updated = conditionGroups.map((group, idx) =>
            idx === index ? { ...group, [key]: event.target.value, ...(key === "d1" || key === "d2" ? { d3: "" } : {}) } : group
        );
        onUpdateConditionGroups(normalizeConditionOperators(updated));
    };

    const handleConditionOperatorChange = (index: number, event: SelectChangeEvent<"And" | "Or">) => {
        const selectedOperator = event.target.value as "And" | "Or";
        const updated = conditionGroups.map((group) => ({ ...group }));
        if (index > 0) {
            updated[index - 1].conditionOperator = selectedOperator;
            updated[index].conditionOperator = "";
        }
        onUpdateConditionGroups(normalizeConditionOperators(updated));
    };

    const handleDeleteRuleGroup = (indexToDelete: number) => {
        if (conditionGroups.length === 1) {
            toast.error("Cannot delete the last rule group.");
            return;
        }
        const updated = conditionGroups.map((group) => ({ ...group }));
        if (indexToDelete > 0 && updated[indexToDelete].conditionOperator) {
            updated[indexToDelete - 1].conditionOperator = updated[indexToDelete].conditionOperator;
        }
        updated.splice(indexToDelete, 1);
        onUpdateConditionGroups(normalizeConditionOperators(updated));
    };

    const renderD3Field = (group: DropdownGroup, index: number) => {
        const fieldConfig = reduxFields.find((f: any) => f.label === group.d1);
        const selectedType = fieldConfig?.type?.toLowerCase() || "";
        const d2 = group.d2;

        const showAsSelectTypes = ["select", "radio", "checkbox", "buttongroup"];
        const isSelectableField = showAsSelectTypes.includes(selectedType);

        const choices: string[] = fieldConfig?.chocies?.split(",")?.map((c: string) => c.trim()) || [];

        const commonTextFieldProps = {
            key: "d3",
            value: group.d3,
            onChange: (e: any) =>
                handleDropdownChange(index, "d3", {
                    target: { value: e.target.value },
                } as SelectChangeEvent<string>),
            size: "small" as const,
            sx: { minWidth: "200px" },
        };

        if (isSelectableField) {
            if (["has_any", "has_none"].includes(d2)) {
                return (
                    <TextField
                        {...commonTextFieldProps}
                        disabled
                        placeholder="No input needed"
                    />
                );
            }

            if (["contains"].includes(d2)) {
                return (
                    <TextField
                        {...commonTextFieldProps}
                        placeholder="Enter text"
                    />
                );
            }

            if (["equal", "not_equal", "matches"].includes(d2)) {
                return (
                    <Select
                        key="d3"
                        value={group.d3}
                        onChange={(e) => handleDropdownChange(index, "d3", e)}
                        displayEmpty
                        size="small"
                        sx={{ minWidth: "200px" }}
                    >
                        <MenuItem value="">Select</MenuItem>
                        {choices.map((choice: string, idx: number) => (
                            <MenuItem key={idx} value={choice}>{choice}</MenuItem>
                        ))}
                    </Select>
                );
            }
        }

        return (
            <TextField
                {...commonTextFieldProps}
                placeholder="Enter value"
            />
        );
    };

    const d2Options = [
        { label: "Has any value", value: "has_any" },
        { label: "Has no value", value: "has_none" },
        { label: "Value is equal to", value: "equal" },
        { label: "Value is not equal to", value: "not_equal" },
        { label: "Value matches pattern", value: "matches" },
        { label: "Value contains", value: "contains" },
    ];

    return (
        <Box>
            <FormControlLabel
                control={<CustomIOSSwitch checked={showCondition} onChange={(e) => onToggleShowCondition(e.target.checked)} />}
                label="Enable Condition"
                sx={{ ml: 0, '& .MuiFormControlLabel-label': { ml: 1.5 } }}
            />
            {showCondition && (
                <Box mt={4}>
                    {conditionGroups.map((group, index) => (
                        <React.Fragment key={index}>
                            {index > 0 && (
                                <Box sx={{ mb: 2, width: "120px" }}>
                                    <Select
                                        value={conditionGroups[index - 1].conditionOperator || "And"}
                                        onChange={(e) => handleConditionOperatorChange(index, e as SelectChangeEvent<"And" | "Or">)}
                                        displayEmpty
                                        size="small"
                                        fullWidth
                                    >
                                        <MenuItem value="And">And</MenuItem>
                                        <MenuItem value="Or">Or</MenuItem>
                                    </Select>
                                </Box>
                            )}
                            <Box display="flex" gap={3} mb={2} alignItems="center">
                                <Select
                                    key="d1"
                                    value={group.d1}
                                    onChange={(e) => handleDropdownChange(index, "d1", e)}
                                    displayEmpty
                                    size="small"
                                    sx={{ minWidth: "200px" }}
                                >
                                    <MenuItem value="">Select</MenuItem>
                                    {reduxFields
                                        .filter((field: any) =>
                                            !excludeLabels.some((ex) =>
                                                ex?.trim().toLowerCase() === field.label?.trim().toLowerCase()
                                            )
                                        )
                                        .map((field: any, idx: number) => (
                                            <MenuItem key={idx} value={field.label}>
                                                {field.label}
                                            </MenuItem>
                                        ))}
                                </Select>

                                <Select
                                    key="d2"
                                    value={group.d2}
                                    onChange={(e) => handleDropdownChange(index, "d2", e)}
                                    displayEmpty
                                    size="small"
                                    sx={{ minWidth: "200px" }}
                                >
                                    <MenuItem value="">Select</MenuItem>
                                    {d2Options.map((opt) => (
                                        <MenuItem key={opt.value} value={opt.value}>
                                            {opt.label}
                                        </MenuItem>
                                    ))}
                                </Select>

                                {renderD3Field(group, index)}

                                <IconButton
                                    aria-label="delete"
                                    onClick={() => handleDeleteRuleGroup(index)}
                                    disabled={conditionGroups.length === 1}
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
    );
};

export default ConditionField;