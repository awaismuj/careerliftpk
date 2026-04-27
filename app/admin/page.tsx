"use client";

import * as React from "react";
import jobsSeed from "@/data/jobs.json";
import postsSeed from "@/data/posts.json";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type AnyJson = Record<string, any> | any[];

function downloadJson(filename: string, data: AnyJson) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

async function readJsonFile(file: File): Promise<AnyJson> {
  const text = await file.text();
  return JSON.parse(text);
}

export default function AdminPage() {
  const [jobs, setJobs] = React.useState<any[]>(jobsSeed as any[]);
  const [posts, setPosts] = React.useState<any[]>(postsSeed as any[]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-semibold">Admin (Free MVP)</h1>
      <p className="mt-2 text-[rgb(var(--muted))]">
        On free hosting, we can’t write server files at runtime. This admin lets you edit data in the browser, then export JSON files. Replace `data/jobs.json` and `data/posts.json` in your project and redeploy.
      </p>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Jobs JSON</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="text-sm text-[rgb(var(--muted))]">
              Current jobs: <span className="font-medium text-[rgb(var(--fg))]">{jobs.length}</span>
            </div>

            <textarea
              value={JSON.stringify(jobs, null, 2)}
              onChange={(e) => {
                try {
                  setJobs(JSON.parse(e.target.value));
                } catch {}
              }}
              rows={18}
              className="w-full rounded-2xl border bg-[rgb(var(--card))] px-3 py-2 font-mono text-xs outline-none focus:ring-2 focus:ring-[rgb(var(--primary))]"
            />

            <div className="flex flex-wrap gap-2">
              <Button type="button" onClick={() => downloadJson("jobs.json", jobs)}>
                Export jobs.json
              </Button>
              <label className="inline-flex cursor-pointer items-center justify-center rounded-xl border px-4 text-sm hover:bg-slate-50 dark:hover:bg-slate-900/40">
                Import jobs.json
                <input
                  type="file"
                  accept="application/json"
                  className="hidden"
                  onChange={async (e) => {
                    const f = e.target.files?.[0];
                    if (!f) return;
                    try {
                      setJobs((await readJsonFile(f)) as any[]);
                      alert("Imported jobs JSON.");
                    } catch {
                      alert("Invalid JSON file.");
                    }
                  }}
                />
              </label>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Blog posts JSON</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="text-sm text-[rgb(var(--muted))]">
              Current posts: <span className="font-medium text-[rgb(var(--fg))]">{posts.length}</span>
            </div>

            <textarea
              value={JSON.stringify(posts, null, 2)}
              onChange={(e) => {
                try {
                  setPosts(JSON.parse(e.target.value));
                } catch {}
              }}
              rows={18}
              className="w-full rounded-2xl border bg-[rgb(var(--card))] px-3 py-2 font-mono text-xs outline-none focus:ring-2 focus:ring-[rgb(var(--primary))]"
            />

            <div className="flex flex-wrap gap-2">
              <Button type="button" onClick={() => downloadJson("posts.json", posts)}>
                Export posts.json
              </Button>
              <label className="inline-flex cursor-pointer items-center justify-center rounded-xl border px-4 text-sm hover:bg-slate-50 dark:hover:bg-slate-900/40">
                Import posts.json
                <input
                  type="file"
                  accept="application/json"
                  className="hidden"
                  onChange={async (e) => {
                    const f = e.target.files?.[0];
                    if (!f) return;
                    try {
                      setPosts((await readJsonFile(f)) as any[]);
                      alert("Imported posts JSON.");
                    } catch {
                      alert("Invalid JSON file.");
                    }
                  }}
                />
              </label>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

