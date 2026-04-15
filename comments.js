
const userList = document.getElementById("List")



fetch("https://jsonplaceholder.typicode.com/comments")
.then(sorov => sorov.json())
.then(keldi => {
    keldi.forEach(user => {
        console.log(user.name);

        const userCard = document.createElement("div");
        userCard.innerHTML = `
       <div class="bg-blue-500 w-[200px] rounded-[10px] text-center p-[10px] text-[#fff] m-[10px] ">
       <span class="">${user.id}</span>
       <span class="">${user.email}</span>
        <h1 class="">${user.name}</h1>  
        <p>${user.body}</p>
          </div>
    
        `;

        userList.append(userCard)
    });
})
