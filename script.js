let products = [];

// Try to load from JSON (works if using Live Server)
fetch('products.json')
.then(res => res.json())
.then(data => {
    products = data;
})
.catch(() => {
    // Fallback data (works if JSON fails)
    products = [
        {name: "iPhone 14", category: "phone"},
        {name: "Samsung Galaxy S23", category: "phone"},
        {name: "Nike Shoes", category: "shoes"},
        {name: "Adidas Sneakers", category: "shoes"},
        {name: "HP Laptop", category: "laptop"},
        {name: "Dell Laptop", category: "laptop"}
    ];
});

function sendMessage() {
    let inputField = document.getElementById("user-input");
    let input = inputField.value.toLowerCase().trim();
    let chatBox = document.getElementById("chat-box");

    if(input === "") return;

    // Show user message
    chatBox.innerHTML += `<div class="message user">${input}</div>`;

    // Bot typing delay
    setTimeout(() => {
        let response = getResponse(input);
        chatBox.innerHTML += `<div class="message bot">${response}</div>`;
        chatBox.scrollTop = chatBox.scrollHeight;
    }, 500);

    inputField.value = "";
}

function getResponse(input) {

    // Greetings
    if(input.includes("hi") || input.includes("hello")) {
        return "👋 Hello! What would you like to buy today?";
    }

    // Cheap suggestion
    if(input.includes("cheap") || input.includes("budget")) {
        return "💰 Try checking shoes or budget phones!";
    }

    // Make sure products are loaded
    if(products.length === 0) {
        return "⏳ Loading products... please try again!";
    }

    // Find matching products
    let found = products.filter(p => input.includes(p.category));

    if(found.length > 0) {
        let result = "🛍️ Here are some options:<br>";
        found.forEach(p => {
            result += "👉 " + p.name + "<br>";
        });
        return result;
    }

    return "🤖 Sorry! Try searching for 'phone', 'shoes', or 'laptop'.";
}