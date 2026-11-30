/* GOOGLE LOGIN + CLOUD SAVE (Firebase). Your Firebase settings are the "cfg" line below. */
import {initializeApp} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {getAuth,GoogleAuthProvider,signInWithPopup,signOut,onAuthStateChanged} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {getFirestore,doc,getDoc,setDoc} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
/* 1) Paste your Firebase web-app config here (Firebase console > Project settings > Your apps) */
const cfg={apiKey:"AIzaSyA_2GI3WhDXFirmCCj5jmj6H65fTb_boAY",authDomain:"dungeon-keep-gamememaker.firebaseapp.com",projectId:"dungeon-keep-gamememaker",appId:"1:794011973367:web:3714a55e2310aee66745f2"};
const box=document.getElementById('acct'),ready=cfg.apiKey!=="YOUR_API_KEY";
let auth,db,user=null,timer=0;
function paint(msg){box.innerHTML='';
 if(user){const n=document.createElement('span');n.textContent=(msg||'☁ '+(user.displayName||user.email));const b=document.createElement('button');b.textContent='Sign out';b.onclick=()=>signOut(auth);box.append(n,b)}
 else{const b=document.createElement('button');b.textContent='Sign in with Google';b.onclick=login;box.append(b);if(msg){const n=document.createElement('span');n.textContent=msg;box.prepend(n)}}}
async function login(){
 if(!ready){alert('Cloud save is not set up yet: add your Firebase config in the game file.');return}
 try{await signInWithPopup(auth,new GoogleAuthProvider())}catch(e){paint('Sign-in failed')}}
async function push(){if(!user)return;try{const g=window.dkGet();await setDoc(doc(db,'users',user.uid),{data:JSON.stringify(g),best:g.best||1,ts:Date.now()})}catch(e){console.warn('cloud save failed',e)}}
window.dkCloudSave=()=>{if(!user)return;clearTimeout(timer);timer=setTimeout(push,4000)};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&user){clearTimeout(timer);push()}});
if(ready){
 const app=initializeApp(cfg);auth=getAuth(app);db=getFirestore(app);
 onAuthStateChanged(auth,async u=>{user=u;paint();
  if(!u)return;
  try{const s=await getDoc(doc(db,'users',u.uid));
   if(s.exists()){const c=JSON.parse(s.data().data),l=window.dkGet();
    const pr=x=>(x.lord?1e6:0)+(x.best||1);if(c.v===window.dkSaveV&&(pr(c)>pr(l)||(pr(c)==pr(l)&&(c.ts||0)>(l.ts||0)))){window.dkApply(c);paint('☁ Loaded save')}else push()}
   else push()}catch(e){paint('Cloud error')}})
}else paint();
