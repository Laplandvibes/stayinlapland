import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// Verkoston uusi ilme (hubin malli): fontti ja yhteiset osat, sivuston omat osat st.css:ssä.
import './shared/uusiIlme/fontti.css'
import './shared/uusiIlme/osat.css'
import './st.css'
import App from './App.tsx'
import { adoptPrerenderedHead } from './shared/seo/adoptPrerenderedHead'

// Esirenderöity head-tagi väistyy, kun sivu kirjoittaa saman tagin samalla arvolla (ks. tiedoston otsake).
adoptPrerenderedHead()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
