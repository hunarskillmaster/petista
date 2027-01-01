import FeaturePage from '../feature-page';

export default function CommunityPage() {
  return (
    <FeaturePage
      title="Community"
      icon="community"
      description="A social space for pet owners to share experiences, find their people, and connect around their companions."
      dependency="Community posts, events, playdates, adoption listings, and lost-and-found reports are not supported by the current schema."
      modules={[
        { title: 'Discussions', description: 'Share questions, stories, and practical experience with other pet owners.', icon: 'community' },
        { title: 'Groups', description: 'Connect with people who share an interest, neighborhood, or kind of companion.', icon: 'heart' },
        { title: 'Playdates', description: 'Meet other owners and arrange time together when community tools are connected.', icon: 'calendar' },
        { title: 'Lost and found', description: 'A community space for lost-pet reports and reunions when the supporting service is available.', icon: 'search' },
        { title: 'Adoption', description: 'Connect with participating organisations when verified adoption listings are supported.', icon: 'paw' },
      ]}
    />
  );
}
