const { useState, useEffect } = React;

function App() {
    const Header = window.Header;
    const BottomNavBar = window.BottomNavBar;
    const SearchForm = window.SearchForm;
    const LoadingScreen = window.LoadingScreen;
    const ResultsScreen = window.ResultsScreen;
    const EmptyScreen = window.EmptyScreen;
    const ErrorScreen = window.ErrorScreen;

    // UI Navigation View
    const [view, setView] = useState("home"); // home, loading, results, empty, error
    
    // Dynamic Filter Options from API
    const [options, setOptions] = useState({ cities: [], cuisines: [] });
    
    // Form Inputs State
    const [location, setLocation] = useState("Indiranagar");
    const [budget, setBudget] = useState("Medium");
    const [cuisine, setCuisine] = useState("Italian");
    const [minRating, setMinRating] = useState(4.0);
    const [selectedVibes, setSelectedVibes] = useState(["Family-Friendly"]);
    const [limit, setLimit] = useState(5);
    const [notes, setNotes] = useState("");
    
    // Results State
    const [candidates, setCandidates] = useState([]);
    const [aiSummary, setAiSummary] = useState("");
    const [isFallback, setIsFallback] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    
    // Loading Screen Step
    const [loadingStep, setLoadingStep] = useState(0);

    // Fetch filters options on mount
    useEffect(() => {
        async function fetchOptions() {
            try {
                const res = await fetch("/api/options");
                if (res.ok) {
                    const data = await res.json();
                    setOptions({
                        cities: data.cities || [],
                        cuisines: data.cuisines || []
                    });
                    
                    // Set default location and cuisine from fetched options if available
                    if (data.cities && data.cities.length > 0) {
                        const hasIndiranagar = data.cities.some(c => c.toLowerCase() === "indiranagar");
                        setLocation(hasIndiranagar ? "Indiranagar" : data.cities[0]);
                    }
                    if (data.cuisines && data.cuisines.length > 0) {
                        const hasItalian = data.cuisines.some(c => c.toLowerCase() === "italian");
                        setCuisine(hasItalian ? "Italian" : data.cuisines[0]);
                    }
                }
            } catch (err) {
                console.error("Failed to load options", err);
            }
        }
        fetchOptions();
    }, []);

    // Cycling Progress steps in loading overlay
    useEffect(() => {
        let interval;
        if (view === "loading") {
            setLoadingStep(0);
            interval = setInterval(() => {
                setLoadingStep(prev => (prev + 1) % 3);
            }, 1800);
        }
        return () => clearInterval(interval);
    }, [view]);

    // Submit search request to backend
    const getRecommendations = async () => {
        setView("loading");
        
        let combinedNotes = "";
        if (selectedVibes.length > 0) {
            combinedNotes += `Preferences: ${selectedVibes.join(', ')}. `;
        }
        if (notes.trim()) {
            combinedNotes += notes.trim();
        }

        const payload = {
            location: location,
            cuisines: [cuisine],
            budget: budget,
            min_rating: parseFloat(minRating),
            notes: combinedNotes || null
        };

        try {
            const res = await fetch("/api/recommend", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            if (!res.ok) throw new Error("Server returned an error");
            const data = await res.json();

            const matches = (data.candidates || []).slice(0, limit);

            if (matches.length === 0) {
                setView("empty");
                return;
            }

            setCandidates(matches);
            setIsFallback(data.is_fallback || false);
            setAiSummary(data.ai_summary || `${matches.length} matches found in ${location}.`);
            setView("results");
        } catch (err) {
            console.error("API Error", err);
            setErrorMessage(err.message || "Failed to establish database or LLM connections.");
            setView("error");
        }
    };

    return (
        <div className="flex flex-col min-h-screen">
            <Header view={view} setView={setView} />
            
            {/* View: Loading Overlay */}
            {view === "loading" && <LoadingScreen loadingStep={loadingStep} />}

            {/* Main Content Area */}
            <main className="flex-grow px-margin-mobile md:px-margin-desktop py-stack-lg max-w-4xl mx-auto w-full mb-24 md:mb-8">
                
                {/* View: Search Panel */}
                {view === "home" && (
                    <SearchForm 
                        options={options}
                        location={location}
                        setLocation={setLocation}
                        budget={budget}
                        setBudget={setBudget}
                        cuisine={cuisine}
                        setCuisine={setCuisine}
                        minRating={minRating}
                        setMinRating={setMinRating}
                        selectedVibes={selectedVibes}
                        setSelectedVibes={setSelectedVibes}
                        limit={limit}
                        setLimit={setLimit}
                        notes={notes}
                        setNotes={setNotes}
                        onSubmit={getRecommendations}
                    />
                )}

                {/* View: Results Display */}
                {view === "results" && (
                    <ResultsScreen 
                        isFallback={isFallback}
                        aiSummary={aiSummary}
                        candidates={candidates}
                        location={location}
                        cuisine={cuisine}
                        budget={budget}
                        minRating={minRating}
                        selectedVibes={selectedVibes}
                        setView={setView}
                    />
                )}

                {/* View: Empty State */}
                {view === "empty" && <EmptyScreen setView={setView} />}

                {/* View: System Error State */}
                {view === "error" && (
                    <ErrorScreen 
                        errorMessage={errorMessage}
                        setView={setView}
                        onRetry={getRecommendations}
                    />
                )}

            </main>
            
            <BottomNavBar view={view} setView={setView} />
        </div>
    );
}

// Mount the React Application
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
