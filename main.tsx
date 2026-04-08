import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { StatusBar, Style } from '@capacitor/status-bar'
import { SplashScreen } from '@capacitor/splash-screen'
import './index.css'
import App from './App.tsx'

// Initialize Capacitor native features
const initializeNativeFeatures = async () => {
  try {
    // Set status bar style (dark green to match app theme)
    await StatusBar.setBackgroundColor({ color: '#1a2e1a' })
    await StatusBar.setStyle({ style: Style.Light })
    
    // Hide splash screen after app loads
    setTimeout(async () => {
      await SplashScreen.hide()
    }, 2000)
  } catch (error) {
    // Not running on native device (web browser)
    console.log('Native features not available (running in browser)')
  }
}

const Root = () => {
  useEffect(() => {
    initializeNativeFeatures()
  }, [])

  return (
    <StrictMode>
      <App />
    </StrictMode>
  )
}

createRoot(document.getElementById('root')!).render(<Root />)
