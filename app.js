/**
 * Recepto - App Logic
 */

const TRANSLATIONS = {
    en: {
        searchPlaceholder: "Search recipes or ingredients...",
        noRecipesTitle: "No Recipes Yet",
        noRecipesText: "Tap the + button to add your first delicious creation!",
        ingredients: "Ingredients",
        instructions: "Instructions",
        keepScreenOn: "Keep Screen On",
        watchVideo: "Watch Video",
        newRecipe: "New Recipe",
        editRecipe: "Edit Recipe",
        saveRecipe: "Save Recipe",
        cancel: "Cancel",
        deleteConfirm: "Delete this recipe?",
        lblTitle: "Title",
        lblImage: "Image URL",
        lblVideo: "Video URL (Optional)",
        lblPrep: "Prep Time",
        lblServings: "Servings",
        lblTags: "Tags (comma separated)",
        btnAddItem: "+ Add Item",
        btnAddStep: "+ Add Step",
        lblUnit: "Unit",
        lblItem: "Item",
        lblItem: "Item",
        lblAmount: "##",
        delete: "Delete",
        startCooking: "Start Cooking"
    },
    nl: {
        searchPlaceholder: "Zoek recepten of ingrediënten...",
        noRecipesTitle: "Nog geen recepten",
        noRecipesText: "Tik op de + knop om je eerste creatie toe te voegen!",
        ingredients: "Ingrediënten",
        instructions: "Bereidingswijze",
        keepScreenOn: "Scherm aanhouden",
        watchVideo: "Bekijk Video",
        startCooking: "Start Koken",
        newRecipe: "Nieuw Recept",
        editRecipe: "Recept Bewerken",
        saveRecipe: "Opslaan",
        cancel: "Annuleren",
        deleteConfirm: "Dit recept verwijderen?",
        lblTitle: "Titel",
        lblImage: "Afbeelding URL",
        lblVideo: "Video URL (Optioneel)",
        lblPrep: "Bereidingstijd",
        lblServings: "Porties",
        lblTags: "Tags (komma gescheiden)",
        btnAddItem: "+ Item Toevoegen",
        btnAddStep: "+ Stap Toevoegen",
        lblUnit: "Eenheid",
        lblItem: "Ingrediënt",
        lblAmount: "##",
        delete: "Verwijderen"
    }
};

const app = {
    state: {
        recipes: [],
        currentView: 'home',
        currentRecipeId: null,
        currentStepIndex: 0, // For Cook Mode
        language: 'en', // 'en' or 'nl'
        wakeLock: null,
        isWakeLockActive: false,
        shoppingList: [] // { item: string, checked: boolean }
    },

    // --- Initialization ---
    init() {
        // Load Language Preference
        const storedLang = localStorage.getItem('recepto_lang');
        if (storedLang && (storedLang === 'en' || storedLang === 'nl')) {
            this.state.language = storedLang;
        }

        this.loadData();
        this.navigate('home');

        // Handle visibility change for Wake Lock
        document.addEventListener('visibilitychange', async () => {
            if (this.state.wakeLock !== null && document.visibilityState === 'visible') {
                await this.toggleWakeLock(true); // Re-acquire if needed
            }
        });
    },

    // --- Data Management ---
    loadData() {
        // Load Shopping List
        const storedShop = localStorage.getItem('recepto_shop');
        if (storedShop) {
            this.state.shoppingList = JSON.parse(storedShop);
        }
        // Default Data with Dutch Translations
        const defaultRecipes = [
            {
                id: '1',
                title: 'Creamy Pesto Pasta',
                title_nl: 'Romige Pesto Pasta',
                image: '',
                prepTime: '20 min',
                servings: 2,
                tags: ['Vegetarian', 'Quick'],
                ingredients: [
                    { item: 'Pasta (Penne)', amount: 200, unit: 'g' },
                    { item: 'Basil Pesto', amount: 3, unit: 'tbsp' },
                    { item: 'Heavy Cream', amount: 50, unit: 'ml' },
                    { item: 'Cherry Tomatoes', amount: 10, unit: 'pcs' },
                    { item: 'Parmesan Cheese', amount: 30, unit: 'g' }
                ],
                ingredients_nl: [
                    { item: 'Pasta (Penne)', amount: 200, unit: 'g' },
                    { item: 'Basilicum Pesto', amount: 3, unit: 'el' },
                    { item: 'Slagroom', amount: 50, unit: 'ml' },
                    { item: 'Cherrytomaatjes', amount: 10, unit: 'stuks' },
                    { item: 'Parmezaanse Kaas', amount: 30, unit: 'g' }
                ],
                steps: [
                    'Boil salted water in a large pot.',
                    'Add pasta and cook until al dente.',
                    'While pasta cooks, halve the cherry tomatoes.',
                    'Drain pasta, reserving 1/4 cup of pasta water.',
                    'Mix pasta with pesto, cream, and a splash of pasta water over low heat.',
                    'Toss in tomatoes and serve with grated parmesan.'
                ],
                steps_nl: [
                    'Breng gezouten water aan de kook in een grote pan.',
                    'Voeg pasta toe en kook tot al dente.',
                    'Halveer ondertussen de cherrytomaatjes.',
                    'Giet de pasta af, bewaar een beetje kookvocht.',
                    'Meng de pasta met pesto, room en een scheutje kookvocht op laag vuur.',
                    'Voeg de tomaten toe en serveer met geraspte parmezaan.'
                ]
            },
            {
                id: '2',
                title: 'Chinese Scallion Oil (The Mother Sauce)',
                title_nl: 'Chinese Jar Hack (Scallion Oil)',
                image: 'images/Salt Scallion Sauce.png',
                videoUrl: 'https://www.youtube.com/watch?v=b5B1AKK4A3E',
                prepTime: '15 min',
                servings: 12,
                tags: ['Meal Prep', 'Asian', 'Sauce', 'Vegan'],
                ingredients: [
                    { item: 'Small Green Onions / Scallions', amount: 80, unit: 'g' },
                    { item: 'Cilantro', amount: 40, unit: 'g' },
                    { item: 'Onion', amount: 0.5, unit: 'pcs' },
                    { item: 'Ginger', amount: 20, unit: 'g' },
                    { item: 'Garlic', amount: 5, unit: 'cloves' },
                    { item: 'Cooking Oil', amount: 150, unit: 'ml' },
                    { item: 'Light Soy Sauce', amount: 1, unit: 'cup' },
                    { item: 'Dark Soy Sauce', amount: 0.25, unit: 'cup' },
                    { item: 'Sugar', amount: 3, unit: 'tbsp' }
                ],
                ingredients_nl: [
                    { item: 'Lente-ui / Bosui', amount: 80, unit: 'g' },
                    { item: 'Koriander', amount: 40, unit: 'g' },
                    { item: 'Ui', amount: 0.5, unit: 'stuks' },
                    { item: 'Gember', amount: 20, unit: 'g' },
                    { item: 'Knoflook', amount: 5, unit: 'teentjes' },
                    { item: 'Zonnebloemolie', amount: 150, unit: 'ml' },
                    { item: 'Lichte Sojasaus', amount: 1, unit: 'kopje' },
                    { item: 'Donkere Sojasaus', amount: 0.25, unit: 'kopje' },
                    { item: 'Suiker', amount: 3, unit: 'el' }
                ],
                steps: [
                    'TRADITIONAL METHOD: Chop all aromatics (onions, ginger, garlic, cilantro).',
                    'Add oil to a cold pan, then add aromatics. Turn heat to low-medium.',
                    'Fry slowly for 15-20 mins until herbs turn golden brown and crispy (like straw).',
                    'Strain out the crispy herbs (save them for topping!).',
                    'Return oil to pan, add soy sauces and sugar. Bubble for 1 min to caramelize.',
                    'Store in a jar for up to 1 month. Use on noodles, rice, or veggies!',
                    'MICROWAVE METHOD (Lazy): Put aromatics and oil in a microwave-safe bowl.',
                    'Microwave for 5 mins. Remove crispy herbs.',
                    'Add sauces and sugar to hot oil. Microwave 1 more minute.'
                ],
                steps_nl: [
                    'TRADITIONELE METHODE: Snijd alle smaakmakers fijn (uien, gember, knoflook, koriander).',
                    'Doe olie in een koude pan, voeg dan de smaakmakers toe. Zet vuur op laag-gemiddeld.',
                    'Bak langzaam 15-20 min tot de kruiden goudbruin en knapperig zijn (zoals stro).',
                    'Zeef de knapperige kruiden eruit (bewaar ze als topping!).',
                    'Doe olie terug in de pan, voeg sojasauzen en suiker toe. Laat 1 minuut bubbelen om te karamelliseren.',
                    'Bewaar in een pot tot 1 maand. Gebruik op noedels, rijst of groenten!',
                    'MAGNETRON METHODE (Lui): Doe smaakmakers en olie in een magnetronbestendige kom.',
                    'Magnetron gedurende 5 min. Verwijder knapperige kruiden.',
                    'Voeg sauzen en suiker toe aan hete olie. Magnetron nog 1 minuut.'
                ]
            },
            {
                id: '3',
                title: 'Chicken Wings in Soy Sauce',
                title_nl: 'Kippevleugels in ketjap',
                image: 'images/kip katjap.png',
                videoUrl: 'https://www.youtube.com/watch?v=HuH5GzJ_g8s',
                prepTime: '45 min',
                servings: 4,
                tags: ['Chicken', 'Asian', 'Dinner'],
                ingredients: [
                    { item: 'Chicken Wings', amount: 8, unit: 'pcs' },
                    { item: 'Sweet Soy Sauce (Ketjap Manis)', amount: 200, unit: 'ml' },
                    { item: 'Sambal Oelek', amount: 1, unit: 'tsp' },
                    { item: 'Garlic', amount: 1, unit: 'clove' },
                    { item: 'Ginger Powder', amount: 2, unit: 'tsp' },
                    { item: 'Oil', amount: 2, unit: 'tbsp' }
                ],
                ingredients_nl: [
                    { item: 'Kippevleugels', amount: 8, unit: 'stuks' },
                    { item: 'Ketjap Manis', amount: 200, unit: 'ml' },
                    { item: 'Sambal Oelek', amount: 1, unit: 'tl' },
                    { item: 'Knoflook', amount: 1, unit: 'teen' },
                    { item: 'Gemberpoeder', amount: 2, unit: 'tl' },
                    { item: 'Olie', amount: 2, unit: 'el' }
                ],
                steps: [
                    'Fry the chicken wings briefly in some oil.',
                    'Add ketjap, sambal, garlic, ginger powder, and a cup of hot water.',
                    'Simmer covered on low heat for 20 minutes.',
                    'Remove lid and reduce sauce for 15 minutes. Baste wings constantly.',
                    'Let cool and refrigerate for a few hours before serving.'
                ],
                steps_nl: [
                    'Bak de kippevleugels even aan in wat olie.',
                    'Doe er dan de ketjap, sambal, knoflook, gemberpoeder en een kopje heet water bij.',
                    'Laat alles 20 minuten met deksel op de pan sudderen.',
                    'Haal deksel eraf en laat saus 15 minuten inkoken. Bedruip de vleugels voortdurend.',
                    'Laat afkoelen en zet een paar uur in de koelkast alvorens te serveren.'
                ]
            },
            {
                id: '4',
                title: 'Ajam Opor (White Chicken Curry)',
                title_nl: 'Ajam Opor',
                image: 'images/Ajam Opor.png',
                videoUrl: 'https://www.youtube.com/watch?v=5kXW2xQjZ_g',
                prepTime: '60 min',
                servings: 4,
                tags: ['Chicken', 'Curry', 'Indonesian'],
                ingredients: [
                    { item: 'Chicken', amount: 1, unit: 'pc' },
                    { item: 'Onion', amount: 1, unit: 'pc' },
                    { item: 'Garlic', amount: 2, unit: 'cloves' },
                    { item: 'Candlenuts (Kemiri)', amount: 3, unit: 'pcs' },
                    { item: 'Coconut Cream (Santen)', amount: 0.25, unit: 'block' },
                    { item: 'Other Spices (Laos, Ketoembar, etc)', amount: 1, unit: 'mix' }
                ],
                ingredients_nl: [
                    { item: 'Braadkuiken', amount: 1, unit: 'stuk' },
                    { item: 'Ui', amount: 1, unit: 'stuk' },
                    { item: 'Knoflook', amount: 2, unit: 'tenen' },
                    { item: 'Kemirienoten (gepoft)', amount: 3, unit: 'stuks' },
                    { item: 'Santen', amount: 0.25, unit: 'blok' },
                    { item: 'Kruiden (Laos, Ketoembar, Tamarinde)', amount: 1, unit: 'mix' }
                ],
                steps: [
                    'Grind onion, garlic, nuts, sambal, and trassi into a paste.',
                    'Rub chicken with paste and marinate for 1 hour.',
                    'Boil chicken with water and bouillon. Add herbs.',
                    'Simmer on low heat for 30 minutes.',
                    'Add coconut cream (santen), melt, and simmer 10 more minutes.'
                ],
                steps_nl: [
                    'Wrijf ui, knoflook, kemirienoten, sambal en trassi tot een brij.',
                    'Verdeel kip in vier stukken en smeer in met de brij. Laat een uur intrekken.',
                    'Zet kip op met water en bouillonblokje. Breng aan de kook.',
                    'Voeg kruiden toe en laat 30 minuten sudderen.',
                    'Voeg santen toe, laat smelten en nog 10 minuten sudderen.'
                ]
            },
            {
                id: '5',
                title: 'Javanese Chicken',
                title_nl: 'Javaanse Kip',
                image: 'images/javaanse kip.png',
                videoUrl: 'https://www.youtube.com/watch?v=1xN5c3k2j_o',
                prepTime: '40 min',
                servings: 4,
                tags: ['Chicken', 'Spicy', 'Indonesian'],
                ingredients: [
                    { item: 'Chicken', amount: 1, unit: 'pc' },
                    { item: 'Chili Peppers', amount: 4, unit: 'pcs' },
                    { item: 'Coconut Cream (Santen)', amount: 3, unit: 'tbsp' },
                    { item: 'Lemongrass', amount: 1, unit: 'stalk' },
                    { item: 'Onion', amount: 1, unit: 'pc' },
                    { item: 'Spices (Laos, Trassi, Koenjit)', amount: 1, unit: 'mix' }
                ],
                ingredients_nl: [
                    { item: 'Boerenkip', amount: 1, unit: 'stuk' },
                    { item: 'Spaanse Pepers', amount: 4, unit: 'stuks' },
                    { item: 'Santen', amount: 3, unit: 'el' },
                    { item: 'Serehstengel', amount: 1, unit: 'stuk' },
                    { item: 'Ui', amount: 1, unit: 'stuk' },
                    { item: 'Kruiden (Laos, Trassi, Koenjit)', amount: 1, unit: 'mix' }
                ],
                steps: [
                    'Grind onion, garlic, and peppers in a food processor.',
                    'Fry the mixture in oil with spices and sugar.',
                    'Add chicken and fry until brown.',
                    'Add coconut cream and water. Add lemongrass.',
                    'Braise for 20 minutes until done.'
                ],
                steps_nl: [
                    'Hak ui, knoflook en pepers fijn in keukenmachine.',
                    'Bak mengsel in olie met laos, trassi, koenjit en suiker.',
                    'Doe stukken kip erbij en bak bruin.',
                    'Doe santen en water erbij. Voeg serehstengel toe.',
                    'Laat kip in 20 minuten gaar worden.'
                ]
            },
            {
                id: '6',
                title: 'Chicken Fillet Stew (Smoor)',
                title_nl: 'Smoor van Kipfilets',
                image: 'images/ajam smoor.png',
                videoUrl: 'https://www.youtube.com/watch?v=JtJa2ol5ism',
                prepTime: '50 min',
                servings: 4,
                tags: ['Chicken', 'Stew', 'Indonesian'],
                ingredients: [
                    { item: 'Chicken Fillet', amount: 600, unit: 'g' },
                    { item: 'Tomatoes', amount: 250, unit: 'g' },
                    { item: 'Sweet Soy Sauce (Ketjap)', amount: 100, unit: 'ml' },
                    { item: 'Garlic', amount: 2, unit: 'cloves' },
                    { item: 'Onion', amount: 1, unit: 'pc' }
                ],
                ingredients_nl: [
                    { item: 'Kipfilets', amount: 600, unit: 'g' },
                    { item: 'Tomaten', amount: 250, unit: 'g' },
                    { item: 'Ketjap Manis', amount: 1, unit: 'dl' },
                    { item: 'Knoflook', amount: 2, unit: 'tenen' },
                    { item: 'Ui', amount: 1, unit: 'stuk' }
                ],
                steps: [
                    'Prepare chicken broth.',
                    'Fry chopped onion and garlic. Add tomatoes and chili.',
                    'Add ginger and bay leaf to tomato mixture.',
                    'Cut chicken into cubes, mix into tomato mixture.',
                    'Add broth to cover chicken. Simmer gently until done.'
                ],
                steps_nl: [
                    'Maak kippenbouillon.',
                    'Fruit ui en knoflook. Voeg tomaten en gesneden peper toe.',
                    'Roer gemberpoeder en laurierblad erdoor.',
                    'Snijd kipfilet in blokjes. Schep door tomatenmengsel.',
                    'Voeg bouillon toe tot kip onder staat. Laat zachtjes gaar worden.'
                ]
            },
            {
                id: '7',
                title: 'Spinach Soup (Sajoer Bajem)',
                title_nl: 'Sajoer Bajem',
                image: 'images/sajour bajem.png',
                videoUrl: 'https://www.youtube.com/watch?v=ZdkJ6J0cqmD',
                prepTime: '15 min',
                servings: 4,
                tags: ['Vegetarian', 'Soup', 'Indonesian'],
                ingredients: [
                    { item: 'Spinach', amount: 500, unit: 'g' },
                    { item: 'Corn (canned)', amount: 1, unit: 'can' },
                    { item: 'Onion', amount: 1, unit: 'pc' },
                    { item: 'Sambal Trassi', amount: 1, unit: 'tsp' },
                    { item: 'Bouillon Cube', amount: 1, unit: 'pc' }
                ],
                ingredients_nl: [
                    { item: 'Spinazie', amount: 500, unit: 'g' },
                    { item: 'Maïskorrels', amount: 1, unit: 'blikje' },
                    { item: 'Ui', amount: 1, unit: 'stuk' },
                    { item: 'Sambal Trassi', amount: 1, unit: 'tl' },
                    { item: 'Bouillonblokje', amount: 1, unit: 'stuk' }
                ],
                steps: [
                    'Boil 0.5L water with bouillon cube.',
                    'Grind onion and sambal into a paste. Add to boiling water.',
                    'Clean spinach.',
                    'Add spinach and corn to soup. Boil for 5 minutes.',
                    'Spinach should remain slightly crunchy.'
                ],
                steps_nl: [
                    'Breng halve liter water aan de kook met bouillonblokje.',
                    'Wrijf ui en sambal tot een brij. Voeg toe aan water. Kook door.',
                    'Maak spinazie schoon.',
                    'Doe spinazie en maïs bij bouillon. Laat 5 minuten doorkoken.',
                    'De spinazie moet nog enigszins knapperig blijven.'
                ]
            },
            {
                id: '8',
                title: 'Vegetable Stew (Sajoer Lodeh)',
                title_nl: 'Sajoer Lodeh',
                image: 'images/Sajour Lodeh.png',
                videoUrl: 'https://www.youtube.com/watch?v=r7V2Dad5UGQ',
                prepTime: '40 min',
                servings: 4,
                tags: ['Vegetarian', 'Stew', 'Indonesian'],
                ingredients: [
                    { item: 'Cucumber', amount: 1, unit: 'pc' },
                    { item: 'Green Beans', amount: 100, unit: 'g' },
                    { item: 'Cauliflower', amount: 1, unit: 'small' },
                    { item: 'Zucchini', amount: 1, unit: 'pc' },
                    { item: 'Chicken Broth', amount: 0.5, unit: 'L' },
                    { item: 'Coconut Cream (Santen)', amount: 0.25, unit: 'block' },
                    { item: 'Spice Mix (Laos, Trassi)', amount: 1, unit: 'mix' }
                ],
                ingredients_nl: [
                    { item: 'Komkommer (klein)', amount: 1, unit: 'stuk' },
                    { item: 'Sperziebonen', amount: 100, unit: 'g' },
                    { item: 'Bloemkool (klein)', amount: 1, unit: 'stuk' },
                    { item: 'Courgette', amount: 1, unit: 'stuk' },
                    { item: 'Kippenbouillon', amount: 0.5, unit: 'L' },
                    { item: 'Santen', amount: 0.25, unit: 'blok' },
                    { item: 'Kruiden (Laos, Trassi)', amount: 1, unit: 'mix' }
                ],
                steps: [
                    'Clean and chop all vegetables. Grind onion, garlic, spices into a paste.',
                    'Sauté the paste in oil. Add vegetables and stir-fry briefly.',
                    'Add broth, coconut cream, tamarind, and bay leaf.',
                    'Bring to boil, then simmer. Add sugar.',
                    'Simmer for 5 more minutes until vegetables are cooked.'
                ],
                steps_nl: [
                    'Maak groenten schoon en snijd ze. Wrijf ui, knoflook, kruiden tot brij.',
                    'Fruit de brij in olie. Doe groenten erbij en bak even mee.',
                    'Giet bouillon erbij, voeg santen, tamarinde en salamblaadje toe.',
                    'Breng aan de kook, zet vuur laag. Voeg suiker toe.',
                    'Laat nog vijf minuten pruttelen.'
                ]
            },
            {
                id: '9',
                title: 'Pickled Vegetables (Atjar)',
                title_nl: 'Atjar',
                image: 'images/atjar.png',
                videoUrl: 'https://www.youtube.com/watch?v=GfxXhG5Sp_L',
                prepTime: '30 min',
                servings: 6,
                tags: ['Vegetarian', 'Side Dish', 'Indonesian'],
                ingredients: [
                    { item: 'Cauliflower', amount: 1, unit: 'pc' },
                    { item: 'Shallots', amount: 12, unit: 'pcs' },
                    { item: 'Bell Peppers (Red/Yellow/Green)', amount: 3, unit: 'pcs' },
                    { item: 'Chili Peppers', amount: 2, unit: 'pcs' },
                    { item: 'Ginger', amount: 2, unit: 'tbsp' },
                    { item: 'Vinegar', amount: 1, unit: 'bottle' },
                    { item: 'Sugar', amount: 4.5, unit: 'tbsp' }
                ],
                ingredients_nl: [
                    { item: 'Bloemkool', amount: 1, unit: 'stuk' },
                    { item: 'Sjalotten', amount: 12, unit: 'stuks' },
                    { item: 'Paprika (Rood/Geel/Groen)', amount: 3, unit: 'stuks' },
                    { item: 'Rode Pepers', amount: 2, unit: 'stuks' },
                    { item: 'Gember', amount: 2, unit: 'el' },
                    { item: 'Natuurazijn', amount: 1, unit: 'fles' },
                    { item: 'Suiker', amount: 4.5, unit: 'el' }
                ],
                steps: [
                    'Cut cauliflower into florets, slice peppers and shallots.',
                    'clean peppers and cut small.',
                    'Boil vinegar with ginger and sugar.',
                    'Add cauliflower, boil 1 minute. Add shallots, boil 1 minute.',
                    'Add peppers, boil 1 minute. Let cool and refrigerate.'
                ],
                steps_nl: [
                    'Snijd bloemkool in roosjes, halveer sjalotten.',
                    'Maak paprika\'s en pepers schoon en snijd klein.',
                    'Breng azijn aan de kook met gember en suiker.',
                    'Voeg bloemkool toe, kook 1 minuut. Voeg sjalotten toe, kook 1 minuut.',
                    'Voeg pepers/paprika toe, kook 1 minuut. Laat afkoelen en zet in koelkast.'
                ]
            },
            {
                id: '10',
                title: 'Potato Frikadellen (Frikadel Kentang)',
                title_nl: 'Frikadel Kentang',
                image: 'images/Frikadel kentang.png',
                videoUrl: 'https://www.youtube.com/watch?v=Z2JRbYfx--b',
                prepTime: '45 min',
                servings: 4,
                tags: ['Snack', 'Potato', 'Indonesian'],
                ingredients: [
                    { item: 'Potatoes', amount: 500, unit: 'g' },
                    { item: 'Minced Meat (Half/Half)', amount: 100, unit: 'g' },
                    { item: 'Leek', amount: 1, unit: 'pc' },
                    { item: 'Celery', amount: 3, unit: 'sprigs' },
                    { item: 'Sambal Manis', amount: 1, unit: 'tsp' },
                    { item: 'Egg Yolks', amount: 3, unit: 'pcs' },
                    { item: 'Breadcrumbs', amount: 1, unit: 'cup' }
                ],
                ingredients_nl: [
                    { item: 'Aardappelen', amount: 500, unit: 'g' },
                    { item: 'Gehakt Halfom', amount: 100, unit: 'g' },
                    { item: 'Prei', amount: 1, unit: 'stuk' },
                    { item: 'Selderij', amount: 3, unit: 'takjes' },
                    { item: 'Sambal Manis', amount: 1, unit: 'tl' },
                    { item: 'Eierdooiers', amount: 3, unit: 'stuks' },
                    { item: 'Paneermeel', amount: 1, unit: 'kopje' }
                ],
                steps: [
                    'Boil potatoes, peel and mash them.',
                    'Chop leek and celery finely.',
                    'Mix mashed potatoes with meat, leek, celery, sambal, nutmeg, and eggs.',
                    'Form into flat round patties.',
                    'Coat in beaten egg and breadcrumbs. Fry in hot oil until golden.'
                ],
                steps_nl: [
                    'Kook aardappelen gaar, pel en prak ze.',
                    'Snipper prei en selderij fijn.',
                    'Meng aardappelen met gehakt, prei, selderij, sambal, nootmuskaat en eieren.',
                    'Vorm ronde platte koekjes.',
                    'Wentel door ei en paneermeel. Bak goudbruin in hete olie.'
                ]
            },
            {
                id: '11',
                title: 'Layer Cake (Spekkoek)',
                title_nl: 'Spekkoek',
                image: 'images/spekkoek.png',
                videoUrl: 'https://www.youtube.com/watch?v=N7L-CBdVjHZ',
                prepTime: '120 min',
                servings: 12,
                tags: ['Dessert', 'Cake', 'Indonesian'],
                ingredients: [
                    { item: 'Butter', amount: 170, unit: 'g' },
                    { item: 'Sugar', amount: 170, unit: 'g' },
                    { item: 'Flour', amount: 90, unit: 'g' },
                    { item: 'Eggs', amount: 5, unit: 'pcs' },
                    { item: 'Spices (Cinnamon, Nutmeg, Clove)', amount: 6, unit: 'tsp' },
                    { item: 'Vanilla Sugar', amount: 2, unit: 'bags' }
                ],
                ingredients_nl: [
                    { item: 'Boter', amount: 170, unit: 'g' },
                    { item: 'Suiker', amount: 170, unit: 'g' },
                    { item: 'Bloem', amount: 90, unit: 'g' },
                    { item: 'Eieren', amount: 5, unit: 'stuks' },
                    { item: 'Koekkruiden/Specerijen', amount: 6, unit: 'tl' },
                    { item: 'Vanillesuiker', amount: 2, unit: 'zakjes' }
                ],
                steps: [
                    'Cream butter and sugar. Add yolks one by one.',
                    'Mix flour and spices. Beat egg whites until stiff and fold in.',
                    'Grease cake tin. Pour thin layer of batter.',
                    'Bake/Grill layer until brown. Butter it, add next layer.',
                    'Repeat until batter is finished. Cool before serving.'
                ],
                steps_nl: [
                    'Roer boter en suiker schuimig. Voeg dooiers één voor één toe.',
                    'Meng bloem en kruiden. Sla eiwitten stijf en spatel erdoor.',
                    'Vet vorm in. Giet dun laagje deeg.',
                    'Bak laagje bruin. Bestrijk met boter, doe volgende laag.',
                    'Herhaal tot deeg op is. Laat afkoelen voor serveren.'
                ]
            },
            {
                id: '12',
                title: 'Stuffed Pancake (Martabak)',
                title_nl: 'Martabak',
                image: 'images/Martabak Telor.png',
                videoUrl: 'https://www.youtube.com/watch?v=pLdT1Jue1-R',
                prepTime: '40 min',
                servings: 4,
                tags: ['Snack', 'Savory', 'Indonesian'],
                ingredients: [
                    { item: 'Lamb Mince', amount: 400, unit: 'g' },
                    { item: 'Onions', amount: 2, unit: 'pcs' },
                    { item: 'Eggs', amount: 3, unit: 'pcs' },
                    { item: 'Chives', amount: 3, unit: 'tbsp' },
                    { item: 'Celery', amount: 2, unit: 'tbsp' },
                    { item: 'Flour', amount: 150, unit: 'g' },
                    { item: 'Spices (Ketoembar, Djinten)', amount: 3, unit: 'tsp' }
                ],
                ingredients_nl: [
                    { item: 'Lamsgehakt', amount: 400, unit: 'g' },
                    { item: 'Uien', amount: 2, unit: 'stuks' },
                    { item: 'Eieren', amount: 3, unit: 'stuks' },
                    { item: 'Bieslook', amount: 3, unit: 'el' },
                    { item: 'Selderij', amount: 2, unit: 'el' },
                    { item: 'Bloem', amount: 150, unit: 'g' },
                    { item: 'Kruiden (Ketoembar, Djinten)', amount: 3, unit: 'tl' }
                ],
                steps: [
                    'Fry chopped onions, garlic, spices. Add mince and fry until cooked.',
                    'Mix eggs with herbs and add to meat mixture.',
                    'Make dough from flour and water. Roll out thinly.',
                    'Fill pieces of dough with mixture, fold and seal.',
                    'Fry in hot oil until brown and crispy.'
                ],
                steps_nl: [
                    'Fruit gesnipperde ui, knoflook, kruiden. Bak gehakt rul.',
                    'Meng eieren met kruiden en roer door vlees.',
                    'Maak beslag van bloem en water. Rol dun uit.',
                    'Verdeel vlees over deeg, vouw dicht.',
                    'Bak goudbruin en knapperig in hete olie.'
                ]
            },
            {
                id: '13',
                title: 'Nikujaga (Japanese Meat & Potato Stew)',
                title_nl: 'Nikujaga (Japanse Vlees & Aardappelstoof)',
                image: '',
                videoUrl: 'https://www.youtube.com/shorts/AntvsWJ1qAM',
                prepTime: '55 min',
                servings: 3,
                tags: ['Stew', 'Japanese', 'Dinner'],
                ingredients: [
                    { item: 'Potato', amount: 300, unit: 'g' },
                    { item: 'Carrot', amount: 120, unit: 'g' },
                    { item: 'Onion', amount: 100, unit: 'g' },
                    { item: 'Beef (thinly sliced)', amount: 200, unit: 'g' },
                    { item: 'Dashi Stock', amount: 400, unit: 'ml' },
                    { item: 'Soy Sauce', amount: 40, unit: 'ml' },
                    { item: 'Mirin', amount: 50, unit: 'ml' },
                    { item: 'Sake', amount: 50, unit: 'ml' },
                    { item: 'Sugar', amount: 1, unit: 'tbsp' },
                    { item: 'Snow Peas (garnish)', amount: 8, unit: 'pcs' }
                ],
                ingredients_nl: [
                    { item: 'Aardappel', amount: 300, unit: 'g' },
                    { item: 'Wortel', amount: 120, unit: 'g' },
                    { item: 'Ui', amount: 100, unit: 'g' },
                    { item: 'Rundvlees (dun gesneden)', amount: 200, unit: 'g' },
                    { item: 'Dashi Bouillon', amount: 400, unit: 'ml' },
                    { item: 'Sojasaus', amount: 40, unit: 'ml' },
                    { item: 'Mirin', amount: 50, unit: 'ml' },
                    { item: 'Sake', amount: 50, unit: 'ml' },
                    { item: 'Suiker', amount: 1, unit: 'el' },
                    { item: 'Peultjes (garnering)', amount: 8, unit: 'stuks' }
                ],
                steps: [
                    'Peel and cut potatoes and carrots into chunks.',
                    'Sauté meat in oil until browned. Add onions.',
                    'Add vegetables and dashi stock. Bring to boil.',
                    'Skim foam, reduce heat, cover and simmer for 10-15 mins.',
                    'Add seasonings (sugar, mirin, sake, soy sauce). Simmer until reduced.',
                    'Serve garnished with boiled snow peas.'
                ],
                steps_nl: [
                    'Schil en snijd aardappelen en wortelen in stukken.',
                    'Bak vlees in olie bruin. Voeg ui toe.',
                    'Voeg groenten en dashi bouillon toe. Breng aan de kook.',
                    'Afschuimen, vuur lager, deksel erop en 10-15 min sudderen.',
                    'Voeg smaakmakers toe (suiker, mirin, sake, sojasaus). Laat inkoken.',
                    'Serveer gegarneerd met gekookte peultjes.'
                ]
            },
            {
                id: '14',
                title: 'Crispy Pork Belly (Babi Pangang Spek)',
                title_nl: 'Babi Pangang Spek (Jop van Bijl)',
                image: 'images/porc belly.png',
                videoUrl: 'https://www.youtube.com/watch?v=LeM3ho6uGoU',
                prepTime: '90 min',
                servings: 4,
                tags: ['Pork', 'Asian', 'Crispy'],
                ingredients: [
                    { item: 'Pork Belly (with rind)', amount: 1, unit: 'kg' },
                    { item: 'Garlic Powder', amount: 1, unit: 'tsp' },
                    { item: 'Five Spice Powder', amount: 1, unit: 'tsp' },
                    { item: 'White Pepper', amount: 1, unit: 'tsp' },
                    { item: 'Salt', amount: 2, unit: 'tsp' },
                    { item: 'MSG (Ve-tsin)', amount: 1, unit: 'tsp' },
                    { item: 'Sugar', amount: 2, unit: 'tsp' },
                    { item: 'Vinegar', amount: 1, unit: 'splash' }
                ],
                ingredients_nl: [
                    { item: 'Buikspek (met zwoerd)', amount: 1, unit: 'kg' },
                    { item: 'Knoflookpoeder', amount: 1, unit: 'tl' },
                    { item: 'Vijfkruidenpoeder', amount: 1, unit: 'tl' },
                    { item: 'Witte Peper', amount: 1, unit: 'tl' },
                    { item: 'Zout', amount: 2, unit: 'tl' },
                    { item: 'Ve-tsin', amount: 1, unit: 'tl' },
                    { item: 'Suiker', amount: 2, unit: 'tl' },
                    { item: 'Azijn', amount: 1, unit: 'scheut' }
                ],
                steps: [
                    'Boil pork belly in water for 30 minutes. Drain and dry.',
                    'Prick the rind all over with a fork or needle.',
                    'Rub rind with vinegar and salt.',
                    'Mix spices (garlic, 5-spice, pepper, salt, msg, sugar) and rub on meat (not rind).',
                    'Roast in oven/grill until rind is crispy and meat is cooked. Watch carefully.'
                ],
                steps_nl: [
                    'Kook het buikspek 30 minuten in water. Giet af en dep droog.',
                    'Prik met een fork of naald gaatjes in het zwoerd.',
                    'Wrijf het zwoerd in met azijn en zout.',
                    'Meng kruiden en wrijf hiermee het vlees in (niet het zwoerd).',
                    'Bak in oven/grill tot zwoerd krokant is. Blijf goed opletten.'
                ]
            }
        ];

        // CRITICAL FIX: Force clear old data with broken URLs
        const DATA_VERSION = '6.0'; // FINAL FIX - All Unsplash URLs removed
        const savedVersion = localStorage.getItem('recepto_data_version');
        if (savedVersion !== DATA_VERSION) {
            console.log('🔄 FORCE RESET v6.0: Clearing localStorage - Final fix!');
            localStorage.removeItem('recepto_data');
            localStorage.setItem('recepto_data_version', DATA_VERSION);
        }

        const stored = localStorage.getItem('recepto_data');
        if (stored) {
            this.state.recipes = JSON.parse(stored);

            // Check for missing default recipes and add them, AND force update fields to fix corruption
            let hasUpdates = false;
            defaultRecipes.forEach(def => {
                const existingIndex = this.state.recipes.findIndex(r => r.id === def.id);
                if (existingIndex === -1) {
                    this.state.recipes.push(def);
                    hasUpdates = true;
                } else {
                    const existing = this.state.recipes[existingIndex];
                    let changed = false;

                    // 1. Localization Sync
                    if (!existing.title_nl || !existing.steps_nl) {
                        existing.title_nl = def.title_nl;
                        existing.ingredients_nl = def.ingredients_nl;
                        existing.steps_nl = def.steps_nl;
                        changed = true;
                    }

                    // 2. FORCE UPDATE Images & Videos - REMOVED
                    // We now allow user overrides (Base64), so valid local data should NOT be overwritten by defaults.
                    // Only update if local is missing but default has one (and we want to enforce default).
                    // For now, let's respect the user's data.

                    if (changed) {
                        this.state.recipes[existingIndex] = existing;
                        hasUpdates = true;
                    }
                }
            });

            if (hasUpdates) {
                this.saveData();
                console.log('Fixed broken images and merged data.');
            }
        } else {
            this.state.recipes = defaultRecipes;
            this.saveData();
        }
    },

    saveData() {
        try {
            localStorage.setItem('recepto_data', JSON.stringify(this.state.recipes));
            localStorage.setItem('recepto_shop', JSON.stringify(this.state.shoppingList));
        } catch (e) {
            console.error('Save failed:', e);
            if (e.name === 'QuotaExceededError') {
                alert('Opslaglimiet bereikt! De afbeelding is te groot. Probeer een kleinere afbeelding.');
            }
        }
    },

    getRecipe(id) {
        return this.state.recipes.find(r => r.id === id);
    },

    addRecipe(recipe) {
        recipe.id = Date.now().toString(); // Simple ID generation
        this.state.recipes.push(recipe);
        this.saveData();
    },

    updateRecipe(updatedRecipe) {
        const index = this.state.recipes.findIndex(r => r.id === updatedRecipe.id);
        if (index !== -1) {
            this.state.recipes[index] = updatedRecipe;
            this.saveData();
        }
    },

    deleteRecipe(id) {
        this.state.recipes = this.state.recipes.filter(r => r.id !== id);
        this.saveData();
    },

    // --- Navigation & Routing ---
    navigate(view, params = {}) {
        this.state.currentView = view;
        const main = document.getElementById('main-content');
        const fab = document.getElementById('fab-group');
        const header = document.getElementById('header-actions');

        // Clear Content
        main.innerHTML = '';
        header.innerHTML = '';

        // Reset scroll
        window.scrollTo(0, 0);

        // Helper for Translation
        const t = (key) => TRANSLATIONS[this.state.language][key] || key;
        const isNL = this.state.language === 'nl';

        // Add Language Toggle to Header (Only for Home View or everywhere? Home View is requested)
        // Let's add it everywhere for consistency, but right-aligned.
        const langBtn = document.createElement('button');
        langBtn.className = "text-sm font-bold text-emerald-600 border border-emerald-200 bg-emerald-50 px-3 py-1 rounded-full hover:bg-emerald-100 transition-colors mr-2";
        langBtn.textContent = isNL ? 'NL' : 'EN';
        langBtn.onclick = () => {
            this.state.language = isNL ? 'en' : 'nl';
            localStorage.setItem('recepto_lang', this.state.language);
            // Re-render
            this.navigate(view, params); // Refresh current view
        };
        header.appendChild(langBtn);


        if (view === 'home') {
            this.renderHome(main);
            fab.classList.remove('hidden');
        } else if (view === 'detail') {
            this.state.currentRecipeId = params.id;
            this.renderDetail(main, params.id);
            fab.classList.add('hidden');
        } else if (view === 'add' || view === 'edit') {
            this.renderForm(main, params.id); // params.id is undefined for 'add'
            fab.classList.add('hidden');

            // Add Delete Button in Header for Edit mode
            if (view === 'edit') {
                const btnBackup = document.createElement('button');
                btnBackup.innerHTML = '<i class="fa-solid fa-trash text-red-500"></i>';
                btnBackup.onclick = () => {
                    if (confirm(t('deleteConfirm'))) {
                        this.deleteRecipe(params.id);
                        this.navigate('home');
                    }
                };
                header.appendChild(btnBackup);
            }
        } else if (view === 'shop') {
            this.renderShop(main);
            fab.classList.add('hidden');
        }
    },

    // 3. Shopping List View
    renderShop(container) {
        const tpl = document.getElementById('tpl-shop');
        const view = tpl.content.cloneNode(true);
        container.appendChild(view);

        const listContainer = document.getElementById('shop-list');
        const emptyState = document.getElementById('shop-empty');

        if (this.state.shoppingList.length === 0) {
            emptyState.classList.remove('hidden');
        } else {
            emptyState.classList.add('hidden');
            this.state.shoppingList.forEach((item, index) => {
                const div = document.createElement('div');
                div.className = `flex items-center p-3 bg-white rounded-xl shadow-sm border border-gray-100 transition-all ${item.checked ? 'opacity-50' : ''}`;
                div.innerHTML = `
                    <div onclick="app.toggleShopItem(${index})" class="flex-shrink-0 w-6 h-6 rounded border ${item.checked ? 'bg-emerald-500 border-emerald-500' : 'border-gray-300'} flex items-center justify-center mr-3 cursor-pointer transition-colors">
                        <i class="fa-solid fa-check text-white text-xs ${item.checked ? '' : 'opacity-0'}"></i>
                    </div>
                    <span class="flex-1 text-gray-700 font-medium ${item.checked ? 'line-through text-gray-400' : ''}">${item.text}</span>
                    <button onclick="app.removeShopItem(${index})" class="text-gray-400 hover:text-red-500 p-2"><i class="fa-solid fa-times"></i></button>
                `;
                listContainer.appendChild(div);
            });
        }
    },

    // 4. Cook Mode View
    renderCookMode(container, recipeId) {
        // Use full screen overlay, don't clear main container to preserve state underneath
        // efficiently. But for simplicity, let's just render freshly.
        // Actually, let's append to body to ensure z-index top

        let cookView = document.getElementById('cook-mode-overlay');
        if (!cookView) {
            const tpl = document.getElementById('tpl-cook');
            cookView = tpl.content.cloneNode(true).firstElementChild;
            cookView.id = 'cook-mode-overlay';
            document.body.appendChild(cookView);
        }

        const recipe = this.getRecipe(recipeId);
        if (!recipe) return this.exitCookMode();

        const isNL = this.state.language === 'nl';
        const steps = isNL ? recipe.steps_nl : recipe.steps;
        const totalSteps = steps.length;

        // Ensure index is valid
        if (this.state.currentStepIndex < 0) this.state.currentStepIndex = 0;
        if (this.state.currentStepIndex >= totalSteps) this.state.currentStepIndex = totalSteps - 1;

        const currentStep = this.state.currentStepIndex + 1;

        // Populate Data
        document.getElementById('cook-title').textContent = isNL && recipe.title_nl ? recipe.title_nl : recipe.title;
        document.getElementById('cook-step-current').textContent = currentStep;
        document.getElementById('cook-step-total').textContent = totalSteps;
        document.getElementById('cook-step-content').textContent = steps[this.state.currentStepIndex];

        // Update Buttons
        const btnPrev = document.getElementById('btn-cook-prev');
        const btnNext = document.getElementById('btn-cook-next');

        btnPrev.disabled = this.state.currentStepIndex === 0;

        if (this.state.currentStepIndex === totalSteps - 1) {
            btnNext.innerHTML = isNL ? 'Klaar! <i class="fa-solid fa-check ml-2"></i>' : 'Finish! <i class="fa-solid fa-check ml-2"></i>';
            btnNext.onclick = () => this.exitCookMode();
            btnNext.classList.remove('bg-emerald-600', 'hover:bg-emerald-700');
            btnNext.classList.add('bg-emerald-800', 'hover:bg-emerald-900');
        } else {
            btnNext.innerHTML = isNL ? 'Volgende <i class="fa-solid fa-arrow-right ml-2"></i>' : 'Next <i class="fa-solid fa-arrow-right ml-2"></i>';
            btnNext.onclick = () => this.nextStep();
            btnNext.classList.add('bg-emerald-600', 'hover:bg-emerald-700');
            btnNext.classList.remove('bg-emerald-800', 'hover:bg-emerald-900');
        }

        // Engage Wake Lock
        if (!this.state.isWakeLockActive) {
            this.toggleWakeLock(true);
            this.state.isWakeLockActive = true;
        }
    },

    nextStep() {
        this.state.currentStepIndex++;
        this.renderCookMode(null, this.state.currentRecipeId);
    },

    prevStep() {
        this.state.currentStepIndex--;
        this.renderCookMode(null, this.state.currentRecipeId);
    },

    exitCookMode() {
        const overlay = document.getElementById('cook-mode-overlay');
        if (overlay) overlay.remove();

        // Release Wake Lock
        if (this.state.isWakeLockActive) {
            this.toggleWakeLock(false);
            this.state.isWakeLockActive = false;
        }
    },
    addToShoppingList(recipeId) {
        const recipe = this.getRecipe(recipeId);
        if (!recipe) return;

        const isNL = this.state.language === 'nl';
        const ingredients = isNL ? recipe.ingredients_nl : recipe.ingredients;

        let addedCount = 0;
        ingredients.forEach(ing => {
            const text = `${ing.amount} ${ing.unit} ${ing.item}`;
            // Avoid duplicates
            if (!this.state.shoppingList.some(i => i.text === text)) {
                this.state.shoppingList.push({ text: text, checked: false });
                addedCount++;
            }
        });

        this.saveData();
        alert(isNL ? `${addedCount} items toegevoegd aan je lijst!` : `${addedCount} items added to your list!`);
    },

    toggleShopItem(index) {
        this.state.shoppingList[index].checked = !this.state.shoppingList[index].checked;
        this.saveData();
        this.renderShop(document.getElementById('main-content')); // Re-render
    },

    removeShopItem(index) {
        this.state.shoppingList.splice(index, 1);
        this.saveData();
        this.renderShop(document.getElementById('main-content')); // Re-render
    },

    clearShoppingList() {
        if (confirm(this.state.language === 'nl' ? 'Lijst leegmaken?' : 'Clear list?')) {
            this.state.shoppingList = [];
            this.saveData();
            this.renderShop(document.getElementById('main-content'));
        }
    },

    shareList() {
        const text = this.state.shoppingList
            .filter(i => !i.checked)
            .map(i => `- ${i.text}`)
            .join('\n');

        if (navigator.share) {
            navigator.share({
                title: 'Recepto Shopping List',
                text: text
            }).catch(console.error);
        } else {
            navigator.clipboard.writeText(text).then(() => alert('List copied to clipboard!'));
        }
    },

    // 1. Home View
    renderHome(container) {
        const tpl = document.getElementById('tpl-home');
        const view = tpl.content.cloneNode(true);

        const t = (key) => TRANSLATIONS[this.state.language][key] || key;
        const lang = this.state.language;

        // Localize Static UI
        view.querySelector('#search-input').placeholder = t('searchPlaceholder');
        view.querySelector('#empty-state h3').textContent = t('noRecipesTitle');
        view.querySelector('#empty-state p').textContent = t('noRecipesText');

        container.appendChild(view);

        const searchInput = document.getElementById('search-input');

        // Categories (Quick Filter)
        const categories = ["All", "Dinner", "Vegetarian", "Asian", "Italian", "Soup", "Sweet", "Snack"];
        const catContainer = document.createElement('div');
        catContainer.className = "flex space-x-2 overflow-x-auto pb-4 mb-2 no-scrollbar px-1";

        let activeCategory = "All";

        const renderCategories = () => {
            catContainer.innerHTML = categories.map(cat => `
                <button class="px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${activeCategory === cat
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'bg-white text-gray-600 border border-gray-100 hover:bg-emerald-50'
                }" onclick="app.filterByCategory('${cat}')">${cat}</button>
            `).join('');
        };

        // Expose filter function
        this.filterByCategory = (cat) => {
            activeCategory = cat;
            renderCategories();
            renderGrid(searchInput.value, cat);
        };

        renderCategories();
        renderCategories();

        // Insert after search container (more robust selector)
        const searchInputEl = view.querySelector('#search-input');
        if (searchInputEl && searchInputEl.parentElement) {
            searchInputEl.parentElement.after(catContainer);
        } else {
            console.error('Search container not found for category injection');
            // Fallback: prepend to grid
            const grid = view.getElementById('recipe-grid');
            if (grid) grid.before(catContainer);
        }

        const grid = document.getElementById('recipe-grid');
        const emptyState = document.getElementById('empty-state');

        const renderGrid = (filterText = '', filterCat = activeCategory) => {
            const isNL = this.state.language === 'nl';
            grid.innerHTML = '';

            // Filter Logic
            const filtered = this.state.recipes.filter(r => {
                const title = (isNL && r.title_nl) ? r.title_nl : r.title;
                const ingredients = (isNL && r.ingredients_nl) ? r.ingredients_nl : r.ingredients;

                const matchesText = !filterText ||
                    title.toLowerCase().includes(filterText.toLowerCase()) ||
                    (ingredients && ingredients.some(i => i.item.toLowerCase().includes(filterText.toLowerCase()))) ||
                    (r.tags && r.tags.some(t => t.toLowerCase().includes(filterText.toLowerCase())));

                const matchesCat = filterCat === "All" || (r.tags && r.tags.some(t => t.includes(filterCat)));

                return matchesText && matchesCat;
            });

            if (filtered.length === 0) {
                emptyState.classList.remove('hidden');
                return;
            }
            emptyState.classList.add('hidden');

            filtered.forEach(recipe => {
                const title = (isNL && recipe.title_nl) ? recipe.title_nl : recipe.title;
                const card = document.createElement('div');
                card.className = "bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden cursor-pointer group";
                card.onclick = () => this.navigate('detail', { id: recipe.id });

                // Enhanced Card Design with Gradient
                card.innerHTML = `
                    <div class="relative h-48 overflow-hidden">
                        <img src="${recipe.image || 'assets/placeholder.jpg'}" alt="${title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                        <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-90"></div>
                        
                        <button class="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/40 transition">
                            <i class="fa-regular fa-heart"></i>
                        </button>

                        <div class="absolute bottom-3 left-3 right-3">
                            <h3 class="text-white font-bold text-lg leading-tight mb-1 drop-shadow-sm">${title}</h3>
                            <div class="flex items-center space-x-2">
                                <span class="px-2 py-0.5 bg-emerald-500/90 backdrop-blur-sm text-white text-xs font-bold rounded-md shadow-sm">
                                    <i class="fa-regular fa-clock mr-1"></i>${recipe.prepTime}
                                </span>
                            </div>
                        </div>
                    </div>
                    <div class="p-3">
                        <div class="flex flex-wrap gap-1">
                            ${(recipe.tags || []).slice(0, 3).map(tag =>
                    `<span class="px-2 py-1 bg-emerald-50 text-emerald-700 text-xs font-medium rounded-lg border border-emerald-100">${tag}</span>`
                ).join('')}
                        </div>
                    </div>
                `;
                grid.appendChild(card);
            });
        };

        // Initial Render
        renderGrid();

        // Search Listener
        searchInput.addEventListener('input', (e) => {
            renderGrid(e.target.value);
        });
    },

    // 2. Detail View
    renderDetail(container, id) {
        const recipe = this.getRecipe(id);
        if (!recipe) return this.navigate('home');

        const tpl = document.getElementById('tpl-detail');
        const view = tpl.content.cloneNode(true);

        const t = (key) => TRANSLATIONS[this.state.language][key] || key;
        const isNL = this.state.language === 'nl';

        // Localize Headers
        // Note: Template has hardcoded text inside <h3> etc.
        // We need to query them carefully or assume order.
        // Ingredients is the first h3, Instructions is the second h3.
        const h3s = view.querySelectorAll('h3');

        // Ingredients Header (Now has complex structure for button)
        if (h3s[0]) {
            const span = h3s[0].querySelector('span');
            if (span) span.textContent = t('ingredients');

            // Add to List Button Logic
            const btnAddShop = h3s[0].querySelector('#btn-add-shop');
            if (btnAddShop) {
                btnAddShop.innerHTML = `<i class="fa-solid fa-plus mr-1"></i> ${isNL ? 'In lijst' : 'Add to List'}`;
                btnAddShop.onclick = (e) => {
                    e.stopPropagation();
                    this.addToShoppingList(recipe.id);
                };
            }
        }

        // Instructions Header
        if (h3s[1]) h3s[1].innerHTML = `<i class="fa-solid fa-list-ol text-emerald-500 mr-2"></i> ${t('instructions')}`;

        // Edit Button
        const btnEdit = view.querySelector('#btn-edit');
        if (btnEdit) {
            btnEdit.onclick = () => this.navigate('edit', { id: recipe.id });
        }
        // Wake Lock
        const wakelockSpan = view.querySelector('#btn-wakelock').previousElementSibling.querySelector('span');
        if (wakelockSpan) wakelockSpan.textContent = t('keepScreenOn');

        // Start Cooking Button
        const btnStartCook = view.querySelector('#btn-start-cook');
        if (btnStartCook) {
            btnStartCook.onclick = () => this.renderCookMode(null, recipe.id);
            const lblStartCook = btnStartCook.querySelector('#lbl-start-cook');
            if (lblStartCook) lblStartCook.textContent = t('startCooking');
        }

        container.appendChild(view);

        // Language Helper
        const getTitle = () => (isNL && recipe.title_nl) ? recipe.title_nl : recipe.title;
        const getIngredients = () => (isNL && recipe.ingredients_nl) ? recipe.ingredients_nl : recipe.ingredients;
        const getSteps = () => (isNL && recipe.steps_nl) ? recipe.steps_nl : recipe.steps;

        // Populate Data
        document.getElementById('detail-image').src = recipe.image;
        document.getElementById('detail-title').textContent = getTitle();
        document.getElementById('detail-category').textContent = recipe.tags ? recipe.tags[0] : 'Recipe';
        document.getElementById('detail-time').textContent = recipe.prepTime;

        // Video Link Button (if exists)
        if (recipe.videoUrl) {
            const vidBtn = document.createElement('a');
            vidBtn.href = recipe.videoUrl;
            vidBtn.target = "_blank";
            vidBtn.className = "absolute bottom-4 right-4 bg-red-600 text-white px-3 py-1.5 rounded-lg text-sm font-bold shadow-lg flex items-center hover:bg-red-700 transition";
            vidBtn.innerHTML = `<i class="fa-brands fa-youtube mr-2"></i>${t('watchVideo')}`;
            // Insert into the image container (which is relative)
            document.getElementById('detail-image').parentElement.appendChild(vidBtn);
        }

        // Base Servings
        let currentServings = recipe.servings;
        const servingsEl = document.getElementById('detail-servings');
        servingsEl.textContent = `${currentServings} ppl`;

        const renderIngredients = () => {
            const list = document.getElementById('detail-ingredients');
            list.innerHTML = '';

            // Use Localized Ingredients
            const ingredients = getIngredients();

            ingredients.forEach((ing, index) => {
                // Calculate Scaled Amount
                const ratio = currentServings / recipe.servings;

                // Try to parse amount if it's a number, otherwise just show it
                let displayAmount = ing.amount;
                if (!isNaN(parseFloat(ing.amount))) {
                    displayAmount = Math.round((parseFloat(ing.amount) * ratio) * 100) / 100;
                }

                const li = document.createElement('li');
                li.className = 'flex items-start group select-none cursor-pointer';
                li.innerHTML = `
                    <div class="flex-shrink-0 mt-0.5 w-5 h-5 rounded border border-gray-300 mr-3 flex items-center justify-center transition-colors">
                        <i class="fa-solid fa-check text-white text-xs opacity-0 transition-opacity"></i>
                    </div>
                    <span class="text-gray-700 flex-1 leading-relaxed decoration-2 decoration-gray-400">
                        <span class="font-bold text-gray-900">${displayAmount} ${ing.unit}</span> ${ing.item}
                    </span>
                `;

                // Toggle Check Logic
                li.onclick = () => {
                    const checkbox = li.querySelector('div');
                    const text = li.querySelector('span');
                    const icon = li.querySelector('i');

                    if (checkbox.classList.contains('bg-emerald-500')) {
                        // Uncheck
                        checkbox.classList.remove('bg-emerald-500', 'border-emerald-500');
                        checkbox.classList.add('border-gray-300');
                        icon.classList.add('opacity-0');
                        text.classList.remove('line-through', 'text-gray-400');
                        text.classList.add('text-gray-700');
                    } else {
                        // Check
                        checkbox.classList.add('bg-emerald-500', 'border-emerald-500');
                        checkbox.classList.remove('border-gray-300');
                        icon.classList.remove('opacity-0');
                        text.classList.add('line-through', 'text-gray-400');
                        text.classList.remove('text-gray-700');
                    }
                };

                list.appendChild(li);
            });
        };

        const renderSteps = () => {
            const list = document.getElementById('detail-steps');
            list.innerHTML = '';

            // Use Localized Steps
            const steps = getSteps();

            steps.forEach((step, index) => {
                const li = document.createElement('li');
                li.className = 'relative pl-0';
                li.innerHTML = `
                    <div class="absolute -left-9 top-0 w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 font-bold text-xs flex items-center justify-center border-2 border-white ring-1 ring-emerald-50">
                        ${index + 1}
                    </div>
                    <p class="text-gray-700 leading-relaxed">${step}</p>
                `;
                list.appendChild(li);
            });
        };

        renderIngredients();
        renderSteps();

        // Servings Control
        document.getElementById('btn-servings-dec').onclick = () => {
            if (currentServings > 1) {
                currentServings--;
                servingsEl.textContent = `${currentServings} ppl`;
                renderIngredients();
            }
        };
        document.getElementById('btn-servings-inc').onclick = () => {
            currentServings++;
            servingsEl.textContent = `${currentServings} ppl`;
            renderIngredients();
        };

        // Edit Button
        document.getElementById('btn-edit').onclick = () => {
            this.navigate('edit', { id: recipe.id });
        };

        // Wake Lock
        const wakeLockBtn = document.getElementById('btn-wakelock');
        const updateWakeLockUI = () => {
            const toggle = wakeLockBtn.querySelector('span');
            if (this.state.isWakeLockActive) {
                wakeLockBtn.classList.add('bg-emerald-500');
                wakeLockBtn.classList.remove('bg-gray-200');
                toggle.classList.add('translate-x-6');
            } else {
                wakeLockBtn.classList.remove('bg-emerald-500');
                wakeLockBtn.classList.add('bg-gray-200');
                toggle.classList.remove('translate-x-6');
            }
        };

        // Reset UI state initially
        // Use global state unless view re-rendered
        updateWakeLockUI();

        wakeLockBtn.onclick = async () => {
            this.state.isWakeLockActive = !this.state.isWakeLockActive;
            updateWakeLockUI();

            if (this.state.isWakeLockActive) {
                await this.toggleWakeLock(true);
            } else {
                await this.toggleWakeLock(false);
            }
        };
    },

    // 3. Form (Add/Edit)
    renderForm(container, id) {
        const isEdit = !!id;
        const recipe = isEdit ? this.getRecipe(id) : null;

        const tpl = document.getElementById('tpl-form');
        const view = tpl.content.cloneNode(true);
        const t = (key) => TRANSLATIONS[this.state.language][key] || key;

        // Localize Static Form UI
        view.querySelector('#form-title').textContent = isEdit ? t('editRecipe') : t('newRecipe');
        view.querySelector('button[type="submit"]').textContent = t('saveRecipe');
        view.querySelector('button[onclick*="home"]').textContent = t('cancel');

        // Add Delete Button if Edit Mode
        if (isEdit) {
            const actionContainer = view.querySelector('.fixed.bottom-0');
            const deleteBtn = document.createElement('button');
            deleteBtn.type = 'button';
            deleteBtn.className = 'px-4 py-3 text-red-500 font-bold hover:text-red-700 hover:bg-red-50 rounded-xl transition-colors';
            deleteBtn.innerHTML = `<i class="fa-solid fa-trash mr-2"></i> ${t('delete')}`;
            deleteBtn.onclick = () => {
                if (confirm(t('deleteConfirm'))) {
                    this.deleteRecipe(id);
                    this.navigate('home');
                }
            };
            // Insert before the Save button (last child)
            actionContainer.insertBefore(deleteBtn, actionContainer.lastElementChild);
        }

        // This relies on order/hierarchy unless we add IDs for each label in template
        const labels = view.querySelectorAll('label');
        if (labels[0]) labels[0].textContent = t('lblTitle');
        if (labels[1]) labels[1].textContent = t('lblImage');
        if (labels[2]) labels[2].textContent = t('lblPrep');
        if (labels[3]) labels[3].textContent = t('lblServings');
        if (labels[4]) labels[4].textContent = t('lblTags');
        if (labels[5]) labels[5].textContent = t('ingredients');
        if (labels[6]) labels[6].textContent = t('steps');

        // Buttons
        const addBtns = view.querySelectorAll('button[class*="text-emerald-600"]');
        if (addBtns[0]) addBtns[0].textContent = t('btnAddItem');
        if (addBtns[1]) addBtns[1].textContent = t('btnAddStep');

        // Add Video URL input (re-inject using localized label)
        const videoInputDiv = document.createElement('div');
        videoInputDiv.innerHTML = `
             <label class="block text-sm font-medium text-gray-700 mb-1">${t('lblVideo')}</label>
             <input type="url" name="videoUrl" class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 transition-all outline-none" placeholder="https://youtube.com/...">
        `;
        // Insert after Image URL (2nd child of first space-y-4)
        view.querySelector('.space-y-4 > div:nth-child(2)').after(videoInputDiv);

        // --- BASE64 IMAGE UPLOAD LOGIC ---
        const fileInput = view.querySelector('#image-upload');
        const hiddenInput = view.querySelector('#image-base64');
        const previewContainer = view.querySelector('#image-preview');
        const previewImg = view.querySelector('#image-preview img');
        const removeBtn = view.querySelector('#btn-remove-image');

        // Function to show preview
        const showPreview = (src) => {
            previewImg.src = src;
            previewContainer.classList.remove('hidden');
        };

        // Function to clear image
        const clearImage = () => {
            fileInput.value = '';
            hiddenInput.value = '';
            previewImg.src = '';
            previewContainer.classList.add('hidden');
        };

        if (fileInput) {
            fileInput.addEventListener('change', (e) => {
                const file = e.target.files[0];
                if (!file) return;

                const reader = new FileReader();
                reader.onload = (event) => {
                    const img = new Image();
                    img.onload = () => {
                        // Resize to max 800px width/height
                        const canvas = document.createElement('canvas');
                        const ctx = canvas.getContext('2d');
                        const maxWidth = 800;
                        const maxHeight = 800;
                        let width = img.width;
                        let height = img.height;

                        if (width > height) {
                            if (width > maxWidth) {
                                height = Math.round((height * maxWidth) / width);
                                width = maxWidth;
                            }
                        } else {
                            if (height > maxHeight) {
                                width = Math.round((width * maxHeight) / height);
                                height = maxHeight;
                            }
                        }

                        canvas.width = width;
                        canvas.height = height;
                        ctx.drawImage(img, 0, 0, width, height);

                        // Compress to JPEG 0.7
                        const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
                        hiddenInput.value = dataUrl;
                        showPreview(dataUrl);
                    };
                    img.src = event.target.result;
                };
                reader.readAsDataURL(file);
            });
        }

        if (removeBtn) {
            removeBtn.addEventListener('click', clearImage);
        }

        container.appendChild(view);

        const form = document.getElementById('recipe-form');

        // Helper to add ingredient inputs
        const addIngredientInput = (val = { item: '', amount: '', unit: '' }) => {
            const div = document.createElement('div');
            div.className = 'flex items-center space-x-2 animate-fade-in-up';
            div.innerHTML = `
                <input type="number" name="ing_amount" value="${val.amount}" placeholder="${t('lblAmount')}" class="w-16 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-1 focus:ring-emerald-500 outline-none">
                <input type="text" name="ing_unit" value="${val.unit}" placeholder="${t('lblUnit')}" class="w-16 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-1 focus:ring-emerald-500 outline-none">
                <input type="text" name="ing_item" value="${val.item}" placeholder="${t('lblItem')}" class="flex-1 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-1 focus:ring-emerald-500 outline-none">
                <button type="button" class="text-gray-400 hover:text-red-500" onclick="this.parentElement.remove()"><i class="fa-solid fa-trash"></i></button>
            `;
            document.getElementById('form-ingredients').appendChild(div);
        };

        // Helper to add step inputs
        const addStepInput = (val = '') => {
            const div = document.createElement('div');
            div.className = 'flex items-start space-x-2 animate-fade-in-up';
            div.innerHTML = `
                <textarea name="steps" rows="2" placeholder="Describe the step..." class="flex-1 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-1 focus:ring-emerald-500 outline-none resize-none">${val}</textarea>
                <button type="button" class="mt-2 text-gray-400 hover:text-red-500" onclick="this.parentElement.remove()"><i class="fa-solid fa-trash"></i></button>
            `;
            document.getElementById('form-steps').appendChild(div);
        };

        // Populate Form if Edit
        if (isEdit) {
            form.title.value = recipe.title;
            form.image.value = recipe.image;
            if (recipe.image) {
                showPreview(recipe.image);
            }
            form.videoUrl.value = recipe.videoUrl || '';
            form.prepTime.value = recipe.prepTime;
            form.servings.value = recipe.servings;
            form.tags.value = (recipe.tags || []).join(', ');

            recipe.ingredients.forEach(i => addIngredientInput(i));
            recipe.steps.forEach(s => addStepInput(s));
        } else {
            // Add one empty row by default
            addIngredientInput();
            addStepInput();
        }

        // Expose helpers
        this.addIngredientRow = () => addIngredientInput();
        this.addStepRow = () => addStepInput();

        // Handle Submit
        form.onsubmit = (e) => {
            e.preventDefault();

            // Gather Ingredients
            const amnts = [...form.querySelectorAll('[name="ing_amount"]')].map(i => i.value);
            const units = [...form.querySelectorAll('[name="ing_unit"]')].map(i => i.value);
            const items = [...form.querySelectorAll('[name="ing_item"]')].map(i => i.value);

            const ingredients = items.map((item, idx) => ({
                item,
                amount: amnts[idx],
                unit: units[idx]
            })).filter(i => i.item.trim() !== '');

            // Gather Steps
            const steps = [...form.querySelectorAll('[name="steps"]')].map(i => i.value).filter(s => s.trim() !== '');

            const formData = {
                title: form.title.value,
                image: form.image.value,
                videoUrl: form.videoUrl.value,
                prepTime: form.prepTime.value,
                servings: parseInt(form.servings.value),
                tags: form.tags.value.split(',').map(t => t.trim()).filter(t => t !== ''),
                ingredients,
                steps
            };

            if (isEdit) {
                formData.id = recipe.id;
                this.updateRecipe(formData);
                this.navigate('detail', { id: recipe.id });
            } else {
                this.addRecipe(formData);
                this.navigate('home');
            }
        };

        // Image Preview
        // Image Preview handler is now managed inside file upload logic
    },

    // --- Wake Lock API ---
    async toggleWakeLock(shouldEnable) {
        if ('wakeLock' in navigator) {
            try {
                if (shouldEnable) {
                    if (this.state.wakeLock === null) {
                        this.state.wakeLock = await navigator.wakeLock.request('screen');
                        this.state.wakeLock.addEventListener('release', () => {
                            console.log('Wake Lock released');
                            this.state.wakeLock = null;
                        });
                        console.log('Wake Lock active');
                    }
                } else {
                    if (this.state.wakeLock !== null) {
                        await this.state.wakeLock.release();
                        this.state.wakeLock = null;
                        console.log('Wake Lock released manually');
                    }
                }
            } catch (err) {
                console.error(`${err.name}, ${err.message}`);
            }
        }
    }
};

// Start the App
document.addEventListener('DOMContentLoaded', () => {
    app.init();
});
