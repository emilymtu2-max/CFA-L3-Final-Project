const resources = [
    {
        title: "Ways to deal with peer pressure",
        description: "Practical tips for handling pressure from friends.",
        image: "../images/peer-pressure.jpg",
        url: "https://www.wikihow.com/Deal-With-Peer-Pressure"
    },
];

const container = document.getElementById("cards");

function showCards(list) {
    container.innerHTML = "";

    if (list.length === 0) {
        container.innerHTML = "<p>No resources found.</p>";
        return;
    }

    list.forEach(function (resource) {
        container.innerHTML += `
            <article class="card">
                <p class="header">${resource.title}</p>
                <img src="${resource.image}" alt="${resource.title}" class="card-img">
                <p>${resource.description}</p>
                <div class="actions">
                    <a href="${resource.url}" class="btnLink">Link to resource</a>
                </div>
            </article>
        `;
    });
}

// Show every card when the page loads
showCards(resources);

// Filter the cards when the user typesß
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function () {
    const text = searchInput.value.toLowerCase();
    const results = [];

    for (let i = 0; i < resources.length; i++) {
        const title = resources[i].title.toLowerCase();

        if (title.indexOf(text) !== -1) {
            results.push(resources[i]);
        }
    }

    showCards(results);
});