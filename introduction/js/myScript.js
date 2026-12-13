document.addEventListener("DOMContentLoaded", function () {

 var year = document.getElementById("year");

 if (year) {
  year.textContent = new Date().getFullYear();
 }

 var tracks = document.querySelectorAll(".track");

 tracks.forEach(function (track) {

  track.addEventListener("click", function () {

   var song = track.closest(".song");
   var player = song.querySelector(".song__player");
   var embed = track.dataset.embed;

   var alreadyPlaying = track.classList.contains("is-playing");

   document.querySelectorAll(".track").forEach(function (t) {
    t.classList.remove("is-playing");
   });

   document.querySelectorAll(".song__player").forEach(function (p) {
    p.hidden = true;
    p.innerHTML = "";
   });

   if (!alreadyPlaying) {

    track.classList.add("is-playing");

    player.innerHTML =
      '<iframe style="border-radius:12px" src="https://open.spotify.com/embed/' +
      embed +
      '?utm_source=generator" width="100%" height="152" frameborder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>';

    player.hidden = false;
   }

  });

 });

});

document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("guestbookForm");
    const guestbookList = document.getElementById("guestbookList");
    const guestCount = document.getElementById("guestCount");
    const averageRating = document.getElementById("averageRating");

    if (!form) return;

    const storageKey = "johnreiGuestbook";

    let entries = [];

    try {
        const saved = JSON.parse(localStorage.getItem(storageKey));

        if (Array.isArray(saved)) {
            entries = saved;
        }

    } catch (error) {
        entries = [];
    }

    function displayEntries() {

        guestbookList.innerHTML = "";

        guestCount.textContent = entries.length;

        if (entries.length === 0) {

            averageRating.textContent = "-";

            const empty = document.createElement("p");
            empty.textContent = "No entries yet. Be the first to sign!";

            guestbookList.appendChild(empty);

            return;
        }

        const total = entries.reduce(function (sum, entry) {
            return sum + Number(entry.rating);
        }, 0);

        averageRating.textContent =
            (total / entries.length).toFixed(1) + "/5";

        entries.forEach(function (entry) {

            const div = document.createElement("div");
            div.className = "guest-entry";

            const heading = document.createElement("h4");
            heading.textContent = entry.name;

            const type = document.createElement("p");
            type.textContent = entry.type;

            const rating = document.createElement("p");
            rating.textContent = "Rating: " + entry.rating + "/5";

            const comment = document.createElement("p");
            comment.textContent = entry.comment;

            div.appendChild(heading);
            div.appendChild(type);
            div.appendChild(rating);
            div.appendChild(comment);

            guestbookList.appendChild(div);

        });

    }

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("guestName").value.trim();
        const type = document.getElementById("guestType").value;
        const rating = Number(document.getElementById("guestRating").value);
        const comment = document.getElementById("guestComment").value.trim();

        if (!name || !comment || rating < 1 || rating > 5) {
            return;
        }

        const entry = {
            name: name,
            type: type,
            rating: rating,
            comment: comment
        };

        entries.unshift(entry);

        try {
            localStorage.setItem(storageKey, JSON.stringify(entries));
        } catch (error) {
            console.warn("Guestbook could not be saved.", error);
        }

        displayEntries();

        form.reset();

    });

    displayEntries();

});
