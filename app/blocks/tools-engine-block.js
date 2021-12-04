wp.blocks.registerBlockType('tools-engine/notice-block', {

  title: 'Tools Engine', // Block name visible to user

  icon: 'smiley', // Toolbar icon can be either using WP Dashicons or custom SVG

  category: 'common', // Under which category the block would appear

  attributes:  {
      categories: {
        type: 'object'
      },
      selectedCategory: {
        type: 'string'
      },
      showSelectBox: {
        type: 'string',
        default: 'true',
      },
      Permission: {
        type: 'string',
        default : 'true',
      },
      groupValue: {
        type: 'array',
        default: [],
      },
      repeaterValue: {
        type: 'array',
        default: [],
      },
    },
    
    edit: function(props) {

      if ( !props.attributes.categories ){
        wp.apiFetch({
          path: 'tools-engine/fields/mydata',
        }).then(data => {
          props.setAttributes({
            categories: data,
          })
        });
      }

      if ( !props.attributes.categories ){
        return React.createElement("div", { style: {width: '100%',color: '#00a699',border: '2px solid #00a699',backgroundColor: '#fff',padding:'72px',fontSize:'126%',fontWeight:'bold',textTransform:'uppercase',textAlign: 'center'}},'Loading......')
      }

      if ( (props.attributes.categories && props.attributes.categories.length === 0) ){
        return React.createElement("div", { style: {width: '100%',color: '#00a699',border: '2px solid #00a699',backgroundColor: '#fff',padding:'72px',fontSize:'126%',fontWeight:'bold',textTransform:'uppercase',textAlign: 'center'}},'No Tools-Engine Fields Found Please Add Some')
      }

      console.log('Property Attributes',props.attributes);

      function updateCategory( event ){
        props.setAttributes({
          selectedCategory : event.target.value,
          showSelectBox : 'false',
        });
      }

      if (props.attributes.showSelectBox === 'true'){
        return ( 
          React.createElement("div", { style: {width: '100%'}}, React.createElement("form", { style: {display:'inline-block',color: '#00a699',border: '2px solid #00a699',backgroundColor: '#fff',padding:'90px 90px 25px' }}, React.createElement("label", {
            calssName: "select-tag-label",
            htmlFor: "select-tag",
            style: {fontSize:'72%',fontWeight:'bold',textTransform:'uppercase'}
          }, "Tools Engine Fields"), React.createElement("select", {
            onChange: updateCategory,
            value: props.attributes.selectedCategory,
            id: "select-tag"
            ,style:{height:'100%',width:'100%',border:'2px solid #00a699'}
          }, props.attributes.categories.map(category => {
                this.permission(category,props);
                if ( category.post_parent === '0' && props.attributes.Permission == 'true' ){
                  console.log('Permission Works Well')
                  return (React.createElement("optgroup", {
                    label: category.post_title,
                    key: category.ID,
                  }, props.attributes.categories.map(field => {
                      if ( category.ID === field.post_parent ){
                        return React.createElement('option',
                        { value: field.post_title ,
                          key: field.ID
                        },field.post_title)
                      }
                  }))
                  )
                }
              })
              
            ))) 
        )
      }
      else{
        return (
          React.createElement('div',null,props.attributes.categories.map(category => {
            if (props.attributes.selectedCategory === category.post_title){
                if (category.post_content.type === 'group'){
                  this.fieldNameValues(category,props);
                  return React.createElement('div',null,props.attributes.groupValue.map(value => {
                    return React.createElement(wp.editor.RichText,{tagName: 'p',value:'[toolsengine field='+category.post_name+'__'+value+']'})
                  }))
                }
                else if (category.post_content.type === 'repeater'){
                  this.fieldNameValues(category,props);
                  return React.createElement('div',null,props.attributes.repeaterValue.map(value => {
                    return React.createElement(wp.editor.RichText,{tagName: 'p',value:'[toolsengine field='+category.post_name+'__row__'+value+']'})
                  }))
                }
                else{
                  console.log('Normal_Fields',category.post_content)
                  return React.createElement(wp.editor.RichText,{tagName: 'p',value:'[toolsengine field='+category.post_name+']'})
                }
            }
          }))
        )
      }
    },
    save: function(props) {

      return null;
      
    }
});

function permission(category,props){
  if ( category.post_content.location ){
    category.post_content.location.map(content => {
      if ( content.postTypes ){
        console.log('PostTypes',content.postTypes)
        content.postTypes.map(Permissions => {
          if (Permissions.label === 'All'){
            if(Permissions.selected === true){
              console.log('From All Permission')
              props.setAttributes({
                Permission : 'true',
              })
            }
          }
          else if (Permissions.label === 'Post'){
            if(Permissions.selected === true){
              console.log('From Post Permission')
              props.setAttributes({
                Permission : 'true',
              })
            }
          }
        })
      }
    })
  }
}

function fieldNameValues (category,props){
  if ( category.post_content.type === 'group' ){
    category.post_content.sub_fields.map(SubFields => {
      Object.keys(SubFields).map((index,value)=>{
          SubFields[index].map((tot_fields)=>{
              Object.keys(tot_fields).map((opj,vv)=>{
                if (opj === 'ID'){
                  index_pos = tot_fields[opj]
                }
                if(opj === 'name'){
                  field_value = tot_fields[opj];
                  console.log('Group_Fields',field_value)
                  let Name = props.attributes.groupValue;
                  Name[index_pos] = field_value
                  props.setAttributes({
                    groupValue : Name,
                  })
                }
              })
          })
        })
    })
    
  }
  else if( category.post_content.type === 'repeater'){
    category.post_content.sub_fields.map(SubFields => {
      Object.keys(SubFields).map((index,value)=>{
          SubFields[index].map((tot_fields)=>{
              Object.keys(tot_fields).map((opj,vv)=>{
                if (opj === 'ID'){
                  index_pos = tot_fields[opj]
                }
                if(opj === 'name'){
                  field_value = tot_fields[opj];
                  let Name = props.attributes.repeaterValue;
                  Name[index_pos] = field_value
                  props.setAttributes({
                    repeaterValue : Name,
                  })
                }
              })
          })
        })
    })
  }
}