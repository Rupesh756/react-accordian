import { useEffect, useState } from 'react';
import faq from '../api/faq.json';
import FAQ from './FAQ';

const Accordion = () => {
    const[data, setData] = useState([]);
    const [isActiveID, setIsActiveID] = useState(false);

    useEffect(()=>{
        setData(faq);
    })
    const handleBtn=(id)=>{
        setIsActiveID((prev)=>(prev===id?false :id));
    }
  return (
    <section className='w-1/2 mx-auto my-20 bg-slate-700 text-white p-10 rounded-md'>
        
    <ul>
        {
            data.map((curElem)=>{
                
                return(
                    <FAQ key={curElem.id} curData={curElem}  isActive={isActiveID===curElem.id} onToggle={()=>{handleBtn(curElem.id)}}/>
                )
            })
        }
    </ul>
    </section>
  )
}

export default Accordion
