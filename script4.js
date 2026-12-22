async function loadRestaurants() {

    const list = document.getElementById("restaurantList");
    const message = document.getElementById("message");

    list.innerHTML = "";
    message.innerHTML = "";

    try {

        const response = await fetch("inde4.json");

        if (!response.ok) {
            throw new Error("JSON file not found");
        }

        const data = await response.json();

        data.forEach(function(restaurant) {

            const div = document.createElement("div");

            div.className = "restaurant";

            div.innerHTML =
                "<h2>" + restaurant.name + "</h2>" +
                "<p>Food Category: " + restaurant.category + "</p>" +
                "<p>Location: " + restaurant.location + "</p>";

            list.appendChild(div);

        });

    }

    catch(error) {

        message.innerHTML = "Error loading restaurants: " + error.message;

    }
}
