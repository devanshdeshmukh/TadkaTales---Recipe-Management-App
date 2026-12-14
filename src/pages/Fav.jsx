import React, { useContext } from 'react'
import { Link } from 'react-router-dom';
import { recipecontext } from '../Context/RecipeContext';
import RecipeCart from '../components/RecipeCart';

const Fav = () => {
  const { fav } = useContext(recipecontext);

  if (fav.length === 0) {
    return (
      <div className='min-h-[50vh] flex flex-col items-center justify-center text-center'>
        <p className='text-xl text-orange-800 mb-4'>Abhi koi favorite recipe nahi hai.</p>
        <Link to="/recipes" className='px-5 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition duration-300'>
          Browse Recipes
        </Link>
      </div>
    )
  }

  return (
    <div className='min-h-screen'>
      <div className='flex gap-10 flex-wrap'>
        {fav.map((recipe) => (
          <RecipeCart key={recipe.id} recipe={recipe}/>
        ))}
      </div>
    </div>
  )
}

export default Fav
