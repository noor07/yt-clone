import Image from "next/image";

export default function Header() {
    return (
        <header className="flex items-center justify-between px-6 h-16 border-b border-yt-border bg-[#212121] shrink-0 z-50">
            <div className="flex items-center gap-4">
                <button className="w-10 h-10 hover:bg-[#3f3f3f] rounded-full transition-colors flex items-center justify-center text-yt-text">
                    <span className="material-symbols-outlined text-[24px]">menu</span>
                </button>
                <div className="flex items-center gap-1 cursor-pointer">
                    <div className="w-[30px] h-[20px] bg-[#FF0000] rounded-[4px] flex items-center justify-center">
                        <div className="w-0 h-0 border-t-[5px] border-t-transparent border-l-[8px] border-l-white border-b-[5px] border-b-transparent ml-1"></div>
                    </div>
                    <span className="text-[20px] font-semibold tracking-tighter text-yt-text ml-1">Studio</span>
                </div>
            </div>

            <div className="flex-1 max-w-[720px] px-8 flex justify-center">
                <div className="flex items-center bg-[#121212] border border-yt-border rounded-full h-10 w-full max-w-[600px] px-4 focus-within:border-[#1c62b9] focus-within:ml-[-1px] pl-4">
                    <span className="material-symbols-outlined text-yt-muted mr-3 text-[20px]">search</span>
                    <input
                        type="text"
                        placeholder="Search across your channel"
                        className="bg-transparent outline-none text-yt-text w-full placeholder-yt-muted text-[15px] pb-[2px]"
                    />
                </div>
            </div>

            <div className="flex items-center gap-4">
                <button className="w-10 h-10 hover:bg-[#3f3f3f] rounded-full transition-colors flex items-center justify-center text-yt-text">
                    <span className="material-symbols-outlined text-[24px] font-light">help_outline</span>
                </button>
                <button className="w-10 h-10 hover:bg-[#3f3f3f] rounded-full transition-colors flex items-center justify-center text-yt-text">
                    <span className="material-symbols-outlined text-[24px]">auto_awesome</span>
                </button>
                <button className="w-10 h-10 hover:bg-[#3f3f3f] rounded-full transition-colors flex items-center justify-center text-yt-text">
                    <span className="material-symbols-outlined text-[24px]">notifications</span>
                </button>
                <button className="h-[32px] px-3 flex items-center gap-2 border border-yt-border bg-transparent rounded-full hover:bg-[#3f3f3f] transition-colors text-yt-text font-medium text-[14px]">
                    <span className="material-symbols-outlined text-[20px]">video_call</span>
                    Create
                </button>
                <button className="w-[32px] h-[32px] rounded-full bg-[#c2185b] flex items-center justify-center text-sm font-medium ml-2 text-white">
                    T
                </button>
            </div>
        </header>
    );
}
