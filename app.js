function getUser(){
    const username = document.getElementById("username").value.trim();
    
fetch(`https://api.github.com/users/${username}`)

.then(res => res.json())
.then(data => {
    if(data.message === "Not Found"){
        document.getElementById("result").innerHTML = `<p>User not found</p>`;
    }
    else{
        document.getElementById("result").innerHTML = `
        <img src="${data.avatar_url}" width="100" />
        <p><strong>Name:</strong>${data.name || "No name"}</p>
        <p><strong>Username:</strong>${data.login}</p>
        <p><strong>Email:</strong>${data.email}</P>
        <p><strong>Public Repos:</strong>${data.public_repos}</p>
        <p><strong>Followers:</strong>${data.followers}</p>
        <p><strong>Following:</strong>${data.following}</p>
        <p><strong>bio:</strong>${data.bio ||"No Bio"}</p>     
    ` ;
    }
})
.catch(err =>{
    document.getElementById("result").innerHTML = `<p>error 404</P>`
    console.error(err);
});
}