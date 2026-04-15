const userList = document.getElementById("List")

fetch("https://jsonplaceholder.typicode.com/posts")
.then(sorov => sorov.json())
.then(keldi => {
    keldi.forEach(user => {
        console.log(user.title);

        const userCard = document.createElement("div");
        userCard.innerHTML = `
       <div class="bg-yellow-500 w-[200px] rounded-[10px] text-center p-[10px] text-[#fff] m-[10px] ">
       <span class="">${user.id}</span>
        <h1 class="">${user.title}</h1>  
        <p>${user.body}</p>
          </div>
    
        `;

        userList.append(userCard)
    });
})

