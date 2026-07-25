import SearchBar from "../components/SearchBar";
import Button from "../components/Button";

function ProductSearchPage(){
    return(
<div>
    <h1>Product Search</h1>
    <SearchBar placeholder="Search for product.."/>
    <Button buttonText="Find Product"/>
</div>
    );
}

export default ProductSearchPage;