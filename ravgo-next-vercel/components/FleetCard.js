export default function FleetCard({car, onBook}){
  return (
    <div className="card" role="article">
      <div className="carTop">
        <img className="carImg" src={car.img} alt={car.name} onError={(e)=>{e.currentTarget.src='/fallback-car.jpg'}} />
        <div style={{flex:1}}>
          <div style={{fontWeight:800}}>{car.name}</div>
          <div style={{color:'var(--muted)',fontSize:13}}>{(car.type||'').toUpperCase()} • 5 seats</div>
          <div style={{display:'flex',alignItems:'center',marginTop:8}}>
            <div style={{fontWeight:900}}>₹{car.price} / km</div>
            <div style={{marginLeft:'auto'}}><button className="btn btn-primary" onClick={()=>onBook(car)}>Book</button></div>
          </div>
        </div>
      </div>
    </div>
  )
}
