
import "./ProviderCard.css";

function ProviderCard(props) {
    return (
        <div className="provider-card">

            <div className="provider-info">
                <h3>{props.name}</h3>
                <p>{props.service}</p>
                <p>{props.distance} away</p>
            </div>

            <button className="view-button"
            onClick={() => alert("Viewing provider profile!")}>
              View Profile
            </button>

        </div>
    );
}

export default ProviderCard;

