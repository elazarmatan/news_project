function genNavBar(linksArray){
    const nav = document.createElement('nav')
    linksArray.forEach(link => {
        const a = document.createElement('a')
        a.textContent = link
        a.style.fontSize = '20px'
        a.style.padding = '1%'
        a.onclick = (e) => {
           loadPage(e.target.innerText)
        }
        nav.appendChild(a)
    });
   return nav
}