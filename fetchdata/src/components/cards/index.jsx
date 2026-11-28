import './index.css'
const Cards=(props)=>{
    const{userdetails}=props
    const{image,Name,ID,Cuisine}=userdetails
    return(
        <>
   <h1>Name:<span>{Name}</span></h1>
   <h1>ID:{ID}</h1>
   <img src={image} alt={Name} width="200"/>
   <h1>Cuisine:{Cuisine}</h1>
   </>
    )
    
}
export default Cards