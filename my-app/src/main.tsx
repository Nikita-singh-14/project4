import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {createGlobalStyle} from 'styled-components';
import './index.css'
import App from './App.tsx'

export const GlobalStyle = createGlobalStyle`
*{
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
body {
    font-family: Arial, sans-serif;
  }
`;



createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GlobalStyle/>
    <App />
  </StrictMode>,
)






