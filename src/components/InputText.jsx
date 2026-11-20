import { useState } from 'react';

export default function InputComponent() { 
  const [inputText, setInputText] = useState('hello'); 

  function handleChange(event) { 
    setInputText(event.target.value); 
  } 

  return ( 
    <> 
      <input value={inputText} onChange={handleChange} /> 
      <p>You typed: {inputText}</p> 
      <button onClick={() => setInputText('hello')}> 
        Reset 
      </button> 
    </> 
  ); 
} 