import Link from "next/link";

const navItems = [
    { icon: "space_dashboard", label: "Dashboard", active: true },
    { icon: "smart_display", label: "Content", active: false },
    { icon: "bar_chart", label: "Analytics", active: false },
    { icon: "groups", label: "Community", active: false },
    { icon: "subtitles", label: "Subtitles", active: false },
    { icon: "copyright", label: "Content detection", active: false },
    { icon: "monetization_on", label: "Earn", active: false },
    { icon: "auto_fix_high", label: "Customization", active: false },
    { icon: "library_music", label: "Audio library", active: false },
];

const bottomItems = [
    { icon: "settings", label: "Settings" },
    { icon: "feedback", label: "Send feedback" },
];

export default function Sidebar() {
    return (
        <aside className="w-[256px] border-r border-yt-border flex flex-col h-full shrink-0 bg-[#212121] overflow-y-auto hover:overflow-y-scroll" style={{ scrollbarWidth: 'thin', scrollbarColor: '#717171 transparent' }}>
            <div className="flex flex-col items-center py-6">
                <div className="w-[112px] h-[112px] rounded-full bg-[#c2185b] flex items-center justify-center text-5xl mb-3 text-white font-medium">
                    T
                </div>
                <h2 className="text-[15px] font-medium text-yt-text">Your channel</h2>
                <p className="text-[12px] text-yt-muted mt-1">Test name</p>
            </div>

            <nav className="flex-1 py-2 flex flex-col gap-0 px-0">
                {navItems.map((item) => (
                    <Link key={item.label} href="#" className={`flex items-center gap-5 px-6 h-10 transition-colors text-[14px] font-medium group ${item.active ? 'bg-[#3f3f3f] text-[#ff4e45] border-l-[3px] border-[#ff4e45]' : 'hover:bg-[#3f3f3f] text-[#aaaaaa] border-l-[3px] border-transparent'} ${item.active ? 'pl-[21px]' : ''}`}>
                        <span className={`material-symbols-outlined text-[24px] group-hover:text-yt-text ${item.active ? 'text-[#ff4e45]' : 'text-[#aaaaaa]'}`}>{item.icon}</span>
                        <span className={`group-hover:text-yt-text ${item.active ? "text-yt-text font-semibold" : "text-[#aaaaaa]"}`}>{item.label}</span>
                    </Link>
                ))}
            </nav>

            <div className="py-2 border-t border-yt-border px-0 flex flex-col gap-0">
                {bottomItems.map((item) => (
                    <button key={item.label} className="flex items-center gap-5 px-6 h-10 hover:bg-[#3f3f3f] transition-colors group text-[14px] font-medium text-left border-l-[3px] border-transparent">
                        <span className="material-symbols-outlined text-[24px] text-[#aaaaaa] group-hover:text-yt-text">{item.icon}</span>
                        <span className="text-[#aaaaaa] group-hover:text-yt-text w-full">{item.label}</span>
                    </button>
                ))}
            </div>
        </aside>
    );
}
