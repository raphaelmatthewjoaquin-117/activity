import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/card'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <h1 className='title'>TIME TO PRACTICE</h1>
        <h3>ONE COURSE MANY GOALZ!!!!! 🎯</h3>
      </div>
      
      <Card title="LEARN REACT" description="IN-DEPTH" />
      <Card title="PRACTICE" description="PRACTICE WORKING WITH REACT COMPONENTS" />


   


    </>
  )
}

export default App
