function PageNews(){
    const section = document.createElement('section')
    const data = getAllNews()
    for(let i = 0; i < data.length;i++){
        const div = document.createElement('div')
        const title = document.createElement('h1')
        const author = document.createElement('p')
        const img = document.createElement('img')
        title.textContent = data[i].title
        div.appendChild(title)
        author.textContent = data[i].author
        div.appendChild(author)
        img.src = data[i].urlToImage
        div.appendChild(img)
         section.appendChild(div)
         div.onclick = (e) => {
            specificNews(data[i])
         }
    }
    return section
}