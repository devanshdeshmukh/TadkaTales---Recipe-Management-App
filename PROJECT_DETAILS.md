# 🍲 Tasty Recipes: Project Details

Is file mein project ki poori jaankari hai: ye kya hai, kyun banaya, kaise chalta hai, har file kya karti hai, UI kaisi dikhti hai, aur kya kaam kar raha hai aur kya nahi.

> Project ke teen naam alag-alag jagah likhe hain: **"Tasty Recipes"** (Nav aur Footer mein), **"Food Recipes"** (`package.json` aur copyright line mein) aur **"TadkaTales"** (README mein). Is file mein **Tasty Recipes** use kiya gaya hai, kyunki UI mein yahi dikhta hai.

---

## 1. Project kya hai?

Tasty Recipes ek **recipe website** hai. Isme ye sab kar sakte ho:

- Duniya bhar ki recipes dekh sakte ho. Ye [TheMealDB](https://www.themealdb.com) ki free API se aati hain.
- Recipe ka naam search karke nayi recipes la sakte ho.
- Apni khud ki recipe bana sakte ho.
- Kisi bhi recipe ko edit ya delete kar sakte ho.
- Pasand ki recipes ko ❤️ favourites mein save kar sakte ho.
- Recipe ka link share kar sakte ho.

Iska **koi backend ya login nahi hai.** Saara data browser ke `localStorage` mein save hota hai. Iska matlab:

- Data sirf usi browser mein rehta hai.
- Doosre device ya doosre browser pe data nahi dikhega.
- Browser ka data clear karoge to recipes aur favourites bhi mit jaayenge.

## 2. Ye project kyun hai?

Ye ek **React seekhne wala (learning / portfolio) project** hai. Isme React ke ye main concepts ek saath use hote hain:

| Concept | Project mein kahan |
|---|---|
| Components aur props | `Nav`, `Footer`, `RecipeCart` |
| Routing (multiple pages) | `react-router-dom`, dekho [Mainroutes.jsx](src/Routes/Mainroutes.jsx) |
| Global state (Context API) | [RecipeContext.jsx](src/Context/RecipeContext.jsx) |
| Forms aur validation | `react-hook-form`: Create page aur Edit form |
| API calling (async/await, fetch) | TheMealDB se recipes lana |
| Browser storage | `localStorage` mein recipes aur favourites |
| Notifications | `react-toastify` ke toast messages |
| Responsive styling | Tailwind CSS v4 |

---

## 3. Tech stack

| Cheez | Version | Kaam |
|---|---|---|
| React | 19.1 | UI library |
| Vite | 6.3 | Dev server aur build tool |
| Tailwind CSS | 4.1 | Styling (`@tailwindcss/vite` plugin se) |
| react-router-dom | 7.6 | Pages ke beech navigation |
| react-hook-form | 7.57 | Forms (Create aur Edit) |
| react-toastify | 11.0 | Success aur error toast messages |
| react-icons | 5.5 | Icons (Font Awesome set: `react-icons/fa`) |
| nanoid | 5.1 | Nayi recipe ke liye unique ID |
| ESLint | 9 | Code quality check |

**Unused packages:** `axios` aur `react-hot-toast` install hain, lekin code mein kahin use nahi hote. App `fetch` aur `react-toastify` use karta hai.

---

## 4. Project kaise chalayein

```bash
npm install        # pehli baar packages install karo
npm run dev        # dev server start: http://localhost:5173
npm run build      # production build, dist/ folder mein
npm run preview    # production build ko locally dekho
npm run lint       # ESLint se code check
```

Internet chahiye, kyunki recipes TheMealDB API se aati hain.

---

## 5. Folder structure

```
Food-Recipe-main/
├── index.html              ← HTML shell, isme <div id="root"> hai
├── package.json            ← packages aur scripts
├── vite.config.js          ← Vite + React + Tailwind plugin
├── eslint.config.js        ← lint rules
├── README.md               ← abhi Vite ka default template hai
├── PROJECT_DETAILS.md      ← ye file
├── public/
│   └── vite.svg            ← browser tab ka icon
└── src/
    ├── main.jsx            ← app ka entry point
    ├── App.jsx             ← layout: Nav + Pages + Footer
    ├── index.css           ← sirf Tailwind import
    ├── App.css             ← khaali
    ├── assets/react.svg    ← use nahi hota
    ├── Context/
    │   └── RecipeContext.jsx   ← saara data aur logic (global state)
    ├── Routes/
    │   └── Mainroutes.jsx      ← kaunsa URL, kaunsa page
    ├── components/
    │   ├── Nav.jsx             ← upar ka menu
    │   ├── Footer.jsx          ← neeche ka footer
    │   └── RecipeCart.jsx      ← ek recipe ka card
    └── pages/
        ├── Home.jsx            ← /
        ├── Recipes.jsx         ← /recipes
        ├── SingleRecipe.jsx    ← /recipes/details/:id
        ├── Create.jsx          ← /create
        ├── Fav.jsx             ← /fav
        ├── About.jsx           ← /about
        └── PageNotFound.jsx    ← galat URL (404)
```

---

## 6. Har file ki detail

### Root files

**[index.html](index.html)**: ek khaali HTML page hai jisme `<div id="root">` hai. React poori app isi div ke andar banata hai. Tab ka title abhi bhi `Vite + React` hai, ise badalna baaki hai.

**[vite.config.js](vite.config.js)**: Vite ko do plugins deta hai: `react()` (JSX aur hot reload ke liye) aur `tailwindcss()`.

**[eslint.config.js](eslint.config.js)**: code check karne ke rules. Unused variable pe error aata hai, lekin jo naam capital letter ya `_` se shuru hote hain unhe chhoot hai. React hooks ke rules bhi on hain.

**[package.json](package.json)**: project ka naam `food-recipes` hai. Isme scripts (`dev`, `build`, `lint`, `preview`) aur saare packages ki list hai.

### `src/` ki main files

**[main.jsx](src/main.jsx)**: app yahin se shuru hoti hai. Isme teen layers hain:
```
<RecipeContext>          ← saara data poori app ko milta hai
  <BrowserRouter>        ← URL ke hisaab se page badalta hai
    <App />
    <ToastContainer />   ← toast messages yahan dikhte hain
  </BrowserRouter>
</RecipeContext>
```

**[App.jsx](src/App.jsx)**: page ka layout banata hai:
- Upar ek sticky `Nav` hai.
- Beech mein `Mainroutes`, yaani jo page khula hai wo, `max-w-7xl` chaudai mein centre mein.
- Neeche `Footer` hai.
- Poori app ka background halka peela (`bg-amber-50`) hai.

**[index.css](src/index.css)**: isme sirf ek line hai, `@import "tailwindcss";`. **[App.css](src/App.css)** khaali hai.

### Context: [RecipeContext.jsx](src/Context/RecipeContext.jsx)

Ye app ka **dimaag** hai. Saara data aur uski logic yahin rehti hai, aur har page `useContext(recipecontext)` se isse data leta hai.

**State (data):**

| Naam | Kya hai |
|---|---|
| `data` | Saari recipes: API wali aur user ki banayi hui, dono. |
| `fav` | Favourite recipes ki list. |
| `searchQuery` | Search box mein jo likha hai. |
| `loading` | API call chal rahi hai ya nahi. |

**Functions:**

| Naam | Kaam |
|---|---|
| `fetchRecipes(query)` | TheMealDB se recipes laata hai, unhe app ke format mein badalta hai, aur **sirf nayi recipes** list mein jodta hai. Jo recipe pehle se hai (shayad user ne edit ki ho), use nahi chhedta. Return mein batata hai ki kitni recipes mili. Error aaye to toast dikhata hai. |
| `isFav(id)` | Batata hai ki recipe favourite hai ya nahi. |
| `toggleFav(recipe)` | Favourite mein daalta hai ya nikaalta hai, aur toast dikhata hai. |
| `removeFav(id)` | Favourite se hata deta hai. Recipe delete karte waqt use hota hai. |
| `readStorage(key)` | `localStorage` se safely padhta hai. Data kharab ho to crash hone ki jagah khaali list deta hai. |

**Ye kaise chalta hai:**
1. App khulte hi `data` aur `fav` seedhe `localStorage` se load ho jaate hain, pehle render mein hi.
2. Agar `data` khaali hai, to `fetchRecipes("chicken")` apne aap chalta hai.
3. Jab bhi `data` ya `fav` badalta hai, `useEffect` use apne aap `localStorage` mein save kar deta hai.

### Routes: [Mainroutes.jsx](src/Routes/Mainroutes.jsx)

| URL | Page |
|---|---|
| `/` | Home |
| `/recipes` | Recipes (list + search) |
| `/recipes/details/:id` | SingleRecipe (ek recipe ki detail) |
| `/create` | Create (nayi recipe) |
| `/fav` | Fav (favourites) |
| `/about` | About |
| `*` (koi bhi aur URL) | PageNotFound |

### Components

**[Nav.jsx](src/components/Nav.jsx)**: upar ka navigation menu.
- **Desktop:** ek safed, gol kinaron wali "pill" hai. Left mein orange rang mein "Tasty Recipes" likha hai, right mein 5 links hain: Home, Recipes, Create, Favorites, About. Har link ke saath ek icon hai.
- **Active link:** jo page khula hai uska link halke orange background mein dikhta hai.
- **Mobile:** ☰ hamburger button hai. Dabane pe right side se 64-unit chaudi safed drawer khulti hai. Link dabane pe ya bahar click karne pe band ho jaati hai.
- Har NavLink ka code copy-paste hai (5 desktop + 5 mobile). Ise ek array aur `.map` se chhota kar sakte hain.

**[Footer.jsx](src/components/Footer.jsx)**: gehre teal (`#0e3133`) rang ka footer hai. Isme "Tasty Recipes", ek tagline, aur current saal ke saath copyright line hai.

**[RecipeCart.jsx](src/components/RecipeCart.jsx)**: ek recipe ka card. Ye Recipes aur Fav pages pe use hota hai.
- Safed card hai, `w-80` (320px) chauda.
- Upar photo, neeche naam, aur ek orange "View Recipe" button.
- Card API ke kachche fields (`strMeal`, `strMealThumb`, `idMeal`) ko bhi fallback ki tarah padh leta hai.
- File ke upar ek purana design comment karke pada hai (category badge, chef, time waghera ke saath).

### Pages

**[Home.jsx](src/pages/Home.jsx)** (`/`)
- **Hero banner:** "Delicious Recipes For Every Taste" likha hai, peela se orange gradient hai, aur "Create Your Recipe" ka button hai.
- **Featured Recipes:** 3 random recipes, "Featured" badge ke saath. Ye `useMemo` mein hain, isliye sirf recipes ki ginti badalne pe shuffle hoti hain.
- **Browse By Category:** "All" ke saath har category ka button. Dabane pe neeche ka grid filter hota hai.
- **Recipe grid:** har card pe ❤️ button hai jo favourite on/off karta hai (bhara dil matlab saved).
- Neeche "Share Your Culinary Masterpiece" ka call-to-action aur 4 "Cooking Tips & Tricks" cards hain.
- Home page `RecipeCart` use nahi karta. Iske cards isi file mein alag se bane hain.

**[Recipes.jsx](src/pages/Recipes.jsx)** (`/recipes`)
- Upar ek **search bar** hai. Type karte hi list **turant filter** ho jaati hai (naam se).
- **Search** ya Enter dabane pe TheMealDB se nayi recipes aati hain aur list mein jud jaati hain. Kuch na mile to toast aata hai.
- Search chalte waqt button pe "Searching..." dikhta hai.
- Neeche saari recipes `RecipeCart` cards mein wrap hote hue dikhti hain.

**[SingleRecipe.jsx](src/pages/SingleRecipe.jsx)** (`/recipes/details/:id`)
- **Header:** 400px oonchi badi photo, neeche kaala gradient, aur uspe safed rang mein naam, chef, time aur category ka badge. Upar left mein ← back button hai.
- **Buttons:**
  - ❤️ Save Recipe / Saved
  - ✏️ Edit Recipe
  - 🔗 Share: mobile pe share menu khulta hai, laptop pe link copy hota hai.
- **Content:** do column hain.
  - Left mein Ingredients (orange bullet points) aur Instructions (numbered steps).
  - Right mein Description aur Cooking Tips.
- **Edit mode:** left column form ban jaata hai. Isme image, title, chef, category, description, ingredients aur instructions hote hain. "Save Changes" aur laal **"Delete Recipe"** button bhi yahin hain. Delete confirm maangta hai aur recipe ko favourites se bhi hata deta hai.
- Recipe na mile to "Recipe Not Found" aur "Return Home" link dikhta hai.
- File ke neeche ek purana version comment karke pada hai.

**[Create.jsx](src/pages/Create.jsx)** (`/create`)
- "Share Your Recipe" ka banner hai.
- Safed card mein form hai. Isme title, category (Breakfast, Lunch, Dinner, Dessert), chef ka naam, cooking time, description, ingredients (ek line mein ek), instructions aur image URL hote hain. **Saare fields zaroori hain.**
- Submit karne pe `nanoid()` se ID banti hai, recipe list mein judti hai, "new recipe added successfully" ka toast aata hai, aur app `/recipes` pe chala jaata hai.
- Neeche "Tips for a Great Recipe" ka box hai.

**[Fav.jsx](src/pages/Fav.jsx)** (`/fav`)
- Favourite recipes `RecipeCart` cards mein dikhti hain.
- List khaali ho to "Abhi koi favorite recipe nahi hai" aur ek "Browse Recipes" button dikhta hai.

**[About.jsx](src/pages/About.jsx)** (`/about`)
- Ye sirf dikhane wala page hai.
- Isme heading "Bringing People Together Through Food", 4 stats cards (1000+ Recipes, 50K+ Members waghera), aur Unsplash photos ke saath 3 feature cards hain.
- Uske baad "Our Mission" hai, jiska **"Join Our Community"** button Create page pe le jaata hai.
- "Meet Our Team" mein 4 chefs hain, jinki photos `pravatar.cc` se aati hain.
- Aakhir mein "Get in Touch" hai.
- Stats aur team ke naam nakli (demo) hain.

**[PageNotFound.jsx](src/pages/PageNotFound.jsx)** (`*`)
- Bada orange "404", "Page Not Found" likha hua, aur ek "Back to Home" button.

---

## 7. Data kaise flow hota hai

```
TheMealDB API ──fetchRecipes()──▶ format ──▶ data (Context) ◀── Create form
                                               │    ▲
                                     useEffect │    │ Edit / Delete (SingleRecipe)
                                               ▼    │
                                    localStorage["recipes"]

❤️ Home / SingleRecipe ──toggleFav()──▶ fav (Context) ──useEffect──▶ localStorage["fav"]
                                            │
                                            └──▶ Fav page
```

### Ek recipe ka shape

API wali aur user ki banayi, dono recipes isi format mein save hoti hain:

```js
{
  id: "52772",            // API recipe: number jaisi string; user recipe: nanoid
  title: "Teriyaki Chicken Casserole",
  image: "https://...jpg",
  Category: "Chicken",    // bada C, dhyan rakhna
  chef: "Japanese",       // API recipe mein ye desh (strArea) hota hai
  description: "Japanese Chicken dish",
  cookingTime: "30",      // API ye nahi deti, isliye "30" placeholder hai
  ingredients: "soy sauce\nwater\nbrown sugar",   // ek line mein ek
  instructions: "Step 1...\r\nStep 2..."
}
```

### `localStorage` keys

| Key | Kya save hota hai |
|---|---|
| `recipes` | Saari recipes (API + user) |
| `fav` | Favourite recipes ki **poori copy** |

Sab kuch reset karna ho to browser Console mein `localStorage.clear()` chalao aur page refresh karo. App phir se "chicken" recipes le aayega. ⚠️ Isse user ki banayi recipes bhi mit jaayengi.

### API endpoint

```
https://www.themealdb.com/api/json/v1/1/search.php?s=<naam>
```
Ye API sirf **recipe ke naam** mein dhoondhti hai, ingredients mein nahi.

---

## 8. UI aur design

| Cheez | Style |
|---|---|
| Background | Halka peela: `amber-50` |
| Main rang | Orange: buttons `orange-500`, hover pe `orange-600` |
| Headings | Gehra orange: `orange-800` |
| Normal text | `gray-600` se `gray-800` |
| Cards | Safed, `rounded-xl`, `shadow-md`, halka orange border (`orange-100`). Hover pe thoda upar uthte hain aur shadow badhti hai. |
| Banners | `amber-100` se `orange-100` ka gradient, right side mein halki (20%) khaane ki photo |
| Footer | Gehra teal: `#0e3133` |
| Nav | Safed gol pill, sticky, peeche blur effect |
| Icons | Font Awesome (`react-icons/fa`) |
| Font | Browser ka default sans-serif (koi custom font nahi) |

**Responsive:** mobile pe har jagah 1 column hai, tablet (`sm`/`md`) pe 2 aur desktop (`lg`) pe 3 columns. Nav mobile pe hamburger ban jaata hai. Recipes aur Fav pages pe cards fixed 320px chaude hain aur wrap hote hain.

---

## 9. Kya kaam kar raha hai ✅

- API se recipes aana, aur pehli baar mein apne aap "chicken" recipes load hona.
- Recipes page pe search (turant local filter + API se nayi recipes).
- Home pe category filter.
- Recipe ki detail: ingredients, steps aur description.
- Nayi recipe banana (form validation ke saath).
- Recipe edit karna aur delete karna (confirm ke saath).
- ❤️ Favourites: Home aur detail dono jagah se, aur Fav page pe dikhna.
- Share: mobile pe share menu, desktop pe link copy.
- Page refresh ke baad bhi data bana rehna (`localStorage`).
- Mobile responsive layout aur hamburger menu.
- 404 page.
- Toast notifications.

## 10. Abhi ki kamiyan ⚠️

| Kami | Kahan |
|---|---|
| "Contact Us" aur "Send Feedback" buttons kuch nahi karte (email address chahiye) | About |
| About ke stats aur team demo data hain | About |
| API recipes ka cooking time hamesha "30" hai, aur Home pe "30 min" hardcoded hai | Context, Home |
| Create mein "30 minutes" likhoge to detail pe "30 minutes mins" dikhega | Create / SingleRecipe |
| Favourites mein recipe ki copy save hoti hai. Recipe edit karne ke baad Fav page pe purana version dikhega | Context |
| Delete button sirf Edit mode ke andar hai | SingleRecipe |
| Mobile menu ka peeche wala overlay transparent hai (`bg-opacity-50` Tailwind v4 mein kaam nahi karta, `bg-black/50` chahiye) | Nav |
| Nav do baar sticky hai (App ka wrapper aur Nav khud), isliye padding double hai | App / Nav |
| Nav mein same code 10 baar copy-paste hai | Nav |
| Purana commented-out code pada hai | RecipeCart, SingleRecipe |
| `axios` aur `react-hot-toast` install hain par use nahi hote | package.json |
| Tab ka title "Vite + React" hai, README default template hai, aur project ke 3 alag naam hain | index.html, README |
| Koi tests nahi hain, aur TypeScript nahi hai | — |

## 11. Aage kya kar sakte hain 🚀

1. **Chhote fixes:** section 10 ki list.
2. **Browse ke naye tareeke:** category ya desh ke hisaab se browse (TheMealDB ke `filter.php?c=` aur `filter.php?a=` endpoints se), aur "Random Recipe" button (`random.php` se).
3. **Image upload:** URL ki jagah file se photo lagana.
4. **Backend:** Firebase ya Supabase se login aur cloud storage. Tab data har device pe dikhega.
5. **Extra features:** dark mode, servings ke hisaab se quantity badalna, aur print-friendly recipe page.
