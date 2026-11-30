const rooms = [
 {id:1,name:"Classic Single",price:8000,guests:1,image:"images/r1.jpg",desc:"A calm, comfortable room for solo travellers."},
 {id:2,name:"Deluxe Double",price:11500,guests:2,image:"images/r2.jpg",desc:"A welcoming room with space to unwind together."},
 {id:3,name:"Family Triple",price:12000,guests:3,image:"images/r3.jpg",desc:"A flexible stay for a small family or group."},
 {id:4,name:"Premium Quad",price:18000,guests:4,image:"images/r4.jpg",desc:"Extra room to make group travel easy."}
];
const get = key => JSON.parse(localStorage.getItem("hh_"+key) || "[]");
const save = (key,value) => localStorage.setItem("hh_"+key,JSON.stringify(value));
const money = n => "PKR " + Number(n).toLocaleString("en-PK");
const roomCards = document.querySelector("#rooms-list");
if(roomCards) roomCards.innerHTML=rooms.map(r=>`<article class="stay-card"><img src="${r.image}" alt="${r.name}"><div class="stay-info"><p class="eyebrow">${r.guests} GUEST${r.guests>1?"S":""}</p><h2>${r.name}</h2><p>${r.desc}</p><div class="price">${money(r.price)} <small>/ night</small></div><a class="btn" href="book-room.html?room=${r.id}">Book this room →</a></div></article>`).join("");
const roomChoice=document.querySelector("#room-choice");
if(roomChoice){roomChoice.innerHTML=rooms.map(r=>`<option value="${r.id}">${r.name} — ${money(r.price)}/night</option>`).join("");const id=new URLSearchParams(location.search).get("room");if(id&&rooms.some(r=>r.id==id))roomChoice.value=id;}
const current=()=>JSON.parse(localStorage.getItem("hh_user")||"null");
const accountLink=document.querySelector("#account-link");
if(accountLink&&current()){accountLink.textContent="Sign out";accountLink.href="#";accountLink.addEventListener("click",e=>{e.preventDefault();localStorage.removeItem("hh_user");location.reload();});}
const message=(form,text)=>{const el=form.querySelector(".form-message");if(el)el.textContent=text;};
const signup=document.querySelector("#signup-form");
if(signup)signup.addEventListener("submit",e=>{e.preventDefault();const d=Object.fromEntries(new FormData(signup));const users=get("users");if(users.some(u=>u.email.toLowerCase()===d.email.toLowerCase()))return message(signup,"An account with this email already exists in this browser.");users.push(d);save("users",users);localStorage.setItem("hh_user",JSON.stringify({name:d.name,email:d.email}));location.href="my-bookings.html";});
const login=document.querySelector("#login-form");
if(login)login.addEventListener("submit",e=>{e.preventDefault();const d=Object.fromEntries(new FormData(login));const u=get("users").find(x=>x.email.toLowerCase()===d.email.toLowerCase()&&x.password===d.password);if(!u)return message(login,"Demo account not found. Create an account first.");localStorage.setItem("hh_user",JSON.stringify({name:u.name,email:u.email}));location.href="my-bookings.html";});
const booking=document.querySelector("#booking-form");
if(booking)booking.addEventListener("submit",e=>{e.preventDefault();const user=current();if(!user)return message(booking,"Please create an account or sign in first.");const d=Object.fromEntries(new FormData(booking));const start=new Date(d.checkin),end=new Date(d.checkout),today=new Date();today.setHours(0,0,0,0);if(start<today||end<=start)return message(booking,"Choose a check-in date today or later and a check-out date after check-in.");const r=rooms.find(x=>x.id==d.room);const bookings=get("bookings");bookings.unshift({id:"HH"+Date.now().toString().slice(-7),room:r.name,price:r.price,checkin:d.checkin,checkout:d.checkout,guest:d.guest,email:d.email});save("bookings",bookings);location.href="my-bookings.html";});
const bookingList=document.querySelector("#booking-list");
if(bookingList){const b=get("bookings");bookingList.innerHTML=b.length?b.map(x=>`<article class="booking-item"><div><p class="eyebrow">BOOKING ${x.id}</p><h2>${x.room}</h2><p>${x.checkin} → ${x.checkout}</p><p class="muted">Guest: ${escapeText(x.guest)}</p></div><strong>${money(x.price)} <small>/ night</small></strong></article>`).join(""):'<div class="empty-state"><h2>No bookings yet</h2><p>Explore our rooms and create a sample booking.</p><a class="btn" href="rooms.html">Browse rooms →</a></div>';}
function escapeText(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
const contact=document.querySelector("#contact-form");
if(contact)contact.addEventListener("submit",e=>{e.preventDefault();const msgs=get("messages");msgs.push({...Object.fromEntries(new FormData(contact)),date:new Date().toISOString()});save("messages",msgs);contact.reset();message(contact,"Thanks! Your demo message has been saved in this browser only.");});
