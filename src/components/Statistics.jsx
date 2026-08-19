"use client";

export default function Statistics({ stats = {} }) {
  // প্রপ্স থেকে ডেটা না আসলেও যাতে কোড না ভাঙে তার জন্য ফলব্যাক
  const totalDonors = stats?.totalDonors ?? 1200;
  const totalDonations = stats?.totalDonations ?? 3500;
  const livesSaved = stats?.livesSaved ?? 8000;

  return (
    <section className="py-20 bg-gradient-to-r from-red-950/20 via-rose-950/10 to-transparent border-t border-b border-white/5 w-full">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
        
        {/* Total Registered Donors */}
        <div className="space-y-2">
          <span className="text-5xl font-extrabold text-transparent bg-gradient-to-r from-red-500 to-rose-600 bg-clip-text">
            {totalDonors.toLocaleString()}+
          </span>
          <p className="text-slate-300 font-semibold text-sm uppercase tracking-wider">
            Registered Donors
          </p>
        </div>

        {/* Total Blood Donations */}
        <div className="space-y-2">
          <span className="text-5xl font-extrabold text-transparent bg-gradient-to-r from-red-500 to-rose-600 bg-clip-text">
            {totalDonations.toLocaleString()}+
          </span>
          <p className="text-slate-300 font-semibold text-sm uppercase tracking-wider">
            Blood Donations Made
          </p>
        </div>

        {/* Lives Impacted */}
        <div className="space-y-2">
          <span className="text-5xl font-extrabold text-transparent bg-gradient-to-r from-red-500 to-rose-600 bg-clip-text">
            {livesSaved.toLocaleString()}+
          </span>
          <p className="text-slate-300 font-semibold text-sm uppercase tracking-wider">
            Lives Saved
          </p>
        </div>

      </div>
    </section>
  );
}