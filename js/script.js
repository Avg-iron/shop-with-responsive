// tag click active effect

const tags = document.querySelectorAll(".tag");

tags.forEach(tag => {

tag.addEventListener("click", () => {

tags.forEach(t => t.classList.remove("active"));

tag.classList.add("active");

});

});









// simple newsletter submit prevent reload
document.querySelector("#news_latter form")
.addEventListener("submit", function(e){
e.preventDefault();
alert("Subscribed Successfully!");
});