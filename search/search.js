const resources = [
    {
        title: "Ways to deal with peer pressure",
        description: "Practical tips for handling pressure from friends.",
        image: "../images/peer-pressure.jpg",
        url: "https://www.wikihow.com/Deal-With-Peer-Pressure"
    },
];

const container = document.getElementById("cards");

resources.forEach(function (resource) {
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