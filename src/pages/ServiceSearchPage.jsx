
import SearchBar from "../components/SearchBar";
import Button from "../components/Button";
import CategoryCard from "../components/CategoryCard";
import ProviderCard from "../components/ProviderCard";

function ServiceSearchPage() {

    const providers = [
        {
            id: 1,
            name: "Genila's Shanghai",
            service: "Shanghai Food",
            distance: "0.5 km"
        },
        {
            id: 2,
            name: "Gero Computer Repair",
            service: "Laptop Repair",
            distance: "1 km"
        }
    ];

    return (
        <div>
            <h1>Service Search</h1>

            <SearchBar placeholder="Search for service.." />
            <Button buttonText="Find Service" />

            <CategoryCard icon="💻" name="IT Support" />
            <CategoryCard icon="🔧" name="Plumbing" />
            <CategoryCard icon="⚡" name="Electrician" />
            <CategoryCard icon="📚" name="Tutor" />

            <h2>Available Providers</h2>

            {providers.map((provider) => (
                <ProviderCard
                    key={provider.id}
                    name={provider.name}
                    service={provider.service}
                    distance={provider.distance}
                />
            ))}
        </div>
    );
}

export default ServiceSearchPage;
