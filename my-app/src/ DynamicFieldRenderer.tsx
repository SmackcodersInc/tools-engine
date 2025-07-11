// src/DynamicFieldRenderer.tsx
import React from 'react';
import TextField from '../src/Fields/TextField';
import NumberField from '../src/Fields/NumberField';
import TextareaField from '../src/Fields/TextAreaField';
import SelectField from '../src/Fields/SelecteField';
import WYSIWYG from '../src/Fields/WYSIWYG';
import EmailField from "../src/Fields/EmailField"
import ImageField from './Fields/Image';
import Gallery from './Fields/Gallery';
import Files from './Fields/Files';
import OEmbed from './Fields/OEmbed';
import ColorPicker from './Fields/ColorPicker';
import DatePicker from './Fields/DatePicker';
import RangeField from './Fields/RangeField';
import Password from './Fields/password';
interface DynamicFieldRendererProps {
  fieldType: string;
  fieldParamsJson: string;
}

const DynamicFieldRenderer: React.FC<DynamicFieldRendererProps> = ({
  fieldType,
  fieldParamsJson,
}) => {
  let parsedParams: Record<string, any> = {};
  try {
    parsedParams = JSON.parse(fieldParamsJson);
  } catch (e) {
    console.error(`Error parsing data-params for field type "${fieldType}":`, e);
    return (
      <div className="field-error p-3 bg-red-100 text-red-800 rounded-md border border-red-300">
        <p>Error loading configuration for field type: &quot;{fieldType}&quot;.</p>
        <p className="text-sm">Please check the data-params JSON.</p>
      </div>
    );
  }

  switch (fieldType) {
    case 'textfield':
      return <TextField params={parsedParams} />;
    case "email":
      return <EmailField params={parsedParams} />;

    case 'password':
      return <Password params={parsedParams} />;

    case 'url':
    case 'range':
      return <RangeField params={parsedParams} />;

    case 'number':
      return <NumberField params={parsedParams} />;

    case 'textarea':
      return <TextareaField params={parsedParams} />;

    case 'select':
      return <SelectField params={parsedParams} />;
    case 'checkbox':
    case 'radio':
    case 'buttongroup':
    case 'truefalse':

    case 'wysiwyg':
      return <WYSIWYG params={parsedParams} />;

    case 'image':
      return <ImageField params={parsedParams} />;
    case 'gallery':
      return <Gallery params={parsedParams} />;
    case 'file':
      return <Files params={parsedParams} />;
    case 'oembed':
      return <OEmbed params={parsedParams} />;
    case 'colorpicker':
      return <ColorPicker params={parsedParams} />;
    case 'datetimepicker':
      return <DatePicker params={parsedParams} />;
    case 'googlemap':
    case 'link':
    case 'postobject':
    case 'relationship':
    case 'taxonomy':
    case 'user':
      return (
        <p className="field-not-implemented">{`${fieldType} Field: Not yet implemented.`}</p>
      );

    case 'message':
      return (
        <div className="field-wrapper mb-4 p-3 border border-gray-200 rounded-md bg-gray-50">
          <p className="text-sm font-medium text-gray-700">
            {parsedParams.field_label || parsedParams.field_name || 'Message'}:
          </p>
          <div
            dangerouslySetInnerHTML={{
              __html: parsedParams.field_message || 'No message content.',
            }}
            className="mt-1 text-gray-600 text-sm"
          />
        </div>
      );

    case 'group':
    case 'repeater':
    case 'clone':
    case 'flexiblecontent':
      return (
        <p className="field-not-implemented">
          Complex Field Type &quot;{fieldType}&quot;: Not yet implemented.
        </p>
      );

    default:
      return (
        <div className="field-error p-3 bg-yellow-100 text-yellow-800 rounded-md border border-yellow-300">
          <p>Unknown or Unsupported Field Type: &quot;{fieldType}&quot;.</p>
        </div>
      );
  }
};

export default DynamicFieldRenderer;