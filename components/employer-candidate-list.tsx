"use client";

import { useState } from "react";
import { Search, MapPin, Download } from "lucide-react";

const REPORT_URL = "/sample-report.pdf";

export default function EmployerCandidateList() {
  const [selectedGender, setSelectedGender] = useState<
    "male" | "female" | "both"
  >("both");
  const [selectedSkills, setSelectedSkills] = useState<string[]>(["C#"]);
  const [searchQuery, setSearchQuery] = useState("");
  const [locationQuery, setLocationQuery] = useState("");

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const candidates = [
    {
      id: 1,
      name: "K. Pradeep Kishor",
      initial: "P",
      company: "SkillKwiz",
      skills: ["C#", "Java", "SQL"],
      percentile: 85,
      location: "Bangalore",
      color: "bg-green-600",
    },
    {
      id: 2,
      name: "Manoj",
      initial: "M",
      company: "SkillKwiz",
      skills: ["C#", "Java", "SQL"],
      percentile: 85,
      location: "Bangalore",
      color: "bg-yellow-600",
    },
    {
      id: 3,
      name: "Kasiro",
      initial: "K",
      company: "SkillKwiz",
      skills: ["C#", "Java", "SQL"],
      percentile: 85,
      location: "Bangalore",
      color: "bg-teal-600",
    },
    {
      id: 4,
      name: "Ravi",
      initial: "R",
      company: "SkillKwiz",
      skills: ["C#", "Java", "SQL"],
      percentile: 85,
      location: "Bangalore",
      color: "bg-blue-800",
    },
  ];

  const handleClear = () => {
    setSearchQuery("");
    setLocationQuery("");
    setSelectedSkills([]);
    setSelectedGender("both");
  };

  return (
    <div className="text-white">
      {/* Search Bar */}
      <div className="bg-[#1a2b4a] rounded-2xl overflow-hidden mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4">
          <div className="flex items-center px-4 py-3 border-b md:border-b-0 md:border-r border-gray-600">
            <Search className="w-5 h-5 mr-2 text-gray-400 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Candidate Email / Skill"
              className="bg-transparent w-full focus:outline-none text-white text-sm"
            />
          </div>
          <div className="flex items-center px-4 py-3 border-b md:border-b-0 md:border-r border-gray-600">
            <MapPin className="w-5 h-5 mr-2 text-gray-400 shrink-0" />
            <input
              type="text"
              value={locationQuery}
              onChange={(e) => setLocationQuery(e.target.value)}
              placeholder="Location"
              className="bg-transparent w-full focus:outline-none text-white text-sm"
            />
          </div>
          <div className="flex items-center px-4 py-3 border-b md:border-b-0 md:border-r border-gray-600">
            <select className="w-full bg-[#1a2b4a] focus:outline-none text-white text-sm">
              <option value="">Job Family</option>
              <option value="software">Software Development</option>
              <option value="data">Data Science</option>
              <option value="design">Design</option>
            </select>
          </div>
          <div className="flex items-center justify-between px-4 py-3 gap-2">
            <button
              type="button"
              onClick={handleClear}
              className="text-white hover:text-gray-300 text-sm"
            >
              Clear
            </button>
            <button
              type="button"
              className="bg-[#00bcd4] text-white px-5 py-1.5 rounded-full hover:bg-[#00a5bb] text-sm font-medium"
            >
              Search
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Filter Section */}
        <div className="lg:col-span-1">
          <div className="bg-[#4a63b3] rounded-lg overflow-hidden">
            <div className="bg-[#3e56a2] p-4 text-lg font-medium">Filter</div>

            <div className="border-t border-blue-400/50 p-4">
              <h3 className="text-base font-medium mb-3">Gender</h3>
              <div className="space-y-2 text-sm">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={
                      selectedGender === "male" || selectedGender === "both"
                    }
                    onChange={() =>
                      setSelectedGender(
                        selectedGender === "female" ? "both" : "male"
                      )
                    }
                    className="w-4 h-4 mr-2"
                  />
                  Male
                </label>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={
                      selectedGender === "female" || selectedGender === "both"
                    }
                    onChange={() =>
                      setSelectedGender(
                        selectedGender === "male" ? "both" : "female"
                      )
                    }
                    className="w-4 h-4 mr-2"
                  />
                  Female
                </label>
              </div>
            </div>

            <div className="border-t border-blue-400/50 p-4">
              <h3 className="text-base font-medium mb-3">Skills</h3>
              <div className="space-y-2 text-sm">
                {["C#", "Java", "SQL", "Python"].map((skill) => (
                  <label key={skill} className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedSkills.includes(skill)}
                      onChange={() => toggleSkill(skill)}
                      className="w-4 h-4 mr-2"
                    />
                    {skill}
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Candidate List */}
        <div className="lg:col-span-3 space-y-4">
          {candidates.map((candidate) => (
            <div
              key={candidate.id}
              className="bg-[#4a63b3]/85 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-center">
                <div
                  className={`w-12 h-12 rounded-full ${candidate.color} flex items-center justify-center text-white text-xl font-bold mr-4 shrink-0`}
                >
                  {candidate.initial}
                </div>
                <div>
                  <h3 className="text-lg font-medium">{candidate.name}</h3>
                  <p className="text-sm text-blue-100">{candidate.company}</p>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-xs sm:text-sm">
                    <span>Skills: {candidate.skills.join(", ")}</span>
                    <span className="text-blue-200">|</span>
                    <span>Percentile: {candidate.percentile}</span>
                    <span className="text-blue-200">|</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {candidate.location}
                    </span>
                  </div>
                </div>
              </div>
              <a
                href={REPORT_URL}
                download={`SkillKwiz-Report-${candidate.name.replace(/\s+/g, "-")}.pdf`}
                className="inline-flex items-center justify-center gap-2 bg-[#00bcd4] text-white px-4 py-2 rounded-lg hover:bg-[#00a5bb] text-sm font-medium shrink-0 transition-colors"
              >
                <Download className="w-4 h-4" />
                View Report
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
