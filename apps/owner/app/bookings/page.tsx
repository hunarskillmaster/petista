import FeaturePage from '../feature-page';

export default function BookingsPage() {
  return (
    <FeaturePage
      title="Bookings"
      icon="calendar"
      description="Keep service appointments and requests clear from the first enquiry to the visit."
      dependency="There is currently no booking, service availability, or provider appointment schema."
      modules={[
        { title: 'Upcoming', description: 'Confirmed appointments linked to a pet and provider.', icon: 'calendar' },
        { title: 'Requests', description: 'Service requests awaiting provider response.', icon: 'mail' },
        { title: 'History', description: 'Completed and cancelled bookings.', icon: 'check' },
      ]}
    />
  );
}
