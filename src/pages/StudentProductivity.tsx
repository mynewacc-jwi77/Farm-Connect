import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PomodoroTimer from "@/components/student/PomodoroTimer";
import DailyPlanner from "@/components/student/DailyPlanner";
import AnimeTracker from "@/components/student/AnimeTracker";

const StudentProductivity = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-purple-900 dark:to-indigo-900 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent mb-3">
            Student Productivity Hub
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-lg">
            Master your time, achieve your goals, enjoy your rewards
          </p>
        </div>

        <Tabs defaultValue="pomodoro" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
            <TabsTrigger value="pomodoro" className="text-sm md:text-base">
              ⏱️ Pomodoro
            </TabsTrigger>
            <TabsTrigger value="planner" className="text-sm md:text-base">
              📅 Daily Planner
            </TabsTrigger>
            <TabsTrigger value="tracker" className="text-sm md:text-base">
              🎬 Anime Tracker
            </TabsTrigger>
          </TabsList>

          <TabsContent value="pomodoro">
            <PomodoroTimer />
          </TabsContent>

          <TabsContent value="planner">
            <DailyPlanner />
          </TabsContent>

          <TabsContent value="tracker">
            <AnimeTracker />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default StudentProductivity;
