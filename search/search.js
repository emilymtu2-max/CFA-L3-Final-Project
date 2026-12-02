const resources = [
    {
        title: "Ways to deal with peer pressure",
        description: "Practical tips for handling pressure from friends.",
        image: "https://images.unsplash.com/photo-1541199249251-f713e6145474?q=80&w=2274&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        url: "https://www.wikihow.com/Deal-With-Peer-Pressure"
    },
    {
        title: "Mental Status Exam",
        description:"Self-exam",
        image:"https://images.unsplash.com/photo-1585432959449-b1c9c8cc49ac?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        url: "https://my.clevelandclinic.org/health/diagnostics/mental-status-exam"
    },
    {
        title: "Stress",
        description:"managing stress",
        image:"",
        url: "https://www.cdc.gov/mental-health/living-with/index.html"
    },
    {
        title: "How to Ease Anxiety",
        description:"",
        image:"",
        url: "https://www.webmd.com/mental-health/features/ways-to-reduce-anxiety"
    },
    {
        title: "Coping with Depression",
        description:"",
        image:"",
        url: "https://www.helpguide.org/mental-health/depression/coping-with-depression"
    },
    {
        title: "PTSD",
        description:"",
        image:"",
        url: "https://www.ptsd.va.gov/gethelp/selfhelp_coping.asp"
    },
    {
        title: "Self-check on ADHD",
        description:"",
        image:"",
        link: "https://www.reframeadhd.com/hidden-symptoms-quiz?tc=ps_po3l7c0ybl&cc=1040&&msclkid=1ab816e36261150485cf7de528d9e829&gclid=1ab816e36261150485cf7de528d9e829&gclsrc=3p.ds&gad_source=7&gad_campaignid=24195945763"
    }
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