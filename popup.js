// configuration button - top right
const configButton = document.getElementById("configButton");


// Insert new homework card
function addHomeworkCard(homework) {
    const container = document.getElementById("homeworkContainer");

    const card = document.createElement("div");
    card.className = "card mb-2";
    card.style.width = "18rem";
    card.style.border = "1px solid #ebf2fa";
    card.style.borderRadius = "15px";
    card.style.width = "100%";


    card.innerHTML = `
        <div class="card-body" style="background-color: #F2F6FA; border-radius: 15px;">
            <h5 class="card-title fs-6">${homework.title}</h5>
            <p class="card-text fs-7">${homework.description}</p>
            <p class="card-text fs-7">Begin: ${homework.dateBegin}</p>
            <p class="card-text fs-7">End: ${homework.dateEnd}</p>
        </div>`;

    const divider = document.getElementById("divider");
    divider.before(card);
}

function downloadCalendar() {
    const form = document.getElementById("calendarForm");
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const userid = document.getElementById("userid").value;
        const apiKey = document.getElementById("apikey").value;
        const domain = document.getElementById("domain").value;
    });

    const today = new Date();

    // Timestamp actual en segundos
    const endTime = Math.floor(today.getTime() / 1000);

    // Timestamp de 2 semanas atrás
    const twoWeeksAgo = new Date(today);
    twoWeeksAgo.setDate(today.getDate() - 14);
    const startTime = Math.floor(twoWeeksAgo.getTime() / 1000);

    const url = `https://${domain}/calendar/export_execute.php?userid=${userId}&authtoken=${authToken}&preset_what=user&preset_time=custom&starttime=${startTime}&endtime=${endTime}&format=ical`;

}


