export function ActivityFeed() {
  console.log("ActivityFeed render");
  return (
    <div className="feed">
      <h3>Activity Feed</h3>
      <ul>
        <li>User logged in</li>
        <li>Data updated</li>
        <li>Notification sent</li>
      </ul>
    </div>
  );
}