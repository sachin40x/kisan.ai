import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import './register-sw'
import { store } from './store/store'
import App from './pages/App'
import Dashboard from './pages/Dashboard'
import ARInventory from './pages/ARInventory'
import Login from './pages/Login'
import Protected from './pages/Protected'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Protected><Dashboard /></Protected> },
      { path: 'ar', element: <Protected><ARInventory /></Protected> },
      { path: 'login', element: <Login /> },
    ],
  },
])

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </React.StrictMode>
)
