[1mdiff --git a/app/components/index.js b/app/components/index.js[m
[1mindex 096919cc..519df348 100644[m
[1m--- a/app/components/index.js[m
[1m+++ b/app/components/index.js[m
[36m@@ -1049,7 +1049,10 @@[m [mexport default class Index extends Component {[m
                             this.context.displayComponents[i]["buttonGroupHorizontal"] = response.data.fields[i].layout[1].horizontal;[m
                             this.context.displayComponents[i]["buttonGroupAllowNull"] = response.data.fields[i].allow_null; [m
                             this.context.displayComponents[i]["buttonGroupLayout"] = response.data.fields[i].layout; [m
[31m-                            //this.context.displayComponents[i]["buttonGroupReturnValue"] = response.data.fields[i].return_value;[m
[32m+[m[32m                            this.context.displayComponents[i]["buttonGroupReturnFormat"] = response.data.fields[i].return_format;[m
[32m+[m[32m                            this.context.displayComponents[i]["buttonGroupReturnLabel"] = response.data.fields[i].return_format[0].return_label;[m
[32m+[m[32m                            this.context.displayComponents[i]["buttonGroupReturnValue"] = response.data.fields[i].return_format[1].return_value;[m
[32m+[m[32m                            this.context.displayComponents[i]["buttonGroupReturnBoth"] = response.data.fields[i].return_format[2].return_both;[m
                             // this.context.displayComponents[i]["buttonGroupConditionalLogic"] = response.data.fields[i].conditional_logic;[m
                             // this.context.displayComponents[i]["buttonGroupWrapperAttributes"] = response.data.fields[i].wrapper;[m
                             this.context.setDisplayComponents(this.context.displayComponents);[m
[36m@@ -1749,7 +1752,10 @@[m [mexport default class Index extends Component {[m
                                         this.context.displayComponents[i]["groupSubGroups"][j]["buttonGroupHorizontal"] = response.data.fields[i].sub_fields[j].layout[1].horizontal;[m
                                         this.context.displayComponents[i]["groupSubGroups"][j]["buttonGroupAllowNull"] = response.data.fields[i].sub_fields[j].allow_null; [m
                                         this.context.displayComponents[i]["groupSubGroups"][j]["buttonGroupLayout"] = response.data.fields[i].sub_fields[j].layout; [m
[31m-                                        //this.context.displayComponents[i]["groupSubGroups"][j]["buttonGroupReturnValue"] = response.data.fields[i].sub_fields[j].return_value;[m
[32m+[m[32m                                        this.context.displayComponents[i]["groupSubGroups"][j]["buttonGroupReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;[m
[32m+[m[32m                                        this.context.displayComponents[i]["groupSubGroups"][j]["buttonGroupReturnLabel"] = response.data.fields[i].sub_fields[j].return_format[0].return_label;[m
[32m+[m[32m                                        this.context.displayComponents[i]["groupSubGroups"][j]["buttonGroupReturnValue"] = response.data.fields[i].sub_fields[j].return_format[1].return_value;[m
[32m+[m[32m                                        this.context.displayComponents[i]["groupSubGroups"][j]["buttonGroupReturnBoth"] = response.data.fields[i].sub_fields[j].return_format[2].return_both;[m
                                         // this.context.displayComponents[i]["groupSubGroups"][j]["buttonGroupConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;[m
                                         // this.context.displayComponents[i]["groupSubGroups"][j]["buttonGroupWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;[m
                                         this.context.setDisplayComponents(this.context.displayComponents);[m
[36m@@ -2476,7 +2482,10 @@[m [mexport default class Index extends Component {[m
                                         this.context.displayComponents[i]["repeaterSubFields"][j]["buttonGroupHorizontal"] = response.data.fields[i].sub_fields[j].layout[1].horizontal;[m
                                         this.context.displayComponents[i]["repeaterSubFields"][j]["buttonGroupAllowNull"] = response.data.fields[i].sub_fields[j].allow_null; [m
                                         this.context.displayComponents[i]["repeaterSubFields"][j]["buttonGroupLayout"] = response.data.fields[i].sub_fields[j].layout; [m
[31m-                                        //this.context.displayComponents[i]["repeaterSubFields"][j]["buttonGroupReturnValue"] = response.data.fields[i].sub_fields[j].return_value;[m
[32m+[m[32m                                        this.context.displayComponents[i]["repeaterSubFields"][j]["buttonGroupReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;[m
[32m+[m[32m                                        this.context.displayComponents[i]["repeaterSubFields"][j]["buttonGroupReturnLabel"] = response.data.fields[i].sub_fields[j].return_format[0].return_label;[m
[32m+[m[32m                                        this.context.displayComponents[i]["repeaterSubFields"][j]["buttonGroupReturnValue"] = response.data.fields[i].sub_fields[j].return_format[1].return_value;[m
[32m+[m[32m                                        this.context.displayComponents[i]["repeaterSubFields"][j]["buttonGroupReturnBoth"] = response.data.fields[i].sub_fields[j].return_format[2].return_both;[m
                                         // this.context.displayComponents[i]["repeaterSubFields"][j]["buttonGroupConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;[m
                                         // this.context.displayComponents[i]["repeaterSubFields"][j]["buttonGroupWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;[m
                                         this.context.setDisplayComponents(this.context.displayComponents);[m
