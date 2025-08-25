function getAllNews() {
  let data = null;
  if (localStorage.length > 0 && localStorage.data !== null) {
    return (data = JSON.parse(localStorage.getItem("data")));
  } else {
    const res = fetch("https://newsapi.org/v2/top-headlines?country=us", {
      headers: { "X-Api-Key": config.NEWS_API_KEY },
    })
      .then((res) => {
        return res.json();
      })
      .then((res) => {
        localStorage.setItem("data", JSON.stringify(res.articles));
      });
  }
}