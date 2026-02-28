import React from 'react'
import ReactDOM from 'react-dom/client'

import App from './App'
import './assets/styles/global.scss'

import * as _setup from './config/configs'
import axios from 'axios'
_setup.setupAxios(axios)

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <App basename={_setup.config.basename} />
  </React.StrictMode>
)
