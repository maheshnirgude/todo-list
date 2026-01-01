import { nanoid } from 'nanoid'
import { useContext } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { todocontext } from '../Wrapper';

const Create = () => {


 const  [todos, settodos]=useContext(todocontext)
  

    const { register ,
            handleSubmit,
            reset,
            formState :{errors},
          }=useForm()

const submitHandler=(data) => {
     data.isCompleted=false;
     data.id=nanoid();
    console.log(data);
    
const copytodos=[...todos]
      copytodos.push(data)
      settodos(copytodos);

      toast.success("todo created")
      reset();

      }

  return (
    <div className='w-[60%] p-10  mx-auto '>
      <h1 className='text-5xl font-thin'>Set <span className='text-pink-600'>Reminder</span> For Tasks  </h1>
        <form  onSubmit={handleSubmit(submitHandler)}>

          <input className='p-2 border-b w-full text-xl font-thin outline-0  mt-5 mb-10'
         {...register("title" ,
          {required:"tittle can not be empty !",
          })}
          type="text" placeholder='Title'/>

          {errors && errors.title && errors.title.message &&
        <small className='text-red-500'>{errors.title.message}</small>}
          <button  className='bg-red-700 font-bold rounded-4xl px-3 py-1'>Create TODO</button>
        </form>
    </div>
  )
}

export default Create
