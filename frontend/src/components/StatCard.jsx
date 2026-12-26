
function StatCard({ title, value, description, icon: Icon }) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md transition">

      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">
          {title}
        </p>

        <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
          <Icon size={21} />
        </div>
      </div>

      <h2 className="text-3xl font-bold text-slate-800 mt-5">
        {value}
      </h2>

      <p className="text-sm text-slate-500 mt-2">
        {description}
      </p>

    </div>
  );
}

export default StatCard;
