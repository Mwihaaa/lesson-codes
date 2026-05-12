const MySecondComponent=()=>{
    //javascript code
    let message='i love programming'
    let age=20
    // create two variables height and weight and bind them in jsx(ui)
    let height=59
    let weight=60
    return(
        <div>
            <h1>Welcome to the second component.</h1>
            {/* we bind the variables here to be visible in the ui */}
            <h3>{message} and i am {age} years</h3>
        <h2>wakibii is {height}cm tall and {weight}kgs.</h2>
        </div>
    )
}
export default MySecondComponent;