export default function Home() {
  return (
    <div className="max-w-[1280px] w-full">
      <h1 className="text-[24px] font-semibold text-yt-text mb-6">Channel dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">

        {/* Col 1: Upload Video */}
        <div className="border border-yt-border bg-yt-card rounded flex flex-col items-center justify-center p-8 h-[360px]">
          <div className="w-[136px] h-[136px] rounded-full bg-[#1b1b1b] flex flex-col items-center justify-center mb-6">
            <span className="material-symbols-outlined text-[64px] text-yt-muted">upload</span>
          </div>
          <p className="text-[13px] text-yt-muted text-center max-w-[200px] mb-6">
            Want to see metrics on your recent video? Upload and publish a video to get started.
          </p>
          <button className="bg-yt-blue text-[#0f0f0f] px-4 h-9 rounded-sm font-medium text-[14px] hover:bg-[#65b8ff] transition-colors">
            UPLOAD VIDEOS
          </button>
        </div>

        {/* Col 2: Channel Analytics */}
        <div className="border border-yt-border bg-yt-card rounded p-6 h-auto min-h-[360px]">
          <h2 className="text-[18px] font-medium text-yt-text mb-6">Channel analytics</h2>

          <div className="mb-6">
            <p className="text-[13px] text-yt-text">Current subscribers</p>
            <p className="text-[36px] font-semibold text-yt-text mt-1">0</p>
          </div>

          <div className="w-full h-[1px] bg-yt-border my-6"></div>

          <div>
            <h3 className="text-[14px] font-medium mb-4">Summary</h3>
            <p className="text-[12px] text-yt-muted mb-2">Last 28 days</p>

            <div className="flex justify-between py-2">
              <span className="text-[13px] text-yt-text">Views</span>
              <span className="text-[13px] text-yt-text">0</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-[13px] text-yt-text">Watch time (hours)</span>
              <span className="text-[13px] text-yt-text">0.0</span>
            </div>
          </div>

          <div className="w-full h-[1px] bg-yt-border my-6"></div>

          <div>
            <h3 className="text-[14px] font-medium mb-4">Top videos</h3>
            <p className="text-[12px] text-yt-muted mb-4">Last 48 hours · Views</p>
            <Link href="#" className="text-[14px] text-yt-blue hover:text-[#65b8ff] uppercase font-medium">Go to channel analytics</Link>
          </div>
        </div>

        {/* Col 3: Creator Insider and What's New */}
        <div className="flex flex-col gap-6">
          {/* Creator Insider */}
          <div className="border border-yt-border bg-yt-card rounded overflow-hidden">
            <div className="p-6">
              <h2 className="text-[18px] font-medium text-yt-text mb-4">Creator Insider</h2>
              <div className="aspect-video bg-[#121212] mb-4 relative flex items-center justify-center border border-yt-border rounded">
                <span className="material-symbols-outlined text-[48px] text-yt-muted">play_circle</span>
              </div>
              <h3 className="text-[15px] font-medium text-yt-text mb-2 line-clamp-2">
                Say Hello to Your New Channel Dashboard!
              </h3>
              <p className="text-[13px] text-yt-muted mb-4 line-clamp-3">
                Hello Insiders! Today we are very excited to walk you through the new Studio Dashboard.
              </p>
              <Link href="#" className="text-[14px] text-yt-blue hover:text-[#65b8ff] uppercase font-medium">Watch on YouTube</Link>
            </div>
          </div>

          {/* What's New */}
          <div className="border border-yt-border bg-yt-card rounded p-6">
            <h2 className="text-[18px] font-medium text-yt-text mb-4">What&apos;s new in Studio</h2>
            <div className="flex flex-col gap-4 mb-4">
              <div>
                <p className="text-[13px] text-yt-text line-clamp-2 hover:underline cursor-pointer">
                  Check out the new layout for Channel Dashboard
                </p>
              </div>
              <div>
                <p className="text-[13px] text-yt-text line-clamp-2 hover:underline cursor-pointer">
                  Dark theme is now the default experience
                </p>
              </div>
              <div>
                <p className="text-[13px] text-yt-text line-clamp-2 hover:underline cursor-pointer">
                  New and improved analytics layout
                </p>
              </div>
            </div>
            <Link href="#" className="text-[14px] text-yt-blue hover:text-[#65b8ff] uppercase font-medium">See more</Link>
          </div>
        </div>

      </div>
    </div>
  );
}

// Ensure Link is imported
import Link from "next/link";
