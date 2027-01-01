import FeaturePage from '../feature-page';

export default function MarketplacePage() {
  return (
    <FeaturePage
      title="Explore"
      icon="search"
      description="Explore the services, places, and activities that could make life with your pet easier."
      dependency="The existing database does not yet provide provider listings, service catalogues, locations, availability, or reviews."
      modules={[
        { title: 'Care services', description: 'Discover veterinary, grooming, training, and everyday care providers when listings are connected.', icon: 'health' },
        { title: 'Pet-friendly places', description: 'Find parks, cafes, and other places suited to outings with your companion.', icon: 'map' },
        { title: 'Activities', description: 'Explore walks, classes, and local experiences for pets and their people.', icon: 'calendar' },
      ]}
    />
  );
}
