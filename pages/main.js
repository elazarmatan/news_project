const root = document.getElementById("root");
const links = ["news", "add story"];
const main = document.createElement("main");

const nav = genNavBar(links);
root.appendChild(nav);
root.appendChild(main);

function loadPage(pageName = "news") {
  main.innerHTML = "";
  let page = "";
  switch (pageName) {
    case "news":
      const h1 = document.createElement("h1");
      h1.innerText = "NEWS";
      main.appendChild(h1);
      page = PageNews();
      break;
    case "add story":
      const h = document.createElement("h1");
      h.textContent = "ADD STORY";
      main.appendChild(h);
      page = PageAdd();
      break;
    default:
      page = PageNews();
      break;
  }
  main.appendChild(page);
}

function specificNews(news) {
  main.innerHTML = "";
  const h1 = document.createElement("h1");
  const p = document.createElement("p");
  const img = document.createElement("img");
  h1.innerText = news.description;
  p.innerText = news.content;
  img.src = news.urlToImage;
  main.append(img, h1, p);
}
