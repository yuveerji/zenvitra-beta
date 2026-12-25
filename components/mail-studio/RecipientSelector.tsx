"use client";

import React, { useState, useEffect } from "react";
import type { EmailRecipient } from "@/types/email";
import { Users, Filter, CheckCircle2, Search, ShieldAlert, Sparkles } from "lucide-react";

export function RecipientSelector({
  onSelectAudience,
  selectedRecipients,
}: {
  onSelectAudience: (recipients: EmailRecipient[]) => void;
  selectedRecipients: EmailRecipient[];
}) {
  const [audienceType, setAudienceType] = useState<string>("all");
  const [department, setDepartment] = useState<string>("all");
  const [search, setSearch] = useState<string>("");
  const [recipients, setRecipients] = useState<EmailRecipient[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRecipients() {
      setLoading(true);
      try {
        const queryParams = new URLSearchParams();
        if (audienceType !== "all") queryParams.set("audienceType", audienceType);
        if (department !== "all") queryParams.set("department", department);
        if (search) queryParams.set("q", search);

        const res = await fetch(`/api/mail/recipients?${queryParams.toString()}`);
        if (res.ok) {
          const data = await res.json();
          setRecipients(data.recipients || []);
        }
      } catch (err) {
        console.error("Failed to load recipients:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchRecipients();
  }, [audienceType, department, search]);

  const toggleSelectAll = () => {
    if (selectedRecipients.length === recipients.length) {
      onSelectAudience([]);
    } else {
      onSelectAudience(recipients);
    }
  };

  const toggleSelectOne = (r: EmailRecipient) => {
    const exists = selectedRecipients.some((item) => item.email === r.email);
    if (exists) {
      onSelectAudience(selectedRecipients.filter((item) => item.email !== r.email));
    } else {
      onSelectAudience([...selectedRecipients, r]);
    }
  };

  return (
    <div className="bg-[#171821] border border-[#2B2C37] rounded-xl p-5 space-y-5 text-xs text-[#DDD8CE]">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-[#252631]">
        <div>
          <h3 className="text-sm font-bold text-[#F4EAD8] font-serif flex items-center gap-2">
            <Users className="w-4 h-4 text-[#D8BD83]" />
            Recipient Target Audience
          </h3>
          <p className="text-[11px] text-[#8A857D] mt-0.5">
            Select verified conference participants, Secretariat officers, or Executive Board chairs.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3 py-1.5 rounded-lg bg-[#20212B] border border-[#30313E] font-mono text-[11px] text-[#D8BD83]">
            Selected: <strong>{selectedRecipients.length}</strong> / {recipients.length}
          </div>
          <button
            onClick={toggleSelectAll}
            className="px-3 py-1.5 rounded-lg bg-[#D8BD83]/15 border border-[#D8BD83]/40 text-[#D8BD83] font-semibold hover:bg-[#D8BD83]/25 transition-colors"
          >
            {selectedRecipients.length === recipients.length && recipients.length > 0
              ? "Deselect All"
              : "Select All Filtered"}
          </button>
        </div>
      </div>

      {/* Filter Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Audience Group */}
        <div>
          <label className="block text-[11px] text-[#8E8A81] mb-1">Audience Wing</label>
          <select
            value={audienceType}
            onChange={(e) => setAudienceType(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-[#111216] border border-[#2F303B] focus:border-[#D8BD83] outline-none text-[#F4EAD8]"
          >
            <option value="all">All Conference Audiences</option>
            <option value="secretariat">Secretariat Officers</option>
            <option value="department_head">Department Heads</option>
            <option value="eb">Executive Board Chairs</option>
            <option value="delegate">Registered Delegates</option>
          </select>
        </div>

        {/* Department Filter */}
        <div>
          <label className="block text-[11px] text-[#8E8A81] mb-1">Department / Wing</label>
          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-[#111216] border border-[#2F303B] focus:border-[#D8BD83] outline-none text-[#F4EAD8]"
          >
            <option value="all">All Departments</option>
            <option value="Logistics">Logistics & Hospitality</option>
            <option value="Delegate Affairs">Delegate Affairs</option>
            <option value="Public Relations">Public Relations & Media</option>
            <option value="Substantive">Substantive & Research</option>
            <option value="Crisis Management">Crisis Directorate</option>
          </select>
        </div>

        {/* Search Input */}
        <div>
          <label className="block text-[11px] text-[#8E8A81] mb-1">Search Recipient</label>
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#7E7A73] absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Filter by name, email, role..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#111216] border border-[#2F303B] focus:border-[#D8BD83] outline-none text-[#F4EAD8]"
            />
          </div>
        </div>
      </div>

      {/* Recipient Table */}
      <div className="border border-[#262733] rounded-lg overflow-hidden bg-[#121319]">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-[#242531] bg-[#181921] text-[10px] text-[#8E8A81] uppercase tracking-wider">
              <th className="py-2.5 px-4 w-10">Select</th>
              <th className="py-2.5 px-4">Recipient Name</th>
              <th className="py-2.5 px-4">Designation</th>
              <th className="py-2.5 px-4">Department / Committee</th>
              <th className="py-2.5 px-4">Reference ID</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1D1E27]">
            {loading ? (
              <tr>
                <td colSpan={5} className="py-8 text-center text-[#7E7A73]">
                  Loading authorized recipients...
                </td>
              </tr>
            ) : recipients.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-8 text-center text-[#7E7A73]">
                  No recipients found matching your filter criteria. Real participants appear here as they register.
                </td>
              </tr>
            ) : (
              recipients.map((r) => {
                const isSelected = selectedRecipients.some((item) => item.email === r.email);
                return (
                  <tr
                    key={r.email}
                    onClick={() => toggleSelectOne(r)}
                    className={`cursor-pointer hover:bg-[#1C1D27] transition-colors ${
                      isSelected ? "bg-[#22232E]" : ""
                    }`}
                  >
                    <td className="py-2.5 px-4">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => {}} // handled by row onClick
                        className="rounded border-[#3E3F4E] text-[#D8BD83] focus:ring-0"
                      />
                    </td>
                    <td className="py-2.5 px-4 font-medium text-[#F4EAD8]">
                      <div>{r.name}</div>
                      <div className="text-[10px] text-[#86827B] font-mono">{r.email}</div>
                    </td>
                    <td className="py-2.5 px-4 text-[#D8BD83] font-medium">
                      {r.designation || r.audience_type}
                    </td>
                    <td className="py-2.5 px-4 text-[#A6A196]">
                      {r.department || r.committee || "—"}
                    </td>
                    <td className="py-2.5 px-4 font-mono text-[11px] text-[#88837A]">
                      {r.application_id || "—"}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
