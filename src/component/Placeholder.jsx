export default function Placeholder({ title }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-2 rounded-2xl bg-white p-8 text-center">
      <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
      <p className="max-w-sm text-sm text-gray-500"></p>
    </div>
  );
}
