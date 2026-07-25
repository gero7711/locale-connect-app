import SearchBar from "../components/SearchBar";
import Button from "../components/Button";
import CategoryCard from "../components/CategoryCard";

function ServiceSearchPage(){
    return(
<div>
    <h1>Service Search</h1>
    <SearchBar placeholder="Search for service.."/>
    <Button buttonText="Find Service"/>
    <CategoryCard icon="💻" name="IT Support" />
    <CategoryCard icon="🔧" name="Plumbing" />
    <CategoryCard icon="⚡" name="Electrician" />
    <CategoryCard icon="📚" name="Tutor" />

</div>
    );
}

export default ServiceSearchPage;