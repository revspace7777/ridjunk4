import { Builder } from '@builder.io/react';
import { Button, Input, Checkbox, Text, Link } from '@fluentui/react-components';

// Registering Fluent UI Components in Builder.io
// This allows you to drag and drop these components in the Visual Editor

Builder.registerComponent(Button, {
  name: 'FluentButton',
  inputs: [
    { name: 'children', type: 'string', defaultValue: 'Click Me' },
    { name: 'appearance', type: 'string', enum: ['primary', 'secondary', 'outline', 'subtle', 'transparent'], defaultValue: 'primary' },
    { name: 'disabled', type: 'boolean', defaultValue: false },
  ],
});

Builder.registerComponent(Input, {
  name: 'FluentInput',
  inputs: [
    { name: 'placeholder', type: 'string', defaultValue: 'Enter text here...' },
    { name: 'disabled', type: 'boolean', defaultValue: false },
    { name: 'appearance', type: 'string', enum: ['outline', 'underline', 'filled-darker', 'filled-lighter'], defaultValue: 'outline' },
  ],
});

Builder.registerComponent(Checkbox, {
  name: 'FluentCheckbox',
  inputs: [
    { name: 'label', type: 'string', defaultValue: 'Checkbox Label' },
    { name: 'disabled', type: 'boolean', defaultValue: false },
  ],
});

Builder.registerComponent(Text, {
  name: 'FluentText',
  inputs: [
    { name: 'children', type: 'string', defaultValue: 'Sample Text' },
    { name: 'weight', type: 'string', enum: ['regular', 'medium', 'semibold', 'bold'], defaultValue: 'regular' },
    { name: 'size', type: 'number', defaultValue: 300 },
  ],
});

Builder.registerComponent(Link, {
  name: 'FluentLink',
  inputs: [
    { name: 'href', type: 'string', defaultValue: '#' },
    { name: 'children', type: 'string', defaultValue: 'Clickable Link' },
  ],
});
