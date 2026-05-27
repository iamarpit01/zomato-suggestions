const ErrorScreen = ({ errorMessage, setView, onRetry }) => {
    return (
        <section className="bg-error-container rounded-xl p-stack-lg flex flex-col items-center justify-center text-center min-h-[400px] border border-[#ffb4ab]">
            <div className="w-20 h-20 bg-[#ffb4ab] rounded-full flex items-center justify-center mb-stack-md animate-pulse">
                <span className="material-symbols-outlined text-4xl text-on-error-container">error</span>
            </div>
            <h2 className="font-headline-md text-headline-md text-on-error-container mb-stack-sm">Something went wrong</h2>
            <p className="font-body-md text-body-md text-[#93000a] opacity-80 mb-stack-lg max-w-[280px]">
                {errorMessage || "We're having trouble connecting to the servers right now. Please check your connection and try again."}
            </p>
            <button 
                className="bg-on-error-container text-on-error font-label-lg text-label-lg rounded-[12px] px-6 py-3 font-bold hover:bg-[#690005] transition-colors flex items-center gap-2"
                onClick={() => { setView("home"); onRetry(); }}
            >
                <span className="material-symbols-outlined text-[18px]">refresh</span>
                Retry
            </button>
        </section>
    );
};
window.ErrorScreen = ErrorScreen;
