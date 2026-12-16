// PRODUCT ARRAY

const products = [
      {
        name: "Classic Kurta Set",
        category: "kurtis",
        price: 1499,
        description: "Elegant traditional kurta set.",
        image: "asserts/images/dark pink kurti set.webp"
    },

    {
        name: "Banarasi Silk Saree",
        category: "Sarees",
        price: 2499,
        description: "Elegant traditional silk saree.",
        image: "asserts/images/banaras saree.webp"
    },


    {
        name: "Cotton Kurti set",
        category: "Kurtis",
        price: 799,
        description: "Comfortable everyday ethnic wear.",
        image: "asserts/images/peach kurti set.webp"
    },
     {
        name: "pure Silk Saree",
        category: "Sarees",
        price: 2499,
        description: "Elegant traditional silk saree.",
        image: "asserts/images/gold saree.webp"
    },
    {
        name: "Kalamkari Dupatta",
        category: "Dupattas",
        price: 499,
        description: "Traditional art-inspired textile.",
        image: "asserts/images/pink gold dupatta.webp"
    },


    {
        name: "Anarkali Dress",
        category:"Anarkali",
        price: 1899,
        description: "Beautiful outfit for special occasions.",
        image: "asserts/images/pink anarkali.webp"
    },

    {
        name: "Kalamkari Dupatta",
        category: "Dupattas",
        price: 699,
        description: "Traditional art-inspired textile.",
        image: "asserts/images/pink dupatta.webp"
    },
     {
        name: "Anarkali Dress",
        category:"Anarkali",
        price: 899,
        description: "Beautiful outfit for special occasions.",
        image: "asserts/images/dark blue anarkli.webp"
    },

    {
        name: "Ikat Saree",
        category: "Sarees",
        price: 999,
        description: "Beautiful handloom-inspired saree.",
        image: "asserts/images/saree.webp"
    },

    {
        name: "Classic Kurta Set",
        category: "kurtis",
        price: 499,
        description: "Elegant traditional kurta set.",
        image: "asserts/images/kurti 1.webp"
    },
    {
        name: "Anarkali Dress",
        category:"Anarkali",
        price: 999,
        description: "Beautiful outfit for special occasions.",
        image: "asserts/images/maroon anarkali.webp"
    },

    {
        name: "pattu Dupatta",
        category: "Dupattas",
        price: 799,
        description: "Traditional art-inspired textile.",
        image: "asserts/images/orange dupatta.webp"
    },
    {
        name: "pure katan Saree",
        category: "Sarees",
        price: 1499,
        description: "Elegant traditional katan saree.",
        image: "asserts/images/pink katan saree.webp"
    },

];


// DISPLAY PRODUCTS

const productGrid = document.getElementById("productGrid");

function displayProducts(category = "All") {

    productGrid.innerHTML = "";

    const filteredProducts = category === "All"
        ? products
        : products.filter(product => product.category === category);

    filteredProducts.forEach((product, index) => {

        const card = document.createElement("article");

        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.image}"
                 alt="${product.name}"
                 loading="lazy">

            <div class="product-info">

                <h3>${product.name}</h3>

                <p>${product.description}</p>

                <p class="product-price">
                    ₹${product.price.toLocaleString("en-IN")}
                </p>

                <button class="add-btn"
                        type="button"
                        data-index="${products.indexOf(product)}">
                    Add to Cart
                </button>

            </div>
        `;

        productGrid.appendChild(card);

    });

}

displayProducts();


// CATEGORY FILTERS

document.getElementById("filterRow").addEventListener("click", event => {

    const button = event.target.closest(".filter-btn");

    if (!button) return;

    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    displayProducts(button.dataset.category);

});


// CART COUNTER

let cartCount = 0;

productGrid.addEventListener("click", event => {

    const button = event.target.closest(".add-btn");

    if (!button) return;

    const product = products[Number(button.dataset.index)];

    cartCount++;

    document.getElementById("cartCount").textContent = cartCount;

    document.getElementById("cartMessage").textContent =
        product.name + " added to your cart!";

});


// TIME-BASED GREETING

const hour = new Date().getHours();

let greeting;

if (hour < 12) {

    greeting = "Good Morning! Discover timeless Indian traditions.";

} else if (hour < 17) {

    greeting = "Good Afternoon! Explore our beautiful collections.";

} else {

    greeting = "Good Evening! Celebrate elegance with Vastrika.";

}

document.getElementById("greeting").textContent = greeting;


// AUTOMATIC FOOTER YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// DARK AND LIGHT THEME

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const darkMode = document.body.classList.contains("dark");

    themeToggle.textContent = darkMode ? "☀" : "☾";

});




// FORM VALIDATION

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", event => {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();

    const formMessage = document.getElementById("formMessage");

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (name.length < 3) {

        formMessage.textContent =
            "Name must contain at least 3 characters.";

    } else if (!emailPattern.test(email)) {

        formMessage.textContent =
            "Please enter a valid email address.";

    } else if (message.length < 10) {

        formMessage.textContent =
            "Message must contain at least 10 characters.";

    } else {

        formMessage.textContent =
            "Thank you, " + name + "! Your enquiry is validated.";

        contactForm.reset();

    }

});


// BACK TO TOP BUTTON

const backTop = document.getElementById("backTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        backTop.classList.add("visible");

    } else {

        backTop.classList.remove("visible");

    }

});

backTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// EXTERNAL LINK CONFIRMATION

document.querySelectorAll(".external-link").forEach(link => {

    link.addEventListener("click", event => {

        const confirmation = confirm(
            "You are leaving the Vastrika website. Continue?"
        );

        if (!confirmation) {

            event.preventDefault();

        }

    });

});


// MOBILE MENU

document.getElementById("menuToggle").addEventListener("click", () => {

    document.getElementById("navLinks").classList.toggle("open");

});


// WELCOME ALERT

window.addEventListener("load", () => {

    setTimeout(() => {
        alert("Welcome to Vastrika — Where Tradition Meets Elegance!");
    }, 500);

});

// BACKGROUND MUSIC

const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

musicButton.addEventListener("click", function () {

    if (music.paused) {

        music.play();
        musicButton.textContent = "Music Off";

    } else {

        music.pause();
        musicButton.textContent = "Music On";

    }

});

// Update button when audio controls are used

music.addEventListener("play", function () {
    musicButton.textContent = "Music Off";
});

music.addEventListener("pause", function () {
    musicButton.textContent = "Music On";
});

// PROMPT INTERACTION

const visitorButton = document.getElementById("visitorButton");
const visitorMessage = document.getElementById("visitorMessage");

visitorButton.addEventListener("click", function () {

    let choice = prompt("Which collection do you like? Sarees, Kurtis, Anarkali or Dupattas?");

    if (choice === null) {
        visitorMessage.textContent = "You cancelled your response.";
    }

    else if (choice.trim() === "") {
        visitorMessage.textContent = "Please enter your favourite collection.";
    }

    else {
        visitorMessage.textContent =
            "Thank you! We are happy that you love " + choice + "!";
    }

});