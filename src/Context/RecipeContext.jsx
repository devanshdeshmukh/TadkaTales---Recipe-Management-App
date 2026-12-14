import React, { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";

export const recipecontext = createContext();

// localStorage se safely read karna (corrupt data pe crash na ho)
const readStorage = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
};

const RecipeContextProvider = ({ children }) => {
  // pehle render se hi data ready rahe, taaki detail page / edit form khaali na aaye
  const [data, setData] = useState(() => readStorage("recipes"));
  const [fav, setFav] = useState(() => readStorage("fav"));
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);

  // data / fav badalte hi localStorage me save
  useEffect(() => {
    localStorage.setItem("recipes", JSON.stringify(data));
  }, [data]);

  useEffect(() => {
    localStorage.setItem("fav", JSON.stringify(fav));
  }, [fav]);

  const isFav = (id) => fav.some((f) => f.id == id);

  const toggleFav = (recipe) => {
    if (isFav(recipe.id)) {
      setFav((prev) => prev.filter((f) => f.id != recipe.id));
      toast.success("Recipe removed from favorites");
    } else {
      setFav((prev) => [...prev, recipe]);
      toast.success("Recipe added to favorites");
    }
  };

  const removeFav = (id) => setFav((prev) => prev.filter((f) => f.id != id));

  // ✅ API se fetch karna (TheMealDB)
  // naye results purane data me jud jaate hain — user ki recipes overwrite nahi hoti
  // return: kitni recipes mili
  const fetchRecipes = async (query = "chicken") => {
    try {
      setLoading(true);
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(query)}`
      );
      const result = await res.json();

      if (result.meals) {
        // API data ko transform karke state me dalenge
               const formatted = result.meals.map((meal) => ({
          id: meal.idMeal,
          title: meal.strMeal,
          image: meal.strMealThumb,
          Category: meal.strCategory,
          chef: meal.strArea,
          description: `${meal.strArea} ${meal.strCategory} dish`,
          cookingTime: "30",
          instructions: meal.strInstructions,
          ingredients: Object.keys(meal)
            .filter((key) => key.startsWith("strIngredient") && meal[key]?.trim())
            .map((key) => meal[key])
            .join("\n"),
        }));


        // jo recipe pehle se hai (ho sakta hai user ne edit ki ho) use chhod do, sirf nayi jodo
        setData((prev) => {
          const existing = new Set(prev.map((r) => String(r.id)));
          return [...prev, ...formatted.filter((r) => !existing.has(String(r.id)))];
        });
        return formatted.length;
      }
      return 0;
    } catch (err) {
      console.error("Error fetching recipes:", err);
      toast.error("Recipes load nahi ho payi, internet check karo");
      return 0;
    } finally {
      setLoading(false);
    }
  };

  // ✅ first load me API call (agar local me kuch nahi h)
  useEffect(() => {
    if (data.length === 0) fetchRecipes();
  }, []);

  return (
    <recipecontext.Provider
      value={{
        data,
        setData,
        searchQuery,
        setSearchQuery,
        fetchRecipes,
        loading,
        fav,
        isFav,
        toggleFav,
        removeFav,
      }}
    >
      {children}
    </recipecontext.Provider>
  );
};

export default RecipeContextProvider;
