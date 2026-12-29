import { Edit } from "lucide-react";

export default function EmployerProfile() {
  return (
    <div className="text-white">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8 bg-white/10 rounded-lg p-6">
        <div className="w-36 h-36 rounded-full overflow-hidden bg-gradient-to-b from-gray-300 to-gray-400 flex-shrink-0 border-2 border-white/60">
          <img
            src="/placeholder-user.jpg"
            alt="Employer profile photo"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex-1 text-center md:text-left">
          <div className="flex justify-center md:justify-between items-start gap-4">
            <h1 className="text-3xl sm:text-4xl font-bold mb-2">Robert Jane</h1>
            <button
              type="button"
              aria-label="Edit profile"
              className="text-white hover:text-blue-200"
            >
              <Edit className="w-5 h-5" />
            </button>
          </div>

          <h2 className="text-xl sm:text-2xl mb-4 text-blue-100">Amazon</h2>

          <div className="space-y-1.5 text-base sm:text-lg">
            <p>
              <span className="font-medium">Department : </span>
              Human Resource
            </p>
            <p>
              <span className="font-medium">Contact No : </span>
              6380101407
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
