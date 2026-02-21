import Image from "next/image";

export default function Header() {
    return (
        <header className="flex items-center justify-between px-6 h-16 border-b border-yt-border bg-yt-bg shrink-0 z-50">
            <div className="flex items-center gap-4">
                <button className="w-10 h-10 hover:bg-[#3f3f3f] rounded-full transition-colors flex items-center justify-center text-yt-text">
                    <span className="material-symbols-outlined text-[24px]">menu</span>
                </button>
                <div className="flex items-center gap-1 cursor-pointer">
                    <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white font-bold opacity-0">YT</div>
                    <span className="text-xl font-semibold tracking-tighter text-yt-text ml-[-32px]">Studio</span>
                </div>
            </div>

            <div className="flex-1 max-w-[720px] px-8 flex justify-center">
                <div className="flex items-center bg-[#121212] border border-yt-border rounded h-10 w-full max-w-[600px] px-4 focus-within:border-[#1c62b9] focus-within:ml-[-1px] pl-4">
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
                    <span className="material-symbols-outlined text-[24px]">help</span>
                </button>
                <button className="h-[36px] px-4 flex items-center gap-2 border border-yt-border bg-yt-bg rounded-sm hover:border-[#717171] hover:bg-[#3f3f3f] transition-colors text-yt-blue font-medium text-[14px]">
                    <span className="material-symbols-outlined text-[20px] text-yt-blue">video_call</span>
                    CREATE
                </button>
                <button className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center text-sm font-medium ml-2 text-white">
                    U
                </button>
            </div>
        </header>
    );
}
