"use client";

import React, { useState, use } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useLanguage } from "@/context/LanguageContext";
import { getCourseById, CourseDetail } from "@/data/coursesData";
import { motion } from "framer-motion";
import {
  Star,
  Users,
  Globe2,
  CheckCircle2,
  ArrowRight,
  BookOpen,
  LayoutGrid,
  UserCheck,
  Award,
  ChevronDown,
  MessageCircle,
  Check,
  Search,
  X,
  Layers,
  ListChecks,
  User
} from "lucide-react";

export default function CourseDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { language } = useLanguage();
  const isEn = language === "en";

  const course: CourseDetail = getCourseById(id);
  const [activeTab, setActiveTab] = useState<"overview" | "curriculum" | "instructor">("overview");
  const [moduleSearch, setModuleSearch] = useState("");
  const [expandedModules, setExpandedModules] = useState<number[]>(() =>
    course.curriculum.length > 0 ? [course.curriculum[0].moduleNumber] : []
  );

  const toggleModule = (moduleNumber: number) => {
    setExpandedModules((prev) =>
      prev.includes(moduleNumber)
        ? prev.filter((n) => n !== moduleNumber)
        : [...prev, moduleNumber]
    );
  };

  const allExpanded =
    course.curriculum.length > 0 &&
    expandedModules.length === course.curriculum.length;

  const toggleAllModules = () => {
    if (allExpanded) {
      setExpandedModules([]);
    } else {
      setExpandedModules(course.curriculum.map((m) => m.moduleNumber));
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col font-sans text-slate-800">
      <Header />

      {/* Main Container */}
      <main className="flex-grow pt-0 pb-20">
        
        {/* TOP HERO HEADER WITH GRID PATTERN */}
        <div className="relative bg-gradient-to-b from-[#e8f7f0]/60 via-[#f2faf6]/40 to-slate-50/50 border-b border-emerald-100/60 pb-10 pt-5 sm:pt-6">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(0,135,68,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,135,68,0.03)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none"></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Breadcrumbs */}
            <nav className="flex items-center space-x-2 text-xs text-slate-500 mb-6 font-medium">
              <Link href="/" className="hover:text-[#008744] transition-colors">
                {isEn ? "Home" : "হোম"}
              </Link>
              <span>/</span>
              <Link href="/courses" className="hover:text-[#008744] transition-colors">
                {isEn ? "Courses" : "কোর্সসমূহ"}
              </Link>
              <span>/</span>
              <span className="text-slate-800 font-semibold truncate max-w-[200px]">
                {course.title[isEn ? "en" : "bn"]}
              </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* TOP HEADER LEFT DETAILS */}
              <div className="lg:col-span-8 space-y-5">
                
                {/* Badges Row */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="bg-[#008744] text-white text-[11px] font-black uppercase tracking-wider px-3 py-1 rounded-md shadow-xs">
                    {course.badge[isEn ? "en" : "bn"]}
                  </span>
                  <span className="bg-white/90 text-slate-700 border border-slate-200 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-md shadow-2xs">
                    {course.mode[isEn ? "en" : "bn"]}
                  </span>
                </div>

                {/* Main Course Title */}
                <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-[42px] font-black text-slate-900 tracking-tight leading-[1.18]">
                  {course.title[isEn ? "en" : "bn"]}
                </h1>

                {/* Subtitle / Description */}
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-3xl">
                  {course.overview[isEn ? "en" : "bn"]}
                </p>

                {/* Meta Cards Row (Ratings, Enrolled, Languages) */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  
                  {/* Rating Badge */}
                  <div className="bg-amber-500/10 border border-amber-500/20 px-3.5 py-2 rounded-xl flex items-center space-x-1.5 text-xs font-bold text-amber-800 shadow-2xs">
                    <div className="flex items-center text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} className="fill-amber-400" />
                      ))}
                    </div>
                    <span>{course.rating}</span>
                    <span className="text-slate-400 font-normal">({course.ratingsCount} {isEn ? "ratings" : "রেটিং"})</span>
                  </div>

                  {/* Enrolled Badge */}
                  <div className="bg-emerald-50 border border-emerald-200/80 px-3.5 py-2 rounded-xl flex items-center space-x-2 text-xs font-bold text-[#008744] shadow-2xs">
                    <Users size={15} />
                    <span>{course.enrolledCount} {isEn ? "students enrolled" : "শিক্ষার্থী এনরোল করেছেন"}</span>
                  </div>

                  {/* Language Badge */}
                  <div className="bg-purple-50 border border-purple-200/80 px-3.5 py-2 rounded-xl flex items-center space-x-2 text-xs font-bold text-purple-700 shadow-2xs">
                    <Globe2 size={15} />
                    <span>{course.languages[isEn ? "en" : "bn"]}</span>
                  </div>
                </div>

                {/* Instructor Capsule */}
                <div className="pt-2">
                  <div className="inline-flex items-center space-x-2 bg-white border border-slate-200/90 rounded-full pl-1.5 pr-4 py-1.5 shadow-2xs">
                    {course.instructor.image && !course.instructor.image.includes("default-avatar") ? (
                      <div className="w-6 h-6 rounded-full overflow-hidden border border-emerald-300 flex-shrink-0 flex items-center justify-center">
                        <img
                          src={course.instructor.image}
                          alt={course.instructor.name}
                          className="w-full h-full object-cover object-top scale-125 transform"
                        />
                      </div>
                    ) : (
                      <span className="w-6 h-6 rounded-full bg-emerald-50 text-[#008744] flex items-center justify-center text-xs flex-shrink-0">
                        <User size={12} />
                      </span>
                    )}
                    <span className="text-xs text-slate-500 font-medium">
                      {isEn ? "Instructed by" : "ইনস্ট্রাক্টর:"}
                    </span>
                    <span className="text-xs font-bold text-slate-900 flex items-center gap-1">
                      {course.instructor.name}
                      {course.instructor.verified && (
                        <CheckCircle2 size={14} className="text-[#008744] fill-emerald-100" />
                      )}
                    </span>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </div>

        {/* MAIN 2-COLUMN SECTION: CONTENT TABS + STICKY SIDEBAR */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* LEFT COLUMN: TABS & DETAILS (8 COLS ON LG) */}
            <div className="lg:col-span-8 min-w-0 space-y-6">
              
              {/* TABS NAVIGATION BAR */}
              <div className="bg-white border border-slate-200/80 rounded-2xl p-1 sm:p-1.5 grid grid-cols-3 gap-1 sm:gap-1.5 shadow-2xs">
                
                <button
                  onClick={() => setActiveTab("overview")}
                  className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 py-2.5 sm:py-3 px-1.5 sm:px-4 rounded-xl text-[11px] sm:text-sm font-bold transition-all cursor-pointer min-w-0 leading-tight text-center ${
                    activeTab === "overview"
                      ? "bg-[#008744] text-white shadow-md shadow-emerald-700/20"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  <LayoutGrid size={16} className="flex-shrink-0" />
                  <span className="sm:hidden truncate max-w-full">{isEn ? "Overview" : "ওভারভিউ"}</span>
                  <span className="hidden sm:inline">{isEn ? "Course Overview" : "কোর্স ওভারভিউ"}</span>
                </button>

                <button
                  onClick={() => setActiveTab("curriculum")}
                  className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 py-2.5 sm:py-3 px-1.5 sm:px-4 rounded-xl text-[11px] sm:text-sm font-bold transition-all cursor-pointer min-w-0 leading-tight text-center ${
                    activeTab === "curriculum"
                      ? "bg-[#008744] text-white shadow-md shadow-emerald-700/20"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  <BookOpen size={16} className="flex-shrink-0" />
                  <span className="truncate max-w-full">{isEn ? "Curriculum" : "কারিকুলাম"}</span>
                </button>

                <button
                  onClick={() => setActiveTab("instructor")}
                  className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 py-2.5 sm:py-3 px-1.5 sm:px-4 rounded-xl text-[11px] sm:text-sm font-bold transition-all cursor-pointer min-w-0 leading-tight text-center ${
                    activeTab === "instructor"
                      ? "bg-[#008744] text-white shadow-md shadow-emerald-700/20"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  <UserCheck size={16} className="flex-shrink-0" />
                  <span className="truncate max-w-full">{isEn ? "Instructor" : "ইনস্ট্রাক্টর"}</span>
                </button>

              </div>

              {/* TAB CONTENT 1: COURSE OVERVIEW */}
              {activeTab === "overview" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-8"
                >
                  {/* Section: Course Details */}
                  <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-2xs space-y-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-1.5 h-6 bg-[#008744] rounded-full"></div>
                      <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                        {isEn ? "Course Details" : "কোর্স ডিটেইলস"}
                      </h2>
                    </div>

                    <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                      {course.fullDescription[isEn ? "en" : "bn"]}
                    </p>
                  </div>

                  {/* Section: Core Value Proposition */}
                  <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-2xs space-y-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-1.5 h-6 bg-[#DE1F26] rounded-full"></div>
                      <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                        {isEn ? "Core Value Proposition" : "কোরের বিশেষ বৈশিষ্ট্যসমূহ"}
                      </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {course.coreValues.map((item) => (
                        <div
                          key={item.id}
                          className="p-5 rounded-2xl bg-gradient-to-br from-slate-50 to-emerald-50/30 border border-slate-200/70 hover:border-emerald-300 transition-all space-y-2 group"
                        >
                          <div className="w-10 h-10 rounded-xl bg-[#008744]/10 text-[#008744] flex items-center justify-center group-hover:scale-110 transition-transform">
                            <CheckCircle2 size={20} />
                          </div>
                          <h3 className="font-bold text-slate-900 text-base">
                            {item.title[isEn ? "en" : "bn"]}
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                            {item.desc[isEn ? "en" : "bn"]}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Section: Learning Outcomes */}
                  <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-2xs space-y-5">
                    <div className="flex items-center space-x-3">
                      <div className="w-1.5 h-6 bg-[#008744] rounded-full"></div>
                      <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                        {isEn ? "What You Will Learn" : "আপনি যা যা শিখবেন"}
                      </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {course.learningOutcomes.map((outcome, idx) => (
                        <div key={idx} className="flex items-start space-x-3 p-3 rounded-xl bg-slate-50/80 border border-slate-100">
                          <Check className="text-[#008744] w-5 h-5 flex-shrink-0 mt-0.5" />
                          <span className="text-xs sm:text-sm font-semibold text-slate-700">
                            {outcome[isEn ? "en" : "bn"]}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Section: Software & Tools You'll Use */}
                  {course.toolsUsed && course.toolsUsed.length > 0 && (
                    <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-2xs space-y-6">
                      <div className="flex items-center space-x-3">
                        <div className="w-1.5 h-6 bg-[#008744] rounded-full"></div>
                        <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                          {isEn ? "Software & Tools You'll Use" : "যে সফটওয়্যার ও টুলসগুলো শিখবেন"}
                        </h2>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {course.toolsUsed.map((group, idx) => (
                          <div
                            key={idx}
                            className="p-4 sm:p-5 rounded-2xl bg-slate-50/80 border border-slate-200/70 space-y-2.5"
                          >
                            <h3 className="text-sm sm:text-base font-bold text-slate-900">
                              {group.category[isEn ? "en" : "bn"]}
                            </h3>
                            <ul className="space-y-1.5">
                              {group.items.map((item, i) => (
                                <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600">
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#008744] mt-1.5 flex-shrink-0" />
                                  <span>{item[isEn ? "en" : "bn"]}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Section: Who Can Enroll */}
                  {course.whoCanEnroll && course.whoCanEnroll.length > 0 && (
                    <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-2xs space-y-6">
                      <div className="flex items-center space-x-3">
                        <div className="w-1.5 h-6 bg-[#DE1F26] rounded-full"></div>
                        <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                          {isEn ? "Who Can Enroll?" : "কারা এই কোর্সটি করতে পারবেন?"}
                        </h2>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {course.whoCanEnroll.map((group, idx) => (
                          <div
                            key={idx}
                            className="p-4 sm:p-5 rounded-2xl bg-slate-50/80 border border-slate-200/70 space-y-2.5"
                          >
                            <h3 className="text-sm sm:text-base font-bold text-slate-900">
                              {group.category[isEn ? "en" : "bn"]}
                            </h3>
                            <ul className="space-y-1.5">
                              {group.items.map((item, i) => (
                                <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600">
                                  <CheckCircle2 size={14} className="text-[#008744] mt-0.5 flex-shrink-0" />
                                  <span>{item[isEn ? "en" : "bn"]}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Section: Career Opportunities */}
                  {course.careerOpportunities && course.careerOpportunities.length > 0 && (
                    <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-2xs space-y-6">
                      <div className="flex items-center space-x-3">
                        <div className="w-1.5 h-6 bg-[#008744] rounded-full"></div>
                        <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                          {isEn ? "Career Opportunities" : "ক্যারিয়ারের সুযোগসমূহ"}
                        </h2>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {course.careerOpportunities.map((group, idx) => (
                          <div
                            key={idx}
                            className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-slate-50 to-emerald-50/30 border border-slate-200/70 space-y-2.5"
                          >
                            <h3 className="text-sm sm:text-base font-bold text-slate-900">
                              {group.category[isEn ? "en" : "bn"]}
                            </h3>
                            <ul className="space-y-1.5">
                              {group.items.map((item, i) => (
                                <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600">
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#008744] mt-1.5 flex-shrink-0" />
                                  <span>{item[isEn ? "en" : "bn"]}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              )}

              {/* TAB CONTENT 2: CURRICULUM */}
              {activeTab === "curriculum" && (() => {
                const showSubList =
                  course.slug === "digital-marketing-with-seo" ||
                  course.slug === "advanced-graphic-design-with-freelancing" ||
                  course.slug === "microsoft-office-specialist";
                const totalSessions = course.curriculum.reduce(
                  (sum, m) => sum + (m.topics?.length || 0),
                  0
                );
                const query = moduleSearch.trim().toLowerCase();
                const filteredModules = showSubList && query
                  ? course.curriculum.filter((mod) => {
                      const inTitle =
                        mod.title.en.toLowerCase().includes(query) ||
                        mod.title.bn.toLowerCase().includes(query) ||
                        `module ${mod.moduleNumber}`.includes(query);
                      const inTopics = (mod.topics || []).some(
                        (t) =>
                          t.en.toLowerCase().includes(query) ||
                          t.bn.toLowerCase().includes(query)
                      );
                      return inTitle || inTopics;
                    })
                  : course.curriculum;

                const bnDigits = (n: number) =>
                  String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[Number(d)]);

                return (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-8 shadow-2xs space-y-6"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
                      <div>
                        <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                          {isEn ? "Course Modules" : "কোর্স মডিউলসমূহ"}
                        </h2>
                        <p className="text-xs sm:text-sm text-slate-500 mt-1">
                          {showSubList
                            ? isEn
                              ? `Structured into ${course.curriculum.length} modules & ${totalSessions} hands-on sessions`
                              : `${bnDigits(course.curriculum.length)}টি মডিউল ও ${bnDigits(totalSessions)}টি প্র্যাকটিক্যাল সেশনে সাজানো`
                            : `${course.curriculum.length} ${isEn ? "Comprehensive Modules" : "টি বিস্তৃত মডিউল"} • ${course.classesCount[isEn ? "en" : "bn"]}`}
                        </p>
                      </div>

                      {showSubList && (
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 bg-slate-100 px-3 py-1.5 rounded-lg">
                            <Layers size={14} className="text-[#008744]" />
                            {isEn ? `${course.curriculum.length} Modules` : `${bnDigits(course.curriculum.length)}টি মডিউল`}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 bg-slate-100 px-3 py-1.5 rounded-lg">
                            <ListChecks size={14} className="text-[#008744]" />
                            {isEn ? `${totalSessions} Sessions` : `${bnDigits(totalSessions)}টি সেশন`}
                          </span>
                          <button
                            type="button"
                            onClick={toggleAllModules}
                            className="text-xs font-bold text-[#008744] hover:text-[#007038] bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-200/80 px-3.5 py-1.5 rounded-lg transition-colors cursor-pointer"
                          >
                            {allExpanded
                              ? (isEn ? "Collapse All" : "সব বন্ধ করুন")
                              : (isEn ? "Expand All" : "সব খুলুন")}
                          </button>
                        </div>
                      )}
                    </div>

                    {showSubList ? (
                      <div className="space-y-4">
                        {/* Search bar for quick module/session lookup */}
                        <div className="relative">
                          <Search
                            size={16}
                            className="text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                          />
                          <input
                            type="text"
                            value={moduleSearch}
                            onChange={(e) => setModuleSearch(e.target.value)}
                            placeholder={
                              isEn
                                ? "Search modules or sessions (e.g. SEO, Facebook Ads, WordPress)..."
                                : "মডিউল বা সেশন খুঁজুন (যেমন: SEO, ফেসবুক অ্যাডস, ওয়ার্ডপ্রেস)..."
                            }
                            className="w-full pl-10 pr-9 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-[#008744] focus:ring-2 focus:ring-emerald-100 transition-all text-slate-800 placeholder:text-slate-400"
                          />
                          {moduleSearch && (
                            <button
                              type="button"
                              onClick={() => setModuleSearch("")}
                              aria-label={isEn ? "Clear search" : "সার্চ মুছুন"}
                              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 transition-colors cursor-pointer"
                            >
                              <X size={14} />
                            </button>
                          )}
                        </div>

                        {filteredModules.length === 0 ? (
                          <div className="text-center py-10 px-4 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                            <p className="text-sm font-medium text-slate-600">
                              {isEn
                                ? `No modules or sessions found for "${moduleSearch}"`
                                : `"${moduleSearch}" এর জন্য কোনো মডিউল বা সেশন পাওয়া যায়নি`}
                            </p>
                          </div>
                        ) : (
                          <div className="grid grid-cols-1 gap-3">
                            {filteredModules.map((mod) => {
                              const isExpanded =
                                Boolean(query) || expandedModules.includes(mod.moduleNumber);
                              const hasTopics = mod.topics && mod.topics.length > 0;

                              return (
                                <div
                                  key={mod.moduleNumber}
                                  className={`rounded-2xl overflow-hidden bg-white transition-all duration-200 border ${
                                    isExpanded
                                      ? "border-emerald-300/90 shadow-sm ring-1 ring-emerald-100/80"
                                      : "border-slate-200/80 hover:border-emerald-200 shadow-2xs"
                                  }`}
                                >
                                  <button
                                    type="button"
                                    onClick={() => toggleModule(mod.moduleNumber)}
                                    className={`w-full group flex items-center justify-between gap-3 p-4 sm:px-5 sm:py-4 text-left transition-colors cursor-pointer ${
                                      isExpanded
                                        ? "bg-gradient-to-r from-emerald-50/80 via-emerald-50/40 to-white"
                                        : "bg-slate-50/70 hover:bg-emerald-50/30"
                                    }`}
                                    aria-expanded={isExpanded}
                                  >
                                    <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                                      <span
                                        className={`w-10 h-10 rounded-xl text-xs sm:text-sm font-black flex items-center justify-center flex-shrink-0 transition-all duration-200 ${
                                          isExpanded
                                            ? "bg-[#008744] text-white shadow-sm shadow-emerald-900/20"
                                            : "bg-[#008744]/10 text-[#008744] group-hover:bg-[#008744] group-hover:text-white"
                                        }`}
                                      >
                                        {String(mod.moduleNumber).padStart(2, "0")}
                                      </span>
                                      <div className="min-w-0">
                                        <span className="block text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#008744]/90">
                                          {isEn
                                            ? `Module ${mod.moduleNumber}`
                                            : `মডিউল ${bnDigits(mod.moduleNumber)}`}
                                        </span>
                                        <h3
                                          className={`font-bold text-sm sm:text-base leading-snug transition-colors ${
                                            isExpanded
                                              ? "text-slate-900"
                                              : "text-slate-800 group-hover:text-[#008744]"
                                          }`}
                                        >
                                          {mod.title[isEn ? "en" : "bn"]}
                                        </h3>
                                      </div>
                                    </div>

                                    <div className="flex items-center gap-2.5 flex-shrink-0">
                                      {hasTopics && (
                                        <span
                                          className={`hidden sm:inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold transition-colors ${
                                            isExpanded
                                              ? "bg-[#008744]/10 text-[#008744]"
                                              : "bg-white border border-slate-200/80 text-slate-600"
                                          }`}
                                        >
                                          {mod.duration[isEn ? "en" : "bn"]}
                                        </span>
                                      )}
                                      <ChevronDown
                                        size={18}
                                        className={`transition-transform duration-200 ${
                                          isExpanded
                                            ? "rotate-180 text-[#008744]"
                                            : "text-slate-400 group-hover:text-[#008744]"
                                        }`}
                                      />
                                    </div>
                                  </button>

                                  {isExpanded && hasTopics && (
                                    <div className="p-4 sm:p-5 bg-white border-t border-emerald-100/80">
                                      <ul className="grid grid-cols-1 gap-2.5">
                                        {mod.topics.map((topic, tIdx) => (
                                          <li
                                            key={tIdx}
                                            className="flex items-start gap-2.5 rounded-xl bg-slate-50/80 hover:bg-emerald-50/40 border border-slate-200/60 hover:border-emerald-200/70 px-3.5 py-2.5 transition-colors"
                                          >
                                            <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#008744]/10 text-[#008744] whitespace-nowrap flex-shrink-0 mt-0.5">
                                              {isEn
                                                ? `Session ${tIdx + 1}`
                                                : `সেশন ${bnDigits(tIdx + 1)}`}
                                            </span>
                                            <span className="text-xs sm:text-sm text-slate-700 leading-snug font-medium">
                                              {topic[isEn ? "en" : "bn"]}
                                            </span>
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 gap-3">
                        {course.curriculum.map((mod) => (
                          <div
                            key={mod.moduleNumber}
                            className="group flex items-center justify-between p-4 sm:p-5 bg-slate-50/70 hover:bg-emerald-50/30 border border-slate-200/80 hover:border-emerald-200/80 rounded-2xl transition-all duration-200"
                          >
                            <div className="flex items-center space-x-3.5 sm:space-x-4 pr-3 min-w-0">
                              <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#008744]/10 text-[#008744] text-xs sm:text-sm font-black flex items-center justify-center flex-shrink-0 group-hover:bg-[#008744] group-hover:text-white transition-colors duration-200 shadow-2xs">
                                #{mod.moduleNumber}
                              </span>
                              <div className="min-w-0">
                                <h3 className="font-bold text-slate-900 text-sm sm:text-base group-hover:text-[#008744] transition-colors">
                                  {mod.title[isEn ? "en" : "bn"]}
                                </h3>
                              </div>
                            </div>

                            <div className="flex-shrink-0">
                              <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-[11px] font-bold bg-white border border-slate-200/80 text-slate-600 group-hover:border-emerald-200 group-hover:text-[#008744] transition-colors shadow-2xs">
                                {isEn ? `Module ${mod.moduleNumber}` : `মডিউল ${mod.moduleNumber}`}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                );
              })()}

              {/* TAB CONTENT 3: INSTRUCTOR */}
              {activeTab === "instructor" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-2xs space-y-6"
                >
                  <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                    <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-gradient-to-b from-[#eaf8f4] to-[#edf9f6] border-2 border-[#aeead9] overflow-hidden flex items-center justify-center text-[#008744] shadow-md flex-shrink-0">
                      {course.instructor.image && !course.instructor.image.includes("default-avatar") ? (
                        <img
                          src={course.instructor.image}
                          alt={course.instructor.name}
                          className="w-full h-full object-cover object-top scale-120 transform"
                        />
                      ) : (
                        <User size={52} className="stroke-[1.5] text-[#008744]/75" />
                      )}
                    </div>

                    <div className="space-y-3 text-center sm:text-left flex-1">
                      <div>
                        <div className="flex items-center justify-center sm:justify-start gap-2">
                          <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                            {course.instructor.name}
                          </h2>
                          {course.instructor.verified && (
                            <CheckCircle2 size={18} className="text-[#008744] fill-emerald-100" />
                          )}
                        </div>
                        <p className="text-xs sm:text-sm font-bold text-[#008744] mt-0.5">
                          {course.instructor.designation[isEn ? "en" : "bn"]}
                        </p>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {course.instructor.bio[isEn ? "en" : "bn"]}
                      </p>

                      <div className="inline-flex items-center space-x-2 bg-slate-100 px-3 py-1 rounded-full text-xs font-semibold text-slate-700">
                        <Award size={14} className="text-[#008744]" />
                        <span>{course.instructor.experience}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* STUDENT REVIEWS SECTION */}
              <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-2xs space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-slate-900">
                    {isEn ? "Student Reviews & Ratings" : "শিক্ষার্থীদের মতামত ও রিভিউ"}
                  </h2>
                  <span className="text-xs font-bold text-[#008744] bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                    ★ {course.rating}.0 / 5.0
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {course.reviews.map((rev) => (
                    <div key={rev.id} className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/70 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2.5">
                          <div className="w-9 h-9 rounded-full bg-[#edf9f6] border border-[#aeead9] flex items-center justify-center text-[#008744] shrink-0 shadow-2xs">
                            <User size={18} className="stroke-[2]" />
                          </div>
                          <div>
                            <h4 className="text-xs sm:text-sm font-bold text-slate-900">{rev.name}</h4>
                            <p className="text-[10px] text-slate-500">{rev.role[isEn ? "en" : "bn"]}</p>
                          </div>
                        </div>
                        <div className="flex items-center text-amber-400">
                          {[...Array(rev.rating)].map((_, i) => (
                            <Star key={i} size={11} className="fill-amber-400" />
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed italic">
                        &ldquo;{rev.comment[isEn ? "en" : "bn"]}&rdquo;
                      </p>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* RIGHT COLUMN: STICKY SIDEBAR CARD (4 COLS ON LG) */}
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              
              <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl overflow-hidden lg:max-h-[calc(100vh-7rem)] lg:flex lg:flex-col">
                
                {/* Media Banner Thumbnail */}
                <div className="relative aspect-[16/9] max-h-48 w-full bg-slate-900 overflow-hidden group flex-shrink-0">
                  <img
                    src={course.image}
                    alt={course.title[isEn ? "en" : "bn"]}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Price & CTA Section */}
                <div
                  data-lenis-prevent
                  className="p-5 sm:p-6 space-y-4 lg:flex-1 lg:min-h-0 lg:overflow-y-auto lg:overscroll-contain"
                >
                  
                  {/* Price Row */}
                  <div className="flex items-baseline space-x-3">
                    <span className="text-3xl font-black text-slate-900">
                      {course.fee}
                    </span>
                    {course.originalFee && (
                      <span className="text-sm font-semibold text-slate-400 line-through">
                        {course.originalFee}
                      </span>
                    )}
                  </div>

                  {/* Main CTA Button - Direct WhatsApp Enrollment */}
                  <a
                    href={course.whatsappLink || `https://wa.me/8801995852964?text=${encodeURIComponent(isEn ? `Hello, I want to enroll in "${course.title.en}" course.` : `হ্যালো, আমি "${course.title.bn}" কোর্সে ভর্তি হতে চাই।`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-[#008744] via-emerald-600 to-[#056839] hover:from-[#007038] hover:to-[#04522d] text-white font-extrabold text-sm sm:text-base shadow-lg shadow-emerald-700/25 hover:shadow-xl hover:shadow-emerald-700/35 transition-all flex items-center justify-center space-x-2.5 cursor-pointer group"
                  >
                    <MessageCircle size={20} className="text-white fill-white/20 group-hover:scale-110 transition-transform" />
                    <span>{isEn ? "Enroll via WhatsApp" : "এই কোর্সে ভর্তি হন (WhatsApp)"}</span>
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </a>

                  <p className="text-[11px] text-center text-slate-500 font-medium">
                    {isEn ? "⚡ Instant 1-on-1 counselor admission assistance" : "⚡ সরাসরি হোয়াটসঅ্যাপে কাউন্সেলরের সাথে কথা বলে ভর্তি নিশ্চিত করুন"}
                  </p>

                  {/* Included Items Checklist */}
                  <div className="border-t border-slate-100 pt-4 space-y-3">
                    <h3 className="text-xs font-black uppercase text-slate-400 tracking-wider">
                      {isEn ? "What is Included:" : "কোর্সের সাথে যা যা পাবেন:"}
                    </h3>

                    <ul className="space-y-2.5 text-xs sm:text-sm font-semibold text-slate-700">
                      {course.includedItems.map((item, idx) => (
                        <li key={idx} className="flex items-start space-x-2.5">
                          <CheckCircle2 size={16} className="text-[#008744] flex-shrink-0 mt-0.5" />
                          <span>{item[isEn ? "en" : "bn"]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>

              </div>

            </div>

          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
}
