//import { nanoid } from 'nanoid';
import {  useContext } from "react";
import { toast } from "react-toastify";
import { todocontext } from "../Wrapper";

const Read = () => {
  
 const  [todos, settodos] = useContext(todocontext)

  const DeleteHandler = (id) => {
    const filtertodos = todos.filter((todo) => todo.id != id);
    settodos(filtertodos);

    toast.error("todo deleted succefully")
    

  };

  const rendertodos = todos.map((todo) => {
    return (
    <li className=" flex justify-between mb-3 mt-3 px-3 py-1 bg-gray-800" key={todo.id}>
        {todo.title} 
        <small className="font-bold text-red-700 rounded-3xl px-3 py-1  " onClick={() => DeleteHandler(todo.id)}>DELETE</small>
      </li>
    );
  });
  console.log(rendertodos);

  return (
    <div className="w-[40%] ml-3 overflow-auto px-4 py-5">
     
      <h1 className="font-thin text-5xl mb-6" ><span className="text-red-400">Pending</span> Todos ... </h1>
      <ol style={{ color: "pink" }}>{rendertodos} </ol>
    </div>
  );
};

export default Read;
