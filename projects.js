const DETAILS=[
{title:"TastyBite",tag:"Full-stack · Team project",img:"tastybite",live:"https://tasty-bite-five-rho.vercel.app/",
desc:"A restaurant web app where customers order and track their food, and staff run the menu and offers.",
part:"Developed it as part of a team and handled the deployment.",proof:"Live on Vercel, with a cloud database on TiDB.",
stack:"React, Node.js, Express, SQL (TiDB), Better Auth, Vercel, Render",
groups:{"Customers":["Home page with customer feedback, open for new comments","Sign up, log in or continue with Google","Order tracking, from preparation to delivery"],"Admin and staff":["Separate staff login","Manage the menu and publish offers","View customer data and feedback"]}},
{title:"Tripto",tag:"Full-stack · Graduation project",img:"tripto",live:"",
desc:"One platform to book hotels, reserve restaurants and discover activities, with AI to guide the traveller.",
part:"Built booking flows, accounts and the AI assistants.",proof:"AI chatbot and voice navigation.",
stack:"React, Node.js, Express, MySQL, REST APIs",
groups:{"Booking":["Hotels, restaurants and activities","Accounts with secure login","QR-code booking verification"],"AI assistance":["Chatbot that recommends the best places based on reviews","Voice assistant that opens the page the customer asks for"]}},
{title:"Ishtirak",tag:"Next.js and AI · Team leader",img:"Ishtirak",live:"https://techtalks-ishtirak.vercel.app/",
desc:"Clearer electricity billing for Lebanon: meter readings captured with AI, confirmed by a worker, then billed.",
part:"Led the team from the problem to the working product.",proof:"Gemini OCR reads the meter; a worker confirms before billing.",
stack:"Next.js, React, PostgreSQL (Neon), Drizzle ORM, Better Auth, Gemini AI, GitHub",
groups:{"Access":["Home page","Google login and registration with OTP"],"Three dashboards":["Admin","Worker: scans the meter, checks the number and issues the bill","Customer: follows consumption and bills"]}},
{title:"Glow4LifeBeauty",tag:"WordPress · Client work",img:"glow4life",live:"https://glow4lifebeauty.com/",
desc:"An online store built in WordPress for a beauty and cosmetics client.",
part:"Built the e-commerce site in WordPress for the client.",proof:"Live online store.",stack:"WordPress, CSS, JavaScript",
groups:{"Delivered":["E-commerce store","Page layouts and product presentation"]}},
{title:"Encoding Innovations",tag:"Client website",img:"encoding",live:"https://encodinginnovations.com/",
desc:"A corporate website for a technology and digital services client.",
part:"Built the front end for the client.",proof:"Live client website.",stack:"HTML, JavaScript, Bootstrap",
groups:{"Delivered":["Company pages","Responsive layout on all screens"]}},
{title:"InternGrub Control System",tag:"Internal system",img:"interngrub",live:"",
desc:"An internal system to manage students, ambassadors and events.",
part:"Developed dashboard interfaces and basic PHP back-end tasks.",proof:"Used internally at InternGrub.",stack:"HTML, Bootstrap, JavaScript, PHP, MySQL, GitHub, FileZilla",
groups:{"Three dashboards":["Admin","Ambassador","Students"],"Management":["Events and related activities"]}}
];
if(document.getElementById("grid")){
  document.querySelectorAll(".proj").forEach((el,i)=>{
    const d=DETAILS[i],q=s=>el.querySelector(s),dd=el.querySelectorAll("dd");
    q(".proj-desc").textContent=d.desc; dd[0].textContent=d.part; dd[1].textContent=d.proof;
    q(".proj-stack").textContent=d.stack.split(", ").join(" · ");
  });
  document.addEventListener("click",e=>{
    const b=e.target.closest("[data-open]"); if(!b)return;
    e.stopPropagation(); location.href="project.html?p="+b.dataset.open;
  },true);
}