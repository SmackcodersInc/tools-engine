document.addEventListener('DOMContentLoaded', () => {
    if (!window.toolsEngineLogic || !toolsEngineLogic.rules) return;

    const rules = toolsEngineLogic.rules;

    const evaluateRule = (rule) => {
        const fieldWrapper = document.querySelector(`.wp-smack-${rule.field}`);
        if (!fieldWrapper) return false;

        const inputs = fieldWrapper.querySelectorAll('input, select, textarea');
        if (!inputs.length) return false;

        const operator = rule.operator;
        const expectedVal = rule.value;
        const type = rule.type || 'text';
        let values = [];

        if (type === 'checkbox') {
            inputs.forEach(input => {
                if (input.checked) values.push(input.value.trim());
            });
        } else if (type === 'radio') {
            const selected = Array.from(inputs).find(input => input.checked);
            if (selected) values = [selected.value.trim()];
        } else if (inputs[0].tagName === 'SELECT' && inputs[0].multiple) {
            Array.from(inputs[0].selectedOptions).forEach(opt => {
                values.push(opt.value.trim());
            });
        } else {
            values = [inputs[0].value.trim()];
        }

        switch (type) {
            case 'number': {
                const numValues = values.map(parseFloat).filter(v => !isNaN(v));
                const numExpected = parseFloat(expectedVal);
                switch (operator) {
                    case '>': return numValues.some(v => v > numExpected);
                    case '<': return numValues.some(v => v < numExpected);
                    case '>=': return numValues.some(v => v >= numExpected);
                    case '<=': return numValues.some(v => v <= numExpected);
                    case '==': return numValues.some(v => v == numExpected);
                    case '!=': return numValues.every(v => v != numExpected);
                }
                break;
            }
            default: {
                const parsedValues = values.flatMap(val => {
                    try {
                        const parsed = JSON.parse(val);
                        return Array.isArray(parsed) ? parsed : [parsed];
                    } catch (e) {
                        return [val];
                    }
                });

                switch (operator) {
                    case 'has_value': return parsedValues.some(v => v !== '');
                    case 'no_value': return parsedValues.every(v => v === '');
                    case '==': return parsedValues.some(v => {
                        return typeof v === 'object' ? v.value === expectedVal : v === expectedVal;
                    });
                    case '!=': return parsedValues.every(v => {
                        return typeof v === 'object' ? v.value !== expectedVal : v !== expectedVal;
                    });
                }
            }
        }

        return false;
    };

    const evaluateConditionGroups = (condition) => {
        if (!condition.status || !Array.isArray(condition.rules)) return false;

        const logic = condition.logic_type || 'and';
        const groupResults = condition.rules.map(group => {
            if (Array.isArray(group.rules)) {
                const ruleResults = group.rules.map(evaluateRule);
                return ruleResults.every(Boolean);
            }
            return false;
        });

        return logic === 'and'
            ? groupResults.every(Boolean)
            : groupResults.some(Boolean);
    };

    const evaluateAllConditions = () => {
        console.log('evaluateAllConditions called');
        Object.entries(rules).forEach(([targetField, condition]) => {
            const isVisible = evaluateConditionGroups(condition);
            const targetWrapper = document.querySelector(`.wp-smack-${targetField}`);
            if (targetWrapper) {
                targetWrapper.style.display = isVisible ? 'block' : 'none';
            }
        });
    };

    const observeHiddenInput = (input) => {
        let lastVal = input.value;
        const observer = new MutationObserver(() => {
            if (input.value !== lastVal) {
                lastVal = input.value;
                evaluateAllConditions();
            }
        });

        observer.observe(input, {
            attributes: true,
            attributeFilter: ['value']
        });
    };

    const attachListeners = () => {
        const fieldsToWatch = new Set();

        Object.values(rules).forEach(condition => {
            condition.rules.forEach(group => {
                if (Array.isArray(group.rules)) {
                    group.rules.forEach(rule => fieldsToWatch.add(rule.field));
                }
            });
        });

        fieldsToWatch.forEach(field => {
            const wrapper = document.querySelector(`.wp-smack-${field}`);
            if (!wrapper) return;

            const inputs = wrapper.querySelectorAll('input, select, textarea');

            inputs.forEach(input => {
                input.addEventListener('change', evaluateAllConditions);
                input.addEventListener('input', evaluateAllConditions);

                if (input.type === 'hidden' && input.value.includes('label') && input.name.includes(field)) {
                    observeHiddenInput(input); // For React Select
                }
            });
        });
    };

    attachListeners();
    evaluateAllConditions();
});
