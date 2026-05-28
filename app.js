const express = require('express');
const app = express();
const port = 3000;

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

app.use('/images', express.static('images'));
app.use('/views', express.static('views'));

const recipes = [
    {
        id: 1,
        name: 'Egg Fried Rice',
        image: '/images/eggfriedrice.jpg',
        ingredients: ['Rice', 'Egg', 'Soy sauce', 'Garlic', 'Oil'],
        steps: ['Heat oil in a pan', 'Add garlic and egg', 'Add rice and soy sauce', 'Mix well and serve']
    },
    {
        id: 2,
        name: 'Garlic Butter Pasta',
        image: '/images/garlicbutterpasta.jpg',
        ingredients: ['Pasta', 'Butter', 'Garlic', 'Cheese'],
        steps: ['Boil pasta', 'Melt butter in a pan', 'Add garlic', 'Mix pasta with sauce']
    },
    {
        id: 3,
        name: 'Tuna Sandwich',
        image: '/images/tunasandwich.jpg',
        ingredients: ['Bread', 'Tuna', 'Mayonnaise', 'Lettuce'],
        steps: ['Mix tuna with mayonnaise', 'Place lettuce on bread', 'Add tuna filling', 'Close sandwich']
    },
    {
        id: 4,
        name: 'Chicken Stir Fry',
        image: '/images/chickenstirfry.jpg',
        ingredients: ['Chicken', 'Vegetables', 'Soy sauce', 'Garlic'],
        steps: ['Cook chicken', 'Add vegetables', 'Pour soy sauce', 'Stir fry everything']
    },
    {
        id: 5,
        name: 'Grilled Cheese Sandwich',
        image: '/images/grilledcheesesandwich.jpg',
        ingredients: ['Bread', 'Cheese', 'Butter'],
        steps: ['Butter the bread', 'Add cheese', 'Grill both sides', 'Serve hot']
    }
];

let favourites = [];

app.get('/', (req, res) => {
    res.render('index', { recipe: null, favourites });
});

app.get('/shuffle', (req, res) => {
    const randomRecipe = recipes[Math.floor(Math.random() * recipes.length)];
    res.render('index', { recipe: randomRecipe, favourites });
});

app.get('/recipes', (req, res) => {
    res.render('recipes', { recipes, favourites });
});

app.get('/details/:id', (req, res) => {
    const recipe = recipes.find(r => r.id === parseInt(req.params.id));
    res.render('details', { recipe, favourites });
});

app.post('/toggleFavourite/:id', (req, res) => {
    const recipeId = parseInt(req.params.id);
    const existingRecipe = favourites.find(fav => fav.id === recipeId);

    if (existingRecipe) {
        favourites = favourites.filter(fav => fav.id !== recipeId);
        res.redirect('/favourites');
    } else {
        const recipe = recipes.find(r => r.id === recipeId);
        favourites.push(recipe);
        res.redirect('/added');
    }
});

app.get('/added', (req, res) => {
    res.render('added');
});

app.get('/favourites', (req, res) => {
    res.render('favourites', { favourites });
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});