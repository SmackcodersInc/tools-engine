import { Label, LibraryAdd } from "@mui/icons-material";
import { placeholderCSS } from "react-select/dist/declarations/src/components/Placeholder";

export const FIELD_TEMPLATES: Record<string, any> = {
  // ===== Basic =====
  Text: {
    type: "Text",
    placeholder: {
      type: "text",
      label: "Placeholder",
    },
    defaultvalue: {
      type: "text",
      label: "Default Value ",
    },
    Prepend: {
      type: "text",
      label: "Prepend",
    },
    Append: {
      type: "text",
      label: "Append",
    }

  },


  Textarea: {
    type: "Textarea",
    placeholder: {
      type: "text",
      label: "Placeholder",
    },

    defaultvalue: {
      type: "text",
      label: "Default Value ",
    },
    characterlimit: {
      type: "number",
      label: "Character Limit",
      default: 0
    },
    rows: {
      type: "number",
      label: "Rows",
      default: 0
    },
    newlines: {
      type: "dropdown",
      label: "New Lines",
      options: [
        "Automatically Add <br>",
        "No Formatting"
      ],
      default: 'Automatically Add Paragraphs'
    }
  },


  Wysiwyg: {
    type: "Wysiwyg",
    defaultvalue: {
      type: "text",
      label: "Default Value ",
    },
    showmedia: {
      type: "toogle",
      label: "Media Upload",
      default: false
    },

  },



  Number: {
    type: "Number",
    label: "",
    name: "",
    placeholder: {
      type: "text",
      label: "Placeholder",
    },
    defaultvalue: {
      type: "text",
      label: "Default Value ",
    },
    Prepend: {
      type: "text",
      label: "Prepend",
    },
    Append: {
      type: "text",
      label: "Append",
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
    },
    Prepend: {
      type: "text",
      label: "Prepend",
    },
    Append: {
      type: "text",
      label: "Append",
    },
    showFields: {
      type: "inline-dual-dropdown", // custom layout type
      label: "Show Fields",
      leftDropdown: {
        type: "dropdown",
        options: ["Dropdown", "Checkbox", "Radio"],
      },
      rightDropdown: {
        type: "dropdown",
        options: ["Yes", "No"],
      }
    }

  },


  Image: {
    type: "Image",
    returnformat: {
      type: "radio",
      label: "Return Format",
      options: ["Image Array", "Image URL", "Image ID"],
      default: "Image URL"
    },
    previewsize: {
      type: "dropdown",
      Label: "PreviewSize",
      options: ["Thumbnail(150*150)", "Medium(300*300)", "Large(1024*1024)", "Medium_large", "Post Thumbnail(1200*9999)"],
    },
    library: {
      type: "radio",
      label: "Library",
      options: ["All", "Upload to post"],
      default: "All"
    },
    allowedfiletypes: {
      type: "dropdown",
      label: "Allowed File Types",
      options: ["jpeg/jpg", "png"],
    },
  },


  Gallery: {
    type: "Gallery",
    returnformat: {
      type: "radio",
      label: "Return Format",
      options: ["Image Array", "Image URL", "Image ID"],
      default: "Image URL"
    },
    previewsize: {
      type: "dropdown",
      Label: "PreviewSize",
      options: ["Thumbnail(150*150)", "Medium(300*300)", "Large(1024*1024)", "Medium_large", "Post Thumbnail(1200*9999)"],
    },
    library: {
      type: "radio",
      label: "Library",
      options: ["All", "Upload to post"],
      default: "All"
    },
    allowedfiletypes: {
      type: "dropdown",
      label: "Allowed File Types",
      options: ["jpeg/jpg", "png"],
    },
  },

  // ===== Advanced =====
  File: {
    type: "File",
    returnformat: {
      type: "radio",
      label: "Return Format",
      options: ["File Array", "File URL", "File ID"],
      default: "File URL"
    },
    library: {
      type: "radio",
      label: "Library",
      options: ["All", "Uploaded to Post"],
      default: "All"
    },
    minimumfilesize: {
      type: "number",
      label: "Minimum File Size",
      unit: "KB",
      default: 0
    },
    maximumfilesize: {
      type: "number",
      label: "Maximum File Size",
      unit: "KB",
      default: 0
    },
    allowedfiletypes: {
      type: "dropdown",
      label: "Allowed File Types",
      options: ["csv", "txt", "pdf"],
    },

  },


  oEmbed: {
    type: "oEmbed",
    embedwidth: {
      type: "number",
      label: "Embed Width",
      unit: "PX",
      default: 0
    },
    embedheight: {
      type: "number",
      label: "Embed Height",
      unit: "PX",
      default: 0
    },
  },


  ColorPicker: {
    type: "ColorPicker",
    defaultvalue: {
      type: "text",
      label: "Default Value ",
      placeholder: "#FFFF"
    },
  },


  DateTimePicker: {
    type: "DateTimePicker",
    displaytype: {
      type: "radio",
      label: "Display Type",
      options: ["Date", "Time", "Date & Time"],
      default: "Date"
    },
    displayformat: {
      type: "radio",
      label: "Display Format",
      options: [
        "d/m/y g:i a",
        "m/d/y g:i a",
        "F j, Y g:i a",
        "Y-m-d H:i s"
      ],
      tooltips: {
        "d/m/y g:i a": "16/04/2025 3:56 PM",
        "m/d/y g:i a": "04/16/2025 3:56 PM",
        "F j, Y g:i a": "April 16, 2025 3:56 PM",
        "Y-m-d H:i s": "2025-04-16 15:56:00"
      },
      default: "d/m/y g:i a"
    },
    returnformat: {
      type: "radio",
      label: "Return Format",
      options: [
        "F j, Y g:i a",
        "Y-m-d H:i s"
      ],
      tooltips: {
        "F j, Y g:i a": "April 16, 2025 3:56 PM",
        "Y-m-d H:i s": "2025-04-16 15:56:00"
      },
      default: "F j, Y g:i a"
    }
  },


  Range: {
    type: "Range",
    defaultvalue: {
      type: "text",
      label: "Default Value "
    },
    minimumvalue: {
      type: "number",
      label: "Minimum Value",
      default: 0
    },
    maximumvalue: {
      type: "number",
      label: "Maximum Value",
      default: 0
    },
    stepsize: {
      type: "number",
      label: "Step Size",
      default: 0
    },
    Prepend: {
      type: "text",
      label: "Prepend",
    },
    Append: {
      type: "text",
      label: "Append",
    }
  },


  Password: {
    type: "Password",
    placeholder: {
      type: "text",
      label: "Placeholder",
    },
    Prepend: {
      type: "text",
      label: "Prepend",
    },
    Append: {
      type: "text",
      label: "Append",
    }

  },

  // ===== Option =====
  Select: {
    type: "Select",
    chocies: {
      type: "textarea",
      label: "Chocies",
    }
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
