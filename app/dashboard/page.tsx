"use client";
import { useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Upload, FileText, X, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
import { api, ApiError } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export default function UploadPage() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const acceptFile = (f: File) => {
    const ext = f.name.split(".").pop()?.toLowerCase();
    if (ext !== "pdf" && ext !== "docx") {
      setError("Only PDF and DOCX files are supported.");
      return;
    }
    if (f.size > 5 * 1024 * 1024) {
      setError("File must be smaller than 5 MB.");
      return;
    }
    setError("");
    setFile(f);
  };

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files[0];
    if (f) acceptFile(f);
  }, []);

  const onDragOver = (e: React.DragEvent) => { e.preventDefault(); setDragging(true); };
  const onDragLeave = () => setDragging(false);

  const handleSubmit = async () => {
    if (!file) { setError("Please upload a resume."); return; }
    if (!jobDescription.trim()) { setError("Please enter a job description."); return; }
    setError("");
    setLoading(true);
    try {
      const result = await api.analyze(file, jobDescription);
      sessionStorage.setItem("lastResult", JSON.stringify(result));
      router.push(`/dashboard/result?id=${result.id}`);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.detail || err.message);
      } else {
        setError("Analysis failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
  };

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      {/* Upload Resume Card */}
      <Card className="shadow-sm">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg text-primary">Upload Resume</CardTitle>
          <CardDescription>Upload an updated resume for better analysis</CardDescription>
        </CardHeader>
        <CardContent>
          <input
            ref={inputRef}
            type="file"
            className="hidden"
            accept=".pdf,.docx"
            onChange={(e) => { const f = e.target.files?.[0]; if (f) acceptFile(f); }}
          />

          {file ? (
            <div className="flex items-center gap-3 p-4 rounded-xl border border-green-200 bg-green-50">
              <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">{file.name}</p>
                <p className="text-xs text-muted-foreground">{formatSize(file.size)}</p>
              </div>
              <button
                onClick={() => { setFile(null); if (inputRef.current) inputRef.current.value = ""; }}
                className="p-1.5 rounded-lg hover:bg-green-200 text-green-700 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div
              onClick={() => inputRef.current?.click()}
              onDrop={onDrop}
              onDragOver={onDragOver}
              onDragLeave={onDragLeave}
              className={cn(
                "border-2 border-dashed rounded-xl p-12 flex flex-col items-center justify-center gap-3 cursor-pointer transition-colors select-none",
                dragging
                  ? "border-primary bg-primary/5"
                  : "border-blue-200 bg-blue-50/30 hover:border-primary/60 hover:bg-blue-50/60"
              )}
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Upload className="w-5 h-5 text-primary" />
              </div>
              <div className="text-center">
                <p className="text-sm font-medium text-foreground">
                  {dragging ? "Drop your resume here" : "Click to upload a resume"}
                </p>
                <p className="text-xs text-muted-foreground mt-1">PDF or DOCX files only · Max 5 MB</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Job Description Card */}
      <Card className="shadow-sm">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg text-primary">Job Description</CardTitle>
          <CardDescription>Paste a clear job description for better processing</CardDescription>
        </CardHeader>
        <CardContent>
          <Textarea
            placeholder="job description here..."
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            className="min-h-[160px] resize-none text-sm"
            disabled={loading}
          />
          <p className="text-xs text-muted-foreground mt-2 text-right">
            {jobDescription.trim().split(/\s+/).filter(Boolean).length} words
          </p>
        </CardContent>
      </Card>

      {/* Error */}
      {error && (
        <div className="flex items-start gap-3 rounded-xl bg-red-50 border border-red-200 px-4 py-3">
          <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      {/* Submit */}
      <Button
        onClick={handleSubmit}
        disabled={loading}
        className="w-full h-12 text-base rounded-xl font-medium"
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Analyzing resume…
          </>
        ) : (
          <>
            <FileText className="w-4 h-4 mr-2" />
            Analyze Resume
          </>
        )}
      </Button>
    </div>
  );
}
