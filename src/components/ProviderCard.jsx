
function ProviderCard(props) {
    return (
        <div>
            <h3>{props.name}</h3>
            <p>Service: {props.service}</p>
            <p>Distance: {props.distance}</p>
        </div>
    );
}

export default ProviderCard;
