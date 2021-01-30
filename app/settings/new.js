for(var i=0; i<this.context.displayGroupComponents.length; i++) {
            
    if(this.context.displayGroupComponents[i].field_name === "textfield") {
        // // console.log("Display Components during publish", this.context.displayGroupComponents.textName);
        var val = [
            {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
            {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
            {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
            {"label": (typeof this.context.displayGroupComponents[i].textLabel !== "undefined") ? this.context.displayGroupComponents[i].textLabel : "" },
            {"name": (typeof this.context.displayGroupComponents[i].textName !== "undefined") ? this.context.displayGroupComponents[i].textName: "" },
            {"type": "textfield"},
            {"instructions": (typeof this.context.displayGroupComponents[i].textInstructions !== "undefined") ? this.context.displayGroupComponents[i].textInstructions : "" },
            {"required": (typeof this.context.displayGroupComponents[i].textRequired !== "undefined") ? this.context.displayGroupComponents[i].textRequired : "" },
            {"default_value": (typeof this.context.displayGroupComponents[i].textDefaultValue !== "undefined") ? this.context.displayGroupComponents[i].textDefaultValue : "" },
            {"placeholder": (typeof this.context.displayGroupComponents[i].textPlaceholderText !== "undefined") ? this.context.displayGroupComponents[i].textPlaceholderText : "" },
            {"prepend": (typeof this.context.displayGroupComponents[i].textPrepend !== "undefined") ? this.context.displayGroupComponents[i].textPrepend : "" },
            {"append": (typeof this.context.displayGroupComponents[i].textAppend !== "undefined") ? this.context.displayGroupComponents[i].textAppend : "" },
            {"maxlength": (typeof this.context.displayGroupComponents[i].textCharacterLimit !== "undefined") ? this.context.displayGroupComponents[i].textCharacterLimit : ""},
            // {"conditional_logic": (typeof this.context.displayGroupComponents[i].textConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].textConditionalLogic : ""},
            // {"wrapper": (typeof this.context.displayGroupComponents[i].textWrapperAttributes !== "undefined") ? this.context.displayGroupComponents[i].textWrapperAttributes : ""}
        ] 

        console.log("Value Inside in Publish", val);
                        
        var obj = {};
        var createdID = this.makeid(5);
        obj[createdID] = val;
        this.state.firstData[i] = obj;
    }
    if(this.context.displayGroupComponents[i].field_name === "textarea") {
        var val = [
            {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
            {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
            {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
            {"label": (typeof this.context.displayGroupComponents[i].textAreaLabel !== "undefined") ? this.context.displayGroupComponents[i].textAreaLabel : "" },
            {"name": (typeof this.context.displayGroupComponents[i].textAreaName !== "undefined") ? this.context.displayGroupComponents[i].textAreaName: "" },
            {"type": "textarea"},
            {"instructions": (typeof this.context.displayGroupComponents[i].textAreaInstructions !== "undefined") ? this.context.displayGroupComponents[i].textAreaInstructions : "" },
            {"required": (typeof this.context.displayGroupComponents[i].textAreaRequired !== "undefined") ? this.context.displayGroupComponents[i].textAreaRequired : "" },
            {"default_value": (typeof this.context.displayGroupComponents[i].textAreaDefaultValue !== "undefined") ? this.context.displayGroupComponents[i].textAreaDefaultValue : "" },
            {"placeholder": (typeof this.context.displayGroupComponents[i].textAreaPlaceholderText !== "undefined") ? this.context.displayGroupComponents[i].textAreaPlaceholderText : "" },
            {"character_limit": (typeof this.context.displayGroupComponents[i].textAreaCharacterLimit !== "undefined") ? this.context.displayGroupComponents[i].textAreaCharacterLimit : "" },
            {"rows": (typeof this.context.displayGroupComponents[i].textAreaRows !== "undefined") ? this.context.displayGroupComponents[i].textAreaRows : "" },
            //{"newlines": (typeof this.context.displayGroupComponents[i].textAreaNewLines !== "undefined") ? this.context.displayGroupComponents[i].textAreaNewLines : "" },
            //{"conditional_logic": (typeof this.context.displayGroupComponents[i].textAreaConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].textAreaConditionalLogic : "" },
            // {"wrapper": this.context.wrapperAttributesTextAreaArray[i]},
        ]
        var obj = {};
        var createdID = this.makeid(5);
        obj[createdID] = val;
        this.state.firstData[i] = obj;
    }
    if(this.context.displayGroupComponents[i].field_name === "number") {
            var val = [
                {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                {"label": (typeof this.context.displayGroupComponents[i].numberLabel !== "undefined") ? this.context.displayGroupComponents[i].numberLabel : "" },
                {"name": (typeof this.context.displayGroupComponents[i].numberName !== "undefined") ? this.context.displayGroupComponents[i].numberName: "" },
                {"type": "number"},
                {"instructions": (typeof this.context.displayGroupComponents[i].numberInstructions !== "undefined") ? this.context.displayGroupComponents[i].numberInstructions : "" },
                {"required": (typeof this.context.displayGroupComponents[i].numberRequired !== "undefined") ? this.context.displayGroupComponents[i].numberRequired : "" },
                {"default_value": (typeof this.context.displayGroupComponents[i].numberDefaultValue !== "undefined") ? this.context.displayGroupComponents[i].numberDefaultValue : "" },
                {"placeholder": (typeof this.context.displayGroupComponents[i].numberPlaceholderText !== "undefined") ? this.context.displayGroupComponents[i].numberPlaceholderText : "" },
                {"prepend": (typeof this.context.displayGroupComponents[i].numberPrepend !== "undefined") ? this.context.displayGroupComponents[i].numberPrepend : "" },
                {"append": (typeof this.context.displayGroupComponents[i].numberAppend !== "undefined") ? this.context.displayGroupComponents[i].numberAppend : "" },
                // {"minimum_value": (typeof this.context.displayGroupComponents[i].numberMinimumValue !== "undefined") ? this.context.displayGroupComponents[i].numberMinimumValue : "" },
                // {"maximum_value": (typeof this.context.displayGroupComponents[i].numberMaximumValue !== "undefined") ? this.context.displayGroupComponents[i].numberMaximumValue : "" },
                // {"step_size": (typeof this.context.displayGroupComponents[i].numberStepSize !== "undefined") ? this.context.displayGroupComponents[i].numberStepSize : "" },
                // {"conditional_logic": (typeof this.context.displayGroupComponents[i].numberConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].numberConditionalLogic : "" },
                // {"wrapper": this.context.wrapperAttributesNumberArray[i]},
            ]
            var obj = {};
            var createdID = this.makeid(5);
            obj[createdID] = val;
            this.state.firstData[i] = obj;        
    }            
    if(this.context.displayGroupComponents[i].field_name === "range") {
        var val = [
            {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
            {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
            {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
            {"label": (typeof this.context.displayGroupComponents[i].rangeLabel !== "undefined") ? this.context.displayGroupComponents[i].rangeLabel : "" },
            {"name": (typeof this.context.displayGroupComponents[i].rangeName !== "undefined") ? this.context.displayGroupComponents[i].rangeName: "" },
            {"type": "range" },
            {"instructions": (typeof this.context.displayGroupComponents[i].rangeInstructions !== "undefined") ? this.context.displayGroupComponents[i].rangeInstructions : "" },
            {"required": (typeof this.context.displayGroupComponents[i].rangeRequired !== "undefined") ? this.context.displayGroupComponents[i].numberRequired : "" },
            {"default_value": (typeof this.context.displayGroupComponents[i].rangeDefaultValue !== "undefined") ? this.context.displayGroupComponents[i].rangeDefaultValue : "" },
            // {"minimum_value": (typeof this.context.displayGroupComponents[i].rangeMinimumValue !== "undefined") ? this.context.displayGroupComponents[i].rangeMinimumValue : "" },
            // {"maximum_value": (typeof this.context.displayGroupComponents[i].rangeMaximumValue !== "undefined") ? this.context.displayGroupComponents[i].rangeMaximumValue : "" },
            // {"step_size": (typeof this.context.displayGroupComponents[i].rangeStepSize !== "undefined") ? this.context.displayGroupComponents[i].rangeStepSize : "" },
            {"prepend": (typeof this.context.displayGroupComponents[i].rangePrepend !== "undefined") ? this.context.displayGroupComponents[i].rangePrepend : "" },
            {"append": (typeof this.context.displayGroupComponents[i].rangeAppend !== "undefined") ? this.context.displayGroupComponents[i].rangeAppend : "" },
            //{"conditional_logic": (typeof this.context.displayGroupComponents[i].rangeConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].rangeConditionalLogic : "" },
            // {"wrapper": this.context.wrapperAttributesRangeArray[i]},
        ]
        var obj = {};
        var createdID = this.makeid(5);
        obj[createdID] = val;
        this.state.firstData[i] = obj;        
    }
    if(this.context.displayGroupComponents[i].field_name === "email") {
        var val = [
            {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
            {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
            {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
            {"label": (typeof this.context.displayGroupComponents[i].emailLabel !== "undefined") ? this.context.displayGroupComponents[i].emailLabel : "" },
            {"name": (typeof this.context.displayGroupComponents[i].emailName !== "undefined") ? this.context.displayGroupComponents[i].emailName: "" },
            {"type": "email"},
            {"instructions": (typeof this.context.displayGroupComponents[i].emailInstructions !== "undefined") ? this.context.displayGroupComponents[i].emailInstructions : "" },
            {"required": (typeof this.context.displayGroupComponents[i].emailRequired !== "undefined") ? this.context.displayGroupComponents[i].emailRequired : "" },
            {"default_value": (typeof this.context.displayGroupComponents[i].emailDefaultValue !== "undefined") ? this.context.displayGroupComponents[i].emailDefaultValue : "" },
            {"placeholder": (typeof this.context.displayGroupComponents[i].emailPlaceholderText !== "undefined") ? this.context.displayGroupComponents[i].emailPlaceholderText : "" },
            {"prepend": (typeof this.context.displayGroupComponents[i].emailPrepend !== "undefined") ? this.context.displayGroupComponents[i].emailPrepend : "" },
            {"append": (typeof this.context.displayGroupComponents[i].emailAppend !== "undefined") ? this.context.displayGroupComponents[i].emailAppend : "" },
            //{"conditional_logic": (typeof this.context.displayGroupComponents[i].emailConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].emailConditionalLogic : "" },
            // {"wrapper": this.context.wrapperAttributesEmailArray[i]},
        ]
        var obj = {};
        var createdID = this.makeid(5);
        obj[createdID] = val;
        this.state.firstData[i] = obj;

    }
    if(this.context.displayGroupComponents[i].field_name === "url") {
        var val = [
            {"ID":(typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
            {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
            {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
            {"label": (typeof this.context.displayGroupComponents[i].urlLabel !== "undefined") ? this.context.displayGroupComponents[i].urlLabel : "" },
            {"name": (typeof this.context.displayGroupComponents[i].urlName !== "undefined") ? this.context.displayGroupComponents[i].urlName: "" },
            {"type": "url"},
            {"instructions": (typeof this.context.displayGroupComponents[i].urlInstructions !== "undefined") ? this.context.displayGroupComponents[i].urlInstructions : "" },
            {"required": (typeof this.context.displayGroupComponents[i].urlRequired !== "undefined") ? this.context.displayGroupComponents[i].urlRequired : "" },
            {"default_value": (typeof this.context.displayGroupComponents[i].urlDefaultValue !== "undefined") ? this.context.displayGroupComponents[i].urlDefaultValue : "" },
            {"placeholder": (typeof this.context.displayGroupComponents[i].urlPlaceholderText !== "undefined") ? this.context.displayGroupComponents[i].urlPlaceholderText : "" },
            //{"conditional_logic": (typeof this.context.displayGroupComponents[i].urlConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].urlConditionalLogic : "" },
            // {"wrapper": this.context.wrapperAttributesUrlArray[i]},
        ]
        var obj = {};
        var createdID = this.makeid(5);
        obj[createdID] = val;
        this.state.firstData[i] = obj;

    }
    if(this.context.displayGroupComponents[i].field_name === "password") {
        var val = [
            {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
            {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
            {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
            {"label": (typeof this.context.displayGroupComponents[i].passwordLabel !== "undefined") ? this.context.displayGroupComponents[i].passwordLabel : "" },
            {"name": (typeof this.context.displayGroupComponents[i].passwordName !== "undefined") ? this.context.displayGroupComponents[i].passwordName: "" },
            {"type": "password"},
            {"instructions": (typeof this.context.displayGroupComponents[i].passwordInstructions !== "undefined") ? this.context.displayGroupComponents[i].passwordInstructions : "" },
            {"required": (typeof this.context.displayGroupComponents[i].passwordRequired !== "undefined") ? this.context.displayGroupComponents[i].passwordRequired : "" },
            {"placeholder": (typeof this.context.displayGroupComponents[i].passwordPlaceholderText !== "undefined") ? this.context.displayGroupComponents[i].passwordPlaceholderText : "" },
            {"prepend": (typeof this.context.displayGroupComponents[i].passwordPrepend !== "undefined") ? this.context.displayGroupComponents[i].passwordPrepend : "" },
            {"append": (typeof this.context.displayGroupComponents[i].passwordAppend !== "undefined") ? this.context.displayGroupComponents[i].passwordAppend : "" },
            //{"conditional_logic": (typeof this.context.displayGroupComponents[i].passwordConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].passwordConditionalLogic : "" },
            // {"wrapper": this.context.wrapperAttributesPasswordArray[i]},
        ]
        var obj = {};
        var createdID = this.makeid(5);
        obj[createdID] = val;
        this.state.firstData[i] = obj;

    }
    if(this.context.displayGroupComponents[i].field_name === "image") {
        var val = [
            {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
            {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
            {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
            {"label":(typeof this.context.displayGroupComponents[i].imageLabel !== "undefined") ? this.context.displayGroupComponents[i].imageLabel : "" },
            {"name": (typeof this.context.displayGroupComponents[i].imageName !== "undefined") ? this.context.displayGroupComponents[i].imageName: "" },
            {"type": "image"},
            {"instructions": (typeof this.context.displayGroupComponents[i].imageInstructions !== "undefined") ? this.context.displayGroupComponents[i].imageInstructions : "" },
            {"required": (typeof this.context.displayGroupComponents[i].imageRequired !== "undefined") ? this.context.displayGroupComponents[i].imageRequired : "" },
            {"return_format": (typeof this.context.displayGroupComponents[i].imageReturnFormat !== "undefined") ? this.context.displayGroupComponents[i].imageReturnFormat : "" },
            {"preview_size": (typeof this.context.displayGroupComponents[i].imagePreviewSize !== "undefined") ? this.context.displayGroupComponents[i].imagePreviewSize : ""},
            //{"library": (typeof this.context.displayGroupComponents[i].imageLibrary !== "undefined") ? this.context.displayGroupComponents[i].imageLibrary : "" },
            //{"minimum": (typeof this.context.displayGroupComponents[i].imageMinimum !== "undefined") ? this.context.displayGroupComponents[i].imageMinimum : "" },
            //{"maximum": (typeof this.context.displayGroupComponents[i].imageMaximum !== "undefined") ? this.context.displayGroupComponents[i].imageMaximum : "" },
            {"allowed_file_types": (typeof this.context.displayGroupComponents[i].imageFileType !== "undefined") ? this.context.displayGroupComponents[i].imageFileType : "" },
            //{"conditional_logic": (typeof this.context.displayGroupComponents[i].imageConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].imageConditionalLogic : "" },
            //{"wrapper": (typeof this.context.displayGroupComponents[i].imageWrapperAttributes!== "undefined") ? this.context.displayGroupComponents[i].imageWrapperAttributes : "" },
        ]
        var obj = {};
        var createdID = this.makeid(5);
        obj[createdID] = val;
        this.state.firstData[i] = obj;

    }
    if(this.context.displayGroupComponents[i].field_name === "gallery") {
        var val = [
            {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
            {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
            {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
            {"label":(typeof this.context.displayGroupComponents[i].galleryLabel !== "undefined") ? this.context.displayGroupComponents[i].galleryLabel : "" },
            {"name": (typeof this.context.displayGroupComponents[i].galleryName !== "undefined") ? this.context.displayGroupComponents[i].galleryName: "" },
            {"type": "gallery"},
            {"instructions": (typeof this.context.displayGroupComponents[i].galleryInstructions !== "undefined") ? this.context.displayGroupComponents[i].galleryInstructions : "" },
            {"required": (typeof this.context.displayGroupComponents[i].galleryRequired !== "undefined") ? this.context.displayGroupComponents[i].galleryRequired : "" },
            {"return_format": (typeof this.context.displayGroupComponents[i].galleryReturnFormat !== "undefined") ? this.context.displayGroupComponents[i].galleryReturnFormat : "" },
            {"preview_size": (typeof this.context.displayGroupComponents[i].galleryPreviewSize !== "undefined") ? this.context.displayGroupComponents[i].galleryPreviewSize : ""},
            //{"library": (typeof this.context.displayGroupComponents[i].galleryLibrary !== "undefined") ? this.context.displayGroupComponents[i].galleryLibrary : "" },
            //{"minimum": (typeof this.context.displayGroupComponents[i].galleryMinimum !== "undefined") ? this.context.displayGroupComponents[i].galleryMinimum : "" },
            //{"maximum": (typeof this.context.displayGroupComponents[i].galleryMaximum !== "undefined") ? this.context.displayGroupComponents[i].galleryMaximum : "" },
            {"allowed_file_types": (typeof this.context.displayGroupComponents[i].galleryFileType !== "undefined") ? this.context.displayGroupComponents[i].galleryFileType : "" },
        ]
        var obj = {};
        var createdID = this.makeid(5);
        obj[createdID] = val;
        this.state.firstData[i] = obj;

    }
    if(this.context.displayGroupComponents[i].field_name === "file") {
        var val = [
            {"ID":(typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
            {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
            {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
            {"label":(typeof this.context.displayGroupComponents[i]["fileLabel"] !== "undefined") ? this.context.displayGroupComponents[i].fileLabel : "" },
            {"name": (typeof this.context.displayGroupComponents[i]["fileName"] !== "undefined") ? this.context.displayGroupComponents[i].fileName: "" },
            {"type": "file"},
            {"instructions": (typeof this.context.displayGroupComponents[i]["fileInstructions"] !== "undefined") ? this.context.displayGroupComponents[i].fileInstructions : "" },
            {"required": (typeof this.context.displayGroupComponents[i]["fileRequired"] !== "undefined") ? this.context.displayGroupComponents[i].fileRequired : "" },
            {"return_format": (typeof this.context.displayGroupComponents[i]["fileReturnFormat"] !== "undefined") ? this.context.displayGroupComponents[i].fileReturnFormat : "" },
            //{"library": (typeof this.context.displayGroupComponents[i]["fileLibrary"] !== "undefined") ? this.context.displayGroupComponents[i].fileLibrary : "" },
            //{"minimum": (typeof this.context.displayGroupComponents[i]["fileMinimum"] !== "undefined") ? this.context.displayGroupComponents[i].fileMinimum : "" },
            //{"maximum": (typeof this.context.displayGroupComponents[i]["fileMaximum"] !== "undefined") ? this.context.displayGroupComponents[i].fileMaximum : "" },
            {"allowed_file_types": (typeof this.context.displayGroupComponents[i]["fileFileType"] !== "undefined") ? this.context.displayGroupComponents[i].fileFileType : "" },
            //{"conditional_logic": (typeof this.context.displayGroupComponents[i]["fileConditionalLogic"] !== "undefined") ? this.context.displayGroupComponents[i].fileConditionalLogic : "" },
            //{"wrapper": (typeof this.context.displayGroupComponents[i]["fileWrapperAttributes"] !== "undefined") ? this.context.displayGroupComponents[i].fileWrapperAttributes : "" },
        ]
        var obj = {};
        var createdID = this.makeid(5);
        obj[createdID] = val;
        this.state.firstData[i] = obj;        
    }
    if(this.context.displayGroupComponents[i].field_name ==="oEmbed") {
        var val = [
            {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
            {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
            {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
            {"label": (typeof this.context.displayGroupComponents[i].oEmbedLabel !== "undefined") ? this.context.displayGroupComponents[i].oEmbedLabel : "" },
            {"name": (typeof this.context.displayGroupComponents[i].oEmbedName !== "undefined") ? this.context.displayGroupComponents[i].oEmbedName : "" },
            {"type": "oEmbed"},
            {"instructions": (typeof this.context.displayGroupComponents[i].oembedInstructions !== "undefined") ? this.context.displayGroupComponents[i].oembedInstructions : "" },
            {"required": (typeof this.context.displayGroupComponents[i].oEmbedRequired !== "undefined") ? this.context.displayGroupComponents[i].oEmbedRequired : "" },
            {"embed_size": (typeof this.context.displayGroupComponents[i].embedSize !== "undefined") ? this.context.displayGroupComponents[i].embedSize : "" },
            //{"conditional_logic": (typeof this.context.displayGroupComponents[i].oembedConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].oembedConditionalLogic : "" },
            //{"wrapper": this.context.wrapperAttributesOembedArray[i]},
        ]
        var obj = {};
        var createdID = this.makeid(5);
        obj[createdID] = val;
        this.state.firstData[i] = obj;
    }
    if(this.context.displayGroupComponents[i].field_name === "wysiwyg") {
        var val = [
            {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
            {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
            {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
            {"label":(typeof this.context.displayGroupComponents[i]["wysiwygLabel"] !== "undefined") ? this.context.displayGroupComponents[i].wysiwygLabel : "" },
            {"name": (typeof this.context.displayGroupComponents[i]["wysiwygName"] !== "undefined") ? this.context.displayGroupComponents[i].wysiwygName: "" },
            {"type": "wysiwyg"},
            {"instructions": (typeof this.context.displayGroupComponents[i]["wysiwygInstructions"] !== "undefined") ? this.context.displayGroupComponents[i].wysiwygInstructions : "" },
            {"required": (typeof this.context.displayGroupComponents[i]["wysiwygRequired"] !== "undefined") ? this.context.displayGroupComponents[i].wysiwygRequired : "" },
            {"default_value": (typeof this.context.displayGroupComponents[i]["wysiwygDefaultValue"] !== "undefined") ? this.context.displayGroupComponents[i].wysiwygDefaultValue : "" },
            {"show_media_upload_buttons": (typeof this.context.displayGroupComponents[i]["wysiwygShowMediaUploadButtons"] !== "undefined") ? this.context.displayGroupComponents[i].wysiwygShowMediaUploadButtons : "" },
            // {"toolbar": (typeof this.context.displayGroupComponents[i]["wysiwygToolbar"] !== "undefined") ? this.context.displayGroupComponents[i].wysiwygToolbar : "" },
            // {"tabs": (typeof this.context.displayGroupComponents[i]["wysiwygTabs"] !== "undefined") ? this.context.displayGroupComponents[i].wysiwygTabs : "" },
            //{"delay_intialization": (typeof this.context.displayGroupComponents[i]["wysiwygDelayInitialization"] !== "undefined") ? this.context.displayGroupComponents[i].wysiwygDelayInitialization : "" },
            //{"conditional_logic": (typeof this.context.displayGroupComponents[i]["wysiwygConditionalLogic"] !== "undefined") ? this.context.displayGroupComponents[i].wysiwygConditionalLogic : "" },
            //{"wrapper": (typeof this.context.displayGroupComponents[i]["wysiwygWrapperAttributes"] !== "undefined") ? this.context.displayGroupComponents[i].wysiwygWrapperAttributes : "" },
        ]
        var obj = {};
        var createdID = this.makeid(5);
        obj[createdID] = val;
        this.state.firstData[i] = obj;        
    }

    if(this.context.displayGroupComponents[i].field_name === "select") {
        var val = [
            {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
            {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
            {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
            {"label": (typeof this.context.displayGroupComponents[i].selectLabel !== "undefined") ? this.context.displayGroupComponents[i].selectLabel : "" },
            {"name": (typeof this.context.displayGroupComponents[i].selectName !== "undefined") ? this.context.displayGroupComponents[i].selectName : "" },
            {"type": "select"},
            {"instructions": (typeof this.context.displayGroupComponents[i].selectInstructions !== "undefined") ? this.context.displayGroupComponents[i].selectInstructions : "" },
            {"required": (typeof this.context.displayGroupComponents[i].selectRequired !== "undefined") ? this.context.displayGroupComponents[i].selectRequired : "" },
            //{"choices": (typeof this.context.displayGroupComponents[i].selectChoices !== "undefined") ? this.context.displayGroupComponents[i].selectChoices : "" },
            {"choices": (typeof this.context.displayGroupComponents[i].selectChoices !== "undefined") ? this.context.displayGroupComponents[i].selectChoices.replace(/\n/g, "<br />") : "" },
            //{"default_value": (typeof this.context.displayGroupComponents[i].selectDefaultValue !== "undefined") ? this.context.displayGroupComponents[i].selectDefaultValue : "" },
            {"default_value": (typeof this.context.displayGroupComponents[i].selectDefaultValue !== "undefined") ? this.context.displayGroupComponents[i].selectDefaultValue.replace(/\n/g, "<br />") : "" },
            //{"allow_null": (typeof this.context.displayGroupComponents[i].selectAllowNull !== "undefined") ? this.context.displayGroupComponents[i].selectAllowNull : "" },
            //{"select_multiple_values": (typeof this.context.displayGroupComponents[i].selectMultipleValues !== "undefined") ? this.context.displayGroupComponents[i].selectMultipleValues : "" },
            //{"stylish_ui": (typeof this.context.displayGroupComponents[i].selectStylisedUI !== "undefined") ? this.context.displayGroupComponents[i].selectStylisedUI : "" },
            //{"return_format": (typeof this.context.displayGroupComponents[i].selectReturnFormat !== "undefined") ? this.context.displayGroupComponents[i].selectReturnFormat : "" },
            //{"conditional_logic": (typeof this.context.displayGroupComponents[i].selectConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].selectConditionalLogic : "" },
            //{"wrapper": (typeof this.context.displayGroupComponents[i].selectWrapperAttributes !== "undefined") ? this.context.displayGroupComponents[i].selectWrapperAttributes : "" },
        ]
        var obj = {};
        var createdID = this.makeid(5);
        obj[createdID] = val;
        this.state.firstData[i] = obj;

    }
    if(this.context.displayGroupComponents[i].field_name === "checkbox") {
        var val = [
            {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
            {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
            {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
            {"label": (typeof this.context.displayGroupComponents[i].checkboxLabel !== "undefined") ? this.context.displayGroupComponents[i].checkboxLabel : "" },
            {"name":(typeof this.context.displayGroupComponents[i].checkboxName !== "undefined") ? this.context.displayGroupComponents[i].checkboxName : "" },
            {"type": "checkbox"},
            {"instructions": (typeof this.context.displayGroupComponents[i].checkboxInstructions !== "undefined") ? this.context.displayGroupComponents[i].checkboxInstructions : "" },
            {"required": (typeof this.context.displayGroupComponents[i].checkboxRequired !== "undefined") ? this.context.displayGroupComponents[i].checkboxRequired : "" },
            //{"choices": (typeof this.context.displayGroupComponents[i].checkboxChoices !== "undefined") ? this.context.displayGroupComponents[i].checkboxChoices : "" },
            {"choices": (typeof this.context.displayGroupComponents[i].checkboxChoices !== "undefined") ? this.context.displayGroupComponents[i].checkboxChoices.replace(/\n/g, "<br />") : "" },
            //{"allow_custom": (typeof this.context.displayGroupComponents[i].checkboxAllowCustom !== "undefined") ? this.context.displayGroupComponents[i].checkboxAllowCustom : "" },
            {"default_value": (typeof this.context.displayGroupComponents[i].checkboxDefaultValue !== "undefined") ? this.context.displayGroupComponents[i].checkboxDefaultValue : "" },
            {"layout": (typeof this.context.displayGroupComponents[i].checkboxLayout !== "undefined") ? this.context.displayGroupComponents[i].checkboxLayout : "" },
            //{"toggle": (typeof this.context.displayGroupComponents[i].checkboxToggle !== "undefined") ? this.context.displayGroupComponents[i].checkboxToggle : "" },
            //{"return_value": (typeof this.context.displayGroupComponents[i].checkboxReturnFormat !== "undefined") ? this.context.displayGroupComponents[i].checkboxReturnFormat : "" },
            //{"conditional_logic": (typeof this.context.displayGroupComponents[i].checkboxConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].checkboxConditionalLogic : "" },
            //{"wrapper": (typeof this.context.displayGroupComponents[i].checkboxWrapperAttributes !== "undefined") ? this.context.displayGroupComponents[i].checkboxWrapperAttributes : "" },           
        ]
        var obj = {};
        var createdID = this.makeid(5);
        obj[createdID] = val;
        this.state.firstData[i] = obj;
    }
    if(this.context.displayGroupComponents[i].field_name === "radiobutton") {
        var val = [
            {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
            {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
            {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
            {"label": (typeof this.context.displayGroupComponents[i].radiobuttonLabel !== "undefined") ? this.context.displayGroupComponents[i].radiobuttonLabel : "" },
            {"name": (typeof this.context.displayGroupComponents[i].radiobuttonName !== "undefined") ? this.context.displayGroupComponents[i].radiobuttonName : "" },
            {"type": "radiobutton"},
            {"instructions": (typeof this.context.displayGroupComponents[i].radiobuttonInstructions !== "undefined") ? this.context.displayGroupComponents[i].radiobuttonInstructions : "" },
            {"required": (typeof this.context.displayGroupComponents[i].radiobuttonRequired !== "undefined") ? this.context.displayGroupComponents[i].radiobuttonRequired : "" },
           //{"choices": (typeof this.context.displayGroupComponents[i].radiobuttonChoices !== "undefined") ? this.context.displayGroupComponents[i].radiobuttonChoices : "" },
            {"choices": (typeof this.context.displayGroupComponents[i].radiobuttonChoices !== "undefined") ? this.context.displayGroupComponents[i].radiobuttonChoices.replace(/\n/g, "<br />") : "" },
            //{"allow_null": (typeof this.context.displayGroupComponents[i].radiobuttonAllownull !== "undefined") ? this.context.displayGroupComponents[i].radiobuttonAllownull : "" },
            //{"other": (typeof this.context.displayGroupComponents[i].radiobuttonOther !== "undefined") ? this.context.displayGroupComponents[i].radiobuttonOther : "" },
            {"default_value": (typeof this.context.displayGroupComponents[i].radiobuttonDefault !== "undefined") ? this.context.displayGroupComponents[i].radiobuttonDefault : "" },
            {"layout": (typeof this.context.displayGroupComponents[i].radiobuttonLayout !== "undefined") ? this.context.displayGroupComponents[i].radiobuttonLayout : "" },
            //{"return_value": (typeof this.context.displayGroupComponents[i].radiobuttonReturnFormat !== "undefined") ? this.context.displayGroupComponents[i].radiobuttonReturnFormat : "" },
            //{"conditional_logic": (typeof this.context.displayGroupComponents[i].radiobuttonConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].radiobuttonConditionalLogic : "" },
            //{"wrapper": (typeof this.context.displayGroupComponents[i].radiobuttonWrapperAttributes !== "undefined") ? this.context.displayGroupComponents[i].radiobuttonWrapperAttributes : "" },             
        ]
        var obj = {};
        var createdID = this.makeid(5);
        obj[createdID] = val;
        this.state.firstData[i] = obj;
    }
    if(this.context.displayGroupComponents[i].field_name === "buttongroup") {
        var val = [
            {"ID":(typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
            {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
            {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
            {"label": (typeof this.context.displayGroupComponents[i].buttonGroupLabel !== "undefined") ? this.context.displayGroupComponents[i].buttonGroupLabel : "" },
            {"name": (typeof this.context.displayGroupComponents[i].buttonGroupName !== "undefined") ? this.context.displayGroupComponents[i].buttonGroupName : "" },
            {"type": "buttongroup"},
            {"instructions": (typeof this.context.displayGroupComponents[i].buttonGroupInstructions !== "undefined") ? this.context.displayGroupComponents[i].buttonGroupInstructions : "" },
            {"required": (typeof this.context.displayGroupComponents[i].buttonGroupRequired !== "undefined") ? this.context.displayGroupComponents[i].buttonGroupRequired : "" },
            //{"choices": (typeof this.context.displayGroupComponents[i].buttonGroupChoices !== "undefined") ? this.context.displayGroupComponents[i].buttonGroupChoices : "" },
            {"choices": (typeof this.context.displayGroupComponents[i].buttonGroupChoices !== "undefined") ? this.context.displayGroupComponents[i].buttonGroupChoices.replace(/\n/g, "<br />") : "" },
            //{"allow_null": (typeof this.context.displayGroupComponents[i].buttonGroupAllowNull !== "undefined") ? this.context.displayGroupComponents[i].buttonGroupAllowNull : "" },
            {"default_value": (typeof this.context.displayGroupComponents[i].buttonGroupDefaultValue !== "undefined") ? this.context.displayGroupComponents[i].buttonGroupDefaultValue : "" },
            //{"layout": (typeof this.context.displayGroupComponents[i].buttonGroupLayout !== "undefined") ? this.context.displayGroupComponents[i].buttonGroupLayout : "" },
            //{"return_value": (typeof this.context.displayGroupComponents[i].buttonGroupReturnValue !== "undefined") ? this.context.displayGroupComponents[i].buttonGroupReturnValue : "" },
            //{"conditional_logic": (typeof this.context.displayGroupComponents[i].buttonGroupConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].buttonGroupConditionalLogic : "" },
            //{"wrapper": (typeof this.context.displayGroupComponents[i].buttonGroupWrapperAttributes !== "undefined") ? this.context.displayGroupComponents[i].buttonGroupWrapperAttributes : "" },            
        ]
        var obj = {};
        var createdID = this.makeid(5);
        obj[createdID] = val;
        this.state.firstData[i] = obj;
    }
    if(this.context.displayGroupComponents[i].field_name === "truefalse") {
        var val = [
            {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
            {"label": (typeof this.context.displayGroupComponents[i].trueFalseLabel !== "undefined") ? this.context.displayGroupComponents[i].trueFalseLabel : "" },
            {"name": (typeof this.context.displayGroupComponents[i].trueFalseName !== "undefined") ? this.context.displayGroupComponents[i].trueFalseName : "" },
            {"type": "truefalse"},
            {"instructions": (typeof this.context.displayGroupComponents[i].trueFalseInstructions !== "undefined") ? this.context.displayGroupComponents[i].trueFalseInstructions : "" },
            {"required": (typeof this.context.displayGroupComponents[i].trueFalseRequired !== "undefined") ? this.context.displayGroupComponents[i].trueFalseRequired : "" },
            {"message": (typeof this.context.displayGroupComponents[i].trueFalseMessage !== "undefined") ? this.context.displayGroupComponents[i].trueFalseMessage : "" },
            {"default": (typeof this.context.displayGroupComponents[i].trueFalseDefault !== "undefined") ? this.context.displayGroupComponents[i].trueFalseDefault : "" },
            //{"stylised_ui": (typeof this.context.displayGroupComponents[i].trueFalseStylisedUi !== "undefined") ? this.context.displayGroupComponents[i].trueFalseStylisedUi : "" },
            //{"conditional_logic": (typeof this.context.displayGroupComponents[i].trueFalseConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].trueFalseConditionalLogic : "" },
            //{"wrapper": (typeof this.context.displayGroupComponents[i].trueFalseWrapperAttributes !== "undefined") ? this.context.displayGroupComponents[i].trueFalseWrapperAttributes : "" },             
        ]
        var obj = {};
        var createdID = this.makeid(5);
        obj[createdID] = val;
        this.state.firstData[i] = obj;
    }
    if(this.context.displayGroupComponents[i].field_name === "link") {
        var val = [
            {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
            {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
            {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
            {"label": (typeof this.context.displayGroupComponents[i].linkLabel !== "undefined") ? this.context.displayGroupComponents[i].linkLabel : "" },
            {"name": (typeof this.context.displayGroupComponents[i].linkName !== "undefined") ? this.context.displayGroupComponents[i].linkName : "" },
            {"type": "link"},
            {"instructions": (typeof this.context.displayGroupComponents[i].linkInstructions !== "undefined") ? this.context.displayGroupComponents[i].linkInstructions : "" },
            {"required": (typeof this.context.displayGroupComponents[i].linkRequired !== "undefined") ? this.context.displayGroupComponents[i].linkRequired : "" },
            {"return_value": (typeof this.context.displayGroupComponents[i].linkReturnValue !== "undefined") ? this.context.displayGroupComponents[i].linkReturnValue : "" },
            //{"conditional_logic": (typeof this.context.displayGroupComponents[i].linkConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].linkConditionalLogic : "" },
            //{"wrapper": (typeof this.context.displayGroupComponents[i].linkWrapperAttributes !== "undefined") ? this.context.displayGroupComponents[i].linkWrapperAttributes : "" },            
        ]
        var obj = {};
        var createdID = this.makeid(5);
        obj[createdID] = val;
        this.state.firstData[i] = obj;
    }
    if(this.context.displayGroupComponents[i].field_name === "postobject") {
        var val = [
            {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
            {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
            {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
            {"label": (typeof this.context.displayGroupComponents[i].postObjectLabel !== "undefined") ? this.context.displayGroupComponents[i].postObjectLabel : "" },
            {"name": (typeof this.context.displayGroupComponents[i].postObjectName !== "undefined") ? this.context.displayGroupComponents[i].postObjectName : "" },
            {"type": "postobject"},
            {"instructions": (typeof this.context.displayGroupComponents[i].postObjectInstructions !== "undefined") ? this.context.displayGroupComponents[i].postObjectInstructions : "" },
            {"required":(typeof this.context.displayGroupComponents[i].postObjectRequired !== "undefined") ? this.context.displayGroupComponents[i].postObjectRequired : "" },
            {"filter_by_post_type":(typeof this.context.displayGroupComponents[i].postObjectFilterByPostType !== "undefined") ? this.context.displayGroupComponents[i].postObjectFilterByPostType : "" },
            {"filter_by_taxonomy":(typeof this.context.displayGroupComponents[i].postObjectFilterByTaxonomy !== "undefined") ? this.context.displayGroupComponents[i].postObjectFilterByTaxonomy : "" },
            //{"allow_null": (typeof this.context.displayGroupComponents[i].postObjectAllowNull !== "undefined") ? this.context.displayGroupComponents[i].postObjectAllowNull : "" },
            //{"select_multiple_values": (typeof this.context.displayGroupComponents[i].postObjectSelectMultipleValues !== "undefined") ? this.context.displayGroupComponents[i].postObjectSelectMultipleValues : "" },
            {"return_format": (typeof this.context.displayGroupComponents[i].postObjectReturnFormat !== "undefined") ? this.context.displayGroupComponents[i].postObjectReturnFormat : "" },
            //{"conditional_logic": (typeof this.context.displayGroupComponents[i].postObjectConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].postObjectConditionalLogic : "" },
            //{"wrapper": (typeof this.context.displayGroupComponents[i].postObjectAreaWrapperAttributes !== "undefined") ? this.context.displayGroupComponents[i].postObjectAreaWrapperAttributes : "" },           
        ]
        var obj = {};
        var createdID = this.makeid(5);
        obj[createdID] = val;
        this.state.firstData[i] = obj;
    }
    if(this.context.displayGroupComponents[i].field_name === "pagelink") {
        var val = [
            {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
            {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
            {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
            {"label": (typeof this.context.displayGroupComponents[i].pageLinkLabel !== "undefined") ? this.context.displayGroupComponents[i].pageLinkLabel : "" },
            {"name": (typeof this.context.displayGroupComponents[i].pageLinkName !== "undefined") ? this.context.displayGroupComponents[i].pageLinkName : "" },
            {"type": "pagelink"},
            {"instructions": (typeof this.context.displayGroupComponents[i].pageLinkInstructions !== "undefined") ? this.context.displayGroupComponents[i].pageLinkInstructions : "" },
            {"required": (typeof this.context.displayGroupComponents[i].pageLinkRequired !== "undefined") ? this.context.displayGroupComponents[i].pageLinkRequired : "" },
            {"filter_by_post_type":(typeof this.context.displayGroupComponents[i].pageLinkFilterByPostType !== "undefined") ? this.context.displayGroupComponents[i].pageLinkFilterByPostType : "" },
            {"filter_by_taxonomy":(typeof this.context.displayGroupComponents[i].pageLinkFilterByTaxonomy !== "undefined") ? this.context.displayGroupComponents[i].pageLinkFilterByTaxonomy : "" },
            {"allow_null": (typeof this.context.displayGroupComponents[i].pageLinkAllowNull !== "undefined") ? this.context.displayGroupComponents[i].pageLinkAllowNull : "" },
            //{"allow_archives_urls": (typeof this.context.displayGroupComponents[i].pageLinkAllowArchives !== "undefined") ? this.context.displayGroupComponents[i].pageLinkAllowArchives : "" },
            {"select_multiple_values": (typeof this.context.displayGroupComponents[i].pageLinkSelectMultipleValues !== "undefined") ? this.context.displayGroupComponents[i].pageLinkSelectMultipleValues : "" },
            //{"conditional_logic": (typeof this.context.displayGroupComponents[i].pageLinkConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].pageLinkConditionalLogic : "" },
            //{"wrapper": (typeof this.context.displayGroupComponents[i].pageLinkareaWrapperAttributes !== "undefined") ? this.context.displayGroupComponents[i].pageLinkareaWrapperAttributes : "" },          
        ]
        var obj = {};
        var createdID = this.makeid(5);
        obj[createdID] = val;
        this.state.firstData[i] = obj;
    }
    if(this.context.displayGroupComponents[i].field_name === "relationship") {
        var val = [
            {"ID":(typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
            {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
            {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
            {"label": (typeof this.context.displayGroupComponents[i].relationshipLabel !== "undefined") ? this.context.displayGroupComponents[i].relationshipLabel : "" },
            {"name": (typeof this.context.displayGroupComponents[i].relationshipName !== "undefined") ? this.context.displayGroupComponents[i].relationshipName : "" },
            {"type": "relationship"},
            {"instructions": (typeof this.context.displayGroupComponents[i].relationshipInstructions !== "undefined") ? this.context.displayGroupComponents[i].relationshipInstructions : "" },
            {"required": (typeof this.context.displayGroupComponents[i].relationshipRequired !== "undefined") ? this.context.displayGroupComponents[i].relationshipRequired : "" },
            {"filter_by_post_type":(typeof this.context.displayGroupComponents[i].relationshipFilterByPostType !== "undefined") ? this.context.displayGroupComponents[i].relationshipFilterByPostType : "" },
            {"filter_by_taxonomy":(typeof this.context.displayGroupComponents[i].relationshipFilterByTaxonomy !== "undefined") ? this.context.displayGroupComponents[i].relationshipFilterByTaxonomy : "" },
            //{"filters": (typeof this.context.displayGroupComponents[i].relationshipFilters !== "undefined") ? this.context.displayGroupComponents[i].relationshipFilters : "" },
            //{"elements": (typeof this.context.displayGroupComponents[i].relationshipElements !== "undefined") ? this.context.displayGroupComponents[i].relationshipElements : "" },
            {"minimum_posts":(typeof this.context.displayGroupComponents[i].relationshipMinimumPosts !== "undefined") ? this.context.displayGroupComponents[i].relationshipMinimumPosts : "" },
            {"maximum_posts": (typeof this.context.displayGroupComponents[i].relationshipMaximumPosts !== "undefined") ? this.context.displayGroupComponents[i].relationshipMaximumPosts : "" },
            {"return_format": (typeof this.context.displayGroupComponents[i].relationshipReturnFormat !== "undefined") ? this.context.displayGroupComponents[i].relationshipReturnFormat : "" },
            //{"conditional_logic": (typeof this.context.displayGroupComponents[i].relationshipConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].relationshipConditionalLogic : "" },
            //{"wrapper":(typeof this.context.displayGroupComponents[i].relationshipAreaWrapperAttributes !== "undefined") ? this.context.displayGroupComponents[i].relationshipAreaWrapperAttributes : "" },             
        ]
        var obj = {};
        var createdID = this.makeid(5);
        obj[createdID] = val;
        this.state.firstData[i] = obj;
    }
    if(this.context.displayGroupComponents[i].field_name === "taxonomy") {
        var val = [
            {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
            {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
            {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
            {"label": (typeof this.context.displayGroupComponents[i].taxonomyLabel !== "undefined") ? this.context.displayGroupComponents[i].taxonomyLabel : "" },
            {"name": (typeof this.context.displayGroupComponents[i].taxonomyName !== "undefined") ? this.context.displayGroupComponents[i].taxonomyName : "" },
            {"type":"taxonomy" },
            {"instructions": (typeof this.context.displayGroupComponents[i].taxonomyInstructions !== "undefined") ? this.context.displayGroupComponents[i].taxonomyInstructions : "" },
            {"required": (typeof this.context.displayGroupComponents[i].taxonomyRequired !== "undefined") ? this.context.displayGroupComponents[i].taxonomyRequired : "" },
            {"taxonomy":(typeof this.context.displayGroupComponents[i].taxonomyTaxonomy !== "undefined") ? this.context.displayGroupComponents[i].taxonomyTaxonomy : "" },
            //{"appearance":(typeof this.context.displayGroupComponents[i].taxonomyAppearance !== "undefined") ? this.context.displayGroupComponents[i].taxonomyAppearance : "" },
            //{"create_terms": (typeof this.context.displayGroupComponents[i].taxonomyCreateTerms !== "undefined") ? this.context.displayGroupComponents[i].taxonomyCreateTerms : "" },
            //{"save_terms": (typeof this.context.displayGroupComponents[i].taxonomySaveTerms !== "undefined") ? this.context.displayGroupComponents[i].taxonomySaveTerms : "" },
            //{"load_terms": (typeof this.context.displayGroupComponents[i].taxonomyLoadTerms !== "undefined") ? this.context.displayGroupComponents[i].taxonomyLoadTerms : "" },
            {"return_value": (typeof this.context.displayGroupComponents[i].taxonomyObject !== "undefined") ? this.context.displayGroupComponents[i].taxonomyObject : "" },
            //{"conditional_logic": (typeof this.context.displayGroupComponents[i].taxonomyConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].taxonomyConditionalLogic : "" },
            //{"wrapper": (typeof this.context.displayGroupComponents[i].taxonomyAreaWrapperAttributes !== "undefined") ? this.context.displayGroupComponents[i].taxonomyAreaWrapperAttributes : "" },           
        ]
        var obj = {};
        var createdID = this.makeid(5);
        obj[createdID] = val;
        this.state.firstData[i] = obj;
    }
    if(this.context.displayGroupComponents[i].field_name === "user") {
            var val = [
                {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                {"label": (typeof this.context.displayGroupComponents[i].userLabel !== "undefined") ? this.context.displayGroupComponents[i].userLabel : "" },
                {"name": (typeof this.context.displayGroupComponents[i].userName !== "undefined") ? this.context.displayGroupComponents[i].userName : "" },
                {"type": "user"},
                {"instructions": (typeof this.context.displayGroupComponents[i].userInstructions !== "undefined") ? this.context.displayGroupComponents[i].userInstructions : "" },
                {"required": (typeof this.context.displayGroupComponents[i].userRequired !== "undefined") ? this.context.displayGroupComponents[i].userRequired : "" },
                {"filter_by_role": (typeof this.context.displayGroupComponents[i].userAreaNewLines !== "undefined") ? this.context.displayGroupComponents[i].userAreaNewLines : "" },
                //{"allow_null": (typeof this.context.displayGroupComponents[i].userAllowNull !== "undefined") ? this.context.displayGroupComponents[i].userAllowNull : "" },
                //{"select_multiple_values": (typeof this.context.displayGroupComponents[i].userSelectMultipleValues !== "undefined") ? this.context.displayGroupComponents[i].userSelectMultipleValues : "" },
                {"return_format": (typeof this.context.displayGroupComponents[i].userRadioButtonReturnFormat !== "undefined") ? this.context.displayGroupComponents[i].userRadioButtonReturnFormat : "" },
                //{"conditional_logic": (typeof this.context.displayGroupComponents[i].userAreaConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].userAreaConditionalLogic : "" },
                //{"wrapper": (typeof this.context.displayGroupComponents[i].userAreaWrapperAttributes !== "undefined") ? this.context.displayGroupComponents[i].userAreaWrapperAttributes : "" },             
            ]
            var obj = {};
            var createdID = this.makeid(5);
            obj[createdID] = val;
            this.state.firstData[i] = obj;
        }
    if(this.context.displayGroupComponents[i].field_name === "googlemap") { 
        var val = [
            {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
            {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
            {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
            {"label": (typeof this.context.displayGroupComponents[i].googleMapLabel !== "undefined") ? this.context.displayGroupComponents[i].googleMapLabel : "" },
            {"name": (typeof this.context.displayGroupComponents[i].googleMapName !== "undefined") ? this.context.displayGroupComponents[i].googleMapName : "" },
            {"type": "googlemap"},
            {"instructions": (typeof this.context.displayGroupComponents[i].googleMapInstructions !== "undefined") ? this.context.displayGroupComponents[i].googleMapInstructions : "" },
            {"required": (typeof this.context.displayGroupComponents[i].googleMapRequired !== "undefined") ? this.context.displayGroupComponents[i].googleMapRequired : "" },
            {"center": (typeof this.context.displayGroupComponents[i].googleMapCenter !== "undefined") ? this.context.displayGroupComponents[i].googleMapCenter : "" },
            {"zoom": (typeof this.context.displayGroupComponents[i].googleMapZoom !== "undefined") ? this.context.displayGroupComponents[i].googleMapZoom : "" },
            {"height": (typeof this.context.displayGroupComponents[i].googleMapHeight !== "undefined") ? this.context.displayGroupComponents[i].googleMapHeight : "" },
            //{"conditional_logic": (typeof this.context.displayGroupComponents[i].googleMapConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].googleMapConditionalLogic : "" },
            //{"wrapper": (typeof this.context.displayGroupComponents[i].googleMapWrapperAttiributes !== "undefined") ? this.context.displayGroupComponents[i].googleMapWrapperAttiributes : "" },           
        ]
        var obj = {};
        var createdID = this.makeid(5);
        obj[createdID] = val;
        this.state.firstData[i] = obj;
    }
    if(this.context.displayGroupComponents[i].field_name === "datepicker") { 
        var val = [
            {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
            {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
            {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
            {"label": (typeof this.context.displayGroupComponents[i].datePickerLabel !== "undefined") ? this.context.displayGroupComponents[i].datePickerLabel : "" },
            {"name": (typeof this.context.displayGroupComponents[i].datePickerName !== "undefined") ? this.context.displayGroupComponents[i].datePickerName : "" },
            {"type": "datepicker"},
            {"instructions": (typeof this.context.displayGroupComponents[i].datePickerInstructions !== "undefined") ? this.context.displayGroupComponents[i].datePickerInstructions : "" },
            {"required": (typeof this.context.displayGroupComponents[i].datePickerRequired !== "undefined") ? this.context.displayGroupComponents[i].datePickerRequired : "" },
            {"display_format": (typeof this.context.displayGroupComponents[i].datePickerDateMonthYearDisplayFormat !== "undefined") ? this.context.displayGroupComponents[i].datePickerDateMonthYearDisplayFormat : "" },
            {"return_format": (typeof this.context.displayGroupComponents[i].datePickerDateMonthYearReturnFormat !== "undefined") ? this.context.displayGroupComponents[i].datePickerDateMonthYearReturnFormat : "" },
            //{"week_starts_on": (typeof this.context.displayGroupComponents[i].datePickerWeekStartsOn !== "undefined") ? this.context.displayGroupComponents[i].datePickerWeekStartsOn : "" },
            //{"conditional_logic": (typeof this.context.displayGroupComponents[i].datePickerConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].datePickerConditionalLogic : "" },
            //{"wrapper": (typeof this.context.displayGroupComponents[i].datePickerWrapperAttributes !== "undefined") ? this.context.displayGroupComponents[i].datePickerWrapperAttributes : "" },              
        ]
        var obj = {};
        var createdID = this.makeid(5);
        obj[createdID] = val;
        this.state.firstData[i] = obj;
    }
    if(this.context.displayGroupComponents[i].field_name === "datetimepicker") {     
        var val = [
            {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
            {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
            {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
            {"label": (typeof this.context.displayGroupComponents[i].dateTimePickerLabel !== "undefined") ? this.context.displayGroupComponents[i].dateTimePickerLabel : "" },
            {"name": (typeof this.context.displayGroupComponents[i].dateTimePickerName !== "undefined") ? this.context.displayGroupComponents[i].dateTimePickerName : "" },
            {"type": "datetimepicker"},
            {"instructions": (typeof this.context.displayGroupComponents[i].dateTimePickerInstructions !== "undefined") ? this.context.displayGroupComponents[i].dateTimePickerInstructions : "" },
            {"required": (typeof this.context.displayGroupComponents[i].dateTimePickerRequired !== "undefined") ? this.context.displayGroupComponents[i].dateTimePickerRequired : "" },
            {"display_type": (typeof this.context.displayGroupComponents[i].dateTimePickerDisplayType !== "undefined") ? this.context.displayGroupComponents[i].dateTimePickerDisplayType : "" },
            {"display_format": (typeof this.context.displayGroupComponents[i].dateTimePickerDateMonthYearDisplayFormat !== "undefined") ? this.context.displayGroupComponents[i].dateTimePickerDateMonthYearDisplayFormat : "" },
            {"return_format":(typeof this.context.displayGroupComponents[i].dateTimePickerDateMonthYearReturnFormat !== "undefined") ? this.context.displayGroupComponents[i].dateTimePickerDateMonthYearReturnFormat : "" },
            //{"week_starts_on": (typeof this.context.displayGroupComponents[i].dateTimePickerWeekStartsOn !== "undefined") ? this.context.displayGroupComponents[i].dateTimePickerWeekStartsOn : "" },
            //{"conditional_logic": (typeof this.context.displayGroupComponents[i].dateTimePickerConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].dateTimePickerConditionalLogic : "" },
            //{"wrapper": (typeof this.context.displayGroupComponents[i].dateTimePickerWrapperAttiributes !== "undefined") ? this.context.displayGroupComponents[i].dateTimePickerWrapperAttiributes : "" },             
        ]
        var obj = {};
        var createdID = this.makeid(5);
        obj[createdID] = val;
        this.state.firstData[i] = obj;
    }  
    if(this.context.displayGroupComponents[i].field_name === "timepicker") {
        var val = [
            {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
            {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
            {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
            {"label": (typeof this.context.displayGroupComponents[i].timePickerLabel !== "undefined") ? this.context.displayGroupComponents[i].timePickerLabel : "" },
            {"name": (typeof this.context.displayGroupComponents[i].timePickerName !== "undefined") ? this.context.displayGroupComponents[i].timePickerName : "" },
            {"type": "timepicker"},
            {"instructions": (typeof this.context.displayGroupComponents[i].timePickerInstructions !== "undefined") ? this.context.displayGroupComponents[i].timePickerInstructions : "" },
            {"required":(typeof this.context.displayGroupComponents[i].timePickerRequired !== "undefined") ? this.context.displayGroupComponents[i].timePickerRequired : "" },
            {"display_format": (typeof this.context.displayGroupComponents[i].timePickerHourMinuteDisplayFormat !== "undefined") ? this.context.displayGroupComponents[i].timePickerHourMinuteDisplayFormat : "" },
            {"return_format": (typeof this.context.displayGroupComponents[i].timePickerHourMinuteReturnFormat !== "undefined") ? this.context.displayGroupComponents[i].timePickerHourMinuteReturnFormat : "" },
            //{"conditional_logic": (typeof this.context.displayGroupComponents[i].timePickerConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].timePickerConditionalLogic : "" },
            //{"wrapper": (typeof this.context.displayGroupComponents[i].timePickerWrapperAttiributes !== "undefined") ? this.context.displayGroupComponents[i].timePickerWrapperAttiributes : "" },             
        ]
        var obj = {};
        var createdID = this.makeid(5);
        obj[createdID] = val;
        this.state.firstData[i] = obj;
    }
    if(this.context.displayGroupComponents[i].field_name === "colorpicker") {
        var val = [
            {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
            {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
            {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
            {"label": (typeof this.context.displayGroupComponents[i].colorPickerLabel !== "undefined") ? this.context.displayGroupComponents[i].colorPickerLabel : "" },
            {"name": (typeof this.context.displayGroupComponents[i].colorPickerName !== "undefined") ? this.context.displayGroupComponents[i].colorPickerName : "" },
            {"type": "colorpicker"},
            {"instructions": (typeof this.context.displayGroupComponents[i].colorPickerInstructions !== "undefined") ? this.context.displayGroupComponents[i].colorPickerInstructions : "" },
            {"required":(typeof this.context.displayGroupComponents[i].colorPickerRequired !== "undefined") ? this.context.displayGroupComponents[i].colorPickerRequired : "" },
            {"default_value": (typeof this.context.displayGroupComponents[i].colorPickerDefaultValue !== "undefined") ? this.context.displayGroupComponents[i].colorPickerDefaultValue : "" },
            //{"conditional_logic": (typeof this.context.displayGroupComponents[i].colorPickerConditional !== "undefined") ? this.context.displayGroupComponents[i].colorPickerConditional : "" },
            //{"wrapper": (typeof this.context.displayGroupComponents[i].colorPickerWrapperAttributes !== "undefined") ? this.context.displayGroupComponents[i].colorPickerWrapperAttributes : "" },             
        ]
        var obj = {};
        var createdID = this.makeid(5);
        obj[createdID] = val;
        this.state.firstData[i] = obj;
    }
    if(this.context.displayGroupComponents[i].field_name === "message") {
        var val = [
            {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
            {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
            {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
            {"label": (typeof this.context.displayGroupComponents[i].messageLabel !== "undefined") ? this.context.displayGroupComponents[i].messageLabel : "" },
            // {"name" :(typeof this.context.displayGroupComponents[i].messageName !== "undefined") ? this.context.displayGroupComponents[i].messageName : "" },
            {"type": "message"},
           // {"required" :(typeof this.context.displayGroupComponents[i].messageRequired !== "undefined") ? this.context.displayGroupComponents[i].messageRequired : "" },
            {"message": (typeof this.context.displayGroupComponents[i].messageArea !== "undefined") ? this.context.displayGroupComponents[i].messageArea : "" },
            {"new_lines": (typeof this.context.displayGroupComponents[i].messageNewLines !== "undefined") ? this.context.displayGroupComponents[i].messageNewLines : "" },
            {"escape_html": (typeof this.context.displayGroupComponents[i].messageAreaEscapeHtml !== "undefined") ? this.context.displayGroupComponents[i].messageAreaEscapeHtml : "" },
            //{"conditional_logic": (typeof this.context.displayGroupComponents[i].messageAreaConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].messageAreaConditionalLogic : "" },
            //{"wrapper": (typeof this.context.displayGroupComponents[i].messageAreaWrapperAttributes !== "undefined") ? this.context.displayGroupComponents[i].messageAreaWrapperAttributes : "" },             
        ]
        var obj = {};
        var createdID = this.makeid(5);
        obj[createdID] = val;
        this.state.firstData[i] = obj;
    }
    if(this.context.displayGroupComponents[i].field_name === "accordion") {
        var val = [
            {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
            {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
            {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
            {"label": (typeof this.context.displayGroupComponents[i].accordionLabel !== "undefined") ? this.context.displayGroupComponents[i].accordionLabel : "" },
            {"name":(typeof this.context.displayGroupComponents[i].accordionName !== "undefined") ? this.context.displayGroupComponents[i].accordionName : "" },
            {"type": "accordion"},
            {"required":(typeof this.context.displayGroupComponents[i].accordionRequired !== "undefined") ? this.context.displayGroupComponents[i].accordionRequired : ""},
            {"instructions": (typeof this.context.displayGroupComponents[i].accordionInstructions !== "undefined") ? this.context.displayGroupComponents[i].accordionInstructions : "" },
            {"open": (typeof this.context.displayGroupComponents[i].accordionOpen !== "undefined") ? this.context.displayGroupComponents[i].accordionOpen : "" },
            {"multi_expand": (typeof this.context.displayGroupComponents[i].accordionMultiExpand !=="undefined") ? this.context.displayGroupComponents[i].accordionMultiExpand : ""},
            {"endpoint": (typeof this.context.displayGroupComponents[i].accordionEndPoint !== "undefined") ? this.context.displayGroupComponents[i].accordionEndPoint : "" },
            //{"conditional_logic": (typeof this.context.displayGroupComponents[i].accordionConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].tabConditionalLogic : "" },
        ]
        var obj = {};
        var createdID = this.makeid(5);
        obj[createdID] = val;
        this.state.firstData[i] = obj;
    }
    
    if(this.context.displayGroupComponents[i].field_name === "tab") {
        var val = [
            {"ID":(typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
            {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
            {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
            {"label": (typeof this.context.displayGroupComponents[i].tabLabel !== "undefined") ? this.context.displayGroupComponents[i].tabLabel : "" },
            {"name":(typeof this.context.displayGroupComponents[i].tabName !== "undefined") ? this.context.displayGroupComponents[i].tabName : "" },
            {"type": "tab"},
            {"required":(typeof this.context.displayGroupComponents[i].tabRequired !== "undefined") ? this.context.displayGroupComponents[i].tabRequired : ""},
            {"placement": (typeof this.context.displayGroupComponents[i].tabPlacement !== "undefined") ? this.context.displayGroupComponents[i].tabPlacement : "" },
            {"endpoint": (typeof this.context.displayGroupComponents[i].tabEndPoint !== "undefined") ? this.context.displayGroupComponents[i].tabEndPoint : "" },
            //{"conditional_logic": (typeof this.context.displayGroupComponents[i].tabConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].tabConditionalLogic : "" },
        ]
        var obj = {};
        var createdID = this.makeid(5);
        obj[createdID] = val;
        this.state.firstData[i] = obj;
    }

    if(this.context.displayGroupComponents[i].field_name === "group") {
        var val = [
            {"ID":(typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
            {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
            {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
            {"label": (typeof this.context.displayGroupComponents[i].groupLabel !== "undefined") ? this.context.displayGroupComponents[i].groupLabel : "" },
            {"name":(typeof this.context.displayGroupComponents[i].groupName !== "undefined") ? this.context.displayGroupComponents[i].groupName : "" },
            {"type": "group"},
            {"required":(typeof this.context.displayGroupComponents[i].groupRequired !== "undefined") ? this.context.displayGroupComponents[i].groupRequired : ""},
        ]
        var obj = {};
        var createdID = this.makeid(5);
        obj[createdID] = val;
        this.state.firstData[i] = obj;
    }

    if(this.context.displayGroupComponents[i].field_name === "repeater") {
        var val = [
            {"ID":(typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
            {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
            {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
            {"label": (typeof this.context.displayGroupComponents[i].repeaterLabel !== "undefined") ? this.context.displayGroupComponents[i].repeaterLabel : "" },
            {"name":(typeof this.context.displayGroupComponents[i].repeaterName !== "undefined") ? this.context.displayGroupComponents[i].repeaterName : "" },
            {"type": "repeater"},
            {"required":(typeof this.context.displayGroupComponents[i].repeaterRequired !== "undefined") ? this.context.displayGroupComponents[i].repeaterRequired : ""},
        ]
        var obj = {};
        var createdID = this.makeid(5);
        obj[createdID] = val;
        this.state.firstData[i] = obj;
    }
}