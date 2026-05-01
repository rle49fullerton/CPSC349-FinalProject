export default function EventList({ eventList = [] }) {
  return (
    <div>
      {eventList.map((event, index) => (
        <div key={index}>
          <p>{event}</p>
        </div>
      ))}
    </div>
  );
}
