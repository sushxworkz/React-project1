export default function ActivityLog({ activity }) {
  return (
    <div>
      <h3>Activity History</h3>
      <ul>
        {activity.map((a, index) => (
          <li key={index}>{a}</li>
        ))}
      </ul>
    </div>
  );
}
