const container = document.getElementById("container")
const tbody = document.getElementById("tbody")



function displayGala(arr){
    arr.forEach(element => {
        const child = document.createElement("tr")
        child.innerHTML =   `<td>${element.location}</td>
                <td>sa puso mo </td>
                <td>sa puso moasasas </td>
                <td>sa puso mo </td>
                <td>sa puso mo </td>
                <td>sa puso </td>`
        tbody.appendChild(child)
    });
   
}

async function fetchRequest() {
    const result = await fetch("/api/request", {method: 'GET',
        headers:{
            'Content-Type': 'application/json'
        }
    })
    const json = await result.json()
    displayGala(json.gala)
//     json.kain.forEach(element => {
//         console.log(JSON.parse(element.foods))
    // });
}

addEventListener
    fetchRequest()
