
import axios from 'axios';
import React, { useEffect, useState } from 'react'
import Loader from '../loader/Loader';
import Recipe from '../recipe/Recipe';


function pasta() {
    const [pasta,setPasta]=useState([]);
    const [isLoader,setIsLoader]=useState(true)
    const [error,setError]=useState('');
    const getPizza=async()=>{

        try{
            const response=await axios.get(`https://forkify-api.jonas.io/api/v2/recipes?search=pasta`)
 setPasta(response.data.data.recipes)


        }
catch(err){
    setError('error to load data')
}finally{
    setIsLoader(false)
}
    }




    useEffect(()=>{
getPizza();
    },[])

    if(isLoader){
        return <Loader/>
    }
    if(error){
        return <div>{error}</div>

    }
  return (
      <section>

        <h1>recipes</h1>
        <div className='recipes'>
         {pasta.map((recipe)=>
         <div className='recipe'>
<h3>{recipe.publisher}</h3>
<img src={recipe.image_url}/>
</div>
       
        
         )}

        </div>
    

    </section>
  )
}

export default pasta