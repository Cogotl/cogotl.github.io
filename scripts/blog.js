const topRow = document.getElementById("top-row");
const displayText = document.getElementById("text");
let maxPages=1
let minPages=1
const maxPostsPerPage=39
let page=1
function landing(){
    const params = new URLSearchParams(window.location.search);
    page = Number(params.get("page"))||1
}
landing()
async function loadBlog() {
	const response = await fetch(`https://dev.to/api/articles?username=cogotl&per_page=939&i=${Math.floor(Date.now()/3939)}`);
	const data = await response.json();
    console.log(`Pats: ${data.length}\n${JSON.stringify(data)}`)
	return data;
}
function setParams(searchParamObject,values){
    values.forEach(value=>{
        searchParamObject.set(value.key,value.value)
    })
    return searchParamObject
}
function updatePageHeader(pageNumber){
    displayText.textContent=`Showing page ${pageNumber} of ${maxPages}`
    window.history.pushState({}, "", `?page=${pageNumber}`)
}
const backButton=document.getElementById("back");
backButton.className="stylise";
backButton.textContent="Back"
backButton.onclick=()=>{
    window.location.href = "index.html";
}


loadBlog().then(blogposts=>{
    maxPages=Math.ceil(blogposts.length/maxPostsPerPage)
    function createBlogpostEntry(data){
        const newButton=document.createElement("button")
        const headerText=document.createElement("h2")
        headerText.textContent=`${data.readable_publish_date} | ${data.title}`
        headerText.className="entry-text"
        newButton.appendChild(headerText)
        newButton.onclick=()=>{
        const params = new URLSearchParams(window.location.search);
        window.location.href = `blog/blogpost.html?${setParams(new URLSearchParams(),[{"key":"slug","value":data.slug},{"key":"id","value":data.id},{"key":"page","value":page}]).toString()}`;
        }
        newButton.className="list-entry"
        return newButton
    }
    function redrawBlogList(blogList,page){
        document.getElementById("list").innerHTML=""
        blogList.slice(maxPostsPerPage*(page-1),maxPostsPerPage*page,).forEach(blogpost=>{
            document.getElementById("list").appendChild(createBlogpostEntry(blogpost))
            console.log(JSON.stringify(blogpost))
        })
        updatePageHeader(page)
    }
    const nextPageButton=document.createElement("button");
    nextPageButton.className="stylise";
    nextPageButton.textContent="page++"
    nextPageButton.onclick=()=>{
        if (page<maxPages){
            page+=1
            redrawBlogList(blogposts,Math.min(page,maxPages))
        }
    }
    const prevPageButton=document.createElement("button");
    prevPageButton.className="stylise";
    prevPageButton.textContent="page--"
    prevPageButton.onclick=()=>{
        if (page>minPages){
            page-=1
            redrawBlogList(blogposts,Math.max(page,minPages))
        }
    }
    topRow.appendChild(prevPageButton)
    topRow.appendChild(nextPageButton)
    redrawBlogList(blogposts,page)
})
