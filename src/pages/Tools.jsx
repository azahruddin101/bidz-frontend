import React, { useRef } from "react";
import { ArrowRight, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { baseTools } from "../data/toolsList";
import { useAuthStore } from "../store/authStore";
import { useQuery } from "@tanstack/react-query";
import { getDownloadQuota } from "../api/subscription";

const Tools = () => {
  const bentoRef = useRef(null);
  const navigate = useNavigate();
  const { accessToken } = useAuthStore();

  const { data: quotaResponse } = useQuery({
    queryKey: ["quota"],
    queryFn: getDownloadQuota,
    enabled: !!accessToken,
  });

  const quota = quotaResponse?.data;

  return (
    <div
      ref={bentoRef}
      className="py-20 bg-gray-50 min-h-screen relative overflow-hidden"
    >
      {/* subtle background accents */}
      <div className="absolute top-0 right-0 w-[30rem] h-[30rem] bg-red-100/30 blur-3xl rounded-full -mr-40 -mt-40"></div>
      <div className="absolute bottom-0 left-0 w-[25rem] h-[25rem] bg-orange-100/40 blur-3xl rounded-full -ml-40 -mb-40"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* quota card */}
        {accessToken && quota && (
          <div className="flex justify-center mb-14">
            <div className="flex items-center gap-8 bg-white border border-gray-200 shadow-sm rounded-2xl px-8 py-4">

              <div>
                <p className="text-xs uppercase tracking-wider text-gray-400 font-semibold">
                  Active Plan
                </p>
                <p className="flex items-center gap-2 text-red-600 font-bold">
                  <Zap size={15} />
                  {quota.planName}
                </p>
              </div>

              <div className="w-px h-8 bg-gray-200"></div>

              <div>
                <p className="text-xs uppercase tracking-wider text-gray-400 font-semibold">
                  Remaining Quota
                </p>
                <p className="font-bold text-gray-800">
                  {quota.totalAllowed === -1
                    ? "Unlimited"
                    : `${quota.remaining} / ${quota.totalAllowed}`}
                </p>
              </div>

              <button
                onClick={() => navigate("/#pricing")}
                className="ml-4 px-4 py-2 rounded-lg bg-red-600 text-white text-sm font-semibold hover:bg-red-700 transition"
              >
                Upgrade
              </button>
            </div>
          </div>
        )}

        {/* heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm text-red-600 font-semibold tracking-widest uppercase mb-4">
            Document Suite
          </h2>

          <h3 className="text-4xl font-bold text-gray-900 mb-6">
            Generate Tender Documents
          </h3>

          <p className="text-gray-600 text-lg leading-relaxed">
            Choose a document category, enter your tender details and generate
            structured compliance documents instantly.
          </p>
        </div>

        {/* tools grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {baseTools.map((tool) => (
            <div
              key={tool.id}
              className="group bg-white border border-gray-200 rounded-2xl p-7 hover:border-red-300 hover:shadow-md transition-all duration-200 flex flex-col justify-between"
            >
              <div
                onClick={() => navigate(`/tools/${tool.id}_1`)}
                className="cursor-pointer"
              >
                {/* icon + tag */}
                <div className="flex justify-between mb-6">
                  <div className="p-3 rounded-xl bg-red-50 text-red-600">
                    {tool.icon}
                  </div>
                </div>

                {/* title */}
                <h4 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-red-600 transition">
                  {tool.title}
                </h4>

                {/* desc */}
                <p className="text-sm text-gray-500 leading-relaxed">
                  {tool.desc}
                </p>
              </div>

              {/* variants */}
              <div className="mt-6 pt-6 border-t border-gray-100">

                <p className="text-xs text-gray-400 uppercase tracking-wider mb-3 font-semibold">
                  Choose Variant
                </p>

                <div className="grid grid-cols-3 gap-3">

                  {[1, 2, 3].map((num) => (
                    <button
                      key={num}
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/tools/${tool.id}_${num}`);
                      }}
                      className="py-2 rounded-lg border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-red-600 hover:text-white hover:border-red-600 transition"
                    >
                      V-0{num}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
};

export default Tools;