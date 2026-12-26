import React from 'react'
import Card from './component/card'

const App = () => {
  const user = 'om'
  return (
    <div>
      <h1>user name is {user}</h1>
      
      <Card />
    </div>
  )
}

export default App

