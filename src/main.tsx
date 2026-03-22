import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { FluentProvider, webLightTheme } from '@fluentui/react-components'
import './index.css'
import App from './App.tsx'

// We initialize the app by wrapping it in the FluentProvider.
// "Wrapping" just means placing the FluentProvider component at the top of your component tree
// so that all child components can access the Fluent UI theme and context.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <FluentProvider theme={webLightTheme}>
      <App />
    </FluentProvider>
  </StrictMode>,
)
