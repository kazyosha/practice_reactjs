import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './props/App.jsx'
import AppConponent from './components/AppComponent.jsx'
import AppAddComponent from './functionComponent/AppAddComponent.jsx'
import AppButton from './stateAndEvent/AppButton.jsx'
import AppColor from './useEffect&useState/AppColor.jsx'
import AppHello from './componentWillUnmount/AppHello.jsx'
import AppLogout from './login/AppLogout.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <>
    <AppConponent />
    <App />
    <AppAddComponent/>
    <AppButton/>
    <AppColor/>
    <AppHello/>
    <AppLogout/>
    </>
  </StrictMode>,
)
