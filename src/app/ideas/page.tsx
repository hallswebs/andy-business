export default function IdeasPage() {
  return (
    <div className="min-h-screen bg-zinc-900 pt-24 pb-16 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8">💡 Ideas & Notes</h1>
        
        <div className="bg-white/5 rounded-2xl border border-white/10 p-8 mb-8">
          <h2 className="text-2xl font-bold text-white mb-4">Website Ideas</h2>
          <ul className="space-y-3 text-gray-400">
            <li className="flex items-start gap-3">
              <span className="text-amber-500">•</span>
              <span>Add your ideas here...</span>
            </li>
          </ul>
        </div>

        <div className="bg-white/5 rounded-2xl border border-white/10 p-8 mb-8">
          <h2 className="text-2xl font-bold text-white mb-4">Marketing Ideas</h2>
          <ul className="space-y-3 text-gray-400">
            <li className="flex items-start gap-3">
              <span className="text-amber-500">•</span>
              <span>Google Ads targeting "resin driveway London"</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-amber-500">•</span>
              <span>Facebook/Instagram before & after posts</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-amber-500">•</span>
              <span>Partner with local estate agents</span>
            </li>
          </ul>
        </div>

        <div className="bg-white/5 rounded-2xl border border-white/10 p-8 mb-8">
          <h2 className="text-2xl font-bold text-white mb-4">Features To Add</h2>
          <ul className="space-y-3 text-gray-400">
            <li className="flex items-start gap-3">
              <input type="checkbox" className="mt-1 w-5 h-5 rounded border-white/20 bg-black" />
              <span>Blog section for SEO</span>
            </li>
            <li className="flex items-start gap-3">
              <input type="checkbox" className="mt-1 w-5 h-5 rounded border-white/20 bg-black" />
              <span>Video testimonials</span>
            </li>
            <li className="flex items-start gap-3">
              <input type="checkbox" className="mt-1 w-5 h-5 rounded border-white/20 bg-black" />
              <span>Live chat widget</span>
            </li>
            <li className="flex items-start gap-3">
              <input type="checkbox" className="mt-1 w-5 h-5 rounded border-white/20 bg-black" />
              <span>Colour picker tool for resin</span>
            </li>
          </ul>
        </div>

        <div className="bg-amber-500/10 rounded-2xl border border-amber-500/30 p-8">
          <h2 className="text-2xl font-bold text-white mb-4">📝 Quick Notes</h2>
          <p className="text-gray-400">
            This page is just for you - it won&apos;t show in the navigation. 
            Access it at <code className="bg-amber-500/20 px-2 py-1 rounded">/ideas</code>
          </p>
        </div>
      </div>
    </div>
  );
}
