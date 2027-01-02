function setParams(values) {//expects a list of {"param","value"} objects
  window.history.pushState({}, "", window.location.pathname);//clear previous search params first
  for (let i = 0; i < values.length; i++) {
    const params = new URLSearchParams(window.location.search);
    const p = values[i]
    params.set(p["p"],p["v"]); // change or add
    const newUrl = `${window.location.pathname}?${params.toString()}`;
    window.history.pushState({}, "", newUrl);
  }
  updateMainPage()
}
//data used for the whole page
const params = new URLSearchParams(window.location.search);
//create the back button
const backButton=document.createElement('button');
backButton.className="stylise";
backButton.textContent="Back"
backButton.onclick=()=>{
    const currentCategory = params.get("type");
    window.location.href = `../blog.html?page=${params.get("page")||1}`;
}
document.getElementById("header-bar").appendChild(backButton)


//readme description from URL
async function getContainer(URL){
    try {
        console.log(URL)
        const container = document.createElement("div");
        const resp = await fetch(URL);
        if (resp.ok) {
            const respD = await resp.json();
            if (respD.user.username==="cogotl"){
                document.getElementById("text").textContent=respD.title
                container.innerHTML = DOMPurify.sanitize(marked.parse(respD.body_markdown));
            } else {
                document.getElementById("text").textContent="MissingNo"
                container.textContent="Hmmm... a fake... Sneaky Sneaky :3"
            }
            
    } else {
        container.textContent="error: not found"
    }
    container.style.margin="0"
    container.style.padding="0"
    container.style.width="100%";
    container.style.height="100%"
    return(container)
    } catch (err) {
        console.warn("Error: ", err);
    }
}
getContainer(`https://dev.to/api/articles/${params.get("id")}`).then(container=>{
    document.getElementById("body").appendChild(container)
})