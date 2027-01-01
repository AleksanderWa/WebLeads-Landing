"use client";

import { useState } from "react";
import { usePostHog } from "posthog-js/react";
import {
  ArrowRight,
  Database,
  Download,
  Star,
} from "lucide-react";
import { OFFER } from "@/lib/offer";

type Row = {
  name: string;
  address: string;
  phone: string;
  website: string;
  decisionMakers: string;
  roleEmails: string;
  reviews: number;
  rating: number;
  mainIndustry: string;
};

const SAMPLE_ROWS: Row[] = [
  { name: "Quillfen Media", address: "12 Sample Street, Exampleville, PA 00000", phone: "+1 215-555-0112", website: "quillfen.example", decisionMakers: "Nora Vellacott (owner) nora@quillfen.example, Theo Brandvik (marketing director) theo@quillfen.example", roleEmails: "info@quillfen.example", reviews: 64, rating: 4.9, mainIndustry: "Marketing agency" },
  { name: "Fernlatch Studio", address: "48 Placeholder Avenue, Exampleville, PA 00000", phone: "+1 215-555-0127", website: "fernlatch.example", decisionMakers: "Iris Quenby (founder) iris@fernlatch.example", roleEmails: "hello@fernlatch.example", reviews: 31, rating: 5.0, mainIndustry: "Marketing agency" },
  { name: "Marrowgate Creative", address: "305 Demo Road, Exampleville, PA 00000", phone: "+1 215-555-0134", website: "marrowgate.example", decisionMakers: "Callum Oyelaran (partner) callum@marrowgate.example, Petra Lindqvist (creative director)", roleEmails: "", reviews: 18, rating: 4.7, mainIndustry: "Marketing agency" },
  { name: "Tinwhistle Digital", address: "77 Specimen Lane, Exampleville, PA 00000", phone: "+1 215-555-0148", website: "tinwhistle.example", decisionMakers: "", roleEmails: "info@tinwhistle.example, sales@tinwhistle.example", reviews: 9, rating: 4.4, mainIndustry: "Marketing agency" },
  { name: "Copperfen Marketing", address: "1500 Mockup Boulevard, Exampleville, PA 00000", phone: "+1 215-555-0153", website: "copperfen.example", decisionMakers: "Dana Whitlock (president) dana@copperfen.example", roleEmails: "", reviews: 112, rating: 4.8, mainIndustry: "Marketing agency" },
  { name: "Bramblewick Agency", address: "21 Example Court, Exampleville, PA 00000", phone: "", website: "bramblewick.example", decisionMakers: "Marco Ellery (owner)", roleEmails: "hello@bramblewick.example", reviews: 5, rating: 5.0, mainIndustry: "Marketing agency" },
  { name: "Nettlecombe Social", address: "640 Fiction Street, Exampleville, PA 00000", phone: "+1 215-555-0176", website: "nettlecombe.example", decisionMakers: "", roleEmails: "", reviews: 0, rating: 0.0, mainIndustry: "Marketing agency" },
  { name: "Ostrel & Vane", address: "9 Invented Way, Exampleville, PA 00000", phone: "+1 215-555-0189", website: "ostrelvane.example", decisionMakers: "Priya Stellan (managing director) priya@ostrelvane.example, Jonah Marchetti (operations manager) jonah@ostrelvane.example", roleEmails: "info@ostrelvane.example", reviews: 47, rating: 4.6, mainIndustry: "Marketing agency" },
];

type Col = { k: keyof Row; l: string; w: string; mono?: boolean };

const COLS: Col[] = [
  { k: "name", l: "Name", w: "min-w-[180px]" },
  { k: "address", l: "Address", w: "min-w-[240px]" },
  { k: "phone", l: "Phone", w: "min-w-[130px]" },
  { k: "website", l: "Website", w: "min-w-[160px]", mono: true },
  { k: "decisionMakers", l: "Decision Makers & Employees", w: "min-w-[300px]" },
  { k: "roleEmails", l: "Role Emails", w: "min-w-[200px]", mono: true },
  { k: "reviews", l: "Reviews", w: "min-w-[70px]" },
  { k: "rating", l: "★", w: "min-w-[50px]" },
  { k: "mainIndustry", l: "Main Industry", w: "min-w-[130px]" },
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-brand-primary mb-3">
      <span className="w-5 h-px bg-brand-primary/50" />
      {children}
    </div>
  );
}

export function SampleExport() {
  const [downloaded, setDownloaded] = useState(false);
  const posthog = usePostHog();

  return (
    <section
      id="sample"
      className="bg-white py-20 md:py-28 border-b border-black/[0.05]"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <SectionLabel>Example export</SectionLabel>
          <h2 className="text-[34px] md:text-[44px] font-bold tracking-[-0.02em] leading-[1.05] text-brand-secondary text-balance">
            See what lands <span className="text-brand-primary">in your file.</span>
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-brand-secondary/70 text-pretty">
            A made-up example. Browse it here, or download the CSV.
          </p>
        </div>

        <div className="rounded-2xl border border-black/[0.08] bg-white shadow-[0_30px_60px_-30px_rgba(45,49,66,0.25)] overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 px-5 py-4 border-b border-black/[0.06] bg-gradient-to-b from-[#FBF8F6] to-white">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-md bg-brand-primary/10 text-brand-primary flex items-center justify-center shrink-0">
                <Database className="w-[18px] h-[18px]" />
              </div>
              <div className="min-w-0">
                <div className="font-mono text-[13px] font-semibold text-brand-secondary truncate">
                  webleads_example_export.csv
                </div>
                <div className="text-[12px] text-brand-secondary/60">8 rows · 30 columns · Made-up example</div>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <a
                href="/webleads_example_export.csv"
                download
                onClick={() => {
                  setDownloaded(true);
                  posthog?.capture("sample_csv_downloaded");
                }}
                className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg bg-brand-primary text-white text-[13px] font-semibold shadow-sm hover:bg-brand-primary-hover transition"
              >
                <Download className="w-[14px] h-[14px]" />
                {downloaded ? "Downloaded ✓" : "Download CSV"}
              </a>
            </div>
          </div>

          <div
            className="overflow-auto max-h-[480px]"
            tabIndex={0}
            role="region"
            aria-label="Example export table"
          >
            <table className="w-full text-[12.5px]">
              <thead className="sticky top-0 z-10">
                <tr className="bg-brand-secondary/[0.04] border-b border-black/[0.06]">
                  <th className="text-[10.5px] font-bold uppercase tracking-wider text-brand-secondary/50 px-3 py-2.5 text-left">
                    #
                  </th>
                  {COLS.map((c) => (
                    <th
                      key={c.k}
                      className={`text-[10.5px] font-bold uppercase tracking-wider text-brand-secondary/50 px-3 py-2.5 text-left whitespace-nowrap ${c.w}`}
                    >
                      {c.k === "rating" ? (
                        <>
                          <span aria-hidden="true">{c.l}</span>
                          <span className="sr-only">Rating</span>
                        </>
                      ) : (
                        c.l
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {SAMPLE_ROWS.map((r, i) => (
                  <tr key={i} className="border-b border-black/[0.04] hover:bg-brand-light/30 transition">
                    <td className="px-3 py-2.5 text-brand-secondary/40 font-mono text-[11px]">
                      {i + 1}
                    </td>
                    {COLS.map((c) => (
                      <td
                        key={c.k}
                        className={`px-3 py-2.5 text-brand-secondary/85 ${
                          c.mono ? "font-mono text-[11.5px]" : ""
                        } whitespace-nowrap`}
                      >
                        {c.k === "rating" ? (
                          <span className="inline-flex items-center gap-1">
                            <Star className="w-[11px] h-[11px] text-brand-accent fill-brand-accent" />
                            {r[c.k]}
                          </span>
                        ) : c.k === "name" ? (
                          <span className="font-semibold text-brand-secondary">{r[c.k]}</span>
                        ) : c.k === "decisionMakers" ? (
                          <span className="max-w-[280px] truncate block" title={r[c.k] as string}>{r[c.k]}</span>
                        ) : (
                          String(r[c.k])
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="px-5 py-5 border-t border-black/[0.06] text-center">
            <div className="text-[15px] font-semibold text-brand-secondary mb-3 text-balance">
              Run your own search.
            </div>
            <a
              href="https://app.webleads.site/register"
              className="inline-flex items-center gap-1.5 h-10 px-5 rounded-lg bg-brand-primary text-white text-[13.5px] font-semibold hover:bg-brand-primary-hover transition shadow-sm"
            >
              {OFFER.ctaPrimary} <ArrowRight className="w-[14px] h-[14px]" />
            </a>
            <div className="mt-2 text-[11.5px] text-brand-secondary/55">
              {OFFER.trustLine()}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
