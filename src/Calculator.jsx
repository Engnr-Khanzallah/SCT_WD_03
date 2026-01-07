import React, { useState } from 'react'

const Calculator = () => {
  const[data,setData]=useState("");

  const control=(event)=>{
setData(data.concat(event.target.value));
  }

  const calculate=()=>{
    setData(eval(data).toString())
   

  }
  const clear=()=>{
    setData("")
    

  }
  const back=()=>{
    setData(data.slice(0,-1))

  }
  
  return (
    <>
        <div className='mx-auto w-120 h-120   sm:mt-15  bg-gray-300 pt-2 ' >
             <div className='w-110 h-10   bg-white  mx-auto mt-3'>
            <input type='text' value={data} readOnly placeholder='0' 
            onClick={control} className='mt-1 ml-1 font-bold text-2xl pr-2 w-full text-right'/>
        </div>
          <div  className=' w-110 h-100  rounded-3xl grid grid-cols-4 gap-2 mt-2 bg-white 100 mx-auto pl-10 '>
            <button  onClick={control} className=' font-bold cursor-pointer  w-15 h-15 bg-blue-100  rounded-2xl  mt-2 text-center' value="(">  (      </button>
        <button onClick={control} className='  font-bold cursor-pointer  w-15 h-15 bg-blue-100  rounded-2xl  mt-2 text-center' value=")">)</button>
        <button onClick={control} className='  font-bold cursor-pointer  w-15 h-15 bg-blue-100  rounded-2xl  mt-2 text-center' value="%">%</button>
        <button type='button' onClick={clear} className='  font-bold cursor-pointer  w-15 h-15 bg-red-300  rounded-2xl  mt-2 text-center' >AC</button>

        <button onClick={control} className=' font-bold cursor-pointer  w-15 h-15 bg-gray-100  rounded-2xl  mt-2 text-center' value="7">7</button>
        <button onClick={control} className='font-bold cursor-pointer  w-15 h-15 bg-gray-100  rounded-2xl  mt-2 text-center' value="8">8</button>
        <button onClick={control} className='font-bold cursor-pointer  w-15 h-15 bg-gray-100  rounded-2xl  mt-2 text-center' value="9">9</button>
        <button onClick={control} className='font-bold cursor-pointer  w-15 h-15 bg-blue-100  rounded-2xl  mt-2 text-center' value="*">*</button>

        <button onClick={control} className='font-bold cursor-pointer  w-15 h-15 bg-gray-100  rounded-2xl  mt-2 text-center' value="4">4</button>
        <button  onClick={control} className='font-bold cursor-pointer  w-15 h-15 bg-gray-100  rounded-2xl  mt-2 text-center' value="5">5</button>
        <button onClick={control} className='font-bold cursor-pointer  w-15 h-15 bg-gray-100  rounded-2xl  mt-2 text-center' value="6">6</button>
        <button onClick={control} className='font-bold cursor-pointer  w-15 h-15  rounded-2xl bg-blue-100  mt-2 text-center' value="-">-</button>

        <button onClick={control} className='font-bold cursor-pointer  w-15 h-15 bg-gray-100  rounded-2xl  mt-2 text-center' value="1">1</button>
        <button onClick={control} className='font-bold cursor-pointer  w-15 h-15 bg-gray-100  rounded-2xl  mt-2 text-center' value="2">2</button>
        <button onClick={control} className='font-bold cursor-pointer  w-15 h-15 bg-gray-100  rounded-2xl  mt-2 text-center' value="3">3</button>
        <button onClick={control} className='font-bold cursor-pointer  w-15 h-15 bg-blue-100  rounded-2xl  mt-2 text-center' value="+">+</button>

        <button onClick={control} className='font-bold cursor-pointer  w-15 h-15 bg-gray-100  rounded-2xl  mt-2 text-center' value="0">0</button>
        <button onClick={back} className='font-bold cursor-pointer  w-15 h-15 bg-black text-white  rounded-2xl  mt-2 text-center' >Back</button>
        <button onClick={calculate} className='font-bold cursor-pointer  w-15 h-15 bg-blue-100  rounded-2xl  mt-2 text-center' >=</button>
        <button onClick={control} className='font-bold cursor-pointer  w-15 h-15 bg-blue-100  rounded-2xl  mt-2 text-center' value="/">/</button>
        </div>
    </div>
    </>
  )
}

export default Calculator
