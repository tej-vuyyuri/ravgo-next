import { useEffect, useState } from "react";
import { db, storage } from "../lib/firebase";
import { collection, addDoc, getDocs, deleteDoc, doc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

const ADMIN_USER = "admin";
const ADMIN_PASS = "ravgo123";

export default function Admin(){
  const [authOk,setAuthOk] = useState(false);
  const [user,setUser] = useState('');
  const [pass,setPass] = useState('');
  const [cars,setCars] = useState([]);
  const [form,setForm] = useState({name:'',price:'',type:'sedan',imgFile:null,imgUrl:''});

  useEffect(()=>{ if(localStorage.getItem('ravgo_admin_auth')) setAuthOk(true); load(); },[]);

  async function load(){
    try{ const snap = await getDocs(collection(db,'cars')); setCars(snap.docs.map(d=>({id:d.id,...d.data()}))); }catch(e){ console.warn('Firestore load failed', e.message); }
  }

  function login(){ if(user===ADMIN_USER && pass===ADMIN_PASS){ localStorage.setItem('ravgo_admin_auth','1'); setAuthOk(true); } else alert('Invalid credentials'); }

  async function uploadAndAdd(){
    let imgUrl = form.imgUrl;
    if(form.imgFile){
      const storageRef = ref(storage, `cars/${Date.now()}_${form.imgFile.name}`);
      const snap = await uploadBytes(storageRef, form.imgFile);
      imgUrl = await getDownloadURL(snap.ref);
    }
    try{ await addDoc(collection(db,'cars'), { name: form.name, price: Number(form.price), type: form.type, img: imgUrl }); setForm({name:'',price:'',type:'sedan',imgFile:null,imgUrl:''}); load(); }catch(e){ alert('Add failed: '+e.message); }
  }

  async function del(id){ if(!confirm('Delete car?')) return; try{ await deleteDoc(doc(db,'cars',id)); load(); }catch(e){ alert('Delete failed'); } }

  return (
    <div style={{maxWidth:900,margin:'24px auto',padding:18}}>
      <h1>RavGo Admin</h1>
      {!authOk && (
        <div style={{marginTop:12}}>
          <input placeholder="username" value={user} onChange={(e)=>setUser(e.target.value)} />
          <input placeholder="password" type="password" value={pass} onChange={(e)=>setPass(e.target.value)} />
          <button onClick={login}>Login</button>
        </div>
      )}

      {authOk && (
        <>
          <div style={{marginTop:12}}>
            <h3>Add Car</h3>
            <input placeholder="Car name" value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})} />
            <input placeholder="Price per km" value={form.price} onChange={(e)=>setForm({...form,price:e.target.value})} />
            <select value={form.type} onChange={(e)=>setForm({...form,type:e.target.value})}><option>hatchback</option><option>sedan</option><option>suv</option><option>muv</option><option>luxury</option></select>
            <input type="file" onChange={(e)=>setForm({...form,imgFile:e.target.files[0]})} />
            <input placeholder="Or image url" value={form.imgUrl} onChange={(e)=>setForm({...form,imgUrl:e.target.value})} />
            <div style={{marginTop:8}}><button onClick={uploadAndAdd}>Add Car</button></div>
          </div>

          <div style={{marginTop:18}}>
            <h3>Fleet</h3>
            {cars.map(c=>(
              <div key={c.id} style={{display:'flex',alignItems:'center',gap:12,marginBottom:8,background:'#0b1220',padding:8,borderRadius:8}}>
                <img src={c.img} alt={c.name} style={{width:84,height:56,objectFit:'cover'}} />
                <div style={{flex:1}}><div style={{fontWeight:700}}>{c.name}</div><div style={{color:'#bfbfbf'}}>{c.type} • ₹{c.price}/km</div></div>
                <div><button onClick={()=>del(c.id)}>Delete</button></div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
