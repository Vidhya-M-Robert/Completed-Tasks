const scroll = document.getElementById("Scrollbar");
const progress = document.getElementById("progressBar");

scroll.addEventListener("scroll", () =>{
const scrollTop = scroll.scrollTop;
const scrollHeight = scroll.scrollHeight - scroll.clientHeight;
const progressBar = (scrollTop / scrollHeight) *100;
progress.style.width = progressBar + "%";
});
