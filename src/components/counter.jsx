 import { usestate } from "react";

 function counter () {
    const [count, setcount] = usestate(0);

    return(
        <div style={{marginTop: "20px"}}>
            <h2>Friend counter: {count} </h2>

            <button onClick={() =>  setcount(count +1)}> Add Friend </button>
             <button onClick={() =>  setcount(count -1)} style={{margin: "0 10px" }}>
                Remove Friend
             </button>
             <button onClick={() => setcount(0)}>Reset </button>
        </div>
    );
 }

 export default counter;