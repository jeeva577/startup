"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Briefcase,
  CheckCircle2,
  FolderKanban,
  Globe,
  Inbox,
  Loader2,
  LogOut,
  MessageSquareQuote,
  Plus,
  Save,
  Trash2,
} from "lucide-react";
import type {
  CmsDatabase,
  EnquiryStatus,
  PortfolioCategory,
  PortfolioProject,
  TestimonialItem,
} from "@/lib/types";

type AdminTab =
  | "enquiries"
  | "site"
  | "services"
  | "portfolio"
  | "testimonials";

const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  "Branding",
  "Web Development",
  "Social Media",
  "3D Visualization",
  "Digital Marketing",
];

const STATUS_BADGE: Record<EnquiryStatus, string> = {
  new: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 border-indigo-500/30",
  in_review:
    "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30",
  replied:
    "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
  archived:
    "bg-slate-500/15 text-slate-600 dark:text-slate-400 border-slate-500/30",
};

export function AdminDashboard({
  initialData,
  adminEmail,
}: {
  initialData: CmsDatabase;
  adminEmail: string;
}) {
  const router = useRouter();
  const [cms, setCms] = useState<CmsDatabase>(initialData);
  const [activeTab, setActiveTab] = useState<AdminTab>("enquiries");
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleSaveCms = async () => {
    setSaving(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/admin/cms", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          site: cms.site,
          services: cms.services,
          portfolio: cms.portfolio,
          testimonials: cms.testimonials,
        }),
      });
      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!res.ok || !data?.ok) {
        setFeedback({
          type: "error",
          text: data?.error || "Failed to save CMS updates.",
        });
      } else {
        setFeedback({
          type: "success",
          text: "All website content saved and published.",
        });
        router.refresh();
      }
    } catch {
      setFeedback({
        type: "error",
        text: "Network error while saving CMS updates.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleEnquiryStatus = async (id: string, status: EnquiryStatus) => {
    const res = await fetch("/api/admin/enquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      setCms((prev) => ({
        ...prev,
        enquiries: prev.enquiries.map((item) =>
          item.id === id ? { ...item, status } : item
        ),
      }));
    }
  };

  const handleDeleteEnquiry = async (id: string) => {
    const res = await fetch(
      `/api/admin/enquiries?id=${encodeURIComponent(id)}`,
      { method: "DELETE" }
    );
    if (res.ok) {
      setCms((prev) => ({
        ...prev,
        enquiries: prev.enquiries.filter((item) => item.id !== id),
      }));
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    router.refresh();
  };

  const addPortfolioProject = () => {
    const newProject: PortfolioProject = {
      id: `proj-${Date.now()}`,
      title: "New Studio Project",
      category: "Web Development",
      summary: "Describe the project scope and outcome.",
      challenge: "Describe the client challenge.",
      solution: "Describe the architecture and creative solution.",
      deliverables: ["UI/UX Design", "Development"],
      tools: ["Next.js", "TypeScript"],
      image: "/images/web-dev-showcase.jpg",
      isDemo: true,
      featured: false,
      year: "2026",
    };
    setCms((prev) => ({
      ...prev,
      portfolio: [newProject, ...prev.portfolio],
    }));
  };

  const addTestimonial = () => {
    const next: TestimonialItem = {
      id: `test-${Date.now()}`,
      quote: "Add verified client feedback here.",
      authorName: "Client Name",
      authorRole: "Title",
      company: "Company Name",
      isPlaceholder: false,
    };
    setCms((prev) => ({
      ...prev,
      testimonials: [next, ...prev.testimonials],
    }));
  };

  const tabs: { id: AdminTab; label: string; icon: React.ReactNode; count?: number }[] = [
    {
      id: "enquiries",
      label: "Enquiries",
      icon: <Inbox className="h-4 w-4" />,
      count: cms.enquiries.length,
    },
    {
      id: "site",
      label: "Site & Team",
      icon: <Globe className="h-4 w-4" />,
    },
    {
      id: "services",
      label: "Services",
      icon: <Briefcase className="h-4 w-4" />,
      count: cms.services.length,
    },
    {
      id: "portfolio",
      label: "Portfolio",
      icon: <FolderKanban className="h-4 w-4" />,
      count: cms.portfolio.length,
    },
    {
      id: "testimonials",
      label: "Testimonials",
      icon: <MessageSquareQuote className="h-4 w-4" />,
      count: cms.testimonials.length,
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl border border-slate-200 dark:border-white/10 bg-white/85 dark:bg-[#0B0E17] p-6">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-cyan-300">
            Authenticated Session · {adminEmail}
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-bold mt-1">
            Studio Admin & CMS
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {activeTab !== "enquiries" && (
            <button
              type="button"
              onClick={handleSaveCms}
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 px-5 py-2.5 text-sm font-semibold text-white cursor-pointer"
            >
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              Save CMS Changes
            </button>
          )}
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-white/15 px-4 py-2.5 text-sm font-medium hover:border-rose-500/40 hover:text-rose-500 transition-colors cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </div>

      {feedback && (
        <div
          className={`flex items-center gap-2.5 rounded-2xl border p-4 text-sm ${
            feedback.type === "success"
              ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-200"
              : "border-rose-500/35 bg-rose-500/10 text-rose-700 dark:text-rose-200"
          }`}
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{feedback.text}</span>
        </div>
      )}

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-white/10 pb-4">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all cursor-pointer ${
              activeTab === tab.id
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/20"
                : "border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/5 text-slate-600 dark:text-slate-300"
            }`}
          >
            {tab.icon}
            {tab.label}
            {typeof tab.count === "number" && (
              <span className="rounded-full bg-black/15 dark:bg-white/15 px-2 py-0.5 text-xs">
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Tab 1: Enquiries */}
      {activeTab === "enquiries" && (
        <div className="space-y-4">
          {cms.enquiries.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-300 dark:border-white/15 p-12 text-center text-sm text-slate-500 dark:text-slate-400">
              No contact enquiries received yet. Submissions from{" "}
              <code>/contact</code> will appear here automatically.
            </div>
          ) : (
            cms.enquiries.map((enq) => (
              <div
                key={enq.id}
                className="rounded-3xl border border-slate-200 dark:border-white/10 bg-white/85 dark:bg-[#0B0E17] p-6 space-y-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-lg font-bold">
                        {enq.name}
                      </h3>
                      {enq.company && (
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          ({enq.company})
                        </span>
                      )}
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] uppercase ${
                          STATUS_BADGE[enq.status]
                        }`}
                      >
                        {enq.status.replace("_", " ")}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      {enq.email} · {enq.phone} · {enq.service}
                      {enq.budget ? ` · Budget: ${enq.budget}` : ""}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      aria-label={`Status for ${enq.name}`}
                      value={enq.status}
                      onChange={(e) =>
                        handleEnquiryStatus(
                          enq.id,
                          e.target.value as EnquiryStatus
                        )
                      }
                      className="rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-[#111626] px-3 py-1.5 text-xs"
                    >
                      <option value="new">New</option>
                      <option value="in_review">In Review</option>
                      <option value="replied">Replied</option>
                      <option value="archived">Archived</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => handleDeleteEnquiry(enq.id)}
                      aria-label={`Delete enquiry from ${enq.name}`}
                      className="rounded-xl border border-rose-500/25 p-2 text-rose-500 hover:bg-rose-500/10 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300 whitespace-pre-wrap rounded-2xl bg-slate-50 dark:bg-white/[0.03] p-4 border border-slate-200/70 dark:border-white/5">
                  {enq.description}
                </p>

                <div className="flex flex-wrap items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  <span>ID: {enq.id}</span>
                  <span>
                    Received: {new Date(enq.createdAt).toLocaleString()} ·
                    Delivery: {enq.emailDelivery}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab 2: Site Content & Team */}
      {activeTab === "site" && (
        <div className="space-y-8">
          <div className="rounded-3xl border border-slate-200 dark:border-white/10 bg-white/85 dark:bg-[#0B0E17] p-6 space-y-5">
            <h2 className="font-display text-xl font-bold">
              Brand Identity & Contact Settings
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-1.5 text-xs font-medium">
                <span>Brand Name</span>
                <input
                  value={cms.site.brandName}
                  onChange={(e) =>
                    setCms((p) => ({
                      ...p,
                      site: { ...p.site, brandName: e.target.value },
                    }))
                  }
                  className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 px-3.5 py-2.5 text-sm"
                />
              </label>
              <label className="space-y-1.5 text-xs font-medium">
                <span>Tagline</span>
                <input
                  value={cms.site.brandTagline}
                  onChange={(e) =>
                    setCms((p) => ({
                      ...p,
                      site: { ...p.site, brandTagline: e.target.value },
                    }))
                  }
                  className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 px-3.5 py-2.5 text-sm"
                />
              </label>
              <label className="space-y-1.5 text-xs font-medium">
                <span>Contact Email</span>
                <input
                  value={cms.site.contactEmail}
                  onChange={(e) =>
                    setCms((p) => ({
                      ...p,
                      site: { ...p.site, contactEmail: e.target.value },
                    }))
                  }
                  className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 px-3.5 py-2.5 text-sm"
                />
              </label>
              <label className="space-y-1.5 text-xs font-medium">
                <span>Contact Phone</span>
                <input
                  value={cms.site.contactPhone}
                  onChange={(e) =>
                    setCms((p) => ({
                      ...p,
                      site: { ...p.site, contactPhone: e.target.value },
                    }))
                  }
                  className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 px-3.5 py-2.5 text-sm"
                />
              </label>
              <label className="space-y-1.5 text-xs font-medium">
                <span>WhatsApp Number (digits only)</span>
                <input
                  value={cms.site.whatsappNumber}
                  onChange={(e) =>
                    setCms((p) => ({
                      ...p,
                      site: { ...p.site, whatsappNumber: e.target.value },
                    }))
                  }
                  className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 px-3.5 py-2.5 text-sm"
                />
              </label>
              <label className="space-y-1.5 text-xs font-medium">
                <span>Location</span>
                <input
                  value={cms.site.location}
                  onChange={(e) =>
                    setCms((p) => ({
                      ...p,
                      site: { ...p.site, location: e.target.value },
                    }))
                  }
                  className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 px-3.5 py-2.5 text-sm"
                />
              </label>
            </div>

            <label className="block space-y-1.5 text-xs font-medium">
              <span>Hero Headline</span>
              <input
                value={cms.site.heroHeadline}
                onChange={(e) =>
                  setCms((p) => ({
                    ...p,
                    site: { ...p.site, heroHeadline: e.target.value },
                  }))
                }
                className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 px-3.5 py-2.5 text-sm"
              />
            </label>

            <label className="block space-y-1.5 text-xs font-medium">
              <span>Hero Subheadline</span>
              <textarea
                rows={2}
                value={cms.site.heroSubheadline}
                onChange={(e) =>
                  setCms((p) => ({
                    ...p,
                    site: { ...p.site, heroSubheadline: e.target.value },
                  }))
                }
                className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 px-3.5 py-2.5 text-sm"
              />
            </label>

            <label className="block space-y-1.5 text-xs font-medium">
              <span>Company Introduction</span>
              <textarea
                rows={3}
                value={cms.site.companyIntro}
                onChange={(e) =>
                  setCms((p) => ({
                    ...p,
                    site: { ...p.site, companyIntro: e.target.value },
                  }))
                }
                className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 px-3.5 py-2.5 text-sm"
              />
            </label>
          </div>

          {/* Editable Team Profiles */}
          <div className="rounded-3xl border border-slate-200 dark:border-white/10 bg-white/85 dark:bg-[#0B0E17] p-6 space-y-4">
            <h2 className="font-display text-xl font-bold">Team Profiles</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {cms.site.team.map((member, idx) => (
                <div
                  key={member.id}
                  className="rounded-2xl border border-slate-200 dark:border-white/10 p-4 space-y-3"
                >
                  <input
                    value={member.name}
                    onChange={(e) =>
                      setCms((p) => {
                        const team = [...p.site.team];
                        team[idx] = { ...member, name: e.target.value };
                        return { ...p, site: { ...p.site, team } };
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 px-3 py-2 text-sm font-semibold"
                  />
                  <input
                    value={member.role}
                    onChange={(e) =>
                      setCms((p) => {
                        const team = [...p.site.team];
                        team[idx] = { ...member, role: e.target.value };
                        return { ...p, site: { ...p.site, team } };
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 px-3 py-2 text-xs"
                  />
                  <textarea
                    rows={2}
                    value={member.bio}
                    onChange={(e) =>
                      setCms((p) => {
                        const team = [...p.site.team];
                        team[idx] = { ...member, bio: e.target.value };
                        return { ...p, site: { ...p.site, team } };
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 px-3 py-2 text-xs"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Services */}
      {activeTab === "services" && (
        <div className="space-y-5">
          {cms.services.map((svc, idx) => (
            <div
              key={svc.id}
              className="rounded-3xl border border-slate-200 dark:border-white/10 bg-white/85 dark:bg-[#0B0E17] p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase text-indigo-600 dark:text-cyan-300">
                  {svc.code} · /{svc.slug}
                </span>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-1 text-xs font-medium">
                  <span>Service Title</span>
                  <input
                    value={svc.title}
                    onChange={(e) =>
                      setCms((p) => {
                        const services = [...p.services];
                        services[idx] = { ...svc, title: e.target.value };
                        return { ...p, services };
                      })
                    }
                    className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 px-3 py-2 text-sm"
                  />
                </label>
                <label className="space-y-1 text-xs font-medium">
                  <span>Tagline</span>
                  <input
                    value={svc.tagline}
                    onChange={(e) =>
                      setCms((p) => {
                        const services = [...p.services];
                        services[idx] = { ...svc, tagline: e.target.value };
                        return { ...p, services };
                      })
                    }
                    className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 px-3 py-2 text-sm"
                  />
                </label>
              </div>
              <label className="block space-y-1 text-xs font-medium">
                <span>Short Description</span>
                <textarea
                  rows={2}
                  value={svc.shortDescription}
                  onChange={(e) =>
                    setCms((p) => {
                      const services = [...p.services];
                      services[idx] = {
                        ...svc,
                        shortDescription: e.target.value,
                      };
                      return { ...p, services };
                    })
                  }
                  className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 px-3 py-2 text-sm"
                />
              </label>
              <label className="block space-y-1 text-xs font-medium">
                <span>Deliverables (comma separated)</span>
                <input
                  value={svc.deliverables.join(", ")}
                  onChange={(e) =>
                    setCms((p) => {
                      const services = [...p.services];
                      services[idx] = {
                        ...svc,
                        deliverables: e.target.value
                          .split(",")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      };
                      return { ...p, services };
                    })
                  }
                  className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 px-3 py-2 text-xs font-mono"
                />
              </label>
            </div>
          ))}
        </div>
      )}

      {/* Tab 4: Portfolio */}
      {activeTab === "portfolio" && (
        <div className="space-y-5">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={addPortfolioProject}
              className="inline-flex items-center gap-2 rounded-xl border border-indigo-500/35 bg-indigo-500/10 px-4 py-2 text-sm font-semibold text-indigo-600 dark:text-cyan-300 cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Add Portfolio Project
            </button>
          </div>

          {cms.portfolio.map((proj, idx) => (
            <div
              key={proj.id}
              className="rounded-3xl border border-slate-200 dark:border-white/10 bg-white/85 dark:bg-[#0B0E17] p-6 space-y-4"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs text-slate-500">
                  {proj.id}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setCms((p) => ({
                      ...p,
                      portfolio: p.portfolio.filter((x) => x.id !== proj.id),
                    }))
                  }
                  className="inline-flex items-center gap-1 rounded-lg border border-rose-500/25 px-3 py-1 text-xs text-rose-500 hover:bg-rose-500/10 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <label className="space-y-1 text-xs font-medium">
                  <span>Project Title</span>
                  <input
                    value={proj.title}
                    onChange={(e) =>
                      setCms((p) => {
                        const portfolio = [...p.portfolio];
                        portfolio[idx] = { ...proj, title: e.target.value };
                        return { ...p, portfolio };
                      })
                    }
                    className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 px-3 py-2 text-sm"
                  />
                </label>
                <label className="space-y-1 text-xs font-medium">
                  <span>Category</span>
                  <select
                    value={proj.category}
                    onChange={(e) =>
                      setCms((p) => {
                        const portfolio = [...p.portfolio];
                        portfolio[idx] = {
                          ...proj,
                          category: e.target.value as PortfolioCategory,
                        };
                        return { ...p, portfolio };
                      })
                    }
                    className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-[#111626] px-3 py-2 text-sm"
                  >
                    {PORTFOLIO_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="space-y-1 text-xs font-medium">
                  <span>Image Path</span>
                  <input
                    value={proj.image}
                    onChange={(e) =>
                      setCms((p) => {
                        const portfolio = [...p.portfolio];
                        portfolio[idx] = { ...proj, image: e.target.value };
                        return { ...p, portfolio };
                      })
                    }
                    className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 px-3 py-2 text-xs font-mono"
                  />
                </label>
              </div>

              <label className="block space-y-1 text-xs font-medium">
                <span>Summary</span>
                <textarea
                  rows={2}
                  value={proj.summary}
                  onChange={(e) =>
                    setCms((p) => {
                      const portfolio = [...p.portfolio];
                      portfolio[idx] = { ...proj, summary: e.target.value };
                      return { ...p, portfolio };
                    })
                  }
                  className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 px-3 py-2 text-sm"
                />
              </label>

              <label className="inline-flex items-center gap-2 text-xs font-medium cursor-pointer">
                <input
                  type="checkbox"
                  checked={proj.isDemo}
                  onChange={(e) =>
                    setCms((p) => {
                      const portfolio = [...p.portfolio];
                      portfolio[idx] = { ...proj, isDemo: e.target.checked };
                      return { ...p, portfolio };
                    })
                  }
                />
                Mark as Sample / Demo Concept
              </label>
            </div>
          ))}
        </div>
      )}

      {/* Tab 5: Testimonials */}
      {activeTab === "testimonials" && (
        <div className="space-y-5">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={addTestimonial}
              className="inline-flex items-center gap-2 rounded-xl border border-indigo-500/35 bg-indigo-500/10 px-4 py-2 text-sm font-semibold text-indigo-600 dark:text-cyan-300 cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Add Testimonial
            </button>
          </div>

          {cms.testimonials.map((t, idx) => (
            <div
              key={t.id}
              className="rounded-3xl border border-slate-200 dark:border-white/10 bg-white/85 dark:bg-[#0B0E17] p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <label className="inline-flex items-center gap-2 text-xs font-medium cursor-pointer">
                  <input
                    type="checkbox"
                    checked={t.isPlaceholder}
                    onChange={(e) =>
                      setCms((p) => {
                        const testimonials = [...p.testimonials];
                        testimonials[idx] = {
                          ...t,
                          isPlaceholder: e.target.checked,
                        };
                        return { ...p, testimonials };
                      })
                    }
                  />
                  Show &quot;Editable Demo Slot&quot; Badge
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setCms((p) => ({
                      ...p,
                      testimonials: p.testimonials.filter((x) => x.id !== t.id),
                    }))
                  }
                  className="inline-flex items-center gap-1 rounded-lg border border-rose-500/25 px-3 py-1 text-xs text-rose-500 hover:bg-rose-500/10 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
              </div>

              <textarea
                rows={2}
                value={t.quote}
                onChange={(e) =>
                  setCms((p) => {
                    const testimonials = [...p.testimonials];
                    testimonials[idx] = { ...t, quote: e.target.value };
                    return { ...p, testimonials };
                  })
                }
                className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 px-3 py-2 text-sm"
              />

              <div className="grid gap-3 sm:grid-cols-3">
                <input
                  value={t.authorName}
                  onChange={(e) =>
                    setCms((p) => {
                      const testimonials = [...p.testimonials];
                      testimonials[idx] = { ...t, authorName: e.target.value };
                      return { ...p, testimonials };
                    })
                  }
                  placeholder="Author Name"
                  className="rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 px-3 py-2 text-xs"
                />
                <input
                  value={t.authorRole}
                  onChange={(e) =>
                    setCms((p) => {
                      const testimonials = [...p.testimonials];
                      testimonials[idx] = { ...t, authorRole: e.target.value };
                      return { ...p, testimonials };
                    })
                  }
                  placeholder="Role"
                  className="rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 px-3 py-2 text-xs"
                />
                <input
                  value={t.company}
                  onChange={(e) =>
                    setCms((p) => {
                      const testimonials = [...p.testimonials];
                      testimonials[idx] = { ...t, company: e.target.value };
                      return { ...p, testimonials };
                    })
                  }
                  placeholder="Company"
                  className="rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 px-3 py-2 text-xs"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
