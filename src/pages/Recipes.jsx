import React, { useContext } from 'react'
import { toast } from 'react-toastify';
import { FaSearch } from 'react-icons/fa';
import { recipecontext } from '../Context/RecipeContext';
import RecipeCart from '../components/RecipeCart';

const Recipes = () => {
  const { data, searchQuery, setSearchQuery, fetchRecipes, loading } = useContext(recipecontext);

  const query = searchQuery.trim().toLowerCase();
  // type karte hi local recipes filter hoti hain
  const filtered = query
    ? data.filter((recipe) => recipe.title?.toLowerCase().includes(query))
    : data;

  // Enter / Search dabane pe API se nayi recipes aati hain
  const SearchHandler = async (e) => {
    e.preventDefault();
    if (!query) return;
    const found = await fetchRecipes(query);
    if (found === 0) toast.info(`"${searchQuery.trim()}" ke liye koi nayi recipe nahi mili`);
  };

  const renderdata = filtered.map((recipe) => (
    <RecipeCart key={recipe.id} recipe={recipe}/>
  ))

  return (
    <div className='min-h-screen'>
      <form onSubmit={SearchHandler} className='flex max-w-xl mx-auto mb-8'>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search recipes (e.g. pasta, paneer, cake)"
          className='flex-1 px-4 py-2 border border-orange-300 bg-white rounded-l-lg focus:outline-none focus:ring-2 focus:ring-orange-500'
        />
        <button
          type="submit"
          disabled={loading}
          className='flex items-center px-4 py-2 bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white rounded-r-lg transition duration-300'
        >
          <FaSearch className='mr-2' /> {loading ? 'Searching...' : 'Search'}
        </button>
      </form>

      {loading && filtered.length === 0 ? (
        <p className='text-center text-gray-500'>Loading recipes...</p>
      ) : (
        <div className='flex gap-10 flex-wrap'>
          {filtered.length > 0 ? renderdata : "Recipe not found"}
        </div>
      )}
    </div>
  )
}

export default Recipes
