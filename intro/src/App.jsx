
import React from 'react'
import { useState } from 'react'
// import { nanoid } from "nanoid";
import Create from './Componants/Create';
import Read from './Componants/Read';


const App = () => {

  const [todos, settodos] = useState([{
    id:1,
    title:"kam karle bahi",
    isCompleted:false
 
  }])
  

  return (
    <div className=' flex h-screen w-screen bg-gray-700 p-10'>
      <Create todos={todos} settodos={settodos}/>  
      <Read todos={todos} settodos={settodos}/> 
        
    </div>
  )
}

export default App
