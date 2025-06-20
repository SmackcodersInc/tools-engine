import { Box, Button, IconButton, MenuItem, Select, SelectChangeEvent } from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete';
import React from "react";

// Type for a single rule group
type RuleGroup = {
  field: string;
  operator: string;
  value: string;
  logicOperator: 'And' | 'Or' | '';
};

// Keys to update in each rule
type RuleKey = keyof Omit<RuleGroup, 'logicOperator'>;

interface SettingsProps {
  rules: RuleGroup[];
  onRulesChange: (updated: RuleGroup[]) => void;
}

const Settings: React.FC<SettingsProps> = ({ rules, onRulesChange }) => {
  const normalizeLogicOperators = (rules: RuleGroup[]): RuleGroup[] => {
    return rules.map((rule, index) => {
      const isLast = index === rules.length - 1;
      return {
        ...rule,
        logicOperator: isLast ? '' : (rule.logicOperator || 'And'), // keep user-chosen value
      };
    });
  };


  const handleAddRule = () => {
    const newRule: RuleGroup = { field: '', operator: '', value: '', logicOperator: 'And' };
    const updated = [...rules, newRule];
    onRulesChange(normalizeLogicOperators(updated));
  };


  const handleRuleChange = (
    index: number,
    key: RuleKey,
    event: SelectChangeEvent<string>
  ) => {
    const updated = [...rules];
    updated[index] = {
      ...updated[index],
      [key]: event.target.value,
    };
    onRulesChange(updated);
  };

  const handleLogicOperatorChange = (
    index: number,
    event: SelectChangeEvent<'And' | 'Or'>
  ) => {
    const selected = event.target.value as 'And' | 'Or';
    const updated = rules.map(rule => ({ ...rule }));

    if (index > 0) {
      updated[index - 1].logicOperator = selected;
      updated[index].logicOperator = '';
    }

    onRulesChange(updated);
  };

  const handleDeleteRule = (indexToDelete: number) => {
    if (rules.length === 1) {
      alert("At least one rule is required.");
      return;
    }

    const updated = rules.map(rule => ({ ...rule }));

    if (indexToDelete > 0 && updated[indexToDelete].logicOperator) {
      updated[indexToDelete - 1].logicOperator = updated[indexToDelete].logicOperator;
    }

    updated.splice(indexToDelete, 1);

    if (updated.length > 0 && indexToDelete === updated.length) {
      updated[updated.length - 1].logicOperator = '';
    }

    onRulesChange(updated);
  };

  return (
    <Box>
      {rules.map((rule, index) => (
        <React.Fragment key={index}>
          {index > 0 && (
            <Box sx={{ mb: 2, width: '120px' }}>
              <Select
                value={rules[index - 1].logicOperator || 'And'}
                onChange={(e) => handleLogicOperatorChange(index, e)}
                size="small"
                fullWidth
                displayEmpty
              >
                <MenuItem value="And">And</MenuItem>
                <MenuItem value="Or">Or</MenuItem>
              </Select>
            </Box>
          )}

          <Box display="flex" gap={3} mb={2} alignItems="center">
            {(['field', 'operator', 'value'] as RuleKey[]).map((key) => (
              <Select
                key={key}
                value={rule[key]}
                onChange={(e) => handleRuleChange(index, key, e)}
                displayEmpty
                size="small"
                sx={{ minWidth: '200px' }}
              >
                <MenuItem value="">Select</MenuItem>
                <MenuItem value="Post Type">Post Type</MenuItem>
                <MenuItem value="is equal to">is equal to</MenuItem>
                <MenuItem value="Post">Post</MenuItem>
              </Select>
            ))}

            <IconButton
              aria-label="delete"
              onClick={() => handleDeleteRule(index)}
              disabled={rules.length === 1}
            >
              <DeleteIcon />
            </IconButton>
          </Box>
        </React.Fragment>
      ))}

      <Button variant="outlined" onClick={handleAddRule}>
        Add Rule
      </Button>
    </Box>
  );
};

export default Settings;
