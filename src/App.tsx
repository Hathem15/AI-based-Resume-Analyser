import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  LayoutDashboard, 
  FileText, 
  Target, 
  Map, 
  Mic2, 
  Mail, 
  Users, 
  TrendingUp,
  ChevronRight,
  Upload,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Plus,
  BarChart3,
  Search,
  ArrowRight,
  Sparkles,
  MessageSquare,
  Zap,
  BarChart,
  Edit3
} from "lucide-react";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis
} from 'recharts';
import { 
  analyzeResume, 
  matchJob, 
  generateRoadmap, 
  generateInterviewQuestions, 
  generateCoverLetter, 
  evaluateInterviewAnswer, 
  rankResumes,
  optimizeBulletPoint,
  analyzeSkillGap
} from "./services/geminiService";
import { User, Resume, Roadmap, InterviewQuestion, JobMatch } from "./types";

// --- Components ---

const SidebarItem = ({ icon: Icon, label, active, onClick }: { icon: any, label: string, active: boolean, onClick: () => void }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
      active 
        ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200" 
        : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
    }`}
  >
    <Icon size={20} />
    <span className="font-medium">{label}</span>
  </button>
);

const Card = ({ children, className = "" }: { children: React.ReactNode, className?: string, key?: string | number }) => (
  <div className={`glass-card rounded-2xl p-6 ${className}`}>
    {children}
  </div>
);

const Badge = ({ children, variant = "default" }: { children: React.ReactNode, variant?: "default" | "success" | "warning" | "danger", key?: string | number }) => {
  const variants = {
    default: "bg-slate-100 text-slate-600",
    success: "bg-emerald-100 text-emerald-700",
    warning: "bg-amber-100 text-amber-700",
    danger: "bg-rose-100 text-rose-700",
  };
  return (
    <span className={`px-2 py-1 rounded-md text-xs font-semibold ${variants[variant]}`}>
      {children}
    </span>
  );
};

// --- Views ---

const DashboardView = ({ resumes, roadmaps }: { resumes: Resume[], roadmaps: Roadmap[] }) => {
  const latestResume = resumes[0];
  const latestRoadmap = roadmaps[0];

  const chartData = resumes.slice().reverse().map(r => ({
    date: new Date(r.created_at).toLocaleDateString(),
    score: r.score
  }));

  const skillData = latestResume?.analysis.skills.slice(0, 6).map(s => ({
    subject: s,
    A: Math.floor(Math.random() * 40) + 60,
    fullMark: 100,
  })) || [];

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-display font-bold text-slate-900">Welcome back!</h1>
          <p className="text-slate-500 mt-2">Here's an overview of your career progress.</p>
        </div>
        <div className="flex gap-3">
          <Badge variant="success">Market Ready</Badge>
          <Badge variant="default">Level: Intermediate</Badge>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="relative overflow-hidden group">
          <div className="absolute -right-4 -bottom-4 text-indigo-50/50 group-hover:text-indigo-100/50 transition-colors">
            <FileText size={120} />
          </div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg">
                <FileText size={24} />
              </div>
              <Badge variant={latestResume?.score > 70 ? "success" : "warning"}>
                {latestResume ? `Score: ${latestResume.score}` : "No Resume"}
              </Badge>
            </div>
            <h3 className="text-lg font-semibold">Resume Quality</h3>
            <p className="text-sm text-slate-500 mt-1">Based on your latest upload.</p>
          </div>
        </Card>

        <Card className="relative overflow-hidden group">
          <div className="absolute -right-4 -bottom-4 text-emerald-50/50 group-hover:text-emerald-100/50 transition-colors">
            <Map size={120} />
          </div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg">
                <Map size={24} />
              </div>
              <Badge>
                {latestRoadmap ? latestRoadmap.target_role : "No Roadmap"}
              </Badge>
            </div>
            <h3 className="text-lg font-semibold">Career Roadmap</h3>
            <p className="text-sm text-slate-500 mt-1">Your path to success.</p>
          </div>
        </Card>

        <Card className="relative overflow-hidden group">
          <div className="absolute -right-4 -bottom-4 text-amber-50/50 group-hover:text-amber-100/50 transition-colors">
            <TrendingUp size={120} />
          </div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-amber-100 text-amber-600 rounded-lg">
                <TrendingUp size={24} />
              </div>
              <Badge variant="success">Active</Badge>
            </div>
            <h3 className="text-lg font-semibold">Market Readiness</h3>
            <p className="text-sm text-slate-500 mt-1">Trending skills analysis.</p>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2">
          <h3 className="text-xl font-display font-bold mb-6 flex items-center gap-2">
            <BarChart3 size={20} className="text-indigo-600" />
            Score Progression
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Line type="monotone" dataKey="score" stroke="#4f46e5" strokeWidth={3} dot={{ r: 4, fill: '#4f46e5' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <h3 className="text-xl font-display font-bold mb-6 flex items-center gap-2">
            <Sparkles size={20} className="text-amber-500" />
            Skill Radar
          </h3>
          <div className="h-64 w-full">
            {skillData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={skillData}>
                  <PolarGrid stroke="#f1f5f9" />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: '#64748b' }} />
                  <Radar name="Skills" dataKey="A" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.6} />
                </RadarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-slate-400 text-sm">
                Analyze a resume to see skill radar.
              </div>
            )}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="h-full">
          <h3 className="text-xl font-display font-bold mb-6">Recent Analysis</h3>
          {latestResume ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold">
                    {latestResume.score}
                  </div>
                  <div>
                    <p className="font-medium">Resume Score</p>
                    <p className="text-xs text-slate-500">{new Date(latestResume.created_at).toLocaleDateString()}</p>
                  </div>
                </div>
                <ChevronRight className="text-slate-400 group-hover:text-indigo-600 transition-colors" size={20} />
              </div>
              <div className="space-y-2">
                <p className="text-sm font-semibold text-slate-700">Top Skills</p>
                <div className="flex flex-wrap gap-2">
                  {latestResume.analysis.skills.slice(0, 5).map(skill => (
                    <Badge key={skill}>{skill}</Badge>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-slate-400">Upload your resume to see analysis.</p>
            </div>
          )}
        </Card>

        <Card className="h-full">
          <h3 className="text-xl font-display font-bold mb-6">Next Steps</h3>
          {latestRoadmap ? (
            <div className="space-y-6">
              {latestRoadmap.content.phases.slice(0, 2).map((phase, i) => (
                <div key={i} className="relative pl-8 border-l-2 border-indigo-100 pb-4 last:pb-0">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-indigo-600 border-4 border-white" />
                  <h4 className="font-bold text-slate-800">{phase.title}</h4>
                  <p className="text-sm text-slate-500">{phase.timeline}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {phase.skills.slice(0, 3).map(s => <Badge key={s}>{s}</Badge>)}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-slate-400">Generate a roadmap to see your path.</p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

const ResumeAnalysisView = ({ user, onAnalysisComplete }: { user: User, onAnalysisComplete: (resume: Resume) => void }) => {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Resume | null>(null);

  const handleAnalyze = async () => {
    if (!text) return;
    setLoading(true);
    try {
      const analysis = await analyzeResume(text);
      const res = await fetch("/api/resumes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: user.id,
          content: text,
          analysis,
          score: analysis.score
        })
      });
      const saved = await res.json();
      const newResume: Resume = {
        id: saved.id,
        user_id: user.id,
        content: text,
        analysis,
        score: analysis.score,
        created_at: new Date().toISOString()
      };
      setResult(newResume);
      onAnalysisComplete(newResume);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <header>
        <h1 className="text-3xl font-display font-bold">Resume Intelligence</h1>
        <p className="text-slate-500">Upload or paste your resume for deep AI analysis.</p>
      </header>

      <Card>
        <textarea
          className="w-full h-64 p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-none font-mono text-sm"
          placeholder="Paste your resume text here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <div className="mt-4 flex justify-end">
          <button
            onClick={handleAnalyze}
            disabled={loading || !text}
            className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-2 rounded-xl font-semibold hover:bg-indigo-700 disabled:opacity-50 transition-all"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : <Upload size={20} />}
            {loading ? "Analyzing..." : "Analyze Resume"}
          </button>
        </div>
      </Card>

      {result && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="text-center">
              <div className="text-4xl font-display font-bold text-indigo-600 mb-1">{result.score}</div>
              <div className="text-sm font-medium text-slate-500">Overall Score</div>
            </Card>
            <Card className="text-center">
              <div className="text-4xl font-display font-bold text-emerald-600 mb-1">{result.analysis.skills.length}</div>
              <div className="text-sm font-medium text-slate-500">Skills Detected</div>
            </Card>
            <Card className="text-center">
              <div className="text-4xl font-display font-bold text-rose-600 mb-1">{result.analysis.redFlags.length}</div>
              <div className="text-sm font-medium text-slate-500">Red Flags</div>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <AlertCircle className="text-rose-500" size={20} />
                Red Flags & Improvements
              </h3>
              <div className="space-y-4">
                {result.analysis.redFlags.map((flag, i) => (
                  <div key={i} className="flex gap-3 p-3 bg-rose-50 rounded-lg text-sm text-rose-700">
                    <AlertCircle size={16} className="shrink-0 mt-0.5" />
                    {flag}
                  </div>
                ))}
                {result.analysis.improvements.map((imp, i) => (
                  <div key={i} className="flex gap-3 p-3 bg-indigo-50 rounded-lg text-sm text-indigo-700">
                    <CheckCircle2 size={16} className="shrink-0 mt-0.5" />
                    {imp}
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <h3 className="font-bold text-lg mb-4">Experience Highlights</h3>
              <div className="space-y-6">
                {result.analysis.experience.map((exp, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-slate-800">{exp.role}</h4>
                        <p className="text-sm text-slate-500">{exp.company}</p>
                      </div>
                      <span className="text-xs font-medium text-slate-400">{exp.duration}</span>
                    </div>
                    <ul className="list-disc list-inside text-sm text-slate-600 space-y-1">
                      {exp.highlights.map((h, j) => <li key={j}>{h}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </motion.div>
      )}
    </div>
  );
};

const RoadmapView = ({ user, resumes, onRoadmapComplete }: { user: User, resumes: Resume[], onRoadmapComplete: (roadmap: Roadmap) => void }) => {
  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Roadmap | null>(null);

  const handleGenerate = async () => {
    if (!role || resumes.length === 0) return;
    setLoading(true);
    try {
      const currentSkills = resumes[0].analysis.skills;
      const roadmapContent = await generateRoadmap(currentSkills, role);
      const res = await fetch("/api/roadmaps", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: user.id,
          target_role: role,
          content: roadmapContent
        })
      });
      const saved = await res.json();
      const newRoadmap: Roadmap = {
        id: saved.id,
        user_id: user.id,
        target_role: role,
        content: roadmapContent,
        created_at: new Date().toISOString()
      };
      setResult(newRoadmap);
      onRoadmapComplete(newRoadmap);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <header>
        <h1 className="text-3xl font-display font-bold">Career Roadmap Builder</h1>
        <p className="text-slate-500">Get a step-by-step plan to reach your dream role.</p>
      </header>

      <Card className="flex gap-4 items-end">
        <div className="flex-1 space-y-2">
          <label className="text-sm font-semibold text-slate-700">Target Role</label>
          <input
            type="text"
            className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
            placeholder="e.g. Senior Full Stack Developer, AI Researcher..."
            value={role}
            onChange={(e) => setRole(e.target.value)}
          />
        </div>
        <button
          onClick={handleGenerate}
          disabled={loading || !role || resumes.length === 0}
          className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-indigo-700 disabled:opacity-50 transition-all flex items-center gap-2"
        >
          {loading ? <Loader2 className="animate-spin" size={20} /> : <Plus size={20} />}
          {loading ? "Generating..." : "Generate Roadmap"}
        </button>
      </Card>

      {resumes.length === 0 && (
        <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl flex gap-3 text-amber-800">
          <AlertCircle size={20} />
          <p className="text-sm">Please upload a resume first so we can tailor the roadmap to your current skills.</p>
        </div>
      )}

      {result && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {result.content.phases.map((phase, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4">
                    <Badge variant="success">{phase.timeline}</Badge>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">{phase.title}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Skills to Master</h4>
                      <div className="flex flex-wrap gap-2">
                        {phase.skills.map(s => <Badge key={s}>{s}</Badge>)}
                      </div>
                    </div>
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Projects to Build</h4>
                      <ul className="text-sm text-slate-600 space-y-1">
                        {phase.projects.map((p, j) => <li key={j} className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1.5 shrink-0" />{p}</li>)}
                      </ul>
                    </div>
                  </div>
                  <div className="mt-6 pt-6 border-t border-slate-100">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Recommended Resources</h4>
                    <div className="flex flex-wrap gap-3">
                      {phase.resources.map((r, j) => (
                        <span key={j} className="text-sm text-indigo-600 hover:underline cursor-pointer flex items-center gap-1">
                          {r} <ChevronRight size={14} />
                        </span>
                      ))}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="space-y-6">
            <Card>
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <TrendingUp className="text-emerald-500" size={20} />
                Trending Skills
              </h3>
              <div className="flex flex-wrap gap-2">
                {result.content.trendingSkills.map(skill => (
                  <Badge key={skill} variant="success">{skill}</Badge>
                ))}
              </div>
              <p className="text-xs text-slate-400 mt-4 italic">
                These skills are currently in high demand for {result.target_role} roles.
              </p>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
};

const JobMatchingView = ({ resumes }: { resumes: Resume[] }) => {
  const [jd, setJd] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<JobMatch | null>(null);

  const handleMatch = async () => {
    if (!jd || resumes.length === 0) return;
    setLoading(true);
    try {
      const match = await matchJob(resumes[0].content, jd);
      setResult(match);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <header>
        <h1 className="text-3xl font-display font-bold">Job Fit Analysis</h1>
        <p className="text-slate-500">Compare your resume with a specific job description.</p>
      </header>

      <Card>
        <textarea
          className="w-full h-64 p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none resize-none text-sm"
          placeholder="Paste the job description here..."
          value={jd}
          onChange={(e) => setJd(e.target.value)}
        />
        <div className="mt-4 flex justify-end">
          <button
            onClick={handleMatch}
            disabled={loading || !jd || resumes.length === 0}
            className="bg-indigo-600 text-white px-8 py-2 rounded-xl font-semibold hover:bg-indigo-700 disabled:opacity-50 transition-all flex items-center gap-2"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : <Target size={20} />}
            {loading ? "Matching..." : "Check Fit Score"}
          </button>
        </div>
      </Card>

      {result && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-6"
        >
          <Card className="text-center py-10">
            <div className="relative inline-block">
              <svg className="w-32 h-32">
                <circle className="text-slate-100" strokeWidth="8" stroke="currentColor" fill="transparent" r="58" cx="64" cy="64" />
                <circle
                  className="text-indigo-600"
                  strokeWidth="8"
                  strokeDasharray={364}
                  strokeDashoffset={364 - (364 * result.matchScore) / 100}
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="transparent"
                  r="58"
                  cx="64"
                  cy="64"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-3xl font-display font-bold">{result.matchScore}%</span>
              </div>
            </div>
            <h3 className="text-xl font-bold mt-4">Job Fit Score</h3>
            <p className="text-slate-500 max-w-md mx-auto mt-2">{result.alignmentFeedback}</p>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <h4 className="font-bold mb-4 text-emerald-600">Matching Skills</h4>
              <div className="flex flex-wrap gap-2">
                {result.matchingSkills.map(s => <Badge key={s} variant="success">{s}</Badge>)}
              </div>
            </Card>
            <Card>
              <h4 className="font-bold mb-4 text-rose-600">Missing Skills</h4>
              <div className="flex flex-wrap gap-2">
                {result.missingSkills.map(s => <Badge key={s} variant="danger">{s}</Badge>)}
              </div>
            </Card>
          </div>

          <Card>
            <h4 className="font-bold mb-4">Optimization Tips</h4>
            <div className="space-y-3">
              {result.optimizationTips.map((tip, i) => (
                <div key={i} className="flex gap-3 p-3 bg-indigo-50 rounded-lg text-sm text-indigo-700">
                  <CheckCircle2 size={16} className="shrink-0 mt-0.5" />
                  {tip}
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      )}
    </div>
  );
};

const InterviewPrepView = ({ resumes }: { resumes: Resume[] }) => {
  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(false);
  const [questions, setQuestions] = useState<InterviewQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number | null>(null);
  const [answer, setAnswer] = useState("");
  const [evaluating, setEvaluating] = useState(false);
  const [evaluation, setEvaluation] = useState<{ score: number, feedback: string, betterAnswer: string } | null>(null);

  const handleGenerate = async () => {
    if (!role || resumes.length === 0) return;
    setLoading(true);
    setQuestions([]);
    setCurrentQuestionIndex(null);
    setEvaluation(null);
    try {
      const q = await generateInterviewQuestions(resumes[0].content, role);
      setQuestions(q);
      if (q.length > 0) setCurrentQuestionIndex(0);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleEvaluate = async () => {
    if (!answer || currentQuestionIndex === null) return;
    setEvaluating(true);
    try {
      const result = await evaluateInterviewAnswer(questions[currentQuestionIndex].question, answer, role);
      setEvaluation(result);
    } catch (error) {
      console.error(error);
    } finally {
      setEvaluating(false);
    }
  };

  const nextQuestion = () => {
    if (currentQuestionIndex !== null && currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setAnswer("");
      setEvaluation(null);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <header>
        <h1 className="text-3xl font-display font-bold">AI Interview Prep</h1>
        <p className="text-slate-500">Practice with personalized interview questions and get real-time feedback.</p>
      </header>

      <Card className="flex gap-4 items-end">
        <div className="flex-1 space-y-2">
          <label className="text-sm font-semibold text-slate-700">Target Role</label>
          <input
            type="text"
            className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
            placeholder="e.g. Frontend Engineer..."
            value={role}
            onChange={(e) => setRole(e.target.value)}
          />
        </div>
        <button
          onClick={handleGenerate}
          disabled={loading || !role || resumes.length === 0}
          className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-indigo-700 disabled:opacity-50 transition-all flex items-center gap-2"
        >
          {loading ? <Loader2 className="animate-spin" size={20} /> : <Mic2 size={20} />}
          {loading ? "Generating..." : "Start Mock Interview"}
        </button>
      </Card>

      {currentQuestionIndex !== null && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-6"
        >
          <Card className="border-l-4 border-indigo-600">
            <div className="flex justify-between items-center mb-4">
              <Badge>{questions[currentQuestionIndex].type}</Badge>
              <span className="text-xs font-bold text-slate-400">Question {currentQuestionIndex + 1} of {questions.length}</span>
            </div>
            <p className="text-2xl font-display font-bold text-slate-800 leading-tight">
              {questions[currentQuestionIndex].question}
            </p>
            <div className="mt-4 p-3 bg-indigo-50 rounded-lg flex gap-2 items-start">
              <Sparkles className="text-indigo-600 shrink-0 mt-0.5" size={16} />
              <p className="text-sm text-indigo-700 italic">Hint: {questions[currentQuestionIndex].hint}</p>
            </div>
          </Card>

          <Card>
            <label className="text-sm font-semibold text-slate-700 block mb-2">Your Answer</label>
            <textarea
              className="w-full h-40 p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none resize-none text-sm"
              placeholder="Type your answer here..."
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
            />
            <div className="mt-4 flex justify-between items-center">
              <button
                onClick={handleEvaluate}
                disabled={evaluating || !answer}
                className="bg-emerald-600 text-white px-6 py-2 rounded-xl font-semibold hover:bg-emerald-700 disabled:opacity-50 transition-all flex items-center gap-2"
              >
                {evaluating ? <Loader2 className="animate-spin" size={20} /> : <MessageSquare size={20} />}
                {evaluating ? "Evaluating..." : "Submit Answer"}
              </button>
              {evaluation && currentQuestionIndex < questions.length - 1 && (
                <button
                  onClick={nextQuestion}
                  className="text-indigo-600 font-semibold flex items-center gap-1 hover:underline"
                >
                  Next Question <ArrowRight size={18} />
                </button>
              )}
            </div>
          </Card>

          {evaluation && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-6"
            >
              <Card className="text-center">
                <div className="text-4xl font-display font-bold text-indigo-600 mb-1">{evaluation.score}</div>
                <div className="text-sm font-medium text-slate-500">Answer Score</div>
              </Card>
              <Card className="lg:col-span-2">
                <h4 className="font-bold mb-2">AI Feedback</h4>
                <p className="text-sm text-slate-600 leading-relaxed">{evaluation.feedback}</p>
                <div className="mt-4 p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                  <h5 className="text-xs font-bold text-emerald-700 uppercase tracking-wider mb-2">Better Version</h5>
                  <p className="text-sm text-emerald-800 italic">{evaluation.betterAnswer}</p>
                </div>
              </Card>
            </motion.div>
          )}
        </motion.div>
      )}

      {questions.length === 0 && !loading && (
        <div className="text-center py-20 opacity-50">
          <Mic2 size={48} className="mx-auto mb-4 text-slate-300" />
          <p>Enter a role and start your mock interview.</p>
        </div>
      )}
    </div>
  );
};

const BulletPointOptimizerView = () => {
  const [role, setRole] = useState("");
  const [bullet, setBullet] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ optimized: string, explanation: string, metricsSuggested: string[] } | null>(null);

  const handleOptimize = async () => {
    if (!role || !bullet) return;
    setLoading(true);
    try {
      const res = await optimizeBulletPoint(bullet, role);
      setResult(res);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <header>
        <h1 className="text-3xl font-display font-bold">AI Bullet Point Optimizer</h1>
        <p className="text-slate-500">Transform weak bullet points into high-impact, quantifiable achievements.</p>
      </header>

      <Card className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">Target Role</label>
          <input
            type="text"
            className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
            placeholder="e.g. Product Manager..."
            value={role}
            onChange={(e) => setRole(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">Current Bullet Point</label>
          <textarea
            className="w-full h-24 p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none resize-none text-sm"
            placeholder="e.g. Responsible for managing the team and delivering projects on time."
            value={bullet}
            onChange={(e) => setBullet(e.target.value)}
          />
        </div>
        <button
          onClick={handleOptimize}
          disabled={loading || !role || !bullet}
          className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
        >
          {loading ? <Loader2 className="animate-spin" size={20} /> : <Zap size={20} />}
          {loading ? "Optimizing..." : "Optimize with AI"}
        </button>
      </Card>

      {result && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <Card className="border-l-4 border-emerald-500">
            <h3 className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-2">Optimized Version</h3>
            <p className="text-lg font-medium text-slate-800 leading-relaxed">{result.optimized}</p>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <h4 className="font-bold mb-3 flex items-center gap-2">
                <Sparkles size={18} className="text-amber-500" />
                Why it works
              </h4>
              <p className="text-sm text-slate-600 leading-relaxed">{result.explanation}</p>
            </Card>
            <Card>
              <h4 className="font-bold mb-3 flex items-center gap-2">
                <BarChart size={18} className="text-indigo-500" />
                Suggested Metrics
              </h4>
              <div className="flex flex-wrap gap-2">
                {result.metricsSuggested.map((m, i) => <Badge key={i} variant="default">{m}</Badge>)}
              </div>
            </Card>
          </div>
        </motion.div>
      )}
    </div>
  );
};

const SkillGapView = ({ resumes }: { resumes: Resume[] }) => {
  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ criticalGaps: string[], secondaryGaps: string[], trendingSkills: string[], learningPath: string[] } | null>(null);

  const handleAnalyze = async () => {
    if (!role || resumes.length === 0) return;
    setLoading(true);
    try {
      const res = await analyzeSkillGap(resumes[0].analysis.skills, role);
      setResult(res);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <header>
        <h1 className="text-3xl font-display font-bold">AI Skill Gap Analyzer</h1>
        <p className="text-slate-500">Compare your current skills with industry standards for your target role.</p>
      </header>

      <Card className="flex gap-4 items-end">
        <div className="flex-1 space-y-2">
          <label className="text-sm font-semibold text-slate-700">Target Role</label>
          <input
            type="text"
            className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
            placeholder="e.g. Data Scientist..."
            value={role}
            onChange={(e) => setRole(e.target.value)}
          />
        </div>
        <button
          onClick={handleAnalyze}
          disabled={loading || !role || resumes.length === 0}
          className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-indigo-700 disabled:opacity-50 transition-all flex items-center gap-2"
        >
          {loading ? <Loader2 className="animate-spin" size={20} /> : <Search size={20} />}
          {loading ? "Analyzing..." : "Analyze Gap"}
        </button>
      </Card>

      {result && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <AlertCircle className="text-rose-500" size={20} />
                Critical Skill Gaps
              </h3>
              <div className="flex flex-wrap gap-2">
                {result.criticalGaps.map(s => <Badge key={s} variant="danger">{s}</Badge>)}
              </div>
              <p className="text-xs text-slate-400 mt-4">These are essential skills you are currently missing for this role.</p>
            </Card>

            <Card>
              <h3 className="font-bold text-lg mb-4">Recommended Learning Path</h3>
              <div className="space-y-4">
                {result.learningPath.map((step, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold shrink-0">{i + 1}</div>
                    <p className="text-sm text-slate-700 mt-1.5">{step}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <TrendingUp className="text-emerald-500" size={20} />
                Secondary Gaps
              </h3>
              <div className="flex flex-wrap gap-2">
                {result.secondaryGaps.map(s => <Badge key={s} variant="warning">{s}</Badge>)}
              </div>
            </Card>
            <Card>
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Sparkles className="text-amber-500" size={20} />
                Trending in Industry
              </h3>
              <div className="flex flex-wrap gap-2">
                {result.trendingSkills.map(s => <Badge key={s} variant="success">{s}</Badge>)}
              </div>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
};

const RecruiterModeView = () => {
  const [jd, setJd] = useState("");
  const [resumes, setResumes] = useState<string[]>(["", ""]);
  const [loading, setLoading] = useState(false);
  const [rankings, setRankings] = useState<{ index: number, score: number, reasoning: string }[]>([]);

  const handleAddResume = () => setResumes([...resumes, ""]);
  const handleRemoveResume = (index: number) => setResumes(resumes.filter((_, i) => i !== index));
  const handleResumeChange = (index: number, value: string) => {
    const newResumes = [...resumes];
    newResumes[index] = value;
    setResumes(newResumes);
  };

  const handleRank = async () => {
    if (!jd || resumes.some(r => !r)) return;
    setLoading(true);
    try {
      const results = await rankResumes(resumes, jd);
      setRankings(results.sort((a: any, b: any) => b.score - a.score));
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <header>
        <h1 className="text-3xl font-display font-bold">Recruiter Mode</h1>
        <p className="text-slate-500">Rank multiple candidates against a single job description.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <Card>
            <h3 className="font-bold mb-4">Job Description</h3>
            <textarea
              className="w-full h-48 p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none resize-none text-sm"
              placeholder="Paste the job description here..."
              value={jd}
              onChange={(e) => setJd(e.target.value)}
            />
          </Card>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-bold">Candidate Resumes</h3>
              <button
                onClick={handleAddResume}
                className="text-indigo-600 text-sm font-bold flex items-center gap-1 hover:underline"
              >
                <Plus size={16} /> Add Candidate
              </button>
            </div>
            {resumes.map((resume, i) => (
              <Card key={i} className="relative">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-bold text-slate-400 uppercase">Candidate {i + 1}</span>
                  {resumes.length > 2 && (
                    <button onClick={() => handleRemoveResume(i)} className="text-rose-500 hover:text-rose-700">
                      <AlertCircle size={16} />
                    </button>
                  )}
                </div>
                <textarea
                  className="w-full h-32 p-3 rounded-lg border border-slate-100 focus:ring-2 focus:ring-indigo-500 outline-none resize-none text-xs"
                  placeholder={`Paste Resume ${i + 1} text...`}
                  value={resume}
                  onChange={(e) => handleResumeChange(i, e.target.value)}
                />
              </Card>
            ))}
          </div>

          <button
            onClick={handleRank}
            disabled={loading || !jd || resumes.some(r => !r)}
            className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : <Users size={20} />}
            {loading ? "Ranking Candidates..." : "Rank Candidates"}
          </button>
        </div>

        <div className="space-y-6">
          <h3 className="font-bold">Ranking Results</h3>
          {rankings.length > 0 ? (
            <div className="space-y-4">
              {rankings.map((rank, i) => (
                <motion.div
                  key={rank.index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className={`border-l-4 ${i === 0 ? "border-emerald-500 bg-emerald-50/30" : "border-slate-200"}`}>
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${i === 0 ? "bg-emerald-600 text-white" : "bg-slate-200 text-slate-600"}`}>
                          #{i + 1}
                        </div>
                        <div>
                          <h4 className="font-bold">Candidate {rank.index + 1}</h4>
                          <Badge variant={rank.score > 80 ? "success" : "default"}>Score: {rank.score}</Badge>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">{rank.reasoning}</p>
                  </Card>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="h-full flex items-center justify-center border-2 border-dashed border-slate-200 rounded-2xl p-12 text-center">
              <p className="text-slate-400">Ranking results will appear here after analysis.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const CoverLetterView = ({ resumes }: { resumes: Resume[] }) => {
  const [jd, setJd] = useState("");
  const [tone, setTone] = useState("Professional");
  const [loading, setLoading] = useState(false);
  const [letter, setLetter] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!jd || resumes.length === 0) return;
    setLoading(true);
    try {
      const l = await generateCoverLetter(resumes[0].content, jd, tone);
      setLetter(l || "");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <header>
        <h1 className="text-3xl font-display font-bold">AI Cover Letter Generator</h1>
        <p className="text-slate-500">Create a tailored cover letter in seconds.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <Card>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-semibold text-slate-700 block mb-2">Job Description</label>
                <textarea
                  className="w-full h-48 p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none resize-none text-sm"
                  placeholder="Paste the job description..."
                  value={jd}
                  onChange={(e) => setJd(e.target.value)}
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-slate-700 block mb-2">Tone</label>
                <select
                  className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={tone}
                  onChange={(e) => setTone(e.target.value)}
                >
                  <option>Professional</option>
                  <option>Confident</option>
                  <option>Concise</option>
                  <option>Creative</option>
                </select>
              </div>
              <button
                onClick={handleGenerate}
                disabled={loading || !jd || resumes.length === 0}
                className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
              >
                {loading ? <Loader2 className="animate-spin" size={20} /> : <Mail size={20} />}
                {loading ? "Generating..." : "Generate Letter"}
              </button>
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          {letter ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <Card className="h-full">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold">Result</h3>
                  <button 
                    onClick={() => navigator.clipboard.writeText(letter)}
                    className="text-xs text-indigo-600 hover:underline"
                  >
                    Copy to Clipboard
                  </button>
                </div>
                <div className="whitespace-pre-wrap text-sm text-slate-700 leading-relaxed font-serif">
                  {letter}
                </div>
              </Card>
            </motion.div>
          ) : (
            <div className="h-full flex items-center justify-center border-2 border-dashed border-slate-200 rounded-2xl p-12 text-center">
              <p className="text-slate-400">Your generated cover letter will appear here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [roadmaps, setRoadmaps] = useState<Roadmap[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initUser = async () => {
      try {
        const res = await fetch("/api/user/init", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: "Alex Career", email: "alex@example.com" })
        });
        const userData = await res.json();
        setUser(userData);

        // Fetch user data
        const [resumesRes, roadmapsRes] = await Promise.all([
          fetch(`/api/resumes/${userData.id}`),
          fetch(`/api/roadmaps/${userData.id}`)
        ]);
        setResumes(await resumesRes.json());
        setRoadmaps(await roadmapsRes.json());
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    initUser();
  }, []);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <Loader2 className="animate-spin text-indigo-600" size={48} />
      </div>
    );
  }

  const renderContent = () => {
    if (!user) return null;
    switch (activeTab) {
      case "dashboard": return <DashboardView resumes={resumes} roadmaps={roadmaps} />;
      case "resume": return <ResumeAnalysisView user={user} onAnalysisComplete={(r) => setResumes([r, ...resumes])} />;
      case "roadmap": return <RoadmapView user={user} resumes={resumes} onRoadmapComplete={(r) => setRoadmaps([r, ...roadmaps])} />;
      case "matching": return <JobMatchingView resumes={resumes} />;
      case "interview": return <InterviewPrepView resumes={resumes} />;
      case "coverletter": return <CoverLetterView resumes={resumes} />;
      case "recruiter": return <RecruiterModeView />;
      case "bullet": return <BulletPointOptimizerView />;
      case "skillgap": return <SkillGapView resumes={resumes} />;
      default: return <DashboardView resumes={resumes} roadmaps={roadmaps} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col p-6">
        <div className="flex items-center gap-2 mb-10 px-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">C</div>
          <span className="text-xl font-display font-bold tracking-tight">CareerAI</span>
        </div>

        <nav className="flex-1 space-y-2">
          <SidebarItem icon={LayoutDashboard} label="Dashboard" active={activeTab === "dashboard"} onClick={() => setActiveTab("dashboard")} />
          <SidebarItem icon={FileText} label="Resume Analysis" active={activeTab === "resume"} onClick={() => setActiveTab("resume")} />
          <SidebarItem icon={Edit3} label="Bullet Optimizer" active={activeTab === "bullet"} onClick={() => setActiveTab("bullet")} />
          <SidebarItem icon={Map} label="Career Roadmap" active={activeTab === "roadmap"} onClick={() => setActiveTab("roadmap")} />
          <SidebarItem icon={BarChart} label="Skill Gap" active={activeTab === "skillgap"} onClick={() => setActiveTab("skillgap")} />
          <SidebarItem icon={Target} label="Job Matching" active={activeTab === "matching"} onClick={() => setActiveTab("matching")} />
          <SidebarItem icon={Mic2} label="Interview Prep" active={activeTab === "interview"} onClick={() => setActiveTab("interview")} />
          <SidebarItem icon={Mail} label="Cover Letter" active={activeTab === "coverletter"} onClick={() => setActiveTab("coverletter")} />
          <div className="pt-4 pb-2 px-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Recruiter Tools</div>
          <SidebarItem icon={Users} label="Recruiter Mode" active={activeTab === "recruiter"} onClick={() => setActiveTab("recruiter")} />
        </nav>

        <div className="mt-auto pt-6 border-t border-slate-100">
          <div className="flex items-center gap-3 px-2">
            <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold">
              AI
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-bold truncate">CareerAI Assistant</p>
              <p className="text-xs text-slate-500 truncate">Pro Version</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
