import { useContext, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Appcontext } from "../../Context/Appcontext";

const parseYears = (experience) => {
  const match = experience?.match(/\d+/);
  return match ? Number(match[0]) : 0;
};

const getDoctorScore = (doctor) => {
  const years = parseYears(doctor.experience);
  const feeScore = Math.max(0, 70 - doctor.fees);
  const ratingBoost = doctor.fees <= 40 ? 8 : 0;
  return years * 12 + feeScore + ratingBoost;
};

const sortDoctors = (doctors, sortBy) => {
  const sorted = [...doctors];
  if (sortBy === "ai") {
    return sorted.sort((a, b) => getDoctorScore(b) - getDoctorScore(a));
  }
  if (sortBy === "experience") {
    return sorted.sort(
      (a, b) => parseYears(b.experience) - parseYears(a.experience),
    );
  }
  if (sortBy === "value") {
    return sorted.sort((a, b) => a.fees - b.fees);
  }
  if (sortBy === "top-rated") {
    return sorted.sort((a, b) => getDoctorScore(b) - getDoctorScore(a));
  }
  return sorted;
};

const labelText = {
  ai: "Recommended by AI Agent",
  experience: "Most experienced",
  value: "Best value",
  "top-rated": "Highest ranking",
};

const AiRanking = () => {
  const { doctors } = useContext(Appcontext);
  const navigate = useNavigate();
  const [sortBy, setSortBy] = useState("ai");

  const rankedDoctors = useMemo(
    () => sortDoctors(doctors, sortBy).slice(0, 5),
    [doctors, sortBy],
  );

  return (
    <section className="my-16 rounded-3xl border border-blue-100 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-3xl font-semibold text-gray-900">
            AI-powered Doctor Ranking
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-gray-600">
            Our smart assistant analyzes experience, fees, and availability to
            rank the best doctors for you.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            { key: "ai", label: "AI Pick" },
            { key: "experience", label: "Experience" },
            { key: "value", label: "Best Value" },
            { key: "top-rated", label: "Top Rated" },
          ].map((option) => (
            <button
              key={option.key}
              onClick={() => setSortBy(option.key)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                sortBy === option.key
                  ? "bg-blue-600 text-white"
                  : "border border-blue-200 bg-white text-blue-700 hover:bg-blue-50"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {rankedDoctors.map((doctor, index) => (
          <div
            key={doctor._id}
            onClick={() => navigate(`/appointment/${doctor._id}`)}
            className="group cursor-pointer overflow-hidden rounded-3xl border border-blue-100 bg-slate-50 transition hover:-translate-y-1 hover:shadow-xl"
          >
            <img
              src={doctor.image}
              alt={doctor.name}
              className="h-52 w-full object-cover"
            />
            <div className="space-y-3 p-5">
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-700">
                  {labelText[sortBy]}
                </span>
                <span className="rounded-full bg-white px-3 py-1 text-sm font-semibold text-gray-800 shadow-sm">
                  #{index + 1}
                </span>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">
                  {doctor.name}
                </h3>
                <p className="text-sm text-gray-600">{doctor.speciality}</p>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm text-gray-700">
                <p className="rounded-2xl bg-white p-3">
                  Experience: {doctor.experience}
                </p>
                <p className="rounded-2xl bg-white p-3">Fees: ${doctor.fees}</p>
              </div>
              <p className="text-sm text-gray-500 line-clamp-2">
                {doctor.about}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AiRanking;
