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
                switch (operator) {
                    case 'has_value': return values.some(v => v !== '');
                    case 'no_value': return values.every(v => v === '');
                    case '==': return values.includes(expectedVal);
                    case '!=': return !values.includes(expectedVal);
                }
            }
        }

        return false;
    };

    const evaluateAllConditions = () => {
        Object.entries(rules).forEach(([targetField, condition]) => {
            if (!condition.status || !Array.isArray(condition.rules)) return;

            const logic = condition.logic_type || 'and';
            const results = condition.rules.map(evaluateRule);
            const isVisible = logic === 'and' ? results.every(Boolean) : results.some(Boolean);

            const targetWrapper = document.querySelector(`.wp-smack-${targetField}`);
            if (targetWrapper) {
                targetWrapper.style.display = isVisible ? 'block' : 'none';
            }
        });
    };

    const attachListeners = () => {
        const fieldsToWatch = new Set();

        Object.values(rules).forEach(condition => {
            condition.rules.forEach(rule => fieldsToWatch.add(rule.field));
        });

        fieldsToWatch.forEach(field => {
            const wrapper = document.querySelector(`.wp-smack-${field}`);
            if (!wrapper) return;

            const inputs = wrapper.querySelectorAll('input, select, textarea');
            inputs.forEach(input => {
                input.addEventListener('change', evaluateAllConditions);
                input.addEventListener('keyup', evaluateAllConditions);
            });
        });
    };

    attachListeners();
    evaluateAllConditions();
});
