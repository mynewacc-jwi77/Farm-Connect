import { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import {
  Play,
  Pause,
  RotateCcw,
  Clock,
  Calendar,
  Film,
  Plus,
  Trash2,
  Check,
  X,
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

// Types
interface PomodoroRound {
  round: number;
  studyStart: string;
  studyEnd: string;
  breakStart: string;
  breakEnd: string;
  notes: string;
  completed: boolean;
}

interface DailyTask {
  id: string;
  timeBlock: string;
  activity: string;
  goal: string;
  status: "pending" | "in-progress" | "completed";
  notes: string;
}

interface MediaEntry {
  id: string;
  date: string;
  studyHours: number;
  rewardTime: number;
  ratio: string;
  title: string;
  notes: string;
}

const StudentPlanner = () => {
  const { toast } = useToast();

  // Pomodoro State
  const [currentRound, setCurrentRound] = useState(1);
  const [isStudying, setIsStudying] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes in seconds
  const [isRunning, setIsRunning] = useState(false);
  const [pomodoroRounds, setPomodoroRounds] = useState<PomodoroRound[]>([
    { round: 1, studyStart: "", studyEnd: "", breakStart: "", breakEnd: "", notes: "", completed: false },
    { round: 2, studyStart: "", studyEnd: "", breakStart: "", breakEnd: "", notes: "", completed: false },
    { round: 3, studyStart: "", studyEnd: "", breakStart: "", breakEnd: "", notes: "", completed: false },
    { round: 4, studyStart: "", studyEnd: "", breakStart: "", breakEnd: "", notes: "", completed: false },
  ]);
  const [longBreakTime, setLongBreakTime] = useState({ start: "", end: "" });

  // Daily Planner State
  const [dailyTasks, setDailyTasks] = useState<DailyTask[]>([
    { id: "1", timeBlock: "07:00-08:00", activity: "Wake + Breakfast", goal: "Light start, prep mindset", status: "pending", notes: "" },
    { id: "2", timeBlock: "08:00-10:00", activity: "Study Block 1", goal: "", status: "pending", notes: "" },
    { id: "3", timeBlock: "10:00-10:30", activity: "Break", goal: "Anime or walk", status: "pending", notes: "" },
    { id: "4", timeBlock: "10:30-12:30", activity: "Study Block 2", goal: "", status: "pending", notes: "" },
    { id: "5", timeBlock: "12:30-13:30", activity: "Lunch + Anime", goal: "Recharge", status: "pending", notes: "" },
    { id: "6", timeBlock: "13:30-15:30", activity: "Study Block 3", goal: "", status: "pending", notes: "" },
    { id: "7", timeBlock: "15:30-16:00", activity: "Break", goal: "Movie clip or stretch", status: "pending", notes: "" },
    { id: "8", timeBlock: "16:00-18:00", activity: "Study Block 4", goal: "", status: "pending", notes: "" },
    { id: "9", timeBlock: "18:00-19:00", activity: "Dinner + Anime", goal: "Wind-down", status: "pending", notes: "" },
    { id: "10", timeBlock: "19:00-20:00", activity: "Flashcard Review", goal: "Reinforce memory", status: "pending", notes: "" },
    { id: "11", timeBlock: "20:00-21:00", activity: "Free time", goal: "Full episode/movie", status: "pending", notes: "" },
  ]);

  // Media Tracker State
  const [mediaEntries, setMediaEntries] = useState<MediaEntry[]>([
    {
      id: "1",
      date: new Date().toISOString().split('T')[0],
      studyHours: 6,
      rewardTime: 2,
      ratio: "3:1",
      title: "Example Entry",
      notes: "Good balance"
    }
  ]);

  // New entry forms
  const [newTask, setNewTask] = useState<Partial<DailyTask>>({
    timeBlock: "", activity: "", goal: "", status: "pending", notes: ""
  });
  const [newMedia, setNewMedia] = useState<Partial<MediaEntry>>({
    date: new Date().toISOString().split('T')[0],
    studyHours: 0,
    rewardTime: 0,
    title: "",
    notes: ""
  });

  // Load from localStorage
  useEffect(() => {
    const savedPomodoro = localStorage.getItem("pomodoroRounds");
    const savedTasks = localStorage.getItem("dailyTasks");
    const savedMedia = localStorage.getItem("mediaEntries");

    if (savedPomodoro) setPomodoroRounds(JSON.parse(savedPomodoro));
    if (savedTasks) setDailyTasks(JSON.parse(savedTasks));
    if (savedMedia) setMediaEntries(JSON.parse(savedMedia));
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("pomodoroRounds", JSON.stringify(pomodoroRounds));
  }, [pomodoroRounds]);

  useEffect(() => {
    localStorage.setItem("dailyTasks", JSON.stringify(dailyTasks));
  }, [dailyTasks]);

  useEffect(() => {
    localStorage.setItem("mediaEntries", JSON.stringify(mediaEntries));
  }, [mediaEntries]);

  // Pomodoro Timer Logic
  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      handleTimerComplete();
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const getCurrentTime = () => {
    return new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
  };

  const handleTimerComplete = () => {
    setIsRunning(false);

    if (isStudying && !isBreak) {
      // Study session ended
      const updatedRounds = [...pomodoroRounds];
      updatedRounds[currentRound - 1].studyEnd = getCurrentTime();
      setPomodoroRounds(updatedRounds);

      if (currentRound === 4) {
        toast({
          title: "Great job!",
          description: "You completed all 4 rounds! Time for a long break (15-30 min).",
        });
        setIsBreak(true);
        setTimeLeft(20 * 60); // 20 min long break
      } else {
        toast({
          title: "Study session complete!",
          description: "Time for a 5-minute break.",
        });
        setIsBreak(true);
        setTimeLeft(5 * 60);
        updatedRounds[currentRound - 1].breakStart = getCurrentTime();
        setPomodoroRounds(updatedRounds);
      }
    } else if (isBreak) {
      // Break ended
      const updatedRounds = [...pomodoroRounds];

      if (currentRound === 4) {
        // Long break ended
        setLongBreakTime({ ...longBreakTime, end: getCurrentTime() });
        toast({
          title: "Long break complete!",
          description: "Ready for a new cycle?",
        });
        setIsStudying(false);
        setIsBreak(false);
      } else {
        updatedRounds[currentRound - 1].breakEnd = getCurrentTime();
        updatedRounds[currentRound - 1].completed = true;
        setPomodoroRounds(updatedRounds);

        toast({
          title: "Break complete!",
          description: `Starting round ${currentRound + 1}.`,
        });

        setCurrentRound(currentRound + 1);
        setIsBreak(false);
        setTimeLeft(25 * 60);

        // Auto-start next round
        updatedRounds[currentRound].studyStart = getCurrentTime();
        setPomodoroRounds(updatedRounds);
        setIsRunning(true);
      }
    }
  };

  const startPomodoro = () => {
    if (!isStudying) {
      setIsStudying(true);
      const updatedRounds = [...pomodoroRounds];
      updatedRounds[currentRound - 1].studyStart = getCurrentTime();
      setPomodoroRounds(updatedRounds);
    }
    setIsRunning(true);
  };

  const pausePomodoro = () => {
    setIsRunning(false);
  };

  const resetPomodoro = () => {
    setIsRunning(false);
    setIsStudying(false);
    setIsBreak(false);
    setCurrentRound(1);
    setTimeLeft(25 * 60);
    setPomodoroRounds([
      { round: 1, studyStart: "", studyEnd: "", breakStart: "", breakEnd: "", notes: "", completed: false },
      { round: 2, studyStart: "", studyEnd: "", breakStart: "", breakEnd: "", notes: "", completed: false },
      { round: 3, studyStart: "", studyEnd: "", breakStart: "", breakEnd: "", notes: "", completed: false },
      { round: 4, studyStart: "", studyEnd: "", breakStart: "", breakEnd: "", notes: "", completed: false },
    ]);
    setLongBreakTime({ start: "", end: "" });
  };

  const updatePomodoroNotes = (round: number, notes: string) => {
    const updated = [...pomodoroRounds];
    updated[round - 1].notes = notes;
    setPomodoroRounds(updated);
  };

  // Daily Planner Functions
  const addTask = () => {
    if (!newTask.timeBlock || !newTask.activity) {
      toast({
        title: "Error",
        description: "Please fill in time block and activity",
        variant: "destructive",
      });
      return;
    }

    const task: DailyTask = {
      id: Date.now().toString(),
      timeBlock: newTask.timeBlock!,
      activity: newTask.activity!,
      goal: newTask.goal || "",
      status: "pending",
      notes: newTask.notes || "",
    };

    setDailyTasks([...dailyTasks, task]);
    setNewTask({ timeBlock: "", activity: "", goal: "", status: "pending", notes: "" });
    toast({ title: "Task added!", description: "Your task has been added to the daily planner." });
  };

  const updateTaskStatus = (id: string, status: DailyTask["status"]) => {
    setDailyTasks(dailyTasks.map(task =>
      task.id === id ? { ...task, status } : task
    ));
  };

  const deleteTask = (id: string) => {
    setDailyTasks(dailyTasks.filter(task => task.id !== id));
  };

  const updateTaskField = (id: string, field: keyof DailyTask, value: string) => {
    setDailyTasks(dailyTasks.map(task =>
      task.id === id ? { ...task, [field]: value } : task
    ));
  };

  // Media Tracker Functions
  const calculateRatio = (studyHours: number, rewardTime: number) => {
    if (rewardTime === 0) return "N/A";
    const ratio = studyHours / rewardTime;
    return `${ratio.toFixed(2)}:1`;
  };

  const addMediaEntry = () => {
    if (!newMedia.studyHours || !newMedia.rewardTime || !newMedia.title) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    const ratio = calculateRatio(newMedia.studyHours!, newMedia.rewardTime!);
    const entry: MediaEntry = {
      id: Date.now().toString(),
      date: newMedia.date!,
      studyHours: newMedia.studyHours!,
      rewardTime: newMedia.rewardTime!,
      ratio,
      title: newMedia.title!,
      notes: newMedia.notes || "",
    };

    setMediaEntries([entry, ...mediaEntries]);
    setNewMedia({
      date: new Date().toISOString().split('T')[0],
      studyHours: 0,
      rewardTime: 0,
      title: "",
      notes: ""
    });

    // Give feedback based on ratio
    const ratioValue = parseFloat(ratio);
    let feedback = "";
    if (ratioValue >= 3) {
      feedback = "Excellent balance! Keep it up!";
    } else if (ratioValue >= 2) {
      feedback = "Good balance!";
    } else {
      feedback = "Consider more study time for better balance.";
    }

    toast({
      title: "Entry added!",
      description: feedback,
    });
  };

  const deleteMediaEntry = (id: string) => {
    setMediaEntries(mediaEntries.filter(entry => entry.id !== id));
  };

  const getProgressPercentage = () => {
    const totalTime = isBreak
      ? (currentRound === 4 ? 20 * 60 : 5 * 60)
      : 25 * 60;
    return ((totalTime - timeLeft) / totalTime) * 100;
  };

  const getRatioColor = (ratio: string) => {
    const value = parseFloat(ratio);
    if (value >= 3) return "text-green-600";
    if (value >= 2) return "text-yellow-600";
    return "text-red-600";
  };

  const getStatusBadge = (status: DailyTask["status"]) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-600">Completed</Badge>;
      case "in-progress":
        return <Badge className="bg-blue-600">In Progress</Badge>;
      default:
        return <Badge variant="outline">Pending</Badge>;
    }
  };

  return (
    <div className="container mx-auto p-4 max-w-7xl">
      <div className="mb-6">
        <h1 className="text-4xl font-bold mb-2">Student Study Planner</h1>
        <p className="text-muted-foreground">
          Master your study routine with Pomodoro technique, daily planning, and reward tracking
        </p>
      </div>

      <Tabs defaultValue="pomodoro" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="pomodoro">
            <Clock className="mr-2 h-4 w-4" />
            Pomodoro Timer
          </TabsTrigger>
          <TabsTrigger value="planner">
            <Calendar className="mr-2 h-4 w-4" />
            Daily Planner
          </TabsTrigger>
          <TabsTrigger value="media">
            <Film className="mr-2 h-4 w-4" />
            Media Tracker
          </TabsTrigger>
        </TabsList>

        {/* POMODORO TAB */}
        <TabsContent value="pomodoro" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Pomodoro Cycle Tracker</CardTitle>
              <CardDescription>
                25 min study + 5 min break × 4 rounds, then a 15-30 min long break
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center space-y-6">
                {/* Timer Display */}
                <div className="text-center">
                  <div className="text-7xl font-bold mb-2">{formatTime(timeLeft)}</div>
                  <div className="text-xl text-muted-foreground">
                    {isBreak
                      ? (currentRound === 4 ? "Long Break" : `Break (Round ${currentRound})`)
                      : `Study Session (Round ${currentRound})`
                    }
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full max-w-md">
                  <Progress value={getProgressPercentage()} className="h-3" />
                </div>

                {/* Controls */}
                <div className="flex gap-3">
                  {!isRunning ? (
                    <Button onClick={startPomodoro} size="lg">
                      <Play className="mr-2 h-5 w-5" />
                      {isStudying ? "Resume" : "Start"}
                    </Button>
                  ) : (
                    <Button onClick={pausePomodoro} size="lg" variant="secondary">
                      <Pause className="mr-2 h-5 w-5" />
                      Pause
                    </Button>
                  )}
                  <Button onClick={resetPomodoro} size="lg" variant="outline">
                    <RotateCcw className="mr-2 h-5 w-5" />
                    Reset
                  </Button>
                </div>

                {/* Rounds Table */}
                <div className="w-full overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Round</TableHead>
                        <TableHead>Study Start</TableHead>
                        <TableHead>Study End</TableHead>
                        <TableHead>Break Start</TableHead>
                        <TableHead>Break End</TableHead>
                        <TableHead>Notes</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {pomodoroRounds.map((round) => (
                        <TableRow key={round.round}>
                          <TableCell className="font-medium">{round.round}</TableCell>
                          <TableCell>{round.studyStart || "-"}</TableCell>
                          <TableCell>{round.studyEnd || "-"}</TableCell>
                          <TableCell>{round.breakStart || "-"}</TableCell>
                          <TableCell>{round.breakEnd || "-"}</TableCell>
                          <TableCell>
                            <Input
                              value={round.notes}
                              onChange={(e) => updatePomodoroNotes(round.round, e.target.value)}
                              placeholder="Add notes..."
                              className="max-w-[200px]"
                            />
                          </TableCell>
                          <TableCell>
                            {round.completed ? (
                              <Badge className="bg-green-600">
                                <Check className="mr-1 h-3 w-3" />
                                Done
                              </Badge>
                            ) : currentRound === round.round ? (
                              <Badge className="bg-blue-600">Active</Badge>
                            ) : (
                              <Badge variant="outline">Pending</Badge>
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                      <TableRow>
                        <TableCell className="font-medium">Long Break</TableCell>
                        <TableCell colSpan={2}>
                          {longBreakTime.start || "-"}
                        </TableCell>
                        <TableCell colSpan={2}>
                          {longBreakTime.end || "-"}
                        </TableCell>
                        <TableCell colSpan={2}>
                          <span className="text-muted-foreground text-sm">15-30 minutes</span>
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* DAILY PLANNER TAB */}
        <TabsContent value="planner" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Daily Planner</CardTitle>
              <CardDescription>
                Organize your day with time blocks and track your progress
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Add New Task Dialog */}
                <Dialog>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="mr-2 h-4 w-4" />
                      Add Task
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add New Task</DialogTitle>
                      <DialogDescription>
                        Create a new time block for your daily schedule
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label>Time Block</Label>
                        <Input
                          placeholder="e.g., 08:00-10:00"
                          value={newTask.timeBlock}
                          onChange={(e) => setNewTask({ ...newTask, timeBlock: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label>Activity</Label>
                        <Input
                          placeholder="e.g., Study Block 1"
                          value={newTask.activity}
                          onChange={(e) => setNewTask({ ...newTask, activity: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label>Goal/Focus Area</Label>
                        <Input
                          placeholder="e.g., Mathematics - Calculus"
                          value={newTask.goal}
                          onChange={(e) => setNewTask({ ...newTask, goal: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label>Notes</Label>
                        <Textarea
                          placeholder="Additional notes..."
                          value={newTask.notes}
                          onChange={(e) => setNewTask({ ...newTask, notes: e.target.value })}
                        />
                      </div>
                      <Button onClick={addTask} className="w-full">Add Task</Button>
                    </div>
                  </DialogContent>
                </Dialog>

                {/* Tasks Table */}
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Time Block</TableHead>
                        <TableHead>Activity</TableHead>
                        <TableHead>Goal/Focus Area</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Notes</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {dailyTasks.map((task) => (
                        <TableRow key={task.id}>
                          <TableCell className="font-medium">{task.timeBlock}</TableCell>
                          <TableCell>
                            <Input
                              value={task.activity}
                              onChange={(e) => updateTaskField(task.id, "activity", e.target.value)}
                              className="max-w-[180px]"
                            />
                          </TableCell>
                          <TableCell>
                            <Input
                              value={task.goal}
                              onChange={(e) => updateTaskField(task.id, "goal", e.target.value)}
                              className="max-w-[200px]"
                            />
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-1">
                              {getStatusBadge(task.status)}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Input
                              value={task.notes}
                              onChange={(e) => updateTaskField(task.id, "notes", e.target.value)}
                              placeholder="Add notes..."
                              className="max-w-[200px]"
                            />
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-1">
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => updateTaskStatus(task.id, "in-progress")}
                                title="Mark In Progress"
                              >
                                <Clock className="h-4 w-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => updateTaskStatus(task.id, "completed")}
                                title="Mark Complete"
                              >
                                <Check className="h-4 w-4 text-green-600" />
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => deleteTask(task.id)}
                                title="Delete"
                              >
                                <Trash2 className="h-4 w-4 text-red-600" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                {/* Progress Summary */}
                <Card className="bg-muted">
                  <CardContent className="pt-6">
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold">
                          {dailyTasks.filter(t => t.status === "completed").length}
                        </div>
                        <div className="text-sm text-muted-foreground">Completed</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold">
                          {dailyTasks.filter(t => t.status === "in-progress").length}
                        </div>
                        <div className="text-sm text-muted-foreground">In Progress</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold">
                          {dailyTasks.filter(t => t.status === "pending").length}
                        </div>
                        <div className="text-sm text-muted-foreground">Pending</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* MEDIA TRACKER TAB */}
        <TabsContent value="media" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Anime/Movie Tracker</CardTitle>
              <CardDescription>
                Track your study-to-reward ratio and maintain healthy balance
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Add New Entry */}
                <Card className="bg-muted">
                  <CardHeader>
                    <CardTitle className="text-lg">Add New Entry</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      <div>
                        <Label>Date</Label>
                        <Input
                          type="date"
                          value={newMedia.date}
                          onChange={(e) => setNewMedia({ ...newMedia, date: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label>Study Hours</Label>
                        <Input
                          type="number"
                          step="0.5"
                          min="0"
                          placeholder="6"
                          value={newMedia.studyHours || ""}
                          onChange={(e) => setNewMedia({ ...newMedia, studyHours: parseFloat(e.target.value) || 0 })}
                        />
                      </div>
                      <div>
                        <Label>Reward Time (hours)</Label>
                        <Input
                          type="number"
                          step="0.5"
                          min="0"
                          placeholder="2"
                          value={newMedia.rewardTime || ""}
                          onChange={(e) => setNewMedia({ ...newMedia, rewardTime: parseFloat(e.target.value) || 0 })}
                        />
                      </div>
                      <div className="col-span-2">
                        <Label>Title Watched</Label>
                        <Input
                          placeholder="e.g., Naruto Ep. 220"
                          value={newMedia.title}
                          onChange={(e) => setNewMedia({ ...newMedia, title: e.target.value })}
                        />
                      </div>
                      <div className="col-span-2 md:col-span-3">
                        <Label>Notes</Label>
                        <Textarea
                          placeholder="How was your balance today?"
                          value={newMedia.notes}
                          onChange={(e) => setNewMedia({ ...newMedia, notes: e.target.value })}
                        />
                      </div>
                      <div className="col-span-2 md:col-span-3">
                        <Button onClick={addMediaEntry} className="w-full">
                          <Plus className="mr-2 h-4 w-4" />
                          Add Entry
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Entries Table */}
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Study Hours</TableHead>
                        <TableHead>Reward Time</TableHead>
                        <TableHead>Ratio (Study:Reward)</TableHead>
                        <TableHead>Title Watched</TableHead>
                        <TableHead>Notes</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mediaEntries.map((entry) => (
                        <TableRow key={entry.id}>
                          <TableCell className="font-medium">{entry.date}</TableCell>
                          <TableCell>{entry.studyHours}</TableCell>
                          <TableCell>{entry.rewardTime}</TableCell>
                          <TableCell>
                            <span className={`font-bold ${getRatioColor(entry.ratio)}`}>
                              {entry.ratio}
                            </span>
                          </TableCell>
                          <TableCell>{entry.title}</TableCell>
                          <TableCell className="max-w-[200px] truncate">
                            {entry.notes}
                          </TableCell>
                          <TableCell>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => deleteMediaEntry(entry.id)}
                            >
                              <Trash2 className="h-4 w-4 text-red-600" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                {/* Statistics */}
                {mediaEntries.length > 0 && (
                  <Card className="bg-muted">
                    <CardHeader>
                      <CardTitle className="text-lg">Statistics</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                        <div>
                          <div className="text-2xl font-bold">
                            {mediaEntries.reduce((sum, e) => sum + e.studyHours, 0).toFixed(1)}h
                          </div>
                          <div className="text-sm text-muted-foreground">Total Study</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold">
                            {mediaEntries.reduce((sum, e) => sum + e.rewardTime, 0).toFixed(1)}h
                          </div>
                          <div className="text-sm text-muted-foreground">Total Reward</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold">
                            {(mediaEntries.reduce((sum, e) => sum + e.studyHours, 0) /
                              mediaEntries.reduce((sum, e) => sum + e.rewardTime, 0)).toFixed(2)}:1
                          </div>
                          <div className="text-sm text-muted-foreground">Average Ratio</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold">{mediaEntries.length}</div>
                          <div className="text-sm text-muted-foreground">Total Entries</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Ratio Guide */}
                <Card className="border-blue-200 bg-blue-50 dark:bg-blue-950">
                  <CardHeader>
                    <CardTitle className="text-lg">Ratio Guide</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge className="bg-green-600">Excellent</Badge>
                      <span className="text-sm">3:1 or higher - Great balance!</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className="bg-yellow-600">Good</Badge>
                      <span className="text-sm">2:1 to 3:1 - Good balance</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className="bg-red-600">Needs Work</Badge>
                      <span className="text-sm">Below 2:1 - Consider more study time</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default StudentPlanner;
