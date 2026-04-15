const userList = document.getElementById("List")

fetch("https://jsonplaceholder.typicode.com/users")
.then(sorov => sorov.json())
.then(keldi => {
    keldi.forEach(user => {
        console.log(user.name);

        const userCard = document.createElement("div");
        userCard.innerHTML = `  
<div class="bg-red-700 w-[200px] rounded-[10px] text-center p-[10px] text-[#fff] m-[10px] ">
<span>${user.id}</span>
<h1>${user.name}</h1>  
<span>${user.username}</span>
<span>${user.email}</span>

<span>${user.address.street}</span>
<span>${user.address.suite}</span>
<span>${user.address.city}</span>
<span>${user.address.zipcode}</span>
<span>${user.address.geo.lat}</span>
<span>${user.address.geo.lng}</span>

</div>
`;


        userList.append(userCard)
    });
})