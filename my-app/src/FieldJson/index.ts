export const FIELD_TEMPLATES: Record<string, any> = {
  // ===== Basic =====
  Text: {
    type: "Text",
    placeholder: {
      type: "text",
      label: "Placeholder",
      placeholder: "Enter the placeholder"
    },
    defaultvalue: {
      type: "text",
      label: "Default Value ",
      placeholder: "Enter the Default Value"
    },
    Prepend: {
      type: "text",
      label: "Prepend",
      placeholder: "Enter the Prepend Value"
    },
    Append: {
      type: "text",
      label: "Append",
      placeholder: "Enter the Append Value"
    }

  },


  Textarea: {
    type: "Textarea",
    placeholder: {
      type: "text",
      label: "Placeholder",
      placeholder: "Enter the placeholder"
    },

    defaultvalue: {
      type: "text",
      label: "Default Value ",
      placeholder: "Enter the Default Value"
    },
    characterlimit: {
      type: "number",
      label: "Character Limit",
      default: 0
    },
    rows: {
      type: "number",
      label: "rows",
      default: 0
    },
    newlines: {
      type: "dropdown",
      label: "New Lines",
      options: [
        "Automatically Add Paragraphs",
        "Automatically Add <br>",
        "No Formatting"
      ],
      default: '--Select---'
    }
  },


  Wysiwyg: {
    type: "Wysiwyg",
    defaultvalue: {
      type: "text",
      label: "Default Value ",
      placeholder: "Enter the Default Value"
    },
    showmedia: {
      type: "toogle",
      label: "Media Upload",
    },

  },



  Number: {
    type: "Number",
    label: "",
    name: "",
    placeholder: {
      type: "text",
      label: "Placeholder",
      placeholder: "Enter the placeholder"
    },
    defaultvalue: {
      type: "text",
      label: "Default Value ",
      placeholder: "Enter the Default Value"
    },
    Prepend: {
      type: "text",
      label: "Prepend",
      placeholder: "Enter the Prepend Value"
    },
    Append: {
      type: "text",
      label: "Append",
      placeholder: "Enter the Append Value"
    },
    min: {
      type: "number",
      label: "min",
      default: 0
    },
    max: {
      type: "number",
      label: "max",
      default: 0
    },
    step: {
      type: "number",
      label: "step",
      default: 0
    },

  },



  Email: {
    type: "Email",
    label: "",
    name: "",
    placeholder: {
      type: "text",
      label: "Placeholder",
      placeholder: "Enter the placeholder"
    },
    Prepend: {
      type: "text",
      label: "Prepend",
      placeholder: "Enter the Prepend Value"
    },
    Append: {
      type: "text",
      label: "Append",
      placeholder: "Enter the Append Value"
    },
    showthisfield: {
      type: "group", // custom grouping type
      label: "Show Fields",
      fields: {
        fieldA: {
          type: "dropdown",
          label: "Show Field A",
          options: ["Yes", "No"],
          default: "Yes"
        },
        fieldB: {
          type: "dropdown",
          label: "Show Field B",
          options: ["Yes", "No"],
          default: "No"
        }
      }
    }
  },


  Image: {
    type: "Image",
    label: "",
    name: "",
    allowedTypes: ["jpg", "png"],
    maxSizeMB: 5,
  },


  Gallery: {
    type: "Gallery",
    label: "",
    name: "",
    maxImages: 10,
  },

  // ===== Advanced =====
  File: {
    type: "File",
    label: "",
    name: "",
    accept: "*/*",
  },


  Embedded: {
    type: "Embedded",
    label: "",
    name: "",
    embedCode: "",
  },


  ColorPicker: {
    type: "ColorPicker",
    label: "",
    name: "",
    default: "#ffffff",
  },


  DateTimePicker: {
    type: "DateTimePicker",
    label: "",
    name: "",
    format: "yyyy-MM-dd HH:mm",
    default: "",
  },


  Range: {
    type: "Range",
    label: "",
    name: "",
    min: 0,
    max: 100,
    step: 1,
    default: 50,
  },


  Password: {
    type: "Password",
    label: "",
    name: "",
    placeholder: "Enter password",
    default: "",
  },

  // ===== Option =====
  Select: {
    type: "Select",
    label: "",
    name: "",
    options: [],
    multiple: false,
    default: "",
  },


  Checkbox: {
    type: "Checkbox",
    label: "",
    name: "",
    default: false,
    extraOption: {
      type: "checkbox",
      label: "Extra Checkbox",
    },
  },
  Radio: {
    type: "Radio",
    label: "",
    name: "",
    options: ["Yes", "No", "Maybe"],
    default: "Yes",
    extraRadioOption: {
      type: "radio",
      label: "Extra Radio",
      options: ["A", "B", "C"],
    },
  },


  ButtonGroup: {
    type: "ButtonGroup",
    label: "",
    name: "",
    options: ["Option 1", "Option 2", "Option 3"],
  },


  TrueFalse: {
    type: "TrueFalse",
    label: "",
    name: "",
    default: false,
  },


  GoogleMap: {
    type: "GoogleMap",
    label: "",
    name: "",
    defaultLat: 0,
    defaultLng: 0,
    zoom: 10,
  },

  // ===== Relationship =====
  Link: {
    type: "Link",
    label: "",
    name: "",
    linkType: "internal",
    default: "",
  },


  PostObject: {
    type: "PostObject",
    label: "",
    name: "",
    postType: "post",
    multiple: false,
  },


  Url: {
    type: "Url",
    label: "",
    name: "",
    placeholder: "https://example.com",
    default: "",
  },


  Relationship: {
    type: "Relationship",
    label: "",
    name: "",
    relationType: "many-to-many",
    allowedTypes: ["posts", "pages"],
  },


  Taxonomy: {
    type: "Taxonomy",
    label: "",
    name: "",
    taxonomyType: "category",
    multiple: true,
  },


  User: {
    type: "User",
    label: "",
    name: "",
    roles: [],
    multiple: false,
  },

  // ===== Layout =====
  Message: {
    type: "Message",
    label: "Message",
    name: "",
    content: "This is a message block",
  },


  Group: {
    type: "Group",
    label: "",
    name: "",
    fields: [],
  },


  Repeater: {
    type: "Repeater",
    label: "",
    name: "",
    subfields: [],
  },


  Clone: {
    type: "Clone",
    label: "",
    name: "",
    sourceField: "",
  },
};
