function PageAdd() {
  const div = document.createElement("div");
  const form = document.createElement("form");
  const title = document.createElement("input");
  title.placeholder = "title";
  title.name = "title";
  const author = document.createElement("input");
  author.placeholder = "author";
  author.name = "author";
  const description = document.createElement("input");
  description.placeholder = "description";
  description.name = "description";
  const content = document.createElement("input");
  content.placeholder = "content";
  content.name = "content";
  const urlToImage = document.createElement("input");
  urlToImage.placeholder = "url To Image";
  urlToImage.name = "urlToImage";
  const submit = document.createElement("button");
  submit.textContent = "submit";
  submit.type = "submit";
  form.append(title, author, description, content, urlToImage, submit);
  const newnews = {};
  form.addEventListener("change", (e) => {
    newnews[e.target.name] = e.target.value;
  });
  submit.addEventListener("click", (e) => {
    console.log(newnews);
    e.preventDefault();
    let data = JSON.parse(localStorage.getItem("data"));
    data.push(newnews);
    localStorage.setItem("data", JSON.stringify(data));
    alert('הכתבה הוספה בהצלחה')
  });
  div.appendChild(form);
  return div;
}
