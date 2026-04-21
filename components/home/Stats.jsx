import { color } from "@/utils/color";

const stats = [
  { value: "95%", label: "Happy Customers" },
  { value: "24+", label: "Projects Completed" },
  { value: "10+", label: "Years of Experience" },
];

export function Stats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
      {stats.map((item, i) => (
        <div
          key={i}
          style={{ backgroundColor: color.white }}
          className="rounded-2xl p-8 text-center"
        >
          <h2 className="text-4xl font-bold text-blue-600">“{item.value}</h2>

          <p className="text-gray-500 text-sm mt-2">
            {item.label.includes("Customers") ? "Percent of" : ""}
          </p>

          <p className="text-lg font-semibold text-gray-800">{item.label}”</p>
        </div>
      ))}
    </div>
  );
}
