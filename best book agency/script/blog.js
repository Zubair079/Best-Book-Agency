const posts = [
{
title:"How to Publish Your First Book",
desc:"Step by step guide for new authors.",
img:"https://picsum.photos/400/250?1"
},
{
title:"Marketing Strategies for Authors",
desc:"Grow your audience fast.",
img:"https://picsum.photos/400/250?2"
},
{
title:"Amazon Kindle Publishing Guide",
desc:"Earn money with Kindle books.",
img:"https://picsum.photos/400/250?3"
}
];

const container = document.getElementById("blogContainer");

posts.forEach(p=>{
container.innerHTML += `
<div class="blog-card">
<img src="${p.img}">
<h3>${p.title}</h3>
<p>${p.desc}</p>
</div>
`;
});