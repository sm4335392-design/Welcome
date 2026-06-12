import Chilld from "./Chilld";
function Father(){
    return(
        <>
        <h1>Student data</h1>
        <Chilld name="salman" age={22}/>
        <Chilld name="hamza" age={22}/>
        <Chilld name="huzaim" age={22}/>
        </>
    )
}
export default Father;