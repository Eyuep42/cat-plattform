async function getCatFacts() {
    try {
        const response = await fetch("https://meowfacts.herokuapp.com/");
        const data = await response.json();
        const fact = data.data[0]; // The fact text
        const ul = document.getElementById("factsList");

        const li = document.createElement("li");
        li.textContent = fact;
        ul.appendChild(li);

        console.log(fact);
    } catch (error) {
        console.error("Error fetching cat fact:", error);
    }
}

setInterval(getCatFacts, 30000);

getCatFacts();
