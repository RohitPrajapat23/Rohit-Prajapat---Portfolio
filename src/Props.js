const name =["Aman","Ashwin","Kanhaiya"]
function props({name,age}){
    if (age => 18){
       return (<h1>Geetings to -{name}</h1>);
    }
    else{
        return(<h3>Minor</h3>);
    }
  
     
    
}
export default props;