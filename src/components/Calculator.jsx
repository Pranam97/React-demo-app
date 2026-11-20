import { useState, useRef } from "react";
import "../App.css";

function Calculator() {
    const inputRef = useRef(null);
    const resultRef = useRef(null);
    const [result, setResult] = useState(0);

    function plus(e) {
        e.preventDefault();
        const inputVal = inputRef.current.value;
        const newResult = result + Number(inputVal);
        setResult(newResult);
    }
/*
NOTE:

1. Use the same approach as the plus() function to implement:
   - minus()
   - times()
   - divide()

2. The following functions work differently:
   - resetInput(): clear the input field using inputRef
   - resetResult(): reset the result state to 0
*/

  function minus(e) { 
    e.preventDefault();
    const inputVal= inputRef.current.value;
    const newResult= result - Number(inputVal);
    setResult(newResult);
  }
 
  function times(e) { 
    e.preventDefault();
    const inputVal=inputRef.current.value;
    const newResult=result*Number(inputVal);
    setResult(newResult);
  }
 
  function divide(e) { 
    e.preventDefault();
    const inputVal=inputRef.current.value;
    if(Number(inputVal)===0){
      alert("Cannot Divide by 0");
      return;
    }
    const newResult=result/Number(inputVal);
    setResult(newResult);
  }
 
  function resetInput(e) { 
    e.preventDefault();
    inputRef.current.value="";
  }
 
  function resetResult(e) { 
    e.preventDefault();
    setResult(0);
  }
 
  return ( 
    <div className="App"> 
      <div> 
        <h1>Simplest Working Calculator</h1> 
      </div> 

      <form> 
        
        <p ref={resultRef}>{result}</p>
        
        <input
          pattern="[0-9]*" 
          ref={inputRef} 
          type="number" 
          placeholder="Type a number" 
        /> 
        
        <button onClick={plus}>Add</button>
        <button onClick={minus}>Subtract</button>
        <button onClick={times}>Multiply</button>
        <button onClick={divide}>Divide</button>
        <button onClick={resetInput}>Reset Input</button>
        <button onClick={resetResult}>Reset Result</button>
      </form> 
    </div> 
  ); 
} 
 
export default Calculator;
