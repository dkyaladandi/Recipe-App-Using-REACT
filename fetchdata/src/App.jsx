
import {useEffect,useState} from 'react'
import './App.css'
import Cards from './components/cards'
const App=()=> {
  const[searchresults,setSearchResults]=useState('')
   const onChange=(event)=>{
    setSearchResults(event.target.value)
   }
   const[item,setItem]=useState([])
    useEffect(()=>{
        const fetchdata=async(event)=>{
       const res=await fetch("https://www.themealdb.com/api/json/v1/1/search.php?s")
       const data=await res.json()
       const details=data.meals.map((each)=>{
        return {
       Name:each.strMeal,
       ID:each.idMeal,
       Cuisine:each.strArea,
       image:each.strMealThumb,

       }
      })
        setItem(details)
      }
       
        fetchdata()
    }
    ,[])
    const Search=item.filter(each=>each.Name.toLowerCase().includes(searchresults.toLowerCase()))
  return(
    <div className='Container'>
      <h1>Explore Different kind of recipes as u want</h1>
      <input type='search' className='input' placeholder='Search for your favourite dish' onChange={onChange} value={searchresults}/>
    <div>
      <ul className='unordered-list'>
      {Search.map((eachUser)=>(
<li key={eachUser.ID}>
  <Cards userdetails={eachUser} />
  <button className='btn'>Purchase</button>
</li>
     ))}
    </ul>
    </div>
    </div>
  )
}

export default App
