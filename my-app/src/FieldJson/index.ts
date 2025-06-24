export const FIELD_TEMPLATES: Record<string, any> = {
  // ===== Basic =====
  textfield: {
    type: "textfield",
    placeholder: {
      type: "textfield",
      label: "Placeholder",
    },
    default_value: {
      type: "textfield",
      label: "Default Value ",
    },
    Prepend: {
      type: "textfield",
      label: "Prepend",
    },
    Append: {
      type: "textfield",
      label: "Append",
    }

  },


  textarea: {
    type: "textarea",
    placeholder: {
      type: "textfield",
      label: "Placeholder",
    },

    default_value: {
      type: "textfield",
      label: "Default Value ",
    },
    character_limit: {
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
        { label: "Automatically Add <br>", value: "automatically_add_br" },
        { label: "No Formatting", value: "no_formatting" }
      ],
      default: 'automatically_add_paragraphs' // Corrected default
    }
  },


  wysiwyg: {
    type: "wysiwyg",
    default_value: {
      type: "textarea",
      label: "Default Value ",
    },
    show_media_upload_buttons: {
      type: "toogle",
      label: "Media Upload",
      default: false
    },

  },



  number: {
    type: "number",
    label: "",
    name: "",
    placeholder: {
      type: "textfield",
      label: "Placeholder",
    },
    default_value: {
      type: "textfield",
      label: "Default Value ",
    },
    Prepend: {
      type: "textfield",
      label: "Prepend",
    },
    Append: {
      type: "textfield",
      label: "Append",
    },
    minimum_value: {
      type: "number",
      label: "min",
      default: 0
    },
    maximum_value: {
      type: "number",
      label: "max",
      default: 0
    },
    step_size: {
      type: "number",
      label: "step",
      default: 0
    },

  },



  email: {
    type: "email",
    label: "",
    name: "",
    default_value: {
      type: "textfield",
      label: "Default Value ",
    },
    placeholder: {
      type: "textfield",
      label: "Placeholder",
    },
    Prepend: {
      type: "textfield",
      label: "Prepend",
    },
    Append: {
      type: "textfield",
      label: "Append",
    },



  },


  image: {
    type: "image",
    returnformat: {
      type: "radio",
      label: "Return Format",
      options: [
        { label: "Image Array", value: "image_array" },
        { label: "Image URL", value: "image_url" },
        { label: "Image ID", value: "image_id" }
      ],
      default: "image_url" // Corrected default
    },
    preview_size: {
      type: "dropdown",
      label: "Preview Size",
      options: [
        { label: "Thumbnail(150*150)", value: "thumbnail" },
        { label: "Medium(300*300)", value: "medium" },
        { label: "Large(1024*1024)", value: "large" },
        { label: "Medium_large", value: "medium_large" },
        { label: "Post Thumbnail(1200*9999)", value: "post_thumbnail" }
      ],
    },
    library: {
      type: "radio",
      label: "Library",
      options: [
        { label: "All", value: "all" },
        { label: "Upload to post", value: "upload_to_post" }
      ],
      default: "all" // Corrected default
    },
    allowed_file_types: {
      type: "multiselect",
      label: "Allowed File Types",
      options: [
        { label: "jpeg/jpg", value: "jpeg_jpg" },
        { label: "png", value: "png" }
      ],
    },
  },


  gallery: {
    type: "gallery",
    returnformat: {
      type: "radio",
      label: "Return Format",
      options: [
        { label: "Image Array", value: "image_array" },
        { label: "Image URL", value: "image_url" },
        { label: "Image ID", value: "image_id" }
      ],
      default: "image_url" // Corrected default
    },
    previewsize: {
      type: "dropdown",
      Label: "PreviewSize",
      options: [
        { label: "Thumbnail(150*150)", value: "thumbnail" },
        { label: "Medium(300*300)", value: "medium" },
        { label: "Large(1024*1024)", value: "large" },
        { label: "Medium_large", value: "medium_large" },
        { label: "Post Thumbnail(1200*9999)", value: "post_thumbnail" }
      ],
    },
    library: {
      type: "radio",
      label: "Library",
      options: [
        { label: "All", value: "all" },
        { label: "Upload to post", value: "upload_to_post" }
      ],
      default: "all" // Corrected default
    },
    allowedfiletypes: {
      type: "dropdown",
      label: "Allowed File Types",
      options: [
        { label: "jpeg/jpg", value: "jpeg_jpg" },
        { label: "png", value: "png" }
      ],
    },
  },

  // ===== Advanced =====
  file: {
    type: "file",
    returnformat: {
      type: "radio",
      label: "Return Format",
      options: [
        { label: "File Array", value: "file_array" },
        { label: "File URL", value: "file_url" },
        { label: "File ID", value: "file_id" }
      ],
      default: "file_url" // Corrected default
    },
    library: {
      type: "radio",
      label: "Library",
      options: [
        { label: "All", value: "all" },
        { label: "Uploaded to Post", value: "uploaded_to_post" }
      ],
      default: "all" // Corrected default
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
      options: [
        { label: "csv", value: "csv" },
        { label: "txt", value: "txt" },
        { label: "pdf", value: "pdf" }
      ],
    },

  },


  oembed: {
    type: "oembed",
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


  colorpicker: {
    type: "colorpicker",
    default_value: {
      type: "textfield",
      label: "Default Value ",
      placeholder: "#FFFF"
    },
  },


  datetimepicker: {
    type: "datetimepicker",
    displaytype: {
      type: "radio",
      label: "Display Type",
      options: [
        { label: "Date", value: "date" },
        { label: "Time", value: "time" },
        { label: "Date & Time", value: "date_time" }
      ],
      default: "date" // Corrected default
    },
    displayformat: {
      type: "radio",
      label: "Display Format",
      options: [
        { label: "d/m/y g:i a", value: "d_m_y_g_i_a" },
        { label: "m/d/y g:i a", value: "m_d_y_g_i_a" },
        { label: "F j, Y g:i a", value: "F_j_Y_g_i_a" },
        { label: "Y-m-d H:i s", value: "Y_m_d_H_i_s" }
      ],
      tooltips: {
        "d/m/y g:i a": "16/04/2025 3:56 PM",
        "m/d/y g:i a": "04/16/2025 3:56 PM",
        "F j, Y g:i a": "April 16, 2025 3:56 PM",
        "Y-m-d H:i s": "2025-04-16 15:56:00"
      },
      default: "d_m_y_g_i_a" // Corrected default
    },
    returnformat: {
      type: "radio",
      label: "Return Format",
      options: [
        { label: "F j, Y g:i a", value: "F_j_Y_g_i_a" },
        { label: "Y-m-d H:i s", value: "Y_m_d_H_i_s" }
      ],
      tooltips: {
        "F j, Y g:i a": "April 16, 2025 3:56 PM",
        "Y-m-d H:i s": "2025-04-16 15:56:00"
      },
      default: "F_j_Y_g_i_a" // Corrected default
    }
  },


  range: {
    type: "range",
    default_value: {
      type: "textfield",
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
      type: "textfield",
      label: "Prepend",
    },
    Append: {
      type: "textfield",
      label: "Append",
    }
  },


  password: {
    type: "password",
    placeholder: {
      type: "textfield",
      label: "Placeholder",
    },
    Prepend: {
      type: "textfield",
      label: "Prepend",
    },
    Append: {
      type: "textfield",
      label: "Append",
    }

  },

  // ===== Option =====
  select: {
    type: "select",
    chocies: {
      type: "textarea",
      label: "Chocies",
      placeholder: 'Enter the chocies using (,)'
    },
    default_value: {
      type: "textarea",
      label: "Default Value ",
    },
    allownull: {
      type: "toogle",
      label: "Allow Null?",
      default: false
    },
    selectmulitplevalues: {
      type: "toogle",
      label: "Select Multiple Values",
      default: false
    },
    returnvalue: {
      type: "radio",
      label: 'Return Value',
      options: [
        { label: "Value", value: "value" },
        { label: "Label", value: "label" },
        { label: "Both", value: "both" }
      ],
      default: "value", // Corrected default
    }
  },


  checkbox: {
    type: "checkbox",
    chocies: {
      type: "textarea",
      label: "Chocies",
      placeholder: 'Enter the chocies using (,)'
    },
    createdynamicoption: {
      type: "toogle",
      label: "Create dynamic Option",
      default: false
    },
    default_value: {
      type: "textarea",
      label: "Default Value ",
    },
    layout: {
      type: "radio",
      label: 'Layout',
      options: [
        { label: "Vertical", value: "vertical" },
        { label: "Horizontal", value: "horizontal" }
      ],
      default: "vertical", // Corrected default
    },
    toogle: {
      type: "toogle",
      label: "Toogle",
      default: false
    },
    returnvalue: {
      type: "radio",
      label: 'Return Value',
      options: [
        { label: "Value", value: "value" },
        { label: "Label", value: "label" },
        { label: "Both", value: "both" }
      ],
      default: "value", // Corrected default
    }
  },


  radio: {
    type: "radio",
    chocies: {
      type: "textarea",
      label: "Chocies",
      placeholder: 'Enter the chocies using (,)'
    },
    allownull: {
      type: "toogle",
      label: "Allow Null?",
      default: false
    },
    createdynamicoption: {
      type: "toogle",
      label: "Create dynamic Option",
      default: false
    },
    default_value: {
      type: "textarea",
      label: "Default Value ",
    },
    layout: {
      type: "radio",
      label: 'Layout',
      options: [
        { label: "Vertical", value: "vertical" },
        { label: "Horizontal", value: "horizontal" }
      ],
      default: "vertical", // Corrected default
    },
    returnvalue: {
      type: "radio",
      label: 'Return Value',
      options: [
        { label: "Value", value: "value" },
        { label: "Label", value: "label" },
        { label: "Both", value: "both" }
      ],
      default: "value", // Corrected default
    }
  },


  buttongroup: {
    type: "buttongroup",
    chocies: {
      type: "textarea",
      label: "Chocies",
      placeholder: 'Enter the chocies using (,)'
    },
    allownull: {
      type: "toogle",
      label: "Allow Null?",
      default: false
    },
    createdynamicoption: {
      type: "toogle",
      label: "Create dynamic Option",
      default: false
    },
    default_value: {
      type: "textarea",
      label: "Default Value ",
    },
    layout: {
      type: "radio",
      label: 'Layout',
      options: [
        { label: "Vertical", value: "vertical" },
        { label: "Horizontal", value: "horizontal" }
      ],
      default: "vertical", // Corrected default
    },
    returnvalue: {
      type: "radio",
      label: 'Return Value',
      options: [
        { label: "Value", value: "value" },
        { label: "Label", value: "label" },
        { label: "Both", value: "both" }
      ],
      default: "value", // Corrected default
    }
  },


  truefalse: {
    type: "truefalse",
    message: {
      type: "textfield",
      label: "message",
    },
    defaults: {
      type: "checkbox",
      label: "Default",
    },
  },


  googlemap: {
    type: "googlemap",
    label: "",
    name: "",
    latitude: {
      type: "number",
      label: "Latitude",
    },
    longitude: {
      type: "number",
      label: "Longitude",
    },
    zoom: {
      type: "number",
      label: "Zoom",
    },
    height: {
      type: "number",
      label: "Height",
      unit: "PX",
    },

  },

  // ===== Relationship =====
  link: {
    type: "link",
    returnvalue: {
      type: "radio",
      label: 'Return Value',
      options: [
        { label: "Link Array", value: "link_array" },
        { label: "Link URL", value: "link_url" }
      ],
      default: "link_array", // Corrected default
    }
  },


  postobject: {
    type: "postobject",
    filterbyposttype: {
      type: "dropdown",
      label: "Filter by Post Type",
      options: [
        { label: "All", value: "all" },
        { label: "Post", value: "post" },
        { label: "Page", value: "page" },
        { label: "Product", value: "product" },
        { label: "Order", value: "order" },
        { label: "Coupon", value: "coupon" },
        { label: "Post Type", value: "post_type" },
        { label: "Patterns AI Data", value: "patterns_ai_data" },
        { label: "Email Template", value: "email_template" }
      ],
      default: 'all' // Corrected default
    },
    filterbytaxonomy: {
      type: "dropdown",
      label: "Filter by Taxonomy",
      options: [
        { label: "All", value: "all" },
        { label: "Post", value: "post" },
        { label: "Page", value: "page" },
        { label: "Product", value: "product" },
        { label: "Order", value: "order" },
        { label: "Coupon", value: "coupon" },
        { label: "Post Type", value: "post_type" },
        { label: "Patterns AI Data", value: "patterns_ai_data" },
        { label: "Email Template", value: "email_template" }
      ],
      default: 'all' // Corrected default
    },
    allownull: {
      type: "toogle",
      label: "Allow Null?",
      default: false
    },
    selectmultiplevalue: {
      type: "toogle",
      label: "Select Multiple Value?",
      default: false
    },
    returnvalue: {
      type: "radio",
      label: 'Return Value',
      options: [
        { label: "Post Object", value: "post_object" },
        { label: "Post ID", value: "post_id" }
      ],
      default: "post_object", // Corrected default
    },
  },


  url: {
    type: "url",
    default_value: {
      type: "textarea",
      label: "Default Value ",
    },
    placeholder: {
      type: "textfield",
      label: "Placeholder",
    },
  },


  relationship: {
    type: "relationship",
    filterbyposttype: {
      type: "dropdown",
      label: "Filter by Post Type",
      options: [
        { label: "All", value: "all" },
        { label: "Post", value: "post" },
        { label: "Page", value: "page" },
        { label: "Product", value: "product" },
        { label: "Order", value: "order" },
        { label: "Coupon", value: "coupon" },
        { label: "Post Type", value: "post_type" },
        { label: "Patterns AI Data", value: "patterns_ai_data" },
        { label: "Email Template", value: "email_template" }
      ],
      default: 'all' // Corrected default
    },
    filterbytaxonomy: {
      type: "dropdown",
      label: "Filter by Taxonomy",
      options: [
        { label: "All", value: "all" },
        { label: "Post", value: "post" },
        { label: "Page", value: "page" },
        { label: "Product", value: "product" },
        { label: "Order", value: "order" },
        { label: "Coupon", value: "coupon" },
        { label: "Post Type", value: "post_type" },
        { label: "Patterns AI Data", value: "patterns_ai_data" },
        { label: "Email Template", value: "email_template" }
      ],
      default: 'all' // Corrected default
    },
    postselectionlimit: {
      type: "number",
      label: "Post Selection Limit(min)",
    },
    postSelectionlimit: {
      type: "number",
      label: "Post Selection Limit(max)",
    },
    returnformat: {
      type: "radio",
      label: 'Return Format',
      options: [
        { label: "Post Object", value: "post_object" },
        { label: "Post ID", value: "post_id" }
      ],
      default: "post_object", // Corrected default
    },
  },


  taxonomy: {
    type: "taxonomy",
    taxonomy: {
      type: "dropdown",
      label: "Taxonomy",

      options: [
        { label: "category", value: "category" },
        { label: "post_tag", value: "post_tag" },
        { label: "wp_template_part_area", value: "wp_template_part_area" },
        { label: "wp_pattern_category", value: "wp_pattern_category" },
        { label: "product_type", value: "product_type" },
        { label: "product_visibility", value: "product_visibility" },
        { label: "product_cat", value: "product_cat" },
        { label: "product_shipping_class", value: "product_shipping_class" },
        { label: "pa_auto-focus-technology", value: "pa_auto_focus_technology" },
        { label: "pa_brand", value: "pa_brand" },
        { label: "pa_camera-type", value: "pa_camera_type" },
        { label: "pa_capacity", value: "pa_capacity" },
        { label: "pa_color", value: "pa_color" },
        { label: "pa_color-leica-image", value: "pa_color_leica_image" },
        { label: "pa_display", value: "pa_display" },
        { label: "pa_model-name", value: "pa_model_name" },
        { label: "pa_processor", value: "pa_processor" },
        { label: "pa_product_attribute_name1", value: "pa_product_attribute_name1" },
        { label: "pa_resolution", value: "pa_resolution" },
        { label: "pa_s20-fe-color-image", value: "pa_s20_fe_color_image" },
        { label: "pa_screen-display", value: "pa_screen_display" },
        { label: "pa_screen-resolution", value: "pa_screen_resolution" }
      ]
    },
    createterms: {
      type: "toogle",
      label: "Create Terms",
      default: false
    },
    returnvalue: {
      type: "radio",
      label: 'Return Value',
      options: [
        { label: "Term Object", value: "term_object" },
        { label: "Term ID", value: "term_id" }
      ],
      default: "term_object", // Corrected default
    },
  },


  user: {
    type: "user",
    filterbyrole: {
      type: "dropdown",
      label: "Filter by Role",
      options: [
        { label: "Administrator", value: "administrator" },
        { label: "Author", value: "author" },
        { label: "Editor", value: "editor" },
        { label: "Contributor", value: "contributor" }
      ]
    },
    allownull: {
      type: "toogle",
      label: "Allow Null?",
      default: false
    },
    selectmultiplevalues: {
      type: "toogle",
      label: "Select Multiple Values",
      default: false
    },
    returnformat: {
      type: "radio",
      label: 'Return Format',
      options: [
        { label: "User Array", value: "user_array" },
        { label: "User Object", value: "user_object" },
        { label: "User ID", value: "user_id" }
      ],
      default: "user_array", // Corrected default
    },
  },

  // ===== Layout =====
  message: {
    type: "message",
    newlines: {
      type: "dropdown",
      label: "New Lines",
      options: [
        { label: "Automatically Add Paragraphs", value: "automatically_add_paragraphs" },
        { label: "Automatically Add <br>", value: "automatically_add_br" },
        { label: "No Formatting", value: "no_formatting" }
      ],
      default: 'automatically_add_paragraphs' // Corrected default
    },
    escapehtml: {
      type: "toogle",
      label: "Escape HTML",
      default: false
    },
  },


  group: {
    type: "group",
    subgroup: {
      type: "dropdown",
      label: "Sub Group",
      options: [
        { label: "TextField", value: "textfield" }
      ],
    },
  },


  repeater: {
    type: "repeater",
    subfields: {
      type: "dropdown",
      label: "Sub Fields",
      options: [
        { label: "TextField", value: "textfield" }
      ],
    },

  },


  clone: {
    type: "clone",
    display: {
      type: "dropdown",
      label: "Display",
      options: [
        { label: "Group (displays selected field in a group within this field)", value: "group" },
        { label: "Seamless (replace this field with selected fields)", value: "seamless" }
      ],
    },
  },
};