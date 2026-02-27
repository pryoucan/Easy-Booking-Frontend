import Logout from "./Logout";

export function Header({ onLogout , API_BASE_URL, isLoggedIn }) {
    return (
        <header className="bg-white border-b border-slate-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex-shrink-0 flex items-center">
                        <a href="/" className="flex items-center gap-2 rounded-sm transition-shadow">
                            <div className="h-8 w-8 rounded-md bg-emerald-600 flex items-center justify-center shadow-sm">
                                <span className="text-white font-bold text-sm leading-none">EB</span>
                            </div>
                            <span className="text-xl font-semibold text-slate-900 tracking-tight">
                                Easy Booking
                                <p className="text-xs text-gray-400 font-thin">
                                    Book your tickets in ease...
                                </p>
                            </span>
                        </a>
                    </div>
                    {!isLoggedIn ? (
                    <nav className="flex items-center space-x-2">
                        <a 
                            href="/login" 
                            className="text-sm font-medium text-slate-600 transition-colors px-3 py-2 rounded-md"
                        >
                            Log in
                        </a>
                        <a 
                            href="/register" 
                            className="inline-flex items-center justify-center rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white"
                        >
                            Sign up
                        </a>
                    </nav>
                    )
                    : (
                        <nav className="flex items-center space-x-2">
                            <Logout onLogout={onLogout}
                            API_BASE_URL={API_BASE_URL}
                            />
                        </nav>
                    )}
                </div>
            </div>
        </header>
    );
}