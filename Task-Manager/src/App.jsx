import { useState } from 'react'
// import './App.css'
import SmartTaskManager from './components/TaskManager'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <SmartTaskManager />
    </>
  )
}

export default App
