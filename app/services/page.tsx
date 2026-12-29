"use client";

import { useState } from "react";
import { ChevronLeft } from "lucide-react";
import LoginForm from "@/components/login-form";
import EmployeeRegistration from "@/components/employee-registeration";
import ScheduleAssessment from "@/components/schedule-assessment";
import EmployerRegistration from "@/components/employer-registeration";
import EmployerProfile from "@/components/employer-profile";
import EmployerAssessmentRequest from "@/components/employer-assessment-request";
import EmployerCandidateList from "@/components/employer-candidate-list";
import SuccessMessage from "@/components/success-message";

export default function ServicesPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userType, setUserType] = useState<"employer" | "employee" | null>(
    null
  );

  const [employeeRegistrationSuccess, setEmployeeRegistrationSuccess] =
    useState(false);
  const [employerRegistrationSuccess, setEmployerRegistrationSuccess] =
    useState(false);

  const [employeeScreen, setEmployeeScreen] = useState<
    "registration" | "assessment"
  >("registration");
  const [employerScreen, setEmployerScreen] = useState<
    "registration" | "profile" | "assessment" | "candidates"
  >("registration");

  const handleLogin = (type: "employer" | "employee") => {
    setIsLoggedIn(true);
    setUserType(type);
    if (type === "employer") {
      setEmployerScreen("registration");
    } else {
      setEmployeeScreen("registration");
    }
  };

  return (
    <div className="min-h-[calc(100vh-88px)] bg-[#050e2d] relative overflow-x-hidden py-10">
      {/* Background pattern (using existing services-bg.png) */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src="/images/servicespage/services-bg.png"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover opacity-80"
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 max-w-5xl">
        {!isLoggedIn ? (
          <div className="bg-gradient-to-r from-[#263868]/95 to-[#3e5285]/95 rounded-2xl p-6 sm:p-8 backdrop-blur-sm max-w-md mx-auto shadow-2xl border border-white/15">
            <LoginForm onLogin={handleLogin} />
          </div>
        ) : (
          <>
            {userType === "employee" && employeeScreen === "assessment" && (
              <button
                type="button"
                onClick={() => setEmployeeScreen("registration")}
                className="inline-flex items-center gap-1 text-white mb-4 hover:text-[#48caed] transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
                Back
              </button>
            )}

            {userType === "employee" ? (
              <div className="bg-gradient-to-r from-[#263868]/95 to-[#3e5285]/95 rounded-2xl p-6 sm:p-8 backdrop-blur-sm shadow-2xl border border-white/15">
                {employeeRegistrationSuccess ? (
                  <SuccessMessage
                    title="Registration Successful!"
                    message="Your employee account has been created successfully. You can now proceed to schedule your assessment."
                    buttonText="Continue to Assessment"
                    onContinue={() => {
                      setEmployeeRegistrationSuccess(false);
                      setEmployeeScreen("assessment");
                    }}
                  />
                ) : employeeScreen === "registration" ? (
                  <EmployeeRegistration
                    onNext={() => setEmployeeRegistrationSuccess(true)}
                  />
                ) : (
                  <ScheduleAssessment />
                )}
              </div>
            ) : (
              <>
                {employerRegistrationSuccess ? (
                  <div className="bg-gradient-to-r from-[#263868]/95 to-[#3e5285]/95 rounded-2xl p-6 sm:p-8 backdrop-blur-sm shadow-2xl border border-white/15">
                    <SuccessMessage
                      title="Registration Successful!"
                      message="Your employer account has been created successfully. You can now access all employer features."
                      buttonText="Continue to Profile"
                      onContinue={() => {
                        setEmployerRegistrationSuccess(false);
                        setEmployerScreen("profile");
                      }}
                    />
                  </div>
                ) : employerScreen === "registration" ? (
                  <div className="bg-gradient-to-r from-[#263868]/95 to-[#3e5285]/95 rounded-2xl p-6 sm:p-8 backdrop-blur-sm shadow-2xl border border-white/15">
                    <EmployerRegistration
                      onSubmit={() => setEmployerRegistrationSuccess(true)}
                    />
                  </div>
                ) : (
                  <>
                    <div className="bg-[#b8bdc7]/30 backdrop-blur rounded-xl mb-4 p-1">
                      <div className="grid grid-cols-3 gap-1">
                        <button
                          type="button"
                          onClick={() => setEmployerScreen("profile")}
                          className={`py-2.5 px-4 text-center text-white font-medium rounded-lg transition-colors ${
                            employerScreen === "profile"
                              ? "bg-[#2d5184]"
                              : "hover:bg-white/10"
                          }`}
                        >
                          Profile
                        </button>
                        <button
                          type="button"
                          onClick={() => setEmployerScreen("assessment")}
                          className={`py-2.5 px-4 text-center text-white font-medium rounded-lg transition-colors ${
                            employerScreen === "assessment"
                              ? "bg-[#2d5184]"
                              : "hover:bg-white/10"
                          }`}
                        >
                          Assessment Request
                        </button>
                        <button
                          type="button"
                          onClick={() => setEmployerScreen("candidates")}
                          className={`py-2.5 px-4 text-center text-white font-medium rounded-lg transition-colors ${
                            employerScreen === "candidates"
                              ? "bg-[#2d5184]"
                              : "hover:bg-white/10"
                          }`}
                        >
                          Candidate List
                        </button>
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-[#263868]/95 to-[#3e5285]/95 rounded-2xl p-6 sm:p-8 backdrop-blur-sm shadow-2xl border border-white/15">
                      {employerScreen === "profile" && <EmployerProfile />}
                      {employerScreen === "assessment" && (
                        <EmployerAssessmentRequest />
                      )}
                      {employerScreen === "candidates" && (
                        <EmployerCandidateList />
                      )}
                    </div>
                  </>
                )}
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
