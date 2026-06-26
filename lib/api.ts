const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export interface AuthResponse {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
    createdAt: string;
  };
}

export interface AnalysisResult {
  id: string;
  resumeFileName: string;
  jobDescription: string;
  matchScore: number;
  matchLabel: string;
  matchedKeywords: string[];
  missingSkills: string[];
  strengths: string[];
  improvementSuggestions: string[];
  createdAt: string;
}

export interface AnalysisSummary {
  id: string;
  resumeFileName: string;
  matchScore: number;
  matchLabel: string;
  createdAt: string;
}

export class ApiError extends Error {
  status: number;
  detail: string;
  constructor(status: number, title: string, detail: string) {
    super(title);
    this.status = status;
    this.detail = detail;
  }
}

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let title = "Request failed";
    let detail = res.statusText;
    try {
      const body = await res.json();
      title = body.title || title;
      detail = body.detail || detail;
    } catch {}
    throw new ApiError(res.status, title, detail);
  }
  return res.json();
}

function authHeaders(): Record<string, string> {
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export const api = {
  async signup(name: string, email: string, password: string): Promise<AuthResponse> {
    const res = await fetch(`${API_BASE}/api/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
    return handleResponse<AuthResponse>(res);
  },

  async login(email: string, password: string): Promise<AuthResponse> {
    const res = await fetch(`${API_BASE}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    return handleResponse<AuthResponse>(res);
  },

  async me() {
    const res = await fetch(`${API_BASE}/api/auth/me`, {
      headers: { ...authHeaders() },
    });
    return handleResponse<{ id: string; name: string; email: string; createdAt: string }>(res);
  },

  async analyze(resumeFile: File, jobDescription: string): Promise<AnalysisResult> {
    const form = new FormData();
    form.append("resume", resumeFile);
    form.append("jobDescription", jobDescription);
    const res = await fetch(`${API_BASE}/api/analyze`, {
      method: "POST",
      headers: { ...authHeaders() },
      body: form,
    });
    return handleResponse<AnalysisResult>(res);
  },

  async getAnalyses(): Promise<AnalysisSummary[]> {
    const res = await fetch(`${API_BASE}/api/analysis`, {
      headers: { ...authHeaders() },
    });
    return handleResponse<AnalysisSummary[]>(res);
  },

  async getAnalysis(id: string): Promise<AnalysisResult> {
    const res = await fetch(`${API_BASE}/api/analysis/${id}`, {
      headers: { ...authHeaders() },
    });
    return handleResponse<AnalysisResult>(res);
  },
};
