import { useState } from "react";
import { fetchRecommendations } from "./api";

const CropForm = ({ setRecommendations, setLoading }) => {
  const [soil, setSoil] = useState("");
  const [location, setLocation] = useState("");
  const [season, setSeason] = useState("");

  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setRecommendations("");

    try {
      const result = await fetchRecommendations(soil, location, season);
      setRecommendations(result);
    } catch (err) {
      setError(err.message || "Failed to get crop recommendations.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 text-black">
      {error && <p className="text-red-600 mb-4 font-medium">{error}</p>}
      <div className="mb-4">
        <label className="block font-semibold">Soil Type</label>
        <input
          type="text"
          value={soil}
          onChange={(e) => setSoil(e.target.value)}
          className="w-full px-4 py-2 border border-black rounded-lg"
          placeholder="e.g., clay, sandy"
          required
        />
      </div>

      <div className="mb-4">
        <label className="block font-semibold">Location</label>
        <input
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="w-full px-4 py-2 border border-black rounded-lg"
          placeholder="e.g., Jorhat"
          required
        />
      </div>

      <div className="mb-4">
        <label className="block font-semibold">Season</label>
        <input
          type="text"
          value={season}
          onChange={(e) => setSeason(e.target.value)}
          className="w-full px-4 py-2 border border-black rounded-lg"
          placeholder="e.g., spring, winter"
          required
        />
      </div>

      <button
        type="submit"
        className="bg-green-600 text-white py-2 rounded-lg w-full hover:bg-green-700"
      >
        Get Recommendations
      </button>
    </form>
  );
};

export default CropForm;
