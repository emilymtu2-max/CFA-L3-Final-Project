const resources = [
    {
        title: "Mental Status Exam (MSE)",
        description: "Exam for your mental status",
        image: "https://images.unsplash.com/photo-1585432959449-b1c9c8cc49ac?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        url: "https://www.mentalyc.com/blog/mental-status-exam-cheat-sheet#ml-download"
    },
    {
        title: "Ways to Deal with Peer Pressure",
        description: "Simple tips for saying no to peer pressure and getting support from people you trust.",
        image: "https://images.pexels.com/photos/7396383/pexels-photo-7396383.jpeg",
        url: "https://www.wikihow.com/Deal-With-Peer-Pressure"
    },
    {
        title: "CDC - Managing Stress",
        description: "Simple tips to lower stress by caring for your mind and body",
        image: "https://images.pexels.com/photos/12911946/pexels-photo-12911946.jpeg",
        url: "https://www.cdc.gov/mental-health/living-with/index.html"
    },
    {
        title: "WebMD: How to Stop Feeling Anxious Right Now",
        description: "Quick tricks to calm anxiety in the moment and signs it's time to get help.",
        image: "https://images.pexels.com/photos/31464245/pexels-photo-31464245.jpeg",
        url: "https://www.webmd.com/mental-health/features/ways-to-reduce-anxiety"
    },
    {
        title: "HelpGuide - Coping with Depression",
        description: "Simple, everyday tips to help you feel better when you’re down",
        image: "https://images.pexels.com/photos/8011795/pexels-photo-8011795.jpeg",
        url: "https://www.helpguide.org/mental-health/depression/coping-with-depression"
    },
    {
        title: "VA - PTSD Self-Help and Coping",
        description: "Self-help tips and free apps for coping with stress after something scary or upsetting happens",
        image: "https://images.pexels.com/photos/6951520/pexels-photo-6951520.jpeg",
        url: "https://www.ptsd.va.gov/gethelp/selfhelp_coping.asp"
    },
    {
        title: "Reframe ADHD - Hidden Symptoms Quiz",
        description: "A quick 10-question quiz to learn about lesser-known ADHD signs, like trouble managing emotions or daily tasks.",
        image: "https://www.shutterstock.com/shutterstock/photos/2474968523/display_1500/stock-vector-adhd-concept-attention-deficit-hyperactivity-disorder-web-banner-creative-lettering-vertical-2474968523.jpg",
        url: "https://www.reframeadhd.com/hidden-symptoms-quiz?tc=ps_po3l7c0ybl&cc=1040&&msclkid=1ab816e36261150485cf7de528d9e829&gclid=1ab816e36261150485cf7de528d9e829&gclsrc=3p.ds&gad_source=7&gad_campaignid=24195945763"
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