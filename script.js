let user =
localStorage.getItem("user");

document.getElementById("welcome")
.innerHTML =
"Welcome " + user;

let posts =
JSON.parse(
localStorage.getItem("posts")
) || [];

displayPosts();

function addPost(){

let title =
document.getElementById("title").value;

let content =
document.getElementById("content").value;

posts.push({
title,
content,
comments:[]
});

localStorage.setItem(
"posts",
JSON.stringify(posts)
);

displayPosts();
}

function displayPosts(){

let postDiv =
document.getElementById("posts");

postDiv.innerHTML = "";

posts.forEach((post,index)=>{

postDiv.innerHTML +=

`
<div class="post">

<h2>${post.title}</h2>

<p>${post.content}</p>

<button onclick="editPost(${index})">
Edit
</button>

<button onclick="deletePost(${index})">
Delete
</button>

<br><br>

<input
type="text"
id="comment${index}"
placeholder="Add Comment">

<button
onclick="addComment(${index})">

Comment

</button>

<div id="comments${index}">

${post.comments
.map(c=>`<p>💬 ${c}</p>`)
.join("")}

</div>

</div>
`;

});
}