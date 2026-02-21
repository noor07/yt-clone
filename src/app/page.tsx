import Link from "next/link";

export default function Home() {
  return (
    <div className="max-w-[1280px] w-full flex flex-col h-full">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-[24px] font-semibold text-yt-text">Channel dashboard</h1>
        <div className="flex gap-4">
          <button className="w-10 h-10 border border-[#aaaaaa] hover:bg-[#3f3f3f] rounded-full flex items-center justify-center transition-colors">
            <span className="material-symbols-outlined text-[20px] text-yt-text">file_upload</span>
          </button>
          <button className="w-10 h-10 border border-[#aaaaaa] hover:bg-[#3f3f3f] rounded-full flex items-center justify-center transition-colors">
            <span className="material-symbols-outlined text-[20px] text-yt-text">sensors</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start flex-1 pb-16">

        {/* Col 1: Upload Video */}
        <div className="border border-yt-border bg-[#282828] rounded-xl flex flex-col items-center justify-center p-8 h-[400px]">
          {/* Monster Illustration Placeholder */}
          <div className="w-[160px] h-[160px] relative mb-6">
            <svg viewBox="0 0 160 160" fill="none" className="w-full h-full">
              {/* Approximating the cyan monster */}
              <path d="M50 120 L50 60 Q50 30 80 30 Q110 30 110 60 L110 120 Z" fill="#00d8dd" />
              <circle cx="70" cy="55" r="5" fill="#ffffff" />
              <circle cx="90" cy="55" r="5" fill="#ffffff" />
              <circle cx="70" cy="55" r="2" fill="#000000" />
              <circle cx="90" cy="55" r="2" fill="#000000" />
              <path d="M70 70 Q80 80 90 70" stroke="#000000" strokeWidth="2" fill="none" />
              {/* Clapperboard placeholder */}
              <rect x="80" y="70" width="40" height="30" fill="#ffffff" stroke="#000000" strokeWidth="2" />
              <rect x="80" y="70" width="40" height="10" fill="#000000" />
              {/* Desk lines */}
              <path d="M100 100 L100 140 M120 100 L120 140 M80 100 L140 100" stroke="#00d8dd" strokeWidth="4" />
            </svg>
          </div>
          <p className="text-[13px] text-[#aaaaaa] text-center mb-6 leading-relaxed max-w-[220px]">
            Want to see metrics on your recent video?<br />Upload and publish a video to get started.
          </p>
          <button className="bg-white text-[#0f0f0f] px-4 h-9 rounded-full font-medium text-[14px] hover:bg-[#f1f1f1] transition-colors">
            Upload videos
          </button>
        </div>

        {/* Col 2: Channel Analytics */}
        <div className="border border-yt-border bg-[#282828] rounded-xl p-6 h-[400px] flex flex-col">
          <h2 className="text-[18px] font-medium text-yt-text mb-6">Channel analytics</h2>

          <div className="mb-6">
            <p className="text-[13px] text-yt-text">Current subscribers</p>
            <p className="text-[36px] font-semibold text-yt-text mt-1 leading-none">0</p>
          </div>

          <div className="w-full h-[1px] bg-yt-border my-2"></div>

          <div className="py-2">
            <h3 className="text-[14px] font-medium mb-1">Summary</h3>
            <p className="text-[12px] text-yt-muted mb-3">Last 28 days</p>

            <div className="flex justify-between py-1.5">
              <span className="text-[13px] text-yt-text">Views</span>
              <span className="text-[13px] text-yt-text">0</span>
            </div>
            <div className="flex justify-between py-1.5">
              <span className="text-[13px] text-yt-text">Watch time (hours)</span>
              <span className="text-[13px] text-yt-text">0.0</span>
            </div>
          </div>

          <div className="w-full h-[1px] bg-yt-border my-2"></div>

          <div className="py-2 flex-col flex flex-1 justify-between">
            <div>
              <h3 className="text-[14px] font-medium mb-1">Top content</h3>
              <p className="text-[12px] text-yt-muted mb-4">Last 48 hours · Views</p>
            </div>
            <button className="self-start px-4 h-9 rounded-full bg-[#3f3f3f] hover:bg-[#535353] transition-colors text-yt-text text-[13px] font-medium mt-auto">
              Go to channel analytics
            </button>
          </div>
        </div>

        {/* Col 3: Creator Insider and What's New */}
        <div className="flex flex-col gap-6 h-[400px]">
          {/* Creator Insider */}
          <div className="border border-yt-border bg-[#282828] rounded-xl overflow-hidden flex flex-col h-[280px]">
            <div className="p-6 flex flex-col flex-1">
              <h2 className="text-[18px] font-medium text-yt-text mb-4">Creator Insider</h2>

              <div className="h-[108px] bg-[#121212] mb-4 relative flex items-center justify-center border border-yt-border rounded overflow-hidden">
                <div className="absolute inset-0 bg-[#0f0f0f] flex items-center justify-center">
                  <div className="text-center">
                    <span className="text-white font-bold text-xl drop-shadow-lg block">THIS WEEK AT</span>
                    <span className="text-white font-bold text-xl drop-shadow-lg block">YOUTUBE</span>
                  </div>
                  <div className="absolute top-2 right-2 bg-white rounded-md px-1.5 py-0.5 text-[10px] text-black font-bold">
                    CREATOR <br /> INSIDER <span className="text-blue-600">*</span>
                  </div>
                </div>
              </div>

              <h3 className="text-[14px] font-medium text-yt-text mb-2 line-clamp-1">
                This Week at YouTube
              </h3>
              <p className="text-[12px] text-[#aaaaaa] mb-4 line-clamp-2 leading-relaxed flex-1">
                Hey Insiders! We&apos;re covering auto-captions for muted devices and the new &quot;Add Motion&quot; feature for Shorts. Check it out!
              </p>

              <button className="self-start px-4 h-9 rounded-full bg-[#3f3f3f] hover:bg-[#535353] transition-colors text-yt-text text-[13px] font-medium mt-auto">
                Watch on YouTube
              </button>
            </div>
          </div>

          {/* What's New */}
          <div className="border border-yt-border bg-[#282828] rounded-xl p-6 flex flex-col flex-1 relative">
            <h2 className="text-[18px] font-medium text-yt-text mb-4">What&apos;s new in Studio</h2>
            <div className="flex flex-col gap-4">
              <div>
                <p className="text-[13px] text-yt-text hover:underline cursor-pointer">
                  Increasing Shorts length
                </p>
              </div>
              <div className="w-full h-[1px] bg-[#3f3f3f]/50"></div>
              <div>
                <p className="text-[13px] text-yt-text hover:underline cursor-pointer">
                  Expansion of channel permissions
                </p>
              </div>
              <div className="w-full h-[1px] bg-[#3f3f3f]/50"></div>
              <div>
                <p className="text-[13px] text-yt-text hover:underline cursor-pointer">
                  Upcoming changes to Community Guidelines warnings
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>

      <footer className="mt-auto pt-6 flex gap-6 text-[12px] text-[#aaaaaa]">
        <Link href="#" className="hover:text-yt-text transition-colors">Terms of use</Link>
        <Link href="#" className="hover:text-yt-text transition-colors">Privacy policy</Link>
        <Link href="#" className="hover:text-yt-text transition-colors">Policies & Safety</Link>
      </footer>
    </div>
  );
}
