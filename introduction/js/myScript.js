document.addEventListener("DOMContentLoaded", function () {
  
  var year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  var tracks = document.querySelectorAll(".track");

  tracks.forEach(function (track) {
    track.addEventListener("click", function () {
      var wasPlaying = track.classList.contains("is-playing");

      tracks.forEach(function (t) {
        t.classList.remove("is-playing");
        t.setAttribute("aria-pressed", "false");
      });

      if (!wasPlaying) {
        track.classList.add("is-playing");
        track.setAttribute("aria-pressed", "true");
      }
    });
  });
});
