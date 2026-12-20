// the language links keep the page: ../<lang>/<this page>
document.addEventListener("DOMContentLoaded", () => {
  const page = location.pathname.split("/").pop() || "README.html";
  document.querySelectorAll("a.lang-link").forEach(a => { a.href = "../" + a.dataset.lang + "/" + page + location.hash.replace(/.*/, ""); });
});
