/* Public customer website navigation. All tabs lead to existing working storefront sections. */
document.addEventListener("DOMContentLoaded",()=>{
 const appMode=document.documentElement.classList.contains("app-mode");
 const v3Styles=document.getElementById("storefrontV3Styles");
 if(!appMode&&v3Styles)v3Styles.media="all";
 if(appMode)return;
 const panel=document.getElementById("accountPanel");
 const navItems=[...document.querySelectorAll(".app-nav-item")];
 const setActive=id=>navItems.forEach(item=>item.classList.toggle("active",item.id===id));
 const scrollTo=id=>document.getElementById(id)?.scrollIntoView({behavior:"smooth",block:"start"});
 const showAccount=tab=>{
   if(!panel)return;
   panel.hidden=false;
   setActive("appAccountNav");
   scrollTo("accountPanel");
   if(tab&&document.getElementById("profileArea")&&!document.getElementById("profileArea").hidden){
     setTimeout(()=>document.querySelector('[data-account-tab="'+tab+'"]')?.click(),180);
   }
 };
 document.getElementById("appHomeNav")?.addEventListener("click",()=>{setActive("appHomeNav");if(panel)panel.hidden=true;scrollTo("home");});
 document.getElementById("appCategoryNav")?.addEventListener("click",event=>{event.preventDefault();setActive("appCategoryNav");if(panel)panel.hidden=true;scrollTo("desktopCategoryGrid");});
 document.getElementById("appOrdersNav")?.addEventListener("click",()=>showAccount("orders"));
 document.querySelector('.app-cart-nav')?.addEventListener("click",()=>{setActive("appCartNav");if(panel)panel.hidden=true;});
 document.querySelector('.flip-actions a[href="#accountPanel"]')?.addEventListener("click",event=>{event.preventDefault();showAccount();});
 document.getElementById("appAccountNav")?.addEventListener("click",()=>showAccount());
 document.getElementById("accountBackButton")?.addEventListener("click",()=>{if(panel)panel.hidden=true;setActive("appHomeNav");});
 document.addEventListener("click",event=>{
   const categoryLink=event.target.closest("[data-select-category]");
   if(categoryLink){setActive("appCategoryNav");if(panel)panel.hidden=true;}
   const categoryFilter=event.target.closest("#filters button[data-cat]");
   if(categoryFilter){setActive("appCategoryNav");if(panel)panel.hidden=true;}
 });
 const search=document.getElementById("search");
 search?.addEventListener("focus",()=>{if(panel)panel.hidden=true;});
});
