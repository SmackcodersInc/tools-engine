document.addEventListener("DOMContentLoaded", () => {
  if (!window.toolsEngineLogic || !toolsEngineLogic.rules) return;

  const rules = toolsEngineLogic.rules;

  const evaluateRule = (rule) => {
    const fieldWrapper = document.querySelector(`.wp-smack-${rule.field}`);
    if (!fieldWrapper) return false;

    const inputs = fieldWrapper.querySelectorAll("input, select, textarea");
    if (!inputs.length) return false;
    const operator = rule.operator;
    const expectedVal = rule.value;
    const type = rule.type || "text";
    let values = [];

    if (type === "truefalse") {
      // Specifically get the checkbox, ignoring hidden input
      const checkboxInput = Array.from(inputs).find(
        (input) => input.type === "checkbox"
      );
      if (!checkboxInput) return false;

      const isChecked = checkboxInput.checked;
      values = [isChecked ? "1" : "0"];
    } else if (
      type === "checkbox" ||
      type === "multiselect" ||
      type === "taxonomy"
    ) {
      inputs.forEach((input) => {
        if (input.checked) values.push(input.value.trim());
      });
    } else if (type === "radio") {
      const selected = Array.from(inputs).find((input) => input.checked);
      if (selected) values = [selected.value.trim()];
    } else if (
      (type === "user" || inputs[0].tagName === "SELECT") &&
      inputs[0].multiple
    ) {
      Array.from(inputs[0].selectedOptions).forEach((opt) => {
        values.push(opt.value.trim());
      });
    } else {
      values = [inputs[0].value.trim()];
    }
    switch (type) {
      case "number": {
        const numValues = values.map(parseFloat).filter((v) => !isNaN(v));
        const numExpected = parseFloat(expectedVal);
        switch (operator) {
          case ">":
            return numValues.some((v) => v > numExpected);
          case "<":
            return numValues.some((v) => v < numExpected);
          case ">=":
            return numValues.some((v) => v >= numExpected);
          case "<=":
            return numValues.some((v) => v <= numExpected);
          case "==":
            return numValues.some((v) => v == numExpected);
          case "!=":
            return numValues.every((v) => v != numExpected);

          case "has_value":
            return numValues.length > 0;

          case "no_value":
            return numValues.length === 0;
        }

        break;
      }
      case "checkbox":
      case "user":
      case "taxonomy": {
        const parsedValues = values.flatMap((val) => {
          try {
            const parsed = JSON.parse(val);
            return Array.isArray(parsed) ? parsed : [parsed];
          } catch (e) {
            return [];
          }
        });

        let uniqueValues;

        // Distinguish checkbox (array of strings) vs object-based types (taxonomy, user)
        if (type === "checkbox" && typeof parsedValues[0] === "string") {
          uniqueValues = Array.from(new Set(parsedValues)); // unique strings
        } else {
          // For user and taxonomy (array of objects with value keys)
          uniqueValues = Array.from(
            new Map(parsedValues.map((item) => [item.value, item])).values()
          );
        }
        const length = uniqueValues.length;
        const expected = parseFloat(expectedVal);

        switch (operator) {
          case ">":
            return length > expected;
          case "<":
            return length < expected;
          case ">=":
            return length >= expected;
          case "<=":
            return length <= expected;
          case "==":
            return length === expected;
          case "!=":
            return length !== expected;
          case "has_value":
            return length > 0;
          case "no_value":
            return length === 0;
          default:
            return false;
        }
      }

      case "truefalse": {
        const boolValues = values.map((v) => {
          if (typeof v === "boolean") return v ? "1" : "0";
          if (v === "true" || v === "1") return "1";
          if (v === "false" || v === "0") return "0";
          return v;
        });
        const expectedBool =
          expectedVal === true || expectedVal === "1" || expectedVal === "true"
            ? "1"
            : "0";

        switch (operator) {
          case "==":
            return boolValues.some((v) => v === expectedBool);
          case "!=":
            return boolValues.every((v) => v !== expectedBool);
        }
        break;
      }

      default: {
        const parsedValues = values.flatMap((val) => {
          try {
            const parsed = JSON.parse(val);
            return Array.isArray(parsed) ? parsed : [parsed];
          } catch (e) {
            return [val];
          }
        });
        switch (operator) {
          case "has_value":
            return parsedValues.some((v) => {
              return v !== null && v !== undefined && String(v).trim() !== "";
            });

          case "no_value":
            return parsedValues.every((v) => {
              return v === null || v === undefined || String(v).trim() === "";
            });

          case "==":
            return parsedValues.some((v) => {
              if (typeof v === "object" && v !== null) {
                return String(v.value) === String(expectedVal);
              }
              return String(v) === String(expectedVal);
            });

          case "!=":
            return parsedValues.every((v) => {
              if (typeof v === "object" && v !== null) {
                return String(v.value) !== String(expectedVal);
              }
              return String(v) !== String(expectedVal);
            });

          default:
            return false;
        }
      }
    }

    return false;
  };

  const evaluateConditionGroups = (condition) => {
    if (!condition.status || !Array.isArray(condition.rules)) return false;

    const logic = condition.logic_type || "and";
    const groupResults = condition.rules.map((group) => {
      if (Array.isArray(group.rules)) {
        const ruleResults = group.rules.map(evaluateRule);
        return ruleResults.every(Boolean);
      }
      return false;
    });

    return logic === "and"
      ? groupResults.every(Boolean)
      : groupResults.some(Boolean);
  };

  const evaluateAllConditions = () => {
    //console.log("evaluateAllConditions called");
    Object.entries(rules).forEach(([targetField, condition]) => {
      const isVisible = evaluateConditionGroups(condition);
      const targetWrapper = document.querySelector(`.wp-smack-${targetField}`);
      if (targetWrapper) {
        targetWrapper.style.display = isVisible ? "block" : "none";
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
      attributeFilter: ["value"],
    });
  };

  const attachListeners = () => {
    const fieldsToWatch = new Set();

    Object.values(rules).forEach((condition) => {
      condition.rules.forEach((group) => {
        if (Array.isArray(group.rules)) {
          group.rules.forEach((rule) => fieldsToWatch.add(rule.field));
        }
      });
    });

    fieldsToWatch.forEach((field) => {
      const wrapper = document.querySelector(`.wp-smack-${field}`);
      if (!wrapper) return;

      const inputs = wrapper.querySelectorAll("input, select, textarea");

      inputs.forEach((input) => {
        input.addEventListener("change", evaluateAllConditions);
        input.addEventListener("input", evaluateAllConditions);

        if (
          input.type === "hidden" &&
          input.value.includes("label") &&
          input.name.includes(field)
        ) {
          observeHiddenInput(input); // For React Select
        }
      });
    });
  };

  attachListeners();
  evaluateAllConditions();
});
