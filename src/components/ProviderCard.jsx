
import "./ProviderCard.css";
import { useNavigate } from "react-router-dom";

function ProviderCard(props) {

    const navigate = useNavigate();

    return (
        <div className="provider-card">

            <div className="provider-info">
                <h3>{props.name}</h3>
                <p>{props.service}</p>
                <p>{props.distance} away</p>
            </div>

            <button className="view-button"
            onClick={() => navigate("/provider-profile")}>
              View Profile
            </button>

        </div>
    );
}

export default ProviderCard;

