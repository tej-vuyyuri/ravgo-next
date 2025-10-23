const { initializeApp } = require('firebase/app');
const { getFirestore, collection, addDoc } = require('firebase/firestore');
require('dotenv').config();
const config = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID
};
const app = initializeApp(config);
const db = getFirestore(app);
async function seed(){
  const cars = [
    { name:'Dzire TourS Car 2025', type:'sedan', price:12, img:'/default/dzire.jpg' },
    { name:'Maruti Swift VXI', type:'hatchback', price:10, img:'/default/swift.jpg' },
    { name:'Hyundai Creta SX', type:'suv', price:18, img:'/default/creta.jpg' },
    { name:'Toyota Innova Crysta', type:'muv', price:22, img:'/default/innova.jpg' },
    { name:'Skoda Superb (Luxury)', type:'luxury', price:35, img:'/default/superb.jpg' }
  ];
  for(const c of cars){
    await addDoc(collection(db,'cars'), c);
    console.log('Added', c.name);
  }
  console.log('Seed complete');
}
seed().catch(console.error);
