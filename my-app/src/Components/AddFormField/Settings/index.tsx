import { Box, Button, IconButton, MenuItem, Select, SelectChangeEvent, Typography } from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete';
import React from "react";

type Rule = {
  field: string;
  operator: string;
  value: string;
};

type RuleGroup = {
  rules: Rule[];
  logicOperator?: 'or';
};

interface SettingsProps {
  ruleGroups: RuleGroup[];
  onRuleGroupsChange: (updated: RuleGroup[]) => void;
}

const Settings: React.FC<SettingsProps> = ({ ruleGroups, onRuleGroupsChange }) => {

  const handleAddRule = (groupIndex: number) => {
    const updatedRuleGroups = [...ruleGroups];
    const newRule: Rule = { field: 'Post Type', operator: 'is equal to', value: 'Post' }; // Default values
    updatedRuleGroups[groupIndex].rules.push(newRule);
    onRuleGroupsChange(updatedRuleGroups);
  };

  const handleAddRuleGroup = () => {
    const newRule: Rule = { field: 'Post Type', operator: 'is equal to', value: 'Post' };
    const newRuleGroup: RuleGroup = { rules: [newRule], logicOperator: 'or' };
    onRuleGroupsChange([...ruleGroups, newRuleGroup]);
  };

  const handleRuleChange = (
    groupIndex: number,
    ruleIndex: number,
    key: keyof Rule,
    event: SelectChangeEvent<string>
  ) => {
    const updatedRuleGroups = [...ruleGroups];
    updatedRuleGroups[groupIndex].rules[ruleIndex] = {
      ...updatedRuleGroups[groupIndex].rules[ruleIndex],
      [key]: event.target.value,
    };
    onRuleGroupsChange(updatedRuleGroups);
  };

  const handleDeleteRule = (groupIndex: number, ruleIndex: number) => {
    const updatedRuleGroups = [...ruleGroups];
    updatedRuleGroups[groupIndex].rules.splice(ruleIndex, 1);

    if (updatedRuleGroups[groupIndex].rules.length === 0) {
      if (updatedRuleGroups.length === 1) {
        updatedRuleGroups[groupIndex].rules.push({ field: 'Post Type', operator: 'is equal to', value: 'Post' });
      } else {
        updatedRuleGroups.splice(groupIndex, 1);
      }
    }
    onRuleGroupsChange(updatedRuleGroups);
  };

  return (
    <Box>
      {ruleGroups.map((group, groupIndex) => (
        <React.Fragment key={groupIndex}>
          {groupIndex > 0 && (
            // "or" text separator for subsequent rule groups
            // This is displayed when groupIndex > 0, indicating an 'OR' relationship
            // with the previous group.
            <Box sx={{ mb: 2, mt: 3, display: 'flex', alignItems: 'center' }}>
              <Typography sx={{ fontWeight: 'bold' }}>or</Typography>
            </Box>
          )}
          <Box sx={{ border: '1px solid #eee', p: 2, mb: 2 }}>
            {group.rules.map((rule, ruleIndex) => (
              <Box key={ruleIndex} display="flex" gap={3} mb={2} alignItems="center">
                {(['field', 'operator', 'value'] as (keyof Rule)[]).map((key) => (
                  <Select
                    key={key}
                    value={rule[key]}
                    onChange={(e) => handleRuleChange(groupIndex, ruleIndex, key, e)}
                    displayEmpty
                    size="small"
                    sx={{ minWidth: '200px' }}
                  >
                    {key === 'field' && (
                      <MenuItem value="Post Type">Post Type</MenuItem>
                    )}
                    {key === 'operator' && (
                      <MenuItem value="is equal to">is equal to</MenuItem>
                    )}
                    {key === 'value' && (
                      <MenuItem value="Post">Post</MenuItem>
                    )}
                    {/* Add more dynamic options as needed */}
                  </Select>
                ))}

                <IconButton
                  aria-label="delete"
                  onClick={() => handleDeleteRule(groupIndex, ruleIndex)}
                  disabled={ruleGroups.length === 1 && group.rules.length === 1}
                >
                  <DeleteIcon />
                </IconButton>
                <Button variant="outlined" size="small" onClick={() => handleAddRule(groupIndex)}>
                  and
                </Button>
              </Box>
            ))}
          </Box>
        </React.Fragment>
      ))}

      <Box sx={{ mt: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
        <Typography sx={{ fontWeight: 'bold' }}>or</Typography>
        <Button variant="outlined" onClick={handleAddRuleGroup}>
          Add rule group
        </Button>
      </Box>
    </Box>
  );
};

export default Settings;
