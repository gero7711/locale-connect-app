function ProviderCard(props){
return(

<div className="provider-card">
    <h2>{props.name}</h2>
      <h2>{props.name}</h2>

      <p>⭐ {props.rating}</p>

      <p>📍 {props.distance}</p>

      <p>💼 {props.service}</p>

      <p>💰 Starts at {props.price}</p>

      <p>🟢 {props.serviceType}</p>

      <button>View Profile</button>
</div>
);

}

export default ProviderCard;