/* Extra info on long drives: road conditions and fuel stops. */
export default function TripExtra({ step }) {
  if (step.k !== 'travel' || !step.road) return null;
  return (
    <div className="trip">
      <b>Long drive.</b> {step.road}<br />
      {step.fuel.length ? `Fuel on the way: ${step.fuel.map((f) => `${f.name} (${f.km} km)`).join(' · ')}` : 'No fuel stops listed on this route – carry extra fuel and water.'}<br />
      Fill up before you leave, and tell someone your route and when you'll arrive. Check SA road conditions before you go.
      <div className="note" style={{ marginTop: 4 }}>Example road info</div>
    </div>
  );
}
