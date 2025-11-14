// Update this page (the content is just a fallback if you fail to update the page)

"use client";

import { addMonths, eachDayOfInterval, endOfMonth, format, startOfMonth } from "date-fns";
import { useMemo, useState } from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Checkbox } from "../components/ui/checkbox";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { ScrollArea } from "../components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Textarea } from "../components/ui/textarea";

type PomodoroRound = {
  studyStart: string;
  studyEnd: string;
  breakStart: string;
  breakEnd: string;
  notes: string;
};

type PomodoroState = {
  rounds: PomodoroRound[];
  longBreakNotes: string;
};

type PlannerBlock = {
  time: string;
  activity: string;
  goal: string;
  status: boolean;
  notes: string;
};

type PlannerState = PlannerBlock[];

type TrackerEntry = {
  date: string;
  studyHours: string;
  rewardTime: string;
  ratio: string;
  title: string;
  notes: string;
};

type TrackerState = TrackerEntry[];

const defaultPomodoro: PomodoroState = {
  rounds: Array.from({ length: 4 }, () => ({
    studyStart: "",
    studyEnd: "",
    breakStart: "",
    breakEnd: "",
    notes: "",
  })),
  longBreakNotes: "",
};

const defaultPlanner: PlannerState = [
  {
    time: "07:00–08:00",
    activity: "Wake + Breakfast",
    goal: "Light start, prep mindset",
    status: false,
    notes: "",
  },
  {
    time: "08:00–10:00",
    activity: "Study Block 1",
    goal: "Networking protocols",
    status: false,
    notes: "",
  },
  {
    time: "10:00–10:30",
    activity: "Break",
    goal: "Anime or walk",
    status: false,
    notes: "",
  },
  {
    time: "10:30–12:30",
    activity: "Study Block 2",
    goal: "Algorithms practice",
    status: false,
    notes: "",
  },
  {
    time: "12:30–13:30",
    activity: "Lunch + Anime",
    goal: "Recharge",
    status: false,
    notes: "",
  },
  {
    time: "13:30–15:30",
    activity: "Study Block 3",
    goal: "Security concepts",
    status: false,
    notes: "",
  },
  {
    time: "15:30–16:00",
    activity: "Break",
    goal: "Movie clip or stretch",
    status: false,
    notes: "",
  },
  {
    time: "16:00–18:00",
    activity: "Study Block 4",
    goal: "Past paper review",
    status: false,
    notes: "",
  },
  {
    time: "18:00–19:00",
    activity: "Dinner + Anime",
    goal: "Wind-down",
    status: false,
    notes: "",
  },
  {
    time: "19:00–20:00",
    activity: "Flashcard Review",
    goal: "Reinforce memory",
    status: false,
    notes: "",
  },
  {
    time: "20:00–21:00",
    activity: "Free time",
    goal: "Full episode/movie",
    status: false,
    notes: "",
  },
];

const defaultTracker: TrackerState = [
  {
    date: "2025-11-14",
    studyHours: "6",
    rewardTime: "2",
    ratio: "3:1",
    title: "Naruto Ep. 220",
    notes: "Good balance",
  },
  {
    date: "2025-11-15",
    studyHours: "4",
    rewardTime: "3",
    ratio: "1.33:1",
    title: "One Piece Ep. 1050",
    notes: "Too much reward",
  },
  {
    date: "2025-11-16",
    studyHours: "7",
    rewardTime: "1.5",
    ratio: "4.67:1",
    title: "Jujutsu Kaisen Ep. 30",
    notes: "Excellent focus",
  },
];

const Index = () => {
  const [pomodoro, setPomodoro] = useState<PomodoroState>(() => {
    if (typeof window === "undefined") return defaultPomodoro;
    const stored = window.localStorage.getItem("pomodoroState");
    return stored ? JSON.parse(stored) : defaultPomodoro;
  });

  const [planner, setPlanner] = useState<PlannerState>(() => {
    if (typeof window === "undefined") return defaultPlanner;
    const stored = window.localStorage.getItem("plannerState");
    return stored ? JSON.parse(stored) : defaultPlanner;
  });

  const [tracker, setTracker] = useState<TrackerState>(() => {
    if (typeof window === "undefined") return defaultTracker;
    const stored = window.localStorage.getItem("trackerState");
    return stored ? JSON.parse(stored) : defaultTracker;
  });

  const [activeMonth, setActiveMonth] = useState(() => new Date());

  const monthDays = useMemo(
    () =>
      eachDayOfInterval({ start: startOfMonth(activeMonth), end: endOfMonth(activeMonth) }),
    [activeMonth]
  );

  const updatePomodoro = (index: number, key: keyof PomodoroRound, value: string) => {
    setPomodoro((prev) => {
      const rounds = prev.rounds.map((round, idx) =>
        idx === index ? { ...round, [key]: value } : round
      );
      const next = { ...prev, rounds };
      if (typeof window !== "undefined") {
        window.localStorage.setItem("pomodoroState", JSON.stringify(next));
      }
      return next;
    });
  };

  const updateLongBreakNotes = (value: string) => {
    setPomodoro((prev) => {
      const next = { ...prev, longBreakNotes: value };
      if (typeof window !== "undefined") {
        window.localStorage.setItem("pomodoroState", JSON.stringify(next));
      }
      return next;
    });
  };

  const resetPomodoro = () => {
    setPomodoro(defaultPomodoro);
    if (typeof window !== "undefined") {
      window.localStorage.removeItem("pomodoroState");
    }
  };

  const updatePlanner = (index: number, updates: Partial<PlannerBlock>) => {
    setPlanner((prev) => {
      const next = prev.map((block, idx) => (idx === index ? { ...block, ...updates } : block));
      if (typeof window !== "undefined") {
        window.localStorage.setItem("plannerState", JSON.stringify(next));
      }
      return next;
    });
  };

  const addTrackerEntry = () => {
    setTracker((prev) => {
      const next = [
        ...prev,
        {
          date: format(new Date(), "yyyy-MM-dd"),
          studyHours: "",
          rewardTime: "",
          ratio: "",
          title: "",
          notes: "",
        },
      ];
      if (typeof window !== "undefined") {
        window.localStorage.setItem("trackerState", JSON.stringify(next));
      }
      return next;
    });
  };

  const updateTracker = (index: number, key: keyof TrackerEntry, value: string) => {
    setTracker((prev) => {
      const next = prev.map((entry, idx) =>
        idx === index ? { ...entry, [key]: value } : entry
      );
      if (typeof window !== "undefined") {
        window.localStorage.setItem("trackerState", JSON.stringify(next));
      }
      return next;
    });
  };

  const removeTrackerEntry = (index: number) => {
    setTracker((prev) => {
      const next = prev.filter((_, idx) => idx !== index);
      if (typeof window !== "undefined") {
        window.localStorage.setItem("trackerState", JSON.stringify(next));
      }
      return next;
    });
  };

  const clearTracker = () => {
    setTracker(defaultTracker);
    if (typeof window !== "undefined") {
      window.localStorage.removeItem("trackerState");
    }
  };

  const totalStudyHours = useMemo(() => {
    return tracker.reduce((sum, entry) => sum + Number(entry.studyHours || 0), 0);
  }, [tracker]);

  const totalRewardTime = useMemo(() => {
    return tracker.reduce((sum, entry) => sum + Number(entry.rewardTime || 0), 0);
  }, [tracker]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 text-slate-100">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8">
        <header className="flex flex-col gap-2">
          <p className="text-sm uppercase tracking-widest text-slate-400">Student Focus Hub</p>
          <h1 className="text-3xl font-bold sm:text-4xl">Plan, grind, reward. Repeat.</h1>
          <p className="max-w-2xl text-sm text-slate-300 sm:text-base">
            Stay on track with structured Pomodoro rounds, a flexible day planner, and an
            anime/movie reward tracker that keeps your study-to-fun ratio honest.
          </p>
        </header>

        <Tabs defaultValue="pomodoro" className="grid gap-6">
          <TabsList className="w-full flex-wrap justify-start gap-2">
            <TabsTrigger value="pomodoro">Pomodoro Cycles</TabsTrigger>
            <TabsTrigger value="planner">Daily Planner</TabsTrigger>
            <TabsTrigger value="tracker">Anime & Movie Tracker</TabsTrigger>
          </TabsList>

          <TabsContent value="pomodoro" className="grid gap-4">
            <Card className="border-slate-800 bg-slate-900/60 backdrop-blur">
              <CardHeader>
                <CardTitle>Pomodoro Cycle Tracker</CardTitle>
                <CardDescription>
                  Four rounds of 25 + 5, then reward yourself with a long break.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4 overflow-x-auto">
                  <div className="grid grid-cols-[repeat(6,minmax(120px,1fr))] gap-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
                    <span>Round</span>
                    <span>Study Start</span>
                    <span>Study End</span>
                    <span>Break Start</span>
                    <span>Break End</span>
                    <span>Notes</span>
                  </div>
                  {pomodoro.rounds.map((round, index) => (
                    <div
                      key={`round-${index}`}
                      className="grid grid-cols-[repeat(6,minmax(120px,1fr))] gap-3 items-center rounded-lg border border-slate-800 bg-slate-950/40 p-3"
                    >
                      <div className="text-sm font-semibold">{index + 1}</div>
                      <Input
                        value={round.studyStart}
                        onChange={(event) =>
                          updatePomodoro(index, "studyStart", event.target.value)
                        }
                        placeholder="08:00"
                        className="bg-slate-900/80"
                      />
                      <Input
                        value={round.studyEnd}
                        onChange={(event) =>
                          updatePomodoro(index, "studyEnd", event.target.value)
                        }
                        placeholder="08:25"
                        className="bg-slate-900/80"
                      />
                      <Input
                        value={round.breakStart}
                        onChange={(event) =>
                          updatePomodoro(index, "breakStart", event.target.value)
                        }
                        placeholder="08:25"
                        className="bg-slate-900/80"
                      />
                      <Input
                        value={round.breakEnd}
                        onChange={(event) =>
                          updatePomodoro(index, "breakEnd", event.target.value)
                        }
                        placeholder="08:30"
                        className="bg-slate-900/80"
                      />
                      <Textarea
                        value={round.notes}
                        onChange={(event) => updatePomodoro(index, "notes", event.target.value)}
                        placeholder="Wins, blockers, mood..."
                        className="min-h-[60px] bg-slate-900/80"
                      />
                    </div>
                  ))}
                </div>

                <div className="rounded-lg border border-slate-800 bg-slate-950/40 p-4">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-wide text-slate-400">
                        Long Break (15–30 min)
                      </p>
                      <p className="text-xs text-slate-300">
                        Drop ideas for your extended reward or reset routine.
                      </p>
                    </div>
                    <Textarea
                      value={pomodoro.longBreakNotes}
                      onChange={(event) => updateLongBreakNotes(event.target.value)}
                      placeholder="Stretch, hydrate, anime recap, walk..."
                      className="min-h-[80px] bg-slate-900/80"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Button variant="secondary" onClick={resetPomodoro}>
                    Reset cycles
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() =>
                      window.open(
                        "https://tomato-timer.com/",
                        "_blank",
                        "noopener,noreferrer"
                      )
                    }
                  >
                    Launch online timer
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="planner" className="grid gap-4">
            <Card className="border-slate-800 bg-slate-900/60 backdrop-blur">
              <CardHeader>
                <CardTitle>Daily Planner</CardTitle>
                <CardDescription>
                  Lock in your day with time blocks, clear goals, and quick status checks.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ScrollArea className="h-[400px] pr-4">
                  <div className="grid gap-3">
                    <div className="grid grid-cols-[repeat(5,minmax(130px,1fr))] gap-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
                      <span>Time Block</span>
                      <span>Activity</span>
                      <span>Goal / Focus</span>
                      <span>Status</span>
                      <span>Notes</span>
                    </div>
                    {planner.map((block, index) => (
                      <div
                        key={`plan-${block.time}-${index}`}
                        className="grid grid-cols-[repeat(5,minmax(130px,1fr))] gap-3 items-center rounded-lg border border-slate-800 bg-slate-950/40 p-3"
                      >
                        <div className="text-sm font-semibold">{block.time}</div>
                        <Textarea
                          value={block.activity}
                          onChange={(event) =>
                            updatePlanner(index, { activity: event.target.value })
                          }
                          className="min-h-[60px] bg-slate-900/80"
                        />
                        <Textarea
                          value={block.goal}
                          onChange={(event) =>
                            updatePlanner(index, { goal: event.target.value })
                          }
                          className="min-h-[60px] bg-slate-900/80"
                        />
                        <div className="flex items-center gap-2">
                          <Checkbox
                            id={`status-${index}`}
                            checked={block.status}
                            onCheckedChange={(checked) =>
                              updatePlanner(index, { status: Boolean(checked) })
                            }
                          />
                          <Label htmlFor={`status-${index}`} className="text-xs text-slate-300">
                            Done
                          </Label>
                        </div>
                        <Textarea
                          value={block.notes}
                          onChange={(event) =>
                            updatePlanner(index, { notes: event.target.value })
                          }
                          className="min-h-[60px] bg-slate-900/80"
                        />
                      </div>
                    ))}
                  </div>
                </ScrollArea>
                <div className="rounded-lg border border-slate-800 bg-slate-950/40 p-4">
                  <p className="text-sm font-semibold uppercase tracking-wide text-slate-400">
                    Monthly overview
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <Button
                      variant="outline"
                      onClick={() => setActiveMonth((prev) => addMonths(prev, -1))}
                    >
                      Previous
                    </Button>
                    <span className="text-sm font-semibold">{format(activeMonth, "MMMM yyyy")}</span>
                    <Button variant="outline" onClick={() => setActiveMonth((prev) => addMonths(prev, 1))}>
                      Next
                    </Button>
                  </div>
                  <div className="mt-4 grid grid-cols-7 gap-2 text-center text-xs uppercase tracking-wide text-slate-400">
                    {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                      <span key={day}>{day}</span>
                    ))}
                  </div>
                  <div className="mt-2 grid grid-cols-7 gap-2 text-sm">
                    {monthDays.map((day) => {
                      const dateStr = format(day, "yyyy-MM-dd");
                      const entry = tracker.find((item) => item.date === dateStr);
                      const status = entry ? Number(entry.studyHours || 0) >= 4 : false;
                      return (
                        <div
                          key={dateStr}
                          className={`rounded-md border border-slate-800 p-2 ${
                            status ? "bg-emerald-500/20 text-emerald-200" : "bg-slate-950/40"
                          }`}
                        >
                          <div className="text-xs font-semibold">{format(day, "d")}</div>
                          {entry ? (
                            <div className="mt-1 text-[11px] text-slate-300">
                              {entry.studyHours}h study
                            </div>
                          ) : null}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="tracker" className="grid gap-4">
            <Card className="border-slate-800 bg-slate-900/60 backdrop-blur">
              <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <CardTitle>Anime & Movie Reward Tracker</CardTitle>
                  <CardDescription>
                    Log your study-to-reward ratio and celebrate focus wins.
                  </CardDescription>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button onClick={addTrackerEntry}>Add today</Button>
                  <Button variant="secondary" onClick={clearTracker}>
                    Restore template
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-4 text-sm text-slate-300">
                  <div className="rounded-lg border border-slate-800 bg-slate-950/40 p-4">
                    <p className="text-xs uppercase tracking-wide text-slate-400">Total study hours</p>
                    <p className="text-2xl font-semibold text-emerald-200">{totalStudyHours}</p>
                  </div>
                  <div className="rounded-lg border border-slate-800 bg-slate-950/40 p-4">
                    <p className="text-xs uppercase tracking-wide text-slate-400">Total reward time</p>
                    <p className="text-2xl font-semibold text-sky-200">{totalRewardTime}</p>
                  </div>
                  <div className="rounded-lg border border-slate-800 bg-slate-950/40 p-4">
                    <p className="text-xs uppercase tracking-wide text-slate-400">Overall ratio</p>
                    <p className="text-2xl font-semibold text-indigo-200">
                      {totalRewardTime
                        ? `${(totalStudyHours / totalRewardTime).toFixed(2)} : 1`
                        : "—"}
                    </p>
                  </div>
                </div>

                <div className="grid gap-3 overflow-x-auto">
                  <div className="grid grid-cols-[repeat(6,minmax(150px,1fr))] gap-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
                    <span>Date</span>
                    <span>Study Hours</span>
                    <span>Reward Time</span>
                    <span>Ratio (Study:Reward)</span>
                    <span>Title Watched</span>
                    <span>Notes</span>
                  </div>
                  {tracker.map((entry, index) => (
                    <div
                      key={`tracker-${entry.date}-${index}`}
                      className="grid grid-cols-[repeat(6,minmax(150px,1fr))] gap-3 items-center rounded-lg border border-slate-800 bg-slate-950/40 p-3"
                    >
                      <Input
                        type="date"
                        value={entry.date}
                        onChange={(event) => updateTracker(index, "date", event.target.value)}
                        className="bg-slate-900/80"
                      />
                      <Input
                        value={entry.studyHours}
                        onChange={(event) => {
                          const value = event.target.value;
                          updateTracker(index, "studyHours", value);
                          const numerical = Number(value);
                          const reward = Number(tracker[index].rewardTime || 0);
                          if (!Number.isNaN(numerical) && reward > 0) {
                            updateTracker(index, "ratio", `${(numerical / reward).toFixed(2)}:1`);
                          }
                        }}
                        placeholder="6"
                        className="bg-slate-900/80"
                      />
                      <Input
                        value={entry.rewardTime}
                        onChange={(event) => {
                          const value = event.target.value;
                          updateTracker(index, "rewardTime", value);
                          const study = Number(tracker[index].studyHours || 0);
                          const numerical = Number(value);
                          if (study > 0 && !Number.isNaN(numerical)) {
                            updateTracker(index, "ratio", `${(study / numerical).toFixed(2)}:1`);
                          }
                        }}
                        placeholder="2"
                        className="bg-slate-900/80"
                      />
                      <Input
                        value={entry.ratio}
                        onChange={(event) => updateTracker(index, "ratio", event.target.value)}
                        placeholder="3:1"
                        className="bg-slate-900/80"
                      />
                      <Textarea
                        value={entry.title}
                        onChange={(event) => updateTracker(index, "title", event.target.value)}
                        placeholder="Naruto Ep. 220"
                        className="min-h-[60px] bg-slate-900/80"
                      />
                      <div className="flex flex-col gap-2">
                        <Textarea
                          value={entry.notes}
                          onChange={(event) => updateTracker(index, "notes", event.target.value)}
                          placeholder="Good balance"
                          className="min-h-[60px] bg-slate-900/80"
                        />
                        <Button variant="outline" onClick={() => removeTrackerEntry(index)}>
                          Remove
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Index;
