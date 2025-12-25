import React from 'react'
import { CORE_CONCEPTS } from '../data.js'
import '../index.css'
export default function CoreConcept() {
  return (
    <section className='core-concepts'>
        <p className='title'>CoreConcept</p>
        <ul>
            {CORE_CONCEPTS.map((concept, index) => (
                <li key={index} className='concept-card'>
                    <img src={concept.image} alt={concept.title} />
                    <h2>{concept.title}</h2>
                    <p>{concept.info}</p>
                </li>
            ))}
            
        </ul>
    </section>
    
  )
}
