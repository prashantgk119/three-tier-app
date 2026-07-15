const API="http://<BACKEND_PUBLIC_IP>:3000";

async function load(){

const data=await fetch(API+"/recipes");

const recipes=await data.json();

document.getElementById("recipes").innerHTML=recipes.map(r=>`

<h3>${r.name}</h3>

<p>${r.description}</p>

`).join("");

}

async function save(){

await fetch(API+"/recipes",{

method:"POST",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify({

name:document.getElementById("name").value,

description:document.getElementById("description").value

})

});

load();

}

load();