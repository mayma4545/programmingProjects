
const junk_food = document.getElementById("junkFood")
const street_food = document.getElementById("streetFood")
const message = document.getElementById("message")
const when = document.getElementById("when")
const selectedList = document.getElementById("selectList")

let arr = []
document.getElementById("selectList").addEventListener("change",e=>{
    if(e.target.value == "junk foods"){
        junk_food.style.display = "grid"
        street_food.style.display = "none"
    }
    if(e.target.value == "street foods"){
        junk_food.style.display = "none"
        street_food.style.display = "grid"
    }
    
})

function checker(val){
    let c = 0
    for(i in arr){
       if(arr[i] == val) c ++;
       console.log(i)
    }
    if(c > 0) return false
    else return true
}

function addNewSelectedList(){
    const d = document.getElementById("selectedFoods")
    d.innerHTML = ""
    for(i in arr){
        let a = document.createElement("p")
        a.className = "selectedList"
        a.innerText = arr[i]
        d.appendChild(a)
    }
}


function getCSRFToken() {
    let csrfToken = document.cookie.split(';').find(cookie => cookie.trim().startsWith('csrftoken='));
    return csrfToken ? csrfToken.split('=')[1] : '';
}

for(let i = 0; i < junk_food.children.length; i++){
    junk_food.children[i].addEventListener("click", ()=>{
       if(checker(junk_food.children[i].children[1].innerText)){
        arr.push(junk_food.children[i].children[1].innerText)
        console.log(arr)
        addNewSelectedList()
       }
       else{
        arr = arr.filter((d,c) => arr[c] !== junk_food.children[i].children[1].innerText)
        addNewSelectedList()
       }
    })
}
for(let i = 0; i < street_food.children.length; i++){
    street_food.children[i].addEventListener("click", ()=>{
        if(checker(street_food.children[i].children[1].innerText)){
            arr.push(street_food.children[i].children[1].innerText)
            console.log(arr)
            addNewSelectedList()
           }
           else{
            arr = arr.filter((d,c) => d !== street_food.children[i].children[1].innerText)
            addNewSelectedList()
           }
    })
}

async function postData(){
    let json = {
        message : message.value|| "wala",
        when : when.value,
        foodType: selectedList.value,
        foods: JSON.stringify(arr),
        id : document.getElementById("id").innerText
    }
    try {
        await fetch("http://192.168.36.220:8000/schedule/home/kain",{
            method: "POST",
            headers:{
                'Content-Type':'application/json',
                'X-CSRFToken': getCSRFToken()
            },
            body: JSON.stringify(json),
        })
        console.log("done")
        window.location.href = '/schedule/home/success'
    } catch (error) {
        console.log(error)
    }
}

document.getElementById("btn1").addEventListener("click", ()=>{
    console.log("hiii")
   if(arr.length > 0) postData()
   else alert("Please select food")

})