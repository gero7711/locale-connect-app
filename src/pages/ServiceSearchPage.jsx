import SearchBar from "../components/SearchBar";
import Button from "../components/Button";


function ServiceSearchPage(){
    return(
<div>
    <h1>Service Search</h1>
    <SearchBar placeholder="Search for service.."/>
    <Button buttonText="Find Service"/>
</div>
    );
}

export default ServiceSearchPage;