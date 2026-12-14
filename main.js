import React,{useState,useEffect,useCallback,useMemo} from "react";
import ReactDOM from "react-dom/client";
function App(){
    let [count,setcount]=useState(0);
    let [number,setnumber]=useState("");
    function Increment(){
        count++;
        setcount(count);
    }
    function Decrement(){
        count--;
        setcount(count);
    }
   const fibonacci= useCallback((num)=>{
        if(num<=1)return num;
      return fibonacci(num-1)+fibonacci(num-2);
    },[])
    const result=useMemo(()=>fibonacci(number),[number]);
    return (
        <>
        <h1>Counter is:{count}</h1>
        <button onClick={()=>Increment()}>Increment</button>
        <button onClick={()=>Decrement()}>Decrement</button>
        <div>
            <h1>Fibonacci Number is :{result}</h1>
            <input  type="number" placeholder="Enter Number" value={number} onChange={(e)=>setnumber(e.target.value)}></input>           
        </div>
         </>
    )
}
ReactDOM.createRoot(document.getElementById("root")).render(<App></App>)
