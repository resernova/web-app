export default function MaintenancePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white p-6">
      <div className="max-w-2xl text-center">
        <h1 className="text-4xl font-bold text-charcoal-900 mb-6">
          🚧 Under Construction
        </h1>
        <p className="text-lg text-charcoal-700 mb-8">
          We're currently working on making some improvements to our website. 
          Please check back soon!
        </p>
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
          <p className="text-blue-800">
            For urgent inquiries, please contact us at support@example.com
          </p>
        </div>
      </div>
    </div>
  );
}
