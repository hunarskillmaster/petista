export default function PetsLoading() {
  return (
    <main className="route-loading" aria-busy="true" aria-label="Loading pet profiles">
      <p className="eyebrow">OWNER WORKSPACE</p>
      <h1 className="loading-title">My pets</h1>
      <p className="sr-only" role="status">Loading your pet profiles.</p>
      <div className="loading-pet-grid" aria-hidden="true">
        {[0, 1, 2].map((item) => (
          <div className="loading-pet-card" key={item}>
            <span />
            <div><i /><i /></div>
            <b />
            <b />
          </div>
        ))}
      </div>
    </main>
  );
}
