(function(){
"use strict";
if(document.getElementById("shivam-ai-launcher"))return;
const admin=location.pathname.toLowerCase().includes("admin")||!!document.getElementById("loginPanel");
const AI_API_BASE="https://shivam-network-backend.onrender.com";
const style=document.createElement("style");
style.textContent=`
#shivam-ai-launcher{position:fixed;right:18px;bottom:86px;z-index:99990;border:0;border-radius:999px;background:#2858d8;color:#fff;padding:13px 18px;font:700 14px system-ui;box-shadow:0 8px 28px #101d4244;cursor:pointer}
#shivam-ai-panel{position:fixed;right:16px;bottom:146px;z-index:99991;width:min(370px,calc(100vw - 24px));height:min(520px,calc(100dvh - 160px));background:#fff;border:1px solid #dce3f0;border-radius:18px;box-shadow:0 14px 45px #101d4233;display:none;flex-direction:column;overflow:hidden;color:#18233d;font:14px system-ui,"Noto Sans Bengali",Arial,sans-serif}
#shivam-ai-panel.open{display:flex}
#shivam-ai-head{background:#101d42;color:#fff;padding:13px 15px;display:flex;align-items:center;justify-content:space-between;font-weight:800}
#shivam-ai-close{background:transparent;border:0;color:#fff;font-size:22px;cursor:pointer}
#shivam-ai-messages{padding:12px;overflow:auto;flex:1;background:#f6f8fc}
.shivam-ai-msg{white-space:pre-wrap;overflow-wrap:anywhere;max-width:92%;padding:10px 12px;border-radius:13px;margin:7px 0;line-height:1.55}
.shivam-ai-msg.bot{background:#fff;border:1px solid #e2e7f0}
.shivam-ai-msg.user{background:#2858d8;color:#fff;margin-left:auto}
#shivam-ai-form{display:flex;gap:7px;padding:10px;border-top:1px solid #e5e9f1}
#shivam-ai-input{min-width:0;flex:1;border:1px solid #d7deea;border-radius:10px;padding:11px;font:inherit}
#shivam-ai-send{border:0;border-radius:10px;background:#2858d8;color:#fff;padding:0 15px;font-weight:800;cursor:pointer}
#shivam-ai-send:disabled{opacity:.55}
`;
document.head.appendChild(style);
const launcher=document.createElement("button");launcher.id="shivam-ai-launcher";launcher.type="button";launcher.textContent=admin?"✨ Admin AI":"✨ AI-কে জিজ্ঞাসা করুন";
const panel=document.createElement("section");panel.id="shivam-ai-panel";panel.setAttribute("aria-label",admin?"Admin AI Assistant":"Shopping Assistant");
const head=document.createElement("div");head.id="shivam-ai-head";
const heading=document.createElement("span");heading.textContent=admin?"Shivam Network · Admin AI":"Shivam Network · Shopping AI";
const close=document.createElement("button");close.id="shivam-ai-close";close.type="button";close.setAttribute("aria-label","Close");close.textContent="×";head.append(heading,close);
const messages=document.createElement("div");messages.id="shivam-ai-messages";
const welcome=document.createElement("div");welcome.className="shivam-ai-msg bot";welcome.textContent=admin?"দোকানের পণ্য, স্টক ও অর্ডারের সারাংশ সম্পর্কে প্রশ্ন করুন।":"কোন পণ্য খুঁজছেন? নাম, দাম বা ফিচার লিখে জিজ্ঞাসা করুন।";messages.appendChild(welcome);
const form=document.createElement("form");form.id="shivam-ai-form";
const input=document.createElement("input");input.id="shivam-ai-input";input.maxLength=1000;input.placeholder="আপনার প্রশ্ন লিখুন…";input.autocomplete="off";input.required=true;
const send=document.createElement("button");send.id="shivam-ai-send";send.type="submit";send.textContent="পাঠান";form.append(input,send);
panel.append(head,messages,form);document.body.append(launcher,panel);
function addMessage(text,kind){const node=document.createElement("div");node.className="shivam-ai-msg "+kind;node.textContent=text;messages.appendChild(node);messages.scrollTop=messages.scrollHeight;return node}
launcher.addEventListener("click",()=>{panel.classList.toggle("open");if(panel.classList.contains("open"))input.focus()});
close.addEventListener("click",()=>panel.classList.remove("open"));
form.addEventListener("submit",async event=>{
 event.preventDefault();const message=input.value.trim();if(!message)return;
 addMessage(message,"user");input.value="";send.disabled=true;const pending=addMessage("উত্তর তৈরি হচ্ছে…","bot");
 try{
  const headers={"Content-Type":"application/json"};
  if(admin){
   const user=window.firebase&&firebase.auth?firebase.auth().currentUser:null;
   if(!user)throw Error("Admin Panel-এ আবার লগইন করুন।");
   headers.Authorization="Bearer "+await user.getIdToken();
  }
  const response=await fetch(AI_API_BASE+(admin?"/api/admin/ai/chat":"/api/ai/shop"),{method:"POST",headers,body:JSON.stringify({message}),cache:"no-store"});
  const data=await response.json().catch(()=>({}));
  if(!response.ok)throw Error(data.error||"AI উত্তর দিতে পারেনি।");
  pending.textContent=data.answer||"উত্তর পাওয়া যায়নি।";
 }catch(error){pending.textContent=error.message||"সংযোগে সমস্যা হয়েছে।"}
 finally{send.disabled=false;input.focus();messages.scrollTop=messages.scrollHeight}
});
})();