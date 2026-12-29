async function getMDContainer(){
    try {
        const container = document.createElement("div");
        const resp = await fetch("./data/aboutme.md");
        if (resp.ok) {
        const mdText = await resp.text();
        container.innerHTML = DOMPurify.sanitize(marked.parse(mdText));
    } else {
        container.textContent="error"
    }
    container.style.margin="0"
    container.style.padding="0"
    container.style.width="100%"
    container.style.height="100%"
    return(container)
    } catch (err) {
        console.warn("Error: ", err);
    }
}
getMDContainer().then(container=>{
    document.getElementById("body").appendChild(container)
})
const backButton=document.createElement('button');
backButton.className="stylise";
backButton.textContent="Back"
backButton.onclick=()=>{
    window.location.href = "index.html";
}
document.getElementById("header-bar").appendChild(backButton)