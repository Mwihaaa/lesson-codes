import react, { useState } from 'react'
const MyThirdComponent =()=>{
    // hooks and eventy handling
    // hook is a special function that lets you use react features like states inside functional components(ui)
    //usestate=lets you declare a variable inside a functional component
    //syntax (  const [state,setstate]=usestate(0)  )
    const[number,setNumber]=useState(10)
    //create a hook listner named marks initilaized to 30marks
    //create a button update marks,call the marks updater function setmarks to 100
    const [marks,setMarks]=useState(30)
    
    
    return(
        <div>
            <h1>My third component</h1>
            <h2>current number is : {number}</h2>
            {/* use a button to update the number from 10 to 20 */}
            <button onClick={()=>setNumber(20)}>update number</button>
            <h1>update marks</h1>
            <h2>current marks is :{marks}</h2>
            <button onClick={()=>setMarks(100)}>update marks</button>
        </div>

    )
}
export default MyThirdComponent;