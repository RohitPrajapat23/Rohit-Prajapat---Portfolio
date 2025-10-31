import React,{useState} from "react";
function Counter() {
const [counter, setCounter] = useState(0); 
return (
<div>
    <h1>Counter PROJECT</h1>
<h5>Counter: {counter}</h5>
<button onClick= {() => setCounter(counter+1)}>Inscrease Counter</button>

</div>
);
}
export default Counter;