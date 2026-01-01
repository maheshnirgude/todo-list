import  { createContext, useState } from 'react'

export const todocontext=createContext(null);

const Wrapper = (props) => {
   const [todos, settodos] = useState([{
    id:1,
    title:"kam katle bahi",
    isCompleted:false
 
  }])
        
  return(
    <todocontext.Provider value={ [todos, settodos]}>
      {props.children}
    </todocontext.Provider>
  );
};

export default Wrapper;

