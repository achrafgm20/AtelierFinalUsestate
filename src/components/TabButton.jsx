import React, { useState } from 'react'

import '../index.css'
import { CORE_CONCEPTS } from '../data'



export default function TabButton() {

 const [info ,setInfo] = useState(5)
 function showing(){
        if(info === 0){
            return(
                <div>
                <p>{ CORE_CONCEPTS[0].title}</p> 
                <p>{ CORE_CONCEPTS[0].info}</p>
                <p>{ CORE_CONCEPTS[0].code}</p>
            
            </div>
            )  
        }else if(info === 1){
            return (
                <div>
                <p>{ CORE_CONCEPTS[1].title}</p> 
                <p>{ CORE_CONCEPTS[1].info}</p>
                <p>{ CORE_CONCEPTS[1].code}</p>
            
            </div>
            )  
        }else if(info === 2){
            return (
                <div>
                <p>{ CORE_CONCEPTS[2].title}</p> 
                <p>{ CORE_CONCEPTS[2].info}</p>
                <p>{ CORE_CONCEPTS[2].code}</p>
            
            </div>
            ) 
        }else if(info === 3){
            return (
                <div>
                <p>{ CORE_CONCEPTS[3].title}</p> 
                <p>{ CORE_CONCEPTS[3].info}</p>
                <p>{ CORE_CONCEPTS[3].code}</p>
            
            </div>
            )  
        }else if(info === 4){
            return <p>{ CORE_CONCEPTS[4].title}</p> 
        }else if(info === 5){
            return <p>Please select a topicc</p> 
        }
 }
  return (
    <div>
        <p className='title'>Exemples</p>
        <div className='btnlist'>
            {
            CORE_CONCEPTS.map((concept, index) => (
                
                    <button className='btn' value={concept.title} onClick={() =>setInfo(concept.id)} key={index}>{concept.title}</button>
                
            ) )
        }
        </div>
        
        <div className='info'>
            {showing()}
        </div>
        
        
    </div>
  )
}
