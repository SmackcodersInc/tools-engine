import { Box, Button, IconButton, MenuItem, Select, SelectChangeEvent, Typography, CircularProgress } from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete';
import React, { useState, useEffect } from "react";

type Rule = {
  field: string;
  operator: string;
  value: string;
};

type RuleGroup = {
  rules: Rule[];
  logicOperator?: 'or';
};

type Option = {
  label: string;
  value: string;
};

interface SettingsProps {
  ruleGroups: RuleGroup[];
  onRuleGroupsChange: (updated: RuleGroup[]) => void;
  fieldOptions: Option[];
  operatorOptions: Option[];
  fetchValueOptions: (fieldValue: string) => Promise<Option[]>;
}

const Settings: React.FC<SettingsProps> = ({
  ruleGroups,
  onRuleGroupsChange,
  fieldOptions,
  operatorOptions,
  fetchValueOptions,
}) => {
  const [valueOptionsMap, setValueOptionsMap] = useState<Map<string, Option[]>>(new Map());
  const [loadingMap, setLoadingMap] = useState<Map<string, boolean>>(new Map());

  const getRuleKey = (groupIndex: number, ruleIndex: number) => `${groupIndex}-${ruleIndex}`;

  const updateLoadingState = (ruleKey: string, isLoading: boolean) => {
    setLoadingMap(prev => {
      const newMap = new Map(prev);
      if (isLoading) {
        newMap.set(ruleKey, true);
      } else {
        newMap.delete(ruleKey);
      }
      return newMap;
    });
  };

  const updateValueOptionsMap = (ruleKey: string, options: Option[]) => {
    setValueOptionsMap(prev => {
      const newMap = new Map(prev);
      newMap.set(ruleKey, options);
      return newMap;
    });
  };

  const loadValueOptionsForRule = async (groupIndex: number, ruleIndex: number, field: string) => {
    const ruleKey = getRuleKey(groupIndex, ruleIndex);
    updateLoadingState(ruleKey, true);
    try {
      const options = await fetchValueOptions(field);
      updateValueOptionsMap(ruleKey, options);
      const updatedRuleGroups = [...ruleGroups];
      const currentRule = updatedRuleGroups[groupIndex].rules[ruleIndex];
      const isCurrentValueValid = options.some(opt => opt.value === currentRule.value);

      if (!isCurrentValueValid && options.length > 0) {
        updatedRuleGroups[groupIndex].rules[ruleIndex].value = options[0].value;
        onRuleGroupsChange(updatedRuleGroups);
      } else if (!isCurrentValueValid && options.length === 0) {
        updatedRuleGroups[groupIndex].rules[ruleIndex].value = '';
        onRuleGroupsChange(updatedRuleGroups);
      }
    } catch (error) {
      console.error(`Failed to fetch options for rule ${ruleKey}:`, error);
      updateValueOptionsMap(ruleKey, []);
    } finally {
      updateLoadingState(ruleKey, false);
    }
  };

  useEffect(() => {
    ruleGroups.forEach((group, gIdx) => {
      group.rules.forEach((rule, rIdx) => {
        const ruleKey = getRuleKey(gIdx, rIdx);
        if (!valueOptionsMap.has(ruleKey) || (valueOptionsMap.get(ruleKey)?.length === 0 && !loadingMap.get(ruleKey) && rule.field)) {
          loadValueOptionsForRule(gIdx, rIdx, rule.field);
        }
      });
    });
  }, [ruleGroups]);

  const getDefaultRule = async (): Promise<Rule> => {
    const defaultField = fieldOptions.length > 0 ? fieldOptions[0].value : '';
    const defaultOperator = operatorOptions.length > 0 ? operatorOptions[0].value : '';
    let defaultValue = '';

    if (defaultField) {
      try {
        const fetchedOptions = await fetchValueOptions(defaultField);
        defaultValue = fetchedOptions.length > 0 ? fetchedOptions[0].value : '';
      } catch (error) {
        console.error("Failed to fetch default value options:", error);
      }
    }
    return {
      field: defaultField,
      operator: defaultOperator,
      value: defaultValue,
    };
  };

  const handleAddRule = async (groupIndex: number) => {
    // Deep clone the entire ruleGroups array to ensure all nested arrays are mutable
    const updatedRuleGroups = JSON.parse(JSON.stringify(ruleGroups)); // <--- Add deep clone here
    const newRule = await getDefaultRule();
    updatedRuleGroups[groupIndex].rules.push(newRule);
    onRuleGroupsChange(updatedRuleGroups);
    setTimeout(() => {
      loadValueOptionsForRule(groupIndex, updatedRuleGroups[groupIndex].rules.length - 1, newRule.field);
    }, 0);
  };

  const handleAddRuleGroup = async () => {
    // Deep clone the entire ruleGroups array
    const updatedRuleGroups = JSON.parse(JSON.stringify(ruleGroups)); // <--- Add deep clone here
    const newRule = await getDefaultRule();
    const newRuleGroup: RuleGroup = { rules: [newRule], logicOperator: 'or' };
    updatedRuleGroups.push(newRuleGroup); // Pushing a new group
    onRuleGroupsChange(updatedRuleGroups);
    setTimeout(() => {
      loadValueOptionsForRule(updatedRuleGroups.length - 1, 0, newRule.field);
    }, 0);
  };
  const handleRuleChange = (
    groupIndex: number,
    ruleIndex: number,
    key: keyof Rule,
    event: SelectChangeEvent<string>
  ) => {
    // Deep clone the entire ruleGroups array
    const updatedRuleGroups = JSON.parse(JSON.stringify(ruleGroups)); // <--- Add deep clone here
    const newFieldValue = event.target.value;
    const ruleKey = getRuleKey(groupIndex, ruleIndex);

    updatedRuleGroups[groupIndex].rules[ruleIndex] = {
      ...updatedRuleGroups[groupIndex].rules[ruleIndex],
      [key]: newFieldValue,
    };

    if (key === 'field') {
      updatedRuleGroups[groupIndex].rules[ruleIndex].value = '';
      onRuleGroupsChange(updatedRuleGroups);
      loadValueOptionsForRule(groupIndex, ruleIndex, newFieldValue);
    } else {
      onRuleGroupsChange(updatedRuleGroups);
    }
  };


  const handleDeleteRule = (groupIndex: number, ruleIndex: number) => {
    // Deep clone the entire ruleGroups array
    const updatedRuleGroups = JSON.parse(JSON.stringify(ruleGroups)); // <--- Add deep clone here
    const ruleKey = getRuleKey(groupIndex, ruleIndex);

    updatedRuleGroups[groupIndex].rules.splice(ruleIndex, 1);
    setValueOptionsMap(prev => {
      const newMap = new Map(prev);
      newMap.delete(ruleKey);
      return newMap;
    });

    if (updatedRuleGroups[groupIndex].rules.length === 0) {
      if (updatedRuleGroups.length === 1) {
        getDefaultRule().then(newRule => {
          const newRuleGroupsAfterDelete: RuleGroup[] = [{ rules: [newRule] }]; // Create entirely new structure
          onRuleGroupsChange(newRuleGroupsAfterDelete);
          setTimeout(() => {
            loadValueOptionsForRule(groupIndex, 0, newRule.field);
          }, 0);
        });
      } else {
        updatedRuleGroups.splice(groupIndex, 1);
        onRuleGroupsChange(updatedRuleGroups);
      }
    } else {
      const newMap = new Map(); // Reinitialize map to prevent issues from old keys/references
      updatedRuleGroups.forEach((group: any, gIdx: any) => {
        group.rules.forEach((rule: any, rIdx: any) => {
          const oldKey = `${gIdx}-${rIdx + (rIdx >= ruleIndex && gIdx === groupIndex ? 1 : 0)}`; // Original rule key before splice
          // Ensure to get options for the rule at its new index in the updated structure
          const currentRuleKey = getRuleKey(gIdx, rIdx); // Key in the *new* updatedRuleGroups
          if (valueOptionsMap.has(oldKey) && gIdx === groupIndex && rIdx >= ruleIndex) {
            // This rule moved up because one was deleted before it in the same group
            newMap.set(currentRuleKey, valueOptionsMap.get(`${gIdx}-${rIdx + 1}`)); // Get option from the next old index
          } else if (valueOptionsMap.has(getRuleKey(gIdx, rIdx))) { // For rules not affected by index shifts
            newMap.set(currentRuleKey, valueOptionsMap.get(getRuleKey(gIdx, rIdx)));
          } else {
            // For newly moved rules or rules whose options are not yet in map, trigger load later if needed
            // This branch might be complex. Simplest is often to re-fetch on useEffect if missing.
          }
        });
      });
      setValueOptionsMap(newMap);
      onRuleGroupsChange(updatedRuleGroups);
    }
  };

  return (
    <Box>
      {ruleGroups.map((group, groupIndex) => (
        <React.Fragment key={groupIndex}>
          {groupIndex > 0 && (
            <Box sx={{ mb: 2, mt: 3, display: 'flex', alignItems: 'center' }}>
              <Typography sx={{ fontWeight: 'bold' }}>or</Typography>
            </Box>
          )}
          <Box sx={{ border: '1px solid #eee', p: 2, mb: 2, borderRadius: '8px' }}>
            {group.rules.map((rule, ruleIndex) => {
              const ruleKey = getRuleKey(groupIndex, ruleIndex);
              const currentRuleValueOptions = valueOptionsMap.get(ruleKey) || [];
              const isLoadingValueOptions = loadingMap.get(ruleKey) || false;

              return (
                <Box key={ruleKey} display="flex" gap={3} mb={2} alignItems="center">
                  <Select
                    value={rule.field}
                    onChange={(e) => handleRuleChange(groupIndex, ruleIndex, 'field', e)}
                    displayEmpty
                    size="small"
                    sx={{ minWidth: '200px', borderRadius: '8px' }}
                  >
                    {fieldOptions.map((option) => (
                      <MenuItem key={option.value} value={option.value}>{option.label}</MenuItem>
                    ))}
                  </Select>
                  <Select
                    value={rule.operator}
                    onChange={(e) => handleRuleChange(groupIndex, ruleIndex, 'operator', e)}
                    displayEmpty
                    size="small"
                    sx={{ minWidth: '150px', borderRadius: '8px' }}
                  >
                    {operatorOptions.map((option) => (
                      <MenuItem key={option.value} value={option.value}>{option.label}</MenuItem>
                    ))}
                  </Select>
                  <Select
                    value={rule.value}
                    onChange={(e) => handleRuleChange(groupIndex, ruleIndex, 'value', e)}
                    displayEmpty
                    size="small"
                    sx={{ minWidth: '200px', borderRadius: '8px' }}
                    disabled={isLoadingValueOptions || currentRuleValueOptions.length === 0}
                    IconComponent={() => isLoadingValueOptions ? <CircularProgress size={20} sx={{ mr: 1 }} /> : null}
                  >
                    {isLoadingValueOptions ? (
                      <MenuItem disabled>Loading...</MenuItem>
                    ) : currentRuleValueOptions.length > 0 ? (
                      currentRuleValueOptions.map((option) => (
                        <MenuItem key={option.value} value={option.value}>{option.label}</MenuItem>
                      ))
                    ) : (
                      <MenuItem value="" disabled>No options available</MenuItem>
                    )}
                  </Select>
                  <IconButton
                    aria-label="delete"
                    onClick={() => handleDeleteRule(groupIndex, ruleIndex)}
                    disabled={ruleGroups.length === 1 && group.rules.length === 1}
                    sx={{ borderRadius: '50%' }}
                  >
                    <DeleteIcon />
                  </IconButton>
                  <Button variant="outlined" size="small" onClick={() => handleAddRule(groupIndex)}
                    sx={{ borderRadius: '8px' }}
                  >
                    and
                  </Button>
                </Box>
              );
            })}
          </Box>
        </React.Fragment>
      ))}
      <Box sx={{ mt: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
        <Typography sx={{ fontWeight: 'bold' }}>or</Typography>
        <Button variant="outlined" onClick={handleAddRuleGroup}
          sx={{ borderRadius: '8px' }}
        >
          Add rule group
        </Button>
      </Box>
    </Box>
  );
};

export default Settings;
