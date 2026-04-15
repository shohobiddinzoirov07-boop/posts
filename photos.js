

const userList = document.getElementById("List")



fetch("https://jsonplaceholder.typicode.com/photos")
.then(sorov => sorov.json())
.then(keldi => {
    keldi.forEach(user => {
        console.log(user.name);

        const userCard = document.createElement("div");
        userCard.innerHTML = `
       <div class="bg-purple-500 w-[200px] rounded-[10px] text-center p-[10px] text-[#fff] m-[10px] ">
       <span class="">${user.id}</span>
        <h1 class="">${user.title}</h1>  
        <span class="">${user.url}</span>
        <span class="">${user.thumbnailUrl}</span>
          </div>
    
        `;

        userList.append(userCard)
    });
})