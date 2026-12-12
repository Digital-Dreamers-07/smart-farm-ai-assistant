import ReactMarkdown from "react-markdown";

const CropRecommendations = ({ recommendations }) => (
  <div className="bg-white text-gray-800 rounded-2xl shadow-lg border border-green-100 p-6 sm:p-8">
    <h2 className="text-2xl font-bold text-green-700 mb-4">🌱 Your Crop Recommendations</h2>
    <div className="space-y-3 leading-relaxed">
      <ReactMarkdown
        components={{
          h1: (props) => <h3 className="text-xl font-semibold text-green-800 mt-6 mb-2" {...props} />,
          h2: (props) => <h3 className="text-xl font-semibold text-green-800 mt-6 mb-2" {...props} />,
          h3: (props) => <h4 className="text-lg font-semibold text-green-800 mt-4 mb-2" {...props} />,
          ul: (props) => <ul className="list-disc pl-6 space-y-2" {...props} />,
          ol: (props) => <ol className="list-decimal pl-6 space-y-2" {...props} />,
          strong: (props) => <strong className="text-green-900" {...props} />,
        }}
      >
        {recommendations}
      </ReactMarkdown>
    </div>
  </div>
);

export default CropRecommendations;
