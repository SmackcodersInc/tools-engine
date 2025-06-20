
import { Box, Button, FormControlLabel, IconButton, MenuItem, Select, SelectChangeEvent, Switch } from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete';
import React from "react";


type DropdownGroup = {
    d1: string;
    d2: string;
    d3: string;
    conditionOperator: 'And' | 'Or' | '';
}

type DropdownKey = keyof Omit<DropdownGroup, 'conditionOperator'>;


interface ConditionFieldProps {
    conditionGroups: DropdownGroup[];
    onUpdateConditionGroups: (newGroups: DropdownGroup[]) => void;
    showCondition: boolean;
    onToggleShowCondition: (checked: boolean) => void;
}

const ConditionField: React.FC<ConditionFieldProps> = ({
    conditionGroups,
    onUpdateConditionGroups,
    showCondition,
    onToggleShowCondition,
}) => {


    const normalizeConditionOperators = (groups: DropdownGroup[]): DropdownGroup[] => {
        return groups.map((group, index) => {
            const isLast = index === groups.length - 1;
            return {
                ...group,
                conditionOperator: isLast ? '' : (group.conditionOperator || 'And'),
            };
        });
    };

    const handleAddRuleGroup = () => {
        const newGroup: DropdownGroup = { d1: '', d2: '', d3: '', conditionOperator: 'And' };
        const updated = [...conditionGroups, newGroup];
        onUpdateConditionGroups(normalizeConditionOperators(updated));
    };


    const handleDropdownChange = (
        index: number,
        key: DropdownKey,
        event: SelectChangeEvent<string>
    ) => {
        const updated = [...conditionGroups];
        updated[index] = {
            ...updated[index],
            [key]: event.target.value
        };
        onUpdateConditionGroups(normalizeConditionOperators(updated));
    };


    const handleConditionOperatorChange = (
        index: number,
        event: SelectChangeEvent<'And' | 'Or'>
    ) => {
        const selectedOperator = event.target.value as 'And' | 'Or';
        const updated = conditionGroups.map(group => ({ ...group }));

        if (index > 0) {
            updated[index - 1].conditionOperator = selectedOperator;
            updated[index].conditionOperator = '';
        }

        onUpdateConditionGroups(normalizeConditionOperators(updated));
    };

    const handleDeleteRuleGroup = (indexToDelete: number) => {
        if (conditionGroups.length === 1) {
            alert("Cannot delete the last rule group.");
            return;
        }
        const updated = conditionGroups.map(group => ({ ...group }));

        if (indexToDelete > 0 && updated[indexToDelete].conditionOperator) {
            updated[indexToDelete - 1].conditionOperator = updated[indexToDelete].conditionOperator;
        }

        updated.splice(indexToDelete, 1);

        onUpdateConditionGroups(normalizeConditionOperators(updated));
    };


    return (
        <Box>
            <FormControlLabel
                control={
                    <Switch

                        checked={showCondition}
                        onChange={(e) => onToggleShowCondition(e.target.checked)}
                    />
                }
                label=""
            />
            {showCondition && (
                <Box>
                    {conditionGroups.map((group, index) => (
                        <React.Fragment key={index}>
                            {index > 0 && (
                                <Box sx={{ mb: 2, width: '120px' }}>
                                    <Select
                                        value={conditionGroups[index - 1].conditionOperator || "And"}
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
                                gap={3}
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
                                        sx={{
                                            minWidth: '200px'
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