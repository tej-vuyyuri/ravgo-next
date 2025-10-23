import Head from "next/head";
import Navbar from "../components/Navbar";
import FleetCard from "../components/FleetCard";
import { useEffect, useState } from "react";
import { db } from "../lib/firebase";
import { collection, getDocs, query, orderBy } from "firebase/firestore";

const DEFAULT_CARS = [
  { id: 'dzire', name:'Dzire TourS Car 2025', type:'sedan', price:12, img:'/default/dzire.jpg' },
  { id: 'swift', name:'Maruti Swift VXI', type:'hatchback', price:10, img:'/default/swift.jpg' },
  { id: 'creta', name:'Hyundai Creta SX', type:'suv', price:18, img:'/default/creta.jpg' },
  { id: 'innova', name:'Toyota Innova Crysta', type:'muv', price:22, img:'/default/innova.jpg' },
  { id: 'lux', name:'Skoda Superb (Luxury)', type:'luxury', price:35, img:'/default/superb.jpg' }
];

const DEFAULT_REVIEWS = [
  {name:'Ankita R.', text:'Excellent service, car was spotless and the driver instructions were clear.', rating:5, avatar:'https://randomuser.me/api/portraits/women/68.jpg'},
  {name:'Karthik M.', text:'Great pricing and responsive support. Booked for an outstation trip — smooth ride!', rating:5, avatar:'https://randomuser.me/api/portraits/men/52.jpg'},
  {name:'Priya S.', text:'Car performance was top notch. Loved the booking flow.', rating:4, avatar:'https://randomuser.me/api/portraits/women/45.jpg'}
];

export default function Home(){
  const [cars,setCars]=useState(DEFAULT_CARS);
  const [reviews,setReviews]=useState(DEFAULT_REVIEWS);
  const [offers,setOffers]=useState([
    "Freedom to Drive — Explore Bangalore & Beyond",
    "Flat ₹200 off Weekend Trips",
    "Refer & Earn ₹500 – Share RavGo with Friends"
  ]);

  useEffect(()=>{
    async function load(){
      try{
        const carsCol = collection(db,'cars');
        const carsSnap = await getDocs(query(carsCol, orderBy('name')));
        if(!carsSnap.empty) setCars(carsSnap.docs.map(d=>({id:d.id,...d.data()})));
        const revCol = collection(db,'reviews');
        const revSnap = await getDocs(query(revCol, orderBy('name')));
        if(!revSnap.empty) setReviews(revSnap.docs.map(d=>d.data()));
        const offCol = collection(db,'offers');
        const offSnap = await getDocs(query(offCol, orderBy('title')));
        if(!offSnap.empty) setOffers(offSnap.docs.map(d=>d.data().title));
      }catch(e){ console.warn('Firestore not configured or load failed', e.message); }
    }
    load();
  },[]);

  function handleBook(car){
    const phone = '+919705499478'.replace(/\D/g,'');
    const pick = new Date().toLocaleDateString();
    const msg = `Hi RavGo, I want to book ${car.name}. Pickup: ${pick}. Return: TBA.`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, '_blank');
  }

  return (
    <>
      <Head>
        <title>RavGo — Self Drive Car Rentals</title>
        <meta name="description" content="Self drive car rentals in Bangalore. Book via WhatsApp." />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Navbar />
      <main className="container">
        <img src="/RavGo Logo.jpg" alt="RavGo" className="heroLogo" />
        <section className="hero">
          <div className="heroCard">
            <h1 style={{fontSize:20,fontWeight:800}}>RavGo — Freedom to Drive</h1>
            <p className="muted" style={{marginTop:6}}>Self-drive cars across Bangalore & outstations.</p>
            <div className="controls">
              <input className="input" placeholder="Search model..." />
              <select className="input"><option value="all">All</option><option value="hatchback">Hatchback</option><option value="sedan">Sedan</option></select>
              <button className="btn btn-primary">Apply</button>
            </div>
          </div>
          <div className="heroRight" style={{width:360}}>
            <div style={{fontWeight:800}}>Dzire TourS</div>
            <div className="muted">₹12 / km • Comfortable sedan</div>
            <img src="/default/dzire.jpg" alt="hero" style={{width:'100%',borderRadius:12,marginTop:12}} />
          </div>
        </section>

        <section id="fleetSection" style={{marginTop:18}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
            <h2>Our Fleet</h2>
            <div className="muted">Pickup: Bangalore & Outstations</div>
          </div>
          <div className="grid" id="fleetGrid" aria-live="polite">
            {cars.map(c=> <FleetCard key={c.id} car={c} onBook={handleBook} />)}
          </div>
        </section>

        <section className="panel" id="happyPanel">
          <h3>Happy Customers</h3>
          <div className="reviews">
            {reviews.map((r,i)=>(
              <div className="review" key={i}>
                <div style={{display:'flex',gap:8,alignItems:'center'}}>
                  <img src={r.avatar} alt={r.name} style={{width:46,height:46,borderRadius:999}} />
                  <div><strong>{r.name}</strong><div className="muted" style={{fontSize:13}}>{'★'.repeat(r.rating)}{'☆'.repeat(5-r.rating)}</div></div>
                </div>
                <div style={{marginTop:8,color:'var(--muted)'}}>{r.text}</div>
              </div>
            ))}
          </div>
        </section>

        <div id="offersBox" className="panel" style={{marginTop:12}}>
          {offers.map((o,idx)=>(<div key={idx} style={{padding:8}}>{o}</div>))}
        </div>

        <section id="contact" className="contact">
          <h3>Contact & Booking</h3>
          <div style={{display:'flex',gap:8,marginTop:8}}>
            <button className="btn btn-primary" onClick={()=>window.open('https://wa.me/+919705499478?text='+encodeURIComponent('Hi, I have an enquiry about RavGo.'),'_blank')}>WhatsApp</button>
            <a className="btn btn-ghost" href="tel:+919705499478">Call +91 97054 99478</a>
            <a className="btn btn-ghost" href="mailto:contact@ravgo.in">Email contact@ravgo.in</a>
          </div>
        </section>

        <footer className="panel" style={{marginTop:18}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
            <div>© {new Date().getFullYear()} RavGo — Bangalore</div>
            <div style={{display:'flex',gap:8}}>
              <a href="https://www.instagram.com/ravgo_selfdrive_cars/" target="_blank" rel="noreferrer">Instagram</a>
              <a href="https://www.facebook.com/people/RavGo-Bangalore/" target="_blank" rel="noreferrer">Facebook</a>
            </div>
          </div>
        </footer>
      </main>
    </>
  )
}
