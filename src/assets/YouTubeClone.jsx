import React from "react";

// Sidebar data
const sidebarVideos = [
  {
    thumbnail: "public/ISS1.webp",
    title: "BRO WHAT JUST HAPPENED 💀",
    channel: "IShowMeat",
    views: "4.2M views • 1 year ago",
  },
  {
    thumbnail: "public/ISS2.jpg",
    title: "THIS GAME MADE ME LOSE MY MIND",
    channel: "IShowMeat",
    views: "2.8 views • 2 months ago",
  },
  {
    thumbnail: "public/ISS3.jpg",
    title: "WHY DID I DO THIS…",
    channel: "IShowMeat",
    views: "3.3M views • 1 year ago",
  },
  {
    thumbnail: "public/ISS4.webp",
    title: "THIS IS ACTUALLY INSANE",
    channel: "IShowMeat",
    views: "3.1M views • 10 months ago",
  },
  {
    thumbnail: "public/ISS5.avif",
    title: "NO EFFIN WAY BRO",
    channel: "IShowMeat",
    views: "4.8M views • 3 years ago",
  },
  {
    thumbnail: "public/ISS6.webp",
    title: "“I CAN’T BELIEVE THIS HAPPENED",
    channel: "IShowMeat",
    views: "1.6M views • 6 months ago",
  },
];

export default function YouTubeClone() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
     <header className="flex items-center justify-between px-4 py-2 border-b border-neutral-800 bg-black text-white">
  
  {/* LEFT */}
  <div className="flex items-center gap-4">
    {/* Hamburger Menu */}
    <button className="p-2 hover:bg-neutral-800 rounded-full text-lg">
      ☰
    </button>
    {/* YouTube Logo */}
    <img
      src="public/YOUTUBE.png"
      alt="YouTube"
      className="h-6"
    />
  </div>
  {/* CENTER (Search + Mic) */}
  <div className="flex items-center gap-2 w-1/2">
    <input
      type="text"
      placeholder="Search"
      className="flex-1 rounded-full bg-neutral-900 px-4 py-2 text-sm outline-none"
    />
    {/* Mic */}
    <button className="p-2 bg-neutral-800 rounded-full hover:bg-neutral-700">
      🎤
    </button>
  </div>
  {/* RIGHT (Settings + Profile) */}
  <div className="flex items-center gap-4">
    {/* Settings */}
    <button className="p-2 hover:bg-neutral-800 rounded-full text-lg">
      ⚙️
    </button>
    {/* Profile */}
    <div className="w-8 h-8 rounded-full bg-neutral-600" />
  </div>

</header>

      {/* Main Layout */}
      <main className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">
        {/* Video Section */}
        <section className="lg:col-span-2">
          <div className="aspect-video bg-neutral-800 rounded-xl overflow-hidden">
            <img
              src="public/ISSMAIN.jpg"
              alt="Flamingos"
              className="w-full h-full object-cover"
            />
          </div>

          <h1 className="mt-4 text-xl font-semibold">
            THIS WAS NOT SUPPOSED TO HAPPEN
          </h1>
          
          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-neutral-700" />
              <div>
                <p className="font-medium">IShowMeat</p>
                <p className="text-sm text-neutral-400">50M subscribers</p>
              </div>
              <button className="ml-4 bg-white text-black px-4 py-2 rounded-full text-sm font-semibold">
                Subscribe
              </button>
            </div>

            <div className="flex gap-2">
              <button className="px-4 py-2 bg-neutral-800 rounded-full text-sm">
                👍 1.8M
              </button>
              <button className="px-4 py-2 bg-neutral-800 rounded-full text-sm">
                Share
              </button>
              <button className="px-4 py-2 bg-neutral-800 rounded-full text-sm">
                Download
              </button>
            </div>
          </div>
        </section>

        {/* Sidebar */}
        <aside className="space-y-4">
          {sidebarVideos.map((video, index) => (
            <div
              key={index}
              className="flex gap-3 cursor-pointer hover:bg-neutral-900 p-2 rounded-xl transition"
            >
              <img
                src={video.thumbnail}
                alt={video.title}
                className="w-40 h-24 rounded-lg object-cover"
              />

              <div className="flex-1">
                <p className="text-sm font-medium line-clamp-2">
                  {video.title}
                </p>
                <p className="text-xs text-neutral-400 mt-1">
                  {video.channel}
                </p>
                <p className="text-xs text-neutral-500">
                  {video.views}
                </p>
              </div>
            </div>
          ))}
        </aside>
      </main>
    </div>
  );
}
