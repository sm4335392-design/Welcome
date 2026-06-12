function Child(props){   
    return(
        <>
       <h1>student data</h1>
        <p>Name:{props.name}</p>
        <p>Age:{props.age}</p>
        <p>Class:{props.class}</p>
        
        </>
    )
}
export default Child;