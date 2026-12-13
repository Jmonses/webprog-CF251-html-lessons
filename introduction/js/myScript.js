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
