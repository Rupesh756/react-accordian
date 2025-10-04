import React, { useState } from 'react'

const FAQ = ({curData,isActive,onToggle}) => {
    const{id, question, answer} = curData;
    // const [isActive, setIsActive] = useState(false);

    // const handleButton= ()=>{
    //     setIsActive(!isActive);
    // }

    console.log(isActive);
    
    return (
        <div>
            <li key={id} question={question} answer={answer} className='my-5 border flex justify-between bg-gray-500 p-3 rounded-md'>
                <div className='flex flex-col justify-center items-start'><h2 className='font-bold text-xl'>{question}</h2>
                <p >{isActive&& answer}</p>
                </div>
                <button onClick={onToggle} className={` h-12 p-3 rounded-xs w-1/5 ${isActive?"bg-red-500":"bg-green-500"}`} >{isActive?"Close":"Show"}</button>
            </li>
        </div>
    )
}

export default FAQ
