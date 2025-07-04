import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Box,
  IconButton,
  MenuItem,
  Select,
  SelectChangeEvent,
  Typography,
  CircularProgress,
  Button,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { setSettingsData } from "../../../Store/Slice/addFormFieldSlice";
import { ajaxUrl, nonce } from "../../../Constant";

interface Rule {
  field: string;
  operator: string;
  value: string;
}

interface RuleGroup {
  rules: Rule[];
  logicOperator?: "or";
}

interface Option {
  label: string;
  value: string;
}

export default function Settings() {
  const dispatch = useDispatch();
  const settingsData: RuleGroup[] = useSelector((s: any) => s.config.SettingsData);

  const fieldOptions: Option[] = [
    { label: "Post Type", value: "post_type" },
    { label: "Post Template", value: "post_template" },
    { label: "Post Status", value: "post_status" },
    { label: "Post Format", value: "post_format" },
    { label: "Post Taxonomy", value: "post_taxonomy" },
    { label: "Post Category", value: "post_category" },
    { label: "Post", value: "post" },
    { label: "Page Template", value: "page_template" },
    { label: "Page Type", value: "page_type" },
    { label: "Page Parent", value: "page_parent" },
    { label: "Page", value: "page" },
    { label: "Current User", value: "current_user" },
    { label: "User Role", value: "user_role" },
    { label: "Current User Role", value: "current_user_role" },
    { label: "User Form", value: "user_form" },
    { label: "Taxonomy", value: "taxonomy" },
    { label: "Attachment", value: "attachment" },
    { label: "Comment", value: "comment" },
    { label: "Widget", value: "widget" },
    { label: "Menu", value: "menu" },
    { label: "Menu Item", value: "menu_item" },
  ];

  const operatorOptions: Option[] = [
    { label: "is equal to", value: "is equal to" },
    { label: "is not equal to", value: "is not equal to" },
  ];

  const fetchValueOptions = useCallback(async (field: string): Promise<Option[]> => {
    if (!field) return [];
    const map: Record<string, string> = {
      post_type: "getPostTypeRule",
      post_template: "getPostTemplateRule",
      post_status: "getPostStatusRule",
      post_format: "getPostFormatRule",
      post_taxonomy: "getPostTaxonomy",
      post_category: "getPostCategoryRule",
      post: "getallPosts",
      page_template: "getPageTemplate",
      page_type: "getPageTypeRule",
      page_parent: "getparentPages",
      page: "getPages",
      current_user: "getCurrentUsers",
      user_role: "getUserRole",
      current_user_role: "getCurrentUserRole",
      user_form: "getUserForm",
      taxonomy: "getTaxonomy",
      attachment: "getAttachmentRules",
      comment: "getComment",
      widget: "getWidget",
      menu: "getMenu",
      menu_item: "getMenuItem",
    };
    let action = map[field];
    let sendFieldType = false;
    if (!action) {
      action = `get${field.split("_").map(w => w[0].toUpperCase() + w.slice(1)).join("")}Rule`;
      sendFieldType = true;
    }
    const fd = new FormData();
    fd.set("action", action);
    fd.set("securekey", nonce);
    if (sendFieldType) fd.set("field_type", field);
    try {
      const res = await axios.post(ajaxUrl, fd);
      if (Array.isArray(res.data)) return res.data;
      if (Array.isArray(res.data?.options)) return res.data.options;
      return [];
    } catch {
      return [{ label: "Error loading", value: "" }];
    }
  }, []);

  const [ruleGroups, setRuleGroups] = useState<RuleGroup[]>(
    settingsData?.length ? settingsData : [{ rules: [{ field: "", operator: "is equal to", value: "" }] }]
  );

  useEffect(() => {
    dispatch(setSettingsData(ruleGroups));
  }, [ruleGroups, dispatch]);

  useEffect(() => {
    if (settingsData?.length) setRuleGroups(settingsData);
  }, [settingsData]);

  const [valueOpts, setValueOpts] = useState<Map<string, Option[]>>(new Map());
  const [loading, setLoading] = useState<Map<string, boolean>>(new Map());
  const key = (g: number, r: number) => `${g}-${r}`;

  const loadOpts = async (g: number, r: number, field: string) => {
    if (!field) return;
    const k = key(g, r);
    setLoading(prev => new Map(prev).set(k, true));
    const opts = await fetchValueOptions(field);
    setValueOpts(prev => new Map(prev).set(k, opts));
    setRuleGroups(prev => {
      const c = JSON.parse(JSON.stringify(prev));
      if (!c[g].rules[r].value && opts.length) c[g].rules[r].value = opts[0].value;
      return c;
    });
    setLoading(prev => {
      const m = new Map(prev);
      m.delete(k);
      return m;
    });
  };

  const loadedRef = useRef(new Set<string>());
  useEffect(() => {
    ruleGroups.forEach((g, gi) => g.rules.forEach((r, ri) => {
      const k = key(gi, ri);
      if (r.field && !loadedRef.current.has(k)) {
        loadedRef.current.add(k);
        loadOpts(gi, ri, r.field);
      }
    }));
  }, [ruleGroups]);

  const changeRule = (gi: number, ri: number, k: keyof Rule, e: SelectChangeEvent<string>) => {
    setRuleGroups(prev => {
      const c = JSON.parse(JSON.stringify(prev));
      c[gi].rules[ri][k] = e.target.value;
      if (k === "field") {
        c[gi].rules[ri].value = "";
        loadOpts(gi, ri, e.target.value);
      }
      return c;
    });
  };

  const addRule = (gi: number) => setRuleGroups(prev => {
    const c = JSON.parse(JSON.stringify(prev));
    c[gi].rules.push({ field: "", operator: "is equal to", value: "" });
    return c;
  });

  const delRule = (gi: number, ri: number) => setRuleGroups(prev => {
    const c: RuleGroup[] = JSON.parse(JSON.stringify(prev));
    c[gi].rules.splice(ri, 1);
    if (!c[gi].rules.length) c.splice(gi, 1);
    return c.length ? c : [{ rules: [{ field: "", operator: "is equal to", value: "" }] }];
  });

  const addGroup = () => setRuleGroups([
    ...ruleGroups,
    { rules: [{ field: "", operator: "is equal to", value: "" }], logicOperator: "or" }
  ]);

  const optList = (arr: Option[]) => arr.map(o => <MenuItem key={o.value} value={o.value}>{o.label}</MenuItem>);

  return (
    <>
      {ruleGroups.map((g, gi) => (
        <React.Fragment key={gi}>
          {gi > 0 && <Typography my={1}>or</Typography>}
          <Box border="1px solid #eee" p={2} borderRadius={1} mb={2}>
            {g.rules.map((r, ri) => {
              const k_ = key(gi, ri);
              const opts = valueOpts.get(k_) || [];
              const load = loading.get(k_) || false;
              return (
                <Box key={k_} display="flex" gap={2} alignItems="center" mb={2}>
                  <Select
                    value={r.field || ""}
                    onChange={e => changeRule(gi, ri, "field", e)}
                    size="small"
                    sx={{ minWidth: 200 }}
                  >
                    <MenuItem value="" disabled>-- Select field --</MenuItem>
                    {optList(fieldOptions)}
                  </Select>

                  <Select
                    value={r.operator || "is equal to"}
                    onChange={e => changeRule(gi, ri, "operator", e)}
                    size="small"
                    sx={{ minWidth: 140 }}
                  >
                    {optList(operatorOptions)}
                  </Select>

                  <Select
                    value={r.value || ""}
                    onChange={e => changeRule(gi, ri, "value", e)}
                    size="small"
                    sx={{ minWidth: 200 }}
                    disabled={!r.field || load || !opts.length}
                    IconComponent={() => load ? <CircularProgress size={18} /> : null}
                  >
                    {load
                      ? <MenuItem disabled>Loading...</MenuItem>
                      : opts.length
                        ? optList(opts)
                        : <MenuItem value="" disabled>No options</MenuItem>}
                  </Select>

                  <IconButton
                    onClick={() => delRule(gi, ri)}
                    disabled={ruleGroups.length === 1 && g.rules.length === 1}
                  >
                    <DeleteIcon />
                  </IconButton>

                  <Button size="small" onClick={() => addRule(gi)}>
                    and
                  </Button>
                </Box>
              );
            })}
          </Box>
        </React.Fragment>
      ))}

      <Box mb={2}>
        <Button onClick={addGroup} variant="outlined">Add rule group</Button>
      </Box>
    </>
  );
}
