function Mobile(props){
return(

    <>
    <h1>Mobile Stock</h1>
    <p>name:{props.name}</p>
    <p>Brand:{props.brand}</p>
    <p>Price:{props.price}</p>
     <p>
        {props.inStock ? "Available" : "Out of Stock"}
      </p>
    
    </>




)
}
export default Mobile;