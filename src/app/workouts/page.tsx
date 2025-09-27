export default function WorkoutsPage() {
  const workouts = [
    { day: "Monday", workout: "Chest & Triceps" },
    { day: "Tuesday", workout: "Back & Biceps" },
    { day: "Wednesday", workout: "Legs" },
    { day: "Thursday", workout: "Shoulders" },
    { day: "Friday", workout: "Cardio & Core" },
  ];

  return (
    <section className="max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-center">Weekly Workouts</h2>
      <ul className="space-y-4">
        {workouts.map((item, i) => (
          <li key={i} className="bg-white p-4 rounded-lg shadow flex justify-between">
            <span className="font-semibold">{item.day}</span>
            <span className="text-gray-600">{item.workout}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
