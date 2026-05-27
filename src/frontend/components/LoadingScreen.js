const LoadingScreen = ({ loadingStep }) => {
    return (
        <div className="fixed inset-0 bg-background/85 backdrop-blur-md flex flex-col items-center justify-center z-50 p-margin-mobile">
            <div className="bg-surface-container-lowest p-stack-lg rounded-2xl shadow-[0px_12px_32px_0px_rgba(0,0,0,0.08)] max-w-md w-full flex flex-col items-center text-center border border-primary/10">
                <div className="relative w-24 h-24 mb-stack-lg flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full border-4 border-primary/20"></div>
                    <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin"></div>
                    <span className="material-symbols-outlined text-4xl text-primary ai-pulse">auto_awesome</span>
                </div>
                <h2 className="font-headline-md text-headline-md text-on-surface mb-stack-sm">Finding and ranking restaurants...</h2>
                
                {/* Cycling Steps list */}
                <div className="flex flex-col gap-2 mt-stack-md w-full items-start pl-8">
                    <div className={`flex items-center gap-2 step-transition ${loadingStep === 0 ? "step-active text-primary" : "step-inactive text-secondary"}`}>
                        <span className="material-symbols-outlined text-sm">filter_list</span>
                        <span className="font-label-lg text-label-lg font-semibold">Filtering matches</span>
                    </div>
                    <div className={`flex items-center gap-2 step-transition ${loadingStep === 1 ? "step-active text-primary" : "step-inactive text-secondary"}`}>
                        <span className="material-symbols-outlined text-sm">smart_toy</span>
                        <span className="font-label-lg text-label-lg font-semibold">Asking AI</span>
                    </div>
                    <div className={`flex items-center gap-2 step-transition ${loadingStep === 2 ? "step-active text-primary" : "step-inactive text-secondary"}`}>
                        <span className="material-symbols-outlined text-sm">receipt_long</span>
                        <span className="font-label-lg text-label-lg font-semibold">Preparing your list</span>
                    </div>
                </div>
            </div>
        </div>
    );
};
window.LoadingScreen = LoadingScreen;
