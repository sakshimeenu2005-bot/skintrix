async function login(){

const email = document.getElementById("email").value;
const skinType = document.getElementById("skinType").value;

await fetch("http://localhost:5000/login",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
email:email,
skinType:skinType
})
});

alert("User saved in database");

}