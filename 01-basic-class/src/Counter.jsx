import { useState } from "react";

export default function Counter(){
    let [count, setCount] = useState(0);


    return(
        <>
            <p>{count}</p>
            <button onClick={()=>setCount(count+1)}>add</button>
            <button onClick={()=>
                {
                    if(count>0) 
                        {
                            setCount(count-1)
                        }
                }
            }>remove</button>
        </>
    )
}