import Link from "next/link";

const navItems = [
    { icon: "dashboard", label: "Dashboard", active: true },
    { icon: "video_library", label: "Content", active: false },
    { icon: "analytics", label: "Analytics", active: false },
    { icon: "forum", label: "Comments", active: false },
    { icon: "subtitles", label: "Subtitles", active: false },
    { icon: "copyright", label: "Copyright", active: false },
    { icon: "monetization_on", label: "Earn", active: false },
    { icon: "magic_button", label: "Customization", active: false },
    { icon: "library_music", label: "Audio library", active: false },
];

const bottomItems = [
    { icon: "settings", label: "Settings" },
    { icon: "feedback", label: "Send feedback" },
];

export default function Sidebar() {
    return (
        <aside className="w-[256px] border-r border-yt-border flex flex-col h-full shrink-0 bg-yt-bg overflow-y-auto hover:overflow-y-scroll" style={{ scrollbarWidth: 'thin', scrollbarColor: '#717171 transparent' }}>
            <div className="flex flex-col items-center py-8 border-b border-yt-border">
                <div className="w-[112px] h-[112px] rounded-full bg-purple-800 flex items-center justify-center text-4xl mb-4 text-white font-medium">
                    U
                </div>
                <h2 className="text-[15px] font-medium text-yt-text">Your Channel</h2>
                <p className="text-[12px] text-yt-muted mt-1">User Name</p>
            </div>

            <nav className="flex-1 py-3 flex flex-col gap-0 px-3">
                {navItems.map((item) => (
                    <Link key={item.label} href="#" className={`flex items-center gap-5 px-4 h-12 rounded-lg transition-colors text-[14px] font-medium group ${item.active ? 'bg-[#3f3f3f] text-[#ff4e45]' : 'hover:bg-[#3f3f3f] text-yt-text'}`}>
                        <span className={`material-symbols-outlined text-[24px] group-hover:text-yt-text ${item.active ? 'text-[#ff4e45]' : 'text-[#aaaaaa]'}`}>{item.icon}</span>
                        <span className={`group-hover:text-yt-text ${item.active ? "text-yt-text" : "text-[#aaaaaa]"}`}>{item.label}</span>
                    </Link>
                ))}
            </nav>

            <div className="py-2 border-t border-yt-border px-3 flex flex-col gap-0">
                {bottomItems.map((item) => (
                    <button key={item.label} className="flex items-center gap-5 px-4 h-12 rounded-lg hover:bg-[#3f3f3f] transition-colors group text-[14px] font-medium text-left">
                        <span className="material-symbols-outlined text-[24px] text-[#aaaaaa] group-hover:text-yt-text">{item.icon}</span>
                        <span className="text-[#aaaaaa] group-hover:text-yt-text w-full">{item.label}</span>
                    </button>
                ))}
            </div>
        </aside>
    );
}
