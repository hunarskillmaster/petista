import FeaturePage from '../feature-page';

export default function NotificationsPage() {
  return (
    <FeaturePage
      title="Notifications"
      icon="bell"
      description="Important account and care updates, collected in one calm place."
      dependency="No notification events, delivery preferences, or read-state table is available in the current database."
      modules={[
        { title: 'Account updates', description: 'Important account and profile events.', icon: 'user' },
        { title: 'Care reminders', description: 'Pet-care reminders when a supported reminder source exists.', icon: 'calendar' },
        { title: 'Booking updates', description: 'Appointment changes when booking workflows are connected.', icon: 'mail' },
      ]}
    />
  );
}
