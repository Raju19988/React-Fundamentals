import { useState } from "react";


function testUseState() {
    let [count, setCount] = useState(0);
    function increment() {
        
        
        console.log("count before", count);
        setCount(count + 1);
        console.log("count after", count);
    }
    function decrement() {
        console.log("count before", count);
        setCount(count -1);
        console.log("count after", count);
    }
    function reset() {
        console.log("count before", count);
        setCount(count =0);
        console.log("count after", count);
    }
    return (
        <div>
            <h1>
                count:{count}
            </h1>
            <button onClick={increment}>Increment</button>
            <button onClick={decrement}>Decrement</button>
            <button onClick={reset}>Reset</button>


        </div>
    )
}

export default testUseState;