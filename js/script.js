$(function () {
  $("#year").text(new Date().getFullYear());

  // Dark mode, remembered between pages
  function setTheme(dark) {
    $("body").toggleClass("dark", dark);
    $("#theme").text(dark ? "Light mode" : "Dark mode");
  }
  setTheme(localStorage.getItem("theme") === "dark");
  $("#theme").on("click", function () {
    const dark = !$("body").hasClass("dark");
    setTheme(dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  });

  // Collapsible resume sections
  $(".toggle").on("click", function () {
    const open = $(this).attr("aria-expanded") === "true";
    $(this).attr("aria-expanded", !open);
    $(this).closest("section").find(".body").slideToggle(200);
  });

  $(".print").on("click", function () { window.print(); });

  $(".card").hide().fadeIn(500);
});
