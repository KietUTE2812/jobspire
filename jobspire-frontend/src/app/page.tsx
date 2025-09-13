export default function Home() {
    return (
        <main className="min-h-screen bg-gray-50">
            <div className="container mx-auto px-4 py-8">
                <h1 className="text-4xl font-bold text-center text-gray-900 mb-8">
                    Welcome to JobSpire
                </h1>
                <p className="text-xl text-center text-gray-600 mb-12">
                    AI-powered job search assistant that helps you find the perfect job match
                </p>

                <div className="max-w-4xl mx-auto">
                    <div className="bg-white rounded-lg shadow-lg p-8">
                        <h2 className="text-2xl font-semibold mb-4">Coming Soon</h2>
                        <p className="text-gray-600">
                            We're building an intelligent job search platform that uses AI to match you with the perfect opportunities.
                        </p>
                    </div>
                </div>
            </div>
        </main>
    )
}
