import { useState } from 'react'
import Login_page from './AUTHPAGE/Login_page'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Login_page/>
    </>
  )
}

export default App
