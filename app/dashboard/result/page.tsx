"use client";
import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  CheckCircle2, AlertCircle, XCircle, TrendingUp, Lightbulb,
  Award, Upload, Loader2, RefreshCw
} from "lucide-react";
import { api, ApiError, type AnalysisResult } from "@/lib/api";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

function ScoreColor(score: number): string {
  if (score >= 80) return "text-green-600";
  if (score >= 60) return "text-blue-600";
  if (score >= 40) return "text-amber-600";
  return "text-red-500";
}

function ResultContent() {
  const params = useSearchParams();
  const id = params.get("id");
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError("");
      try {
        if (id) {
          // Check session cache first
          const cached = sessionStorage.getItem("lastResult");
          if (cached) {
            const parsed: AnalysisResult = JSON.parse(cached);
            if (parsed.id === id) {
              setResult(parsed);
              setLoading(false);
              return;
            }
          }
          const data = await api.getAnalysis(id);
          setResult(data);
        } else {
          // No id: load latest
          const list = await api.getAnalyses();
          if (list.length > 0) {
            const data = await api.getAnalysis(list[0].id);
            setResult(data);
          } else {
            setError("no-results");
          }
        }
      } catch (err) {
        if (err instanceof ApiError) {
          setError(err.detail || err.message);
        } else {
          setError("Failed to load results.");
        }
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <div className="w-12 h-12 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
        <p className="text-sm text-muted-foreground">Loading results…</p>
      </div>
    );
  }

  if (error === "no-results" || !result) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-5 text-center">
        <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center">
          <Award className="w-8 h-8 text-muted-foreground" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-foreground">No results yet</h2>
          <p className="text-muted-foreground text-sm mt-1">Upload your resume and a job description to get your first analysis.</p>
        </div>
        <Link href="/dashboard">
          <Button>
            <Upload className="w-4 h-4 mr-2" />
            Analyze a resume
          </Button>
        </Link>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <AlertCircle className="w-10 h-10 text-red-400" />
        <p className="text-red-600 text-sm">{error}</p>
        <Button variant="outline" onClick={() => window.location.reload()}>
          <RefreshCw className="w-4 h-4 mr-2" /> Retry
        </Button>
      </div>
    );
  }

  const progressColor =
    result.matchScore >= 80
      ? "[&_[data-slot=indicator]]:bg-green-500"
      : result.matchScore >= 60
      ? "[&_[data-slot=indicator]]:bg-blue-500"
      : result.matchScore >= 40
      ? "[&_[data-slot=indicator]]:bg-amber-500"
      : "[&_[data-slot=indicator]]:bg-red-500";

  return (
    <div className="space-y-5 max-w-5xl">
      {/* Match Score Card */}
      <Card className="shadow-sm">
        <CardContent className="pt-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-base font-semibold text-foreground">Match Score</p>
              <p className="text-xs text-muted-foreground mt-0.5">How well your resume matches the job</p>
            </div>
            <Award className="w-6 h-6 text-primary/70" strokeWidth={1.75} />
          </div>
          <div className="flex items-baseline gap-2 mb-3">
            <span className={`text-5xl font-bold ${ScoreColor(result.matchScore)}`}>
              {result.matchScore}%
            </span>
            <Badge
              variant={
                result.matchScore >= 80 ? "green"
                : result.matchScore >= 60 ? "blue"
                : result.matchScore >= 40 ? "default"
                : "destructive"
              }
              className="text-xs"
            >
              {result.matchLabel}
            </Badge>
          </div>
          <Progress value={result.matchScore} className="h-2.5" />
          <p className="text-xs text-muted-foreground mt-2">
            Score based on skills, responsibilities, and ATS-friendliness.
          </p>
        </CardContent>
      </Card>

      {/* Strengths + Keywords row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Strengths */}
        <Card className="shadow-sm">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-blue-500" />
              <CardTitle className="text-base text-blue-600">Strengths</CardTitle>
            </div>
            <CardDescription>What makes your resume stand out</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {result.strengths.length > 0 ? result.strengths.map((s, i) => (
              <div key={i} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                <p className="text-sm text-foreground leading-relaxed">{s}</p>
              </div>
            )) : (
              <p className="text-sm text-muted-foreground">No specific strengths identified.</p>
            )}
          </CardContent>
        </Card>

        {/* Keywords */}
        <div className="space-y-5">
          <Card className="shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-blue-500" />
                <CardTitle className="text-base text-blue-600">Matched Skills & Keywords</CardTitle>
              </div>
              <CardDescription>Skills found in both your resume and job description</CardDescription>
            </CardHeader>
            <CardContent>
              {result.matchedKeywords.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {result.matchedKeywords.map((kw) => (
                    <Badge key={kw} variant="blue" className="text-xs">
                      {kw}
                    </Badge>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">No matched keywords found.</p>
              )}
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <XCircle className="w-4 h-4 text-orange-500" />
                <CardTitle className="text-base text-orange-600">Missing Keywords</CardTitle>
              </div>
              <CardDescription>Important terms not found in your resume</CardDescription>
            </CardHeader>
            <CardContent>
              {result.missingSkills.length > 0 ? (
                <div className="space-y-2">
                  {result.missingSkills.map((skill) => (
                    <div key={skill} className="flex items-center gap-2.5">
                      <AlertCircle className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                      <span className="text-sm text-foreground">{skill}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">Great — no missing keywords!</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Improvement Suggestions */}
      <Card className="shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-purple-500" />
            <CardTitle className="text-base text-purple-600">Improvement Suggestions</CardTitle>
          </div>
          <CardDescription>Actionable tips to improve your match score</CardDescription>
        </CardHeader>
        <CardContent>
          {result.improvementSuggestions.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {result.improvementSuggestions.map((s, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-purple-50/50 border border-purple-100">
                  <div className="w-6 h-6 rounded-full bg-purple-100 text-purple-700 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </div>
                  <p className="text-sm text-foreground leading-relaxed">{s}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No suggestions — your resume looks great!</p>
          )}
        </CardContent>
      </Card>

      {/* Footer actions */}
      <div className="flex items-center justify-between pt-2">
        <p className="text-xs text-muted-foreground">
          File: <span className="font-medium text-foreground">{result.resumeFileName}</span>
          {" · "}
          {new Date(result.createdAt).toLocaleDateString("en-US", {
            year: "numeric", month: "short", day: "numeric",
            hour: "2-digit", minute: "2-digit"
          })}
        </p>
        <Link href="/dashboard">
          <Button variant="outline" size="sm">
            <Upload className="w-3.5 h-3.5 mr-1.5" />
            Analyze another
          </Button>
        </Link>
      </div>
    </div>
  );
}

export default function ResultPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    }>
      <ResultContent />
    </Suspense>
  );
}
