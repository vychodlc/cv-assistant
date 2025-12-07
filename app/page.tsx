// app/page.tsx
"use client";
import { useState } from "react";

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    about: "",
    photoUrl: "",
    facebook: "",
    twitter: "",
    instagram: "",
    github: "",
    telegram: "",
    linkedin: "",
    email: "",
    youtube: "",
    whatsapp: "",
  });

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const categoryBlock = () => {
    return (
      <div className="md:grid md:grid-cols-3 md:gap-6">
        <div className="md:col-span-1">
          <div className="px-4 sm:px-0 sticky top-0">
            <h3 className="text-lg font-medium leading-6 text-gray-900">
              Profile
            </h3>
            <p className="mt-1 text-sm text-gray-600">
              Some public information about you
            </p>
          </div>
        </div>
        <div className="mt-5 md:col-span-2 md:mt-0 relative">
          <div className="shadow sm:overflow-hidden sm:rounded-md">
            <div className="space-y-6 bg-white px-4 py-5 sm:p-6">
              <div className="col-span-6 sm:col-span-3">
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700"
                >
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  autoComplete="given-name"
                  value={formData.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  className="p-4 mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                />
              </div>
              <div>
                <label
                  htmlFor="about"
                  className="block text-sm font-medium text-gray-700"
                >
                  About yourself
                </label>
                <div className="mt-1">
                  <textarea
                    id="about"
                    name="about"
                    rows={3}
                    className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm placeholder-slate-400"
                    placeholder="I am an astronaut"
                    maxLength={100}
                    value={formData.about}
                    onChange={(e) => handleChange("about", e.target.value)}
                  />
                </div>
              </div>
              <div className="flex-grow col-span-6 sm:col-span-3">
                <label
                  htmlFor="photo-url"
                  className="block text-sm font-medium text-gray-700"
                >
                  Photo Url
                </label>
                <input
                  type="text"
                  name="photo-url"
                  id="photo-url"
                  className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  value={formData.photoUrl}
                  onChange={(e) => handleChange("photoUrl", e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const splitLine = () => {
    return (
      <div className="hidden sm:block" aria-hidden="true">
        <div className="py-5">
          <div className="border-t border-gray-200"></div>
        </div>
      </div>
    );
  };

  return (
    <div className="h-screen grid grid-cols-3">
      {/* Left Form Section */}
      <div className="col-span-2 h-screen flex flex-col bg-slate-100 flex-1 overflow-y-auto p-8">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((item, idx) => (
          <div key={idx}>
            {idx !== 0 && splitLine()}
            {categoryBlock()}
          </div>
        ))}
      </div>

      <div className="h-screen grid place-items-center">
        <div className="h-[800px] w-[370px] overflow-y-auto rounded-[3rem] ring-8 ring-slate-800 overflow-hidden">
          <div className="w-full h-full overflow-y-auto p-6">
            <div className="text-center text-gray-400 mt-20">
              <p className="text-sm">预览区域</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
