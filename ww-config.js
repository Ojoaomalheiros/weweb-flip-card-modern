export default {
  editor: {
    label: {
      en: 'Flip Card',
    },
    icon: 'credit-card',
  },
  properties: {
    // Flip Behavior
    flipMode: {
      label: { en: 'Flip Mode' },
      type: 'TextSelect',
      section: 'settings',
      options: {
        options: [
          { value: 'hover', label: 'Hover' },
          { value: 'click', label: 'Click' },
        ],
      },
      defaultValue: 'hover',
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: 'string',
        tooltip: 'Valid values: hover | click',
      },
      propertyHelp: 'Choose how the card should flip - on hover or on click',
      /* wwEditor:end */
    },

    initialFlipState: {
      label: { en: 'Initial Flip State' },
      type: 'OnOff',
      section: 'settings',
      defaultValue: false,
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: 'boolean',
        tooltip: 'Set to true to show the back side initially',
      },
      propertyHelp: 'Start with the card flipped to show the back side',
      /* wwEditor:end */
    },

    // Card Dimensions
    cardWidth: {
      label: { en: 'Card Width' },
      type: 'Length',
      section: 'settings',
      defaultValue: '300px',
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: 'string',
        tooltip: 'Card width (e.g., 300px, 100%, 20rem)',
      },
      /* wwEditor:end */
    },

    cardHeight: {
      label: { en: 'Card Height' },
      type: 'Length',
      section: 'settings',
      defaultValue: '400px',
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: 'string',
        tooltip: 'Card height (e.g., 400px, 50vh, 25rem)',
      },
      /* wwEditor:end */
    },

    // Animation
    animationSpeed: {
      label: { en: 'Animation Speed' },
      type: 'Number',
      section: 'settings',
      min: 0.1,
      max: 3,
      step: 0.1,
      defaultValue: 0.6,
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: 'number',
        tooltip: 'Animation duration in seconds (0.1 to 3)',
      },
      propertyHelp: 'Speed of the flip animation in seconds',
      /* wwEditor:end */
    },

    // Front Side Content
    frontImage: {
      label: { en: 'Front Image' },
      type: 'Image',
      section: 'settings',
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: 'string',
        tooltip: 'URL of the front side image',
      },
      propertyHelp: 'Image displayed on the front of the card (optional)',
      /* wwEditor:end */
    },

    frontTitle: {
      label: { en: 'Front Title' },
      type: 'Text',
      section: 'settings',
      defaultValue: 'Title',
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: 'string',
        tooltip: 'Title text for the front side',
      },
      /* wwEditor:end */
    },

    frontDescription: {
      label: { en: 'Front Description' },
      type: 'LongText',
      section: 'settings',
      defaultValue: 'This is my description text.',
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: 'string',
        tooltip: 'Description text for the front side',
      },
      /* wwEditor:end */
    },

    // Back Side Content
    backImage: {
      label: { en: 'Back Image' },
      type: 'Image',
      section: 'settings',
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: 'string',
        tooltip: 'URL of the back side image',
      },
      propertyHelp: 'Image displayed on the back of the card (optional)',
      /* wwEditor:end */
    },

    backTitle: {
      label: { en: 'Back Title' },
      type: 'Text',
      section: 'settings',
      defaultValue: 'Back Side',
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: 'string',
        tooltip: 'Title text for the back side',
      },
      /* wwEditor:end */
    },

    backDescription: {
      label: { en: 'Back Description' },
      type: 'LongText',
      section: 'settings',
      defaultValue: 'This is the back of the card with more details.',
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: 'string',
        tooltip: 'Description text for the back side',
      },
      /* wwEditor:end */
    },

    // Styling - Front Side
    frontBackgroundColor: {
      label: { en: 'Front Background' },
      type: 'Color',
      section: 'style',
      defaultValue: '#2d2d2d',
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: 'string',
        tooltip: 'Background color for the front side',
      },
      /* wwEditor:end */
    },

    frontTextColor: {
      label: { en: 'Front Text Color' },
      type: 'Color',
      section: 'style',
      defaultValue: '#ffffff',
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: 'string',
        tooltip: 'Text color for the front side',
      },
      /* wwEditor:end */
    },

    // Styling - Back Side
    backBackgroundColor: {
      label: { en: 'Back Background' },
      type: 'Color',
      section: 'style',
      defaultValue: '#2d2d2d',
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: 'string',
        tooltip: 'Background color for the back side',
      },
      /* wwEditor:end */
    },

    backTextColor: {
      label: { en: 'Back Text Color' },
      type: 'Color',
      section: 'style',
      defaultValue: '#ffffff',
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: 'string',
        tooltip: 'Text color for the back side',
      },
      /* wwEditor:end */
    },

    // General Styling
    borderRadius: {
      label: { en: 'Border Radius' },
      type: 'Length',
      section: 'style',
      defaultValue: '12px',
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: 'string',
        tooltip: 'Border radius of the card (e.g., 12px, 0.5rem)',
      },
      /* wwEditor:end */
    },

    showShadow: {
      label: { en: 'Show Shadow' },
      type: 'OnOff',
      section: 'style',
      defaultValue: true,
      bindable: true,
      /* wwEditor:start */
      bindingValidation: {
        type: 'boolean',
        tooltip: 'Enable or disable card shadow',
      },
      /* wwEditor:end */
    },
  },
  triggerEvents: [
    {
      name: 'card-flip',
      label: { en: 'On flip' },
      event: {
        isFlipped: false,
      },
      default: true,
    },
  ],
};
