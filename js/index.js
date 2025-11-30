// menu
var btn = document.getElementById("menu-btn");   
var menu = document.getElementById("mobile-menu");

btn.addEventListener("click",function() {
    menu.classList.toggle("open");   
});
//=======================================================================================
//array-image
var image = [
  {//pizza
   cardimg:"../images/photo-1574071318508-1cdbab80d002.jpg",
   rating:"4.9",
   reviews:"(512 reviews)",
   prepTime:"20 min",
   cookTime:"12 min",
   serving:"2 people",
   easy:"Intermediate",
    asian:"Italian",
    title:"Margherita Pizza",
    pragraph:"Classic Italian pizza with fresh mozzarella and basil",
     n_o:"300g pizza dough",
    n_t:"200g crushed tomatoes",
    n_th:"250g fresh mozzarella",
    n_fo:"Fresh basil leaves",
    n_fi:"2 tablespoons olive oil",
    n_si:"2 cloves garlic, minced",
    n_se:"Salt and pepper to taste",
    n_ei:"Parmesan cheese for topping",
    n_ni:"",

    p_mix:"Let pizza dough come to room temperature and rest for 1 hour.",
    p_heat:"Preheat oven to maximum temperature (usually 250°C/480°F).",
    p_addoil:"Mix crushed tomatoes with olive oil, garlic, salt, and pepper for the sauce.",
    p_addve:"Roll out dough on a floured surface to desired thickness.",
    p_return:"Spread tomato sauce, add torn mozzarella pieces, and drizzle with olive oil.",
    p_serve:"",

    fir:"580 kcal",
    dum:"24g",
    whe:"68g",
    dro:"22g",
    fib:"4g",
    sodi:"920mg",

    p_cut:"Use a pizza stone for crispier crust",
    p_keep:"Don't overload with toppings - less is more",
    p_don:"Add basil after baking to keep it fresh",
    p_addcash:"Let dough rest properly for best texture",

    extended: true ,    
    

  },
  {//thai
   cardimg:"../images/photo-1455619452474-d2be8b1e70cd.jpg",
   rating:"4.7",
   reviews:"(312 reviews)",
   prepTime:"15 min",
   cookTime:"25 min",
   serving:"4 people",
   easy:"Intermediate",
    asian:"Asian",
    title:"Thai Green Curry",
    pragraph:"Vibrant and aromatic curry with vegetables and coconut milk",
     n_o:"2 tablespoons green curry paste",
    n_t:"400ml coconut milk",
    n_th:"300g chicken breast, sliced",
    n_fo:"1 red bell pepper, sliced",
    n_fi:"100g green beans",
    n_si:"1 eggplant, cubed",
    n_se:"2 tablespoons fish sauce",
    n_ei:"1 tablespoon palm sugar",
    n_ni:"Fresh Thai basil leaves",
    
    p_mix:"Heat a large pot or wok over medium heat. Add curry paste and cook for 1 minute until fragrant.",
    p_heat:"Add half the coconut milk and stir to combine with the curry paste.",
    p_addoil:"Add sliced chicken and cook until no longer pink, about 5 minutes.",
    p_addve:"Add remaining coconut milk, vegetables, fish sauce, and palm sugar.",
    p_return:"Simmer for 15-20 minutes until vegetables are tender and sauce has thickened.",
    p_serve:"Stir in fresh Thai basil leaves. Serve hot with jasmine rice.",

    fir:"420 kcal",
    dum:"26g",
    whe:"22g",
    dro:"26g",
    fib:"5g",
    sodi:"890mg",

    p_cut:"Adjust spice level by using more or less curry paste",
    p_keep:"Add vegetables in stages based on cooking time needed",
    p_don:"Fresh Thai basil is essential for authentic flavor",
    p_addcash:"Use full-fat coconut milk for richest, creamiest sauce",

    extended: false ,   
  },
  {//Honey
   cardimg:"../images/photo-1467003909585-2f8a72700288.jpg",
   rating:"4.9",
   reviews:"(187 reviews)",
   prepTime:"10 min",
   cookTime:"15 min",
   serving:"2 people",
   easy:"Easy",
    asian:"Seafood",
    title:"Honey Garlic Salmon",
    pragraph:"Pan-seared salmon with a sweet and savory glaze",
     n_o:"2 salmon fillets (6oz each)",
    n_t:"3 tablespoons honey",
    n_th:"2 tablespoons soy sauce",
    n_fo:"4 cloves garlic, minced",
    n_fi:"1 tablespoon olive oil",
    n_si:"1 teaspoon fresh ginger, grated",
    n_se:"Sesame seeds for garnish",
    n_ei:"Green onions, sliced",
    n_ni:"",
    
    p_mix:"Pat salmon fillets dry with paper towels. Season with salt and pepper.",
    p_heat:"In a small bowl, whisk together honey, soy sauce, minced garlic, and grated ginger.",
    p_addoil:"Heat olive oil in a large skillet over medium-high heat.",
    p_addve:"Place salmon fillets skin-side up in the pan. Cook for 4-5 minutes until golden.",
    p_return:"Flip salmon and pour honey garlic sauce over the top. Cook for another 4-5 minutes.",
    p_serve:"Garnish with sesame seeds and sliced green onions. Serve with steamed vegetables or rice.",

    fir:"380 kcal",
    dum:"35g",
    whe:"28g",
    dro:"14g",
    fib:"0g",
    sodi:"720mg",

    p_cut:"Don't overcook salmon - it should be slightly pink in the center",
    p_keep:"Use wild-caught salmon for best flavor and nutrition",
    p_don:"Let the sauce caramelize slightly for deeper flavor",
    p_addcash:"Pair with steamed broccoli or asparagus for a complete meal",

    extended: false ,   
  },
  {//Shrimp 
   cardimg:"../images/photo-1633504581786-316c8002b1b9.jpg",
   rating:"4.8",
   reviews:"(356 reviews)",
   prepTime:"10 min",
   cookTime:"15 min",
   serving:"2 people",
   easy:"Easy",
    asian:"Seafood",
    title:"Shrimp Scampi",
    pragraph:"Garlicky shrimp in white wine butter sauce",
     n_o:"400g large shrimp, peeled",
    n_t:"300g linguine pasta",
    n_th:"6 cloves garlic, minced",
    n_fo:"1/2 cup white wine",
    n_fi:"4 tablespoons butter",
    n_si:"2 tablespoons olive oil",
    n_se:"Fresh parsley, chopped",
    n_ei:"Lemon juice and zest",
    n_ni:"Red pepper flakes",

    p_mix:"Cook linguine according to package directions. Reserve 1 cup pasta water.",
    p_heat:"Heat olive oil and 2 tablespoons butter in a large pan. Add garlic and red pepper flakes, cook for 1 minute.",
    p_addoil:"Add shrimp, cook until pink on both sides, about 3-4 minutes. Remove and set aside.",
    p_addve:"Add white wine to pan, simmer for 2 minutes. Add remaining butter and lemon juice.",
    p_return:"Return shrimp to pan, add cooked pasta and toss. Add pasta water if needed.",
    p_serve:"Garnish with parsley, lemon zest, and serve immediately.",

    fir:"520 kcal",
    dum:"36g",
    whe:"54g",
    dro:"18g",
    fib:"3g",
    sodi:"620mg",

    p_cut:"Don't overcook shrimp - they cook very quickly",
    p_keep:"Use good quality white wine for best flavor",
    p_don:"Toss pasta in sauce for maximum flavor absorption",
    p_addcash:"Add extra lemon for bright, fresh taste",

    extended: false  ,  
  },
  {//Classic Beef
   cardimg:"../images/photo-1568901346375-23c9450c58cd.jpg",
   rating:"4.6",
   reviews:"(421 reviews)",
   prepTime:"15 min",
   cookTime:"20 min",
   serving:"4 people",
   easy:"Easy",
    asian:"American",
    title:"Classic Beef Burger",
    pragraph:"Juicy homemade burger with all the fixings",
     n_o:"500g ground beef (80/20)",
    n_t:"4 burger buns",
    n_th:"4 slices cheddar cheese",
    n_fo:"Lettuce leaves",
    n_fi:"Tomato slices",
    n_si:"Red onion, sliced",
    n_se:"Pickles",
    n_ei:"Burger sauce or condiments",
    n_ni:"",

    p_mix:"Divide ground beef into 4 equal portions. Form into patties, making a small indent in the center.",
    p_heat:"Season patties generously with salt and pepper on both sides.",
    p_addoil:"Heat a grill or skillet over high heat. Cook patties for 4-5 minutes per side for medium.",
    p_addve:"Add cheese slices in the last minute of cooking and cover to melt.",
    p_return:"Toast burger buns lightly on the grill or in a pan.",
    p_serve:"Assemble burgers with lettuce, tomato, onion, pickles, and your favorite sauce.",

    fir:"650 kcal",
    dum:"38g",
    whe:"42g",
    dro:"35g",
    fib:"2g",
    sodi:"920mg",

    p_cut:"Don't press down on burgers while cooking - keeps them juicy",
    p_keep:"Make indent in center to prevent burger from puffing up",
    p_don:"Let patties rest for 2-3 minutes before serving",
    p_addcash:"Toast buns for better texture and flavor",

    extended: false ,   
  },
  {//Sandwich
   cardimg:"../images/photo-1509722747041-616f39b57569.jpg",
   rating:"4.5",
   reviews:"(189 reviews)",
   prepTime:"10 min",
   cookTime:"5 min",
   serving:"2 people",
   easy:"Easy",
    asian:"Italian",
    title:"Caprese Sandwich",
    pragraph:"Fresh Italian sandwich with mozzarella, tomato, and basil",
     n_o:"1 ciabatta bread",
    n_t:"200g fresh mozzarella, sliced",
    n_th:"2 large tomatoes, sliced",
    n_fo:"Fresh basil leaves",
    n_fi:"3 tablespoons pesto",
    n_si:"2 tablespoons balsamic glaze",
    n_se:"Olive oil",
    n_ei:"Salt and pepper",
    n_ni:"",

    p_mix:"Divide ground beef into 4 equal portions. Form into patties, making a small indent in the center.",
    p_heat:"Season patties generously with salt and pepper on both sides.",
    p_addoil:"Heat a grill or skillet over high heat. Cook patties for 4-5 minutes per side for medium.",
    p_addve:"Add cheese slices in the last minute of cooking and cover to melt.",
    p_return:"Toast burger buns lightly on the grill or in a pan.",
    p_serve:"Assemble burgers with lettuce, tomato, onion, pickles, and your favorite sauce.",

    fir:"650 kcal",
    dum:"38g",
    whe:"42g",
    dro:"35g",
    fib:"2g",
    sodi:"920mg",

    p_cut:"Use ripe, in-season tomatoes for best flavor",
    p_keep:"Buffalo mozzarella is traditional but harder to slice",
    p_don:"Toast bread lightly - not too crispy",
    p_addcash:"Add prosciutto or salami for a heartier sandwich",

    extended: false ,   
  },
  {//Mediterranean Quinoa Bowl
   cardimg:"../images/photo-1546069901-ba9599a7e63c.jpg",
   rating:"4.5",
   reviews:"(156 reviews)",
   prepTime:"20 min",
   cookTime:"35 min",
   serving:"2 people",
   easy:"Easy",
    asian:"Mediterranean",
    title:"Mediterranean Quinoa Bowl",
    pragraph:"Healthy bowl with quinoa, vegetables, and tahini dressing",
     n_o:"1 cup quinoa",
    n_t:"Cherry tomatoes, halved",
    n_th:"Cucumber, diced",
    n_fo:"Red onion, sliced",
    n_fi:"Kalamata olives",
    n_si:"Feta cheese, crumbled",
    n_se:"Fresh parsley",
    n_ei:"Tahini dressing",
    n_ni:"",

    p_mix:"Rinse quinoa thoroughly. Cook according to package directions, usually 15 minutes.",
    p_heat:"While quinoa cooks, prepare all vegetables and set aside.",
    p_addoil:"For tahini dressing: mix tahini, lemon juice, garlic, and water until smooth.",
    p_addve:"Fluff cooked quinoa with a fork and let cool slightly.",
    p_return:"Arrange quinoa in bowls. Top with tomatoes, cucumber, onion, and olives.",
    p_serve:"Sprinkle with feta cheese and fresh parsley. Drizzle with tahini dressing.",

    fir:"480 kcal",
    dum:"18g",
    whe:"58g",
    dro:"20g",
    fib:"10g",
    sodi:"540mg",

    p_cut:"Rinse quinoa well to remove bitter coating",
    p_keep:"Let quinoa cool before adding fresh ingredients",
    p_don:"Make extra tahini dressing - it keeps well in the fridge",
    p_addcash:"Add grilled chicken or chickpeas for extra protein",

    extended: true ,  
  },
  {//Pad Thai
   cardimg:"../images/photo-1559314809-0d155014e29e.jpg",
   rating:"4.8",
   reviews:"(445 reviews)",
   prepTime:"20 min",
   cookTime:"15 min",
   serving:"2 people",
   easy:"Intermediate",
    asian:"Asian",
    title:"Pad Thai",
    pragraph:"Popular Thai stir-fried noodles with shrimp and peanuts",
     n_o:"200g rice noodles",
    n_t:"200g shrimp, peeled",
    n_th:"2 eggs",
    n_fo:"3 tablespoons tamarind paste",
    n_fi:"2 tablespoons fish sauce",
    n_si:"1 tablespoon palm sugar",
    n_se:"Bean sprouts",
    n_ei:"Crushed peanuts",
    n_ni:"Lime wedges and cilantro",

    p_mix:"Soak rice noodles in warm water for 30 minutes. Drain and set aside.",
    p_heat:"Mix tamarind paste, fish sauce, and palm sugar to make the sauce.",
    p_addoil:"Heat wok over high heat. Scramble eggs and set aside.",
    p_addve:"Cook shrimp until pink. Add noodles and sauce, toss for 2-3 minutes.",
    p_return:"Add scrambled eggs and bean sprouts. Toss everything together.",
    p_serve:"Serve topped with crushed peanuts, lime wedges, and cilantro.",

    fir:"540 kcal",
    dum:"32g",
    whe:"62g",
    dro:"16g",
    fib:"4g",
    sodi:"1120mg",

    p_cut:"Don't oversoak noodles or they'll be mushy",
    p_keep:"Cook on high heat for authentic wok flavor",
    p_don:"Balance sweet, sour, and salty flavors",
    p_addcash:"Prepare all ingredients before starting to cook",

    extended: false , 
  },
  {
   cardimg:"../images/photo-1574071318508-1cdbab80d002.jpg",
   rating:"4.9",
   reviews:"(512 reviews)",
   prepTime:"20 min",
   cookTime:"12 min",
   serving:"2 people",
   easy:"Intermediate",
    asian:"Italian",
    title:"Margherita Pizza",
    pragraph:"Classic Italian pizza with fresh mozzarella and basil",
    n_o:"300g pizza dough",
    n_t:"200g crushed tomatoes",
    n_th:"250g fresh mozzarella",
    n_fo:"Fresh basil leaves",
    n_fi:"2 tablespoons olive oil",
    n_si:"2 cloves garlic, minced",
    n_se:"Salt and pepper to taste",
    n_ei:"Parmesan cheese for topping",
    n_ni:"",

    p_mix:"Let pizza dough come to room temperature and rest for 1 hour.",
    p_heat:"Preheat oven to maximum temperature (usually 250°C/480°F).",
    p_addoil:"Mix crushed tomatoes with olive oil, garlic, salt, and pepper for the sauce.",
    p_addve:"Roll out dough on a floured surface to desired thickness.",
    p_return:"Spread tomato sauce, add torn mozzarella pieces, and drizzle with olive oil.",
    p_serve:"",

    fir:"580 kcal",
    dum:"24g",
    whe:"68g",
    dro:"22g",
    fib:"4g",
    sodi:"920mg",

    p_cut:"Use a pizza stone for crispier crust",
    p_keep:"Don't overload with toppings - less is more",
    p_don:"Add basil after baking to keep it fresh",
    p_addcash:"Let dough rest properly for best texture",

    extended: true , 
  },
  {//Creamy
   cardimg:"../images/photo-1585032226651-759b368d7246.jpg",
   rating:"4.6",
   reviews:"(289 reviews)",
   prepTime:"15 min",
   cookTime:"20 min",
   serving:"4 people",
   easy:"Easy",
    asian:"Italian",
    title:"Creamy Spaghetti Carbonara",
    pragraph:"A classic Italian pasta dish with eggs, cheese, and pancetta",
     n_o:"400g spaghetti pasta",
    n_t:"200g pancetta or guanciale, diced",
    n_th:"4 large eggs",
    n_fo:"100g Pecorino Romano cheese, grated",
    n_fi:"50g Parmesan cheese, grated",
    n_si:"Freshly ground black pepper",
    n_se:"Salt for pasta water",
    n_ei:"",
    n_ni:"",

    p_mix:"Bring a large pot of salted water to boil. Cook spaghetti according to package directions until al dente.",
    p_heat:"While pasta cooks, heat a large skillet over medium heat. Add diced pancetta and cook until crispy, about 5-7 minutes.",
    p_addoil:"In a bowl, whisk together eggs, grated Pecorino Romano, and Parmesan cheese. Add plenty of freshly ground black pepper.",
    p_addve:"Reserve 1 cup of pasta cooking water before draining. Drain pasta and immediately add to the skillet with pancetta.",
    p_return:"Remove skillet from heat. Quickly pour in egg mixture while tossing pasta vigorously. Add reserved pasta water as needed to create a creamy sauce.",
    p_serve:"Serve immediately with extra cheese and black pepper on top. Enjoy your authentic carbonara!",

    fir:"520 kcal",
    dum:"28g",
    whe:"62g",
    dro:"18g",
    fib:"3g",
    sodi:"680mg",

    p_cut:"Use room temperature eggs for a smoother sauce consistency",
    p_keep:"Work quickly when mixing eggs with hot pasta to avoid scrambling",
    p_don:"Reserve extra pasta water - it's the secret to perfect creaminess",
    p_addcash:"Freshly grated cheese makes all the difference in flavor",
    p_neveradd:"",

    extended: false , 
  },
  {//Vegetable
   cardimg:"../images/photo-1546793665-c74683f339c1.jpg",
   rating:"4.4",
   reviews:"(198 reviews)",
   prepTime:"20 min",
   cookTime:"30 min",
   serving:"4 people",
   easy:"Easy",
    asian:"Italian",
    title:"Vegetable Curry",
    pragraph:"Hearty vegetarian curry with coconut milk",
     n_o:"2 potatoes, cubed",
    n_t:"1 cauliflower, florets",
    n_th:"2 carrots, sliced",
    n_fo:"1 can chickpeas",
    n_fi:"400ml coconut milk",
    n_si:"3 tablespoons curry powder",
    n_se:"1 onion, diced",
    n_ei:"3 cloves garlic, minced",
    n_ni:"Fresh spinach",

    p_mix:"Heat oil in a large pot. Sauté onion until soft, add garlic and curry powder, cook for 1 minute.",
    p_heat:"Add potatoes and carrots, cook for 5 minutes.",
    p_addoil:"Pour in coconut milk and 1 cup water. Bring to simmer.",
    p_addve:"Add cauliflower and chickpeas. Cook for 20 minutes until vegetables are tender.",
    p_return:"Stir in fresh spinach and cook until wilted.",
    p_serve:"Serve hot over basmati rice or with naan bread.",

    fir:"380 kcal",
    dum:"14g",
    whe:"48g",
    dro:"16g",
    fib:"12g",
    sodi:"480mg",

    p_cut:"Add vegetables in order of cooking time needed",
    p_keep:"Adjust curry powder amount to taste",
    p_don:"Use full-fat coconut milk for creamier curry",
    p_addcash:"Add protein like tofu or paneer if desired",

    extended: true , 
  },
  {//Caesar 
   cardimg:"../images/photo-1547592166-23ac45744acd.jpg",
   rating:"4.7",
   reviews:"(267 reviews)",
   prepTime:"15 min",
   cookTime:"0 min",
   serving:"2 people",
   easy:"Easy",
    asian:"Mediterranean",
    title:"Caesar Salad",
    pragraph:"Classic salad with crispy romaine and creamy dressing",
    n_o:"1 large romaine lettuce",
    n_t:"1/2 cup Caesar dressing",
    n_th:"1/2 cup parmesan cheese, shaved",
    n_fo:"1 cup croutons",
    n_fi:"2 anchovy fillets (optional)",
    n_si:"Lemon wedges",
    n_se:"Black pepper",
    n_ei:"",
    n_ni:"",

    p_mix:"Wash and dry romaine lettuce thoroughly. Tear into bite-sized pieces.",
    p_heat:"Place lettuce in a large salad bowl.",
    p_addoil:"Add Caesar dressing and toss until evenly coated.",
    p_addve:"Add croutons and half the parmesan cheese. Toss gently.",
    p_return:"Top with remaining parmesan shavings and anchovies if using.",
    p_serve:"Serve immediately with lemon wedges and fresh black pepper.",

    fir:"680 kcal",
    dum:"42g",
    whe:"58g",
    dro:"28g",
    fib:"6g",
    sodi:"920mg",

    p_cut:"Use cold, crisp lettuce for best texture",
    p_keep:"Make homemade croutons for better flavor",
    p_don:"Add grilled chicken for a complete meal",
    p_addcash:"Don't dress salad until ready to serve",

    extended: false , 
    
  },
  
];

//variables
var cardImg = document.getElementById("card-img");
var rating = document.getElementById("num");
var reviews = document.getElementById("num-reviews");
var prep = document.getElementById("p-min");      
var cook = document.getElementById("pra-min");       
var serving = document.getElementById("prag-min"); 
var title = document.getElementById("title");     
var paragraph = document.getElementById("pragraph"); 
var n_o = document.getElementById("n_o");
var n_t = document.getElementById("n_t");
var n_th = document.getElementById("n_th");
var n_fo = document.getElementById("n_fo");
var n_fi = document.getElementById("n_fi");
var n_si = document.getElementById("n_si");
var n_se = document.getElementById("n_se");
var n_ei = document.getElementById("n_ei");
var n_ni = document.getElementById("n_ni");

var p_mix = document.getElementById("p_mix");
var p_heat = document.getElementById("p_heat");
var p_addoil = document.getElementById("p_addoil");
var p_addve = document.getElementById("p_addve");
var p_return = document.getElementById("p_return");
var p_serve = document.getElementById("p_serve");

var fir = document.getElementById("fir");
var dum = document.getElementById("dum");
var whe = document.getElementById("whe");
var dro = document.getElementById("dro");
var fib = document.getElementById("fib");
var sodi = document.getElementById("sodi");

var p_cut = document.getElementById("p_cut");
var p_keep = document.getElementById("p_keep");
var p_don = document.getElementById("p_don");
var p_addcash = document.getElementById("p_addcash");
var p_neveradd = document.getElementById("p_neveradd");
var extenBox = document.getElementById("exten");
//button
var nextBtn = document.getElementById("change-recipe");
//start from 0
var currentIndex = 0;


//button event function
nextBtn.addEventListener("click", function() {

    currentIndex++;
    if(currentIndex >= image.length) currentIndex = 0;

    showExtendedBox(extenBox, image[currentIndex].extended);
    
    cardImg.style.backgroundImage = `url(${image[currentIndex].cardimg})`;
    rating.textContent = image[currentIndex].rating;
    reviews.textContent = image[currentIndex].reviews;
    prep.textContent = image[currentIndex].prepTime;
    cook.textContent = image[currentIndex].cookTime;
    serving.textContent = image[currentIndex].serving;
    title.textContent = image[currentIndex].title;
    paragraph.textContent = image[currentIndex].pragraph;

   
    n_o.textContent = image[currentIndex].n_o;
    n_t.textContent = image[currentIndex].n_t;
    n_th.textContent = image[currentIndex].n_th;
    n_fo.textContent = image[currentIndex].n_fo;
    n_fi.textContent = image[currentIndex].n_fi;
    n_si.textContent = image[currentIndex].n_si;
    n_se.textContent = image[currentIndex].n_se;
    n_ei.textContent = image[currentIndex].n_ei;
    n_ni.textContent = image[currentIndex].n_ni;

    p_mix.textContent = image[currentIndex].p_mix;
    p_heat.textContent = image[currentIndex].p_heat;
    p_addoil.textContent = image[currentIndex].p_addoil;
    p_addve.textContent = image[currentIndex].p_addve;
    p_return.textContent = image[currentIndex].p_return;
    p_serve.textContent = image[currentIndex].p_serve;

    fir.textContent = image[currentIndex].fir;
    dum.textContent = image[currentIndex].dum;
    whe.textContent = image[currentIndex].whe;
    dro.textContent = image[currentIndex].dro;
    fib.textContent = image[currentIndex].fib;
    sodi.textContent = image[currentIndex].sodi;

    p_cut.textContent = image[currentIndex].p_cut;
    p_keep.textContent = image[currentIndex].p_keep;
    p_don.textContent = image[currentIndex].p_don;
    p_addcash.textContent = image[currentIndex].p_addcash;
   

//exten = true  visible
function showExtendedBox(box, Extended){
    if(Extended == true){
        box.style.display = "flex";
    } else {
        box.style.display = "none";
    }
}

  // number hidden if value empty
    function updateIngredient(spanElement, value){
    var container = spanElement.parentElement; // div (parent)

    if(!value) {
        container.style.display = "none"; // parent hidden
    } else {
        container.style.display = "flex"; // visible
    }
}


updateIngredient(document.getElementById("seven"), image[currentIndex].n_se);
updateIngredient(document.getElementById("eight"), image[currentIndex].n_ei);
updateIngredient(document.getElementById("nine"), image[currentIndex].n_ni);
});