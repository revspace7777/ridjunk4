import { useState, useEffect } from 'react';
import { BuilderComponent, builder } from '@builder.io/react';
import { Button, Title1, Text, makeStyles, tokens } from '@fluentui/react-components';

// Import the components we registered
import './builder-registry';

// Import the Fluent Design System (registers design tokens with Builder.io)
import './fluent-design-system';

// TODO: Replace with your actual Builder.io Public API Key
const BUILDER_PUBLIC_API_KEY = 'YOUR_API_KEY_HERE';
builder.init(BUILDER_PUBLIC_API_KEY);

const useStyles = makeStyles({
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '40px',
    gap: '20px',
    backgroundColor: tokens.colorNeutralBackground1,
    minHeight: '100vh',
    fontFamily: tokens.fontFamilyBase,
  },
});

function App() {
  const styles = useStyles();
  const [builderContent, setBuilderContent] = useState<any>(null);

  useEffect(() => {
    // Fetch content from Builder.io
    // 'page' is the default model name, but you can change it if you created a different model
    builder
      .get('page', {
        userAttributes: {
          urlPath: window.location.pathname,
        },
      })
      .promise()
      .then((content) => {
        setBuilderContent(content);
      });
  }, []);

  return (
    <div className={styles.container}>
      <Title1>Fluent UI + Builder.io Template</Title1>
      <Text>
        This template wraps the application in Fluent UI's FluentProvider and integrates Builder.io.
      </Text>
      <Button appearance="primary" onClick={() => alert('Fluent UI Button Clicked!')}>
        Test Fluent Button
      </Button>

      {/* Render Builder Content */}
      <div style={{ width: '100%', marginTop: '40px', borderTop: '1px solid #ccc', paddingTop: '20px' }}>
        <Text weight="semibold" size={400}>Builder.io Content Below:</Text>
        <BuilderComponent model="page" content={builderContent} />
      </div>
    </div>
  );
}

export default App;
