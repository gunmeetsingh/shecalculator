import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import SEO from "@/components/SEO";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Timer, Baby, Play, Pause, RotateCcw, CheckCircle, AlertTriangle } from "lucide-react";
import AdSenseSlot from "@/components/AdSenseSlot";

const kickCounterSchema = z.object({
  gestationalWeek: z.number().min(20, "Kick counting typically starts at 20 weeks").max(42),
  babyName: z.string().optional(),
});

type KickCounterFormData = z.infer<typeof kickCounterSchema>;

interface KickSession {
  id: string;
  date: string;
  startTime: string;
  endTime?: string;
  kickCount: number;
  duration?: number; // in minutes
  completed: boolean;
}

export default function KickCounterCalculator() {
  const [isActive, setIsActive] = useState(false);
  const [kickCount, setKickCount] = useState(0);
  const [startTime, setStartTime] = useState<Date | null>(null);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [sessions, setSessions] = useState<KickSession[]>([]);
  const [gestationalWeek, setGestationalWeek] = useState<number>(28);

  const form = useForm<KickCounterFormData>({
    resolver: zodResolver(kickCounterSchema),
    defaultValues: {
      gestationalWeek: 28,
    },
  });

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isActive && startTime) {
      interval = setInterval(() => {
        setElapsedTime(Math.floor((Date.now() - startTime.getTime()) / 1000));
      }, 1000);
    } else if (!isActive && interval) {
      clearInterval(interval);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, startTime]);

  const startSession = () => {
    const now = new Date();
    setStartTime(now);
    setIsActive(true);
    setKickCount(0);
    setElapsedTime(0);
  };

  const pauseSession = () => {
    setIsActive(false);
  };

  const resumeSession = () => {
    if (startTime) {
      setIsActive(true);
    }
  };

  const addKick = () => {
    if (isActive) {
      const newCount = kickCount + 1;
      setKickCount(newCount);
      
      // Auto-complete when reaching 10 kicks
      if (newCount >= 10) {
        completeSession();
      }
    }
  };

  const completeSession = () => {
    if (startTime) {
      const endTime = new Date();
      const duration = Math.floor((endTime.getTime() - startTime.getTime()) / (1000 * 60)); // in minutes
      
      const session: KickSession = {
        id: Date.now().toString(),
        date: startTime.toDateString(),
        startTime: startTime.toLocaleTimeString(),
        endTime: endTime.toLocaleTimeString(),
        kickCount,
        duration,
        completed: true
      };
      
      setSessions(prev => [session, ...prev.slice(0, 9)]); // Keep last 10 sessions
      resetSession();
    }
  };

  const resetSession = () => {
    setIsActive(false);
    setKickCount(0);
    setStartTime(null);
    setElapsedTime(0);
  };

  const onSubmit = (data: KickCounterFormData) => {
    setGestationalWeek(data.gestationalWeek);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getSessionStatus = (session: KickSession) => {
    if (session.kickCount >= 10) {
      return { status: "excellent", color: "text-green-600", message: "Excellent activity" };
    } else if (session.kickCount >= 5) {
      return { status: "good", color: "text-blue-600", message: "Good activity" };
    } else {
      return { status: "low", color: "text-orange-600", message: "Lower activity" };
    }
  };

  const getRecommendations = () => {
    const recentSessions = sessions.slice(0, 3);
    const recommendations = [
      "Count kicks when baby is usually active (often after meals)",
      "Find a quiet, comfortable place to focus on movements",
      "Count all movements: kicks, punches, rolls, and jabs",
      "Normal is 10 movements in 2 hours or less",
      "Contact your healthcare provider if patterns change significantly"
    ];

    if (recentSessions.length > 0) {
      const lowActivitySessions = recentSessions.filter(s => s.kickCount < 5);
      if (lowActivitySessions.length >= 2) {
        recommendations.unshift("Consider consulting your doctor about recent lower activity levels");
      }
    }

    return recommendations.slice(0, 6);
  };

  return (
    <>
      <SEO
        title="Baby Kick Counter - Track Fetal Movements During Pregnancy"
        description="Track your baby's movements with our kick counter. Monitor fetal activity patterns and ensure your baby's wellbeing during pregnancy."
        keywords="baby kick counter, fetal movement tracker, pregnancy kick counter, baby movement monitor"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <Baby className="h-12 w-12 text-primary mr-4" />
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100">
                Baby Kick Counter
              </h1>
            </div>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Track your baby's movements and monitor fetal activity patterns
            </p>
          </div>

          {/* Setup Form */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Session Setup</CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="gestationalWeek"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Gestational Week</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              placeholder="28"
                              {...field}
                              onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                            />
                          </FormControl>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Kick counting typically starts at 20 weeks
                          </p>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="babyName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Baby's Name (Optional)</FormLabel>
                          <FormControl>
                            <Input
                              type="text"
                              placeholder="Baby"
                              {...field}
                            />
                          </FormControl>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Personalize your tracking experience
                          </p>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <Button type="submit" className="w-full">
                    Update Settings
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          {/* Kick Counter Interface */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Timer className="h-6 w-6 text-primary mr-2" />
                Kick Counter - Week {gestationalWeek}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center space-y-6">
                {/* Timer Display */}
                <div className="bg-gray-100 dark:bg-gray-800 rounded-full w-48 h-48 mx-auto flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                      {formatTime(elapsedTime)}
                    </div>
                    <div className="text-lg text-gray-600 dark:text-gray-400">
                      {isActive ? 'Counting...' : 'Ready'}
                    </div>
                  </div>
                </div>

                {/* Kick Count */}
                <div className="bg-primary-50 dark:bg-primary-900 rounded-lg p-6">
                  <h3 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                    Kick Count
                  </h3>
                  <div className="text-6xl font-bold text-primary mb-4">
                    {kickCount}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {kickCount >= 10 ? 'Great! 10 movements reached!' : `${10 - kickCount} more to reach 10`}
                  </div>
                </div>

                {/* Control Buttons */}
                <div className="flex justify-center space-x-4">
                  {!isActive && !startTime && (
                    <Button onClick={startSession} size="lg" className="px-8">
                      <Play className="h-5 w-5 mr-2" />
                      Start Counting
                    </Button>
                  )}
                  
                  {isActive && (
                    <>
                      <Button onClick={pauseSession} variant="outline" size="lg">
                        <Pause className="h-5 w-5 mr-2" />
                        Pause
                      </Button>
                      <Button onClick={addKick} size="lg" className="px-12 bg-green-600 hover:bg-green-700">
                        Add Kick
                      </Button>
                    </>
                  )}
                  
                  {!isActive && startTime && (
                    <>
                      <Button onClick={resumeSession} size="lg">
                        <Play className="h-5 w-5 mr-2" />
                        Resume
                      </Button>
                      <Button onClick={addKick} size="lg" className="px-12 bg-green-600 hover:bg-green-700">
                        Add Kick
                      </Button>
                    </>
                  )}
                  
                  {(isActive || startTime) && (
                    <>
                      <Button onClick={completeSession} variant="outline" size="lg">
                        <CheckCircle className="h-5 w-5 mr-2" />
                        Complete
                      </Button>
                      <Button onClick={resetSession} variant="outline" size="lg">
                        <RotateCcw className="h-5 w-5 mr-2" />
                        Reset
                      </Button>
                    </>
                  )}
                </div>

                {/* Quick Instructions */}
                <div className="bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-700 rounded-lg p-4">
                  <p className="text-blue-800 dark:text-blue-200 text-sm">
                    💡 <strong>How to count:</strong> Count all movements including kicks, punches, rolls, and jabs. 
                    Normal is 10 movements in 2 hours or less. The goal is to reach 10 movements.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Ad Space */}
          <AdSenseSlot slot="results" />

          {/* Recent Sessions */}
          {sessions.length > 0 && (
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Recent Sessions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {sessions.map((session) => {
                    const status = getSessionStatus(session);
                    return (
                      <div key={session.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <div>
                          <div className="flex items-center space-x-4">
                            <span className="font-medium text-gray-900 dark:text-gray-100">
                              {session.date}
                            </span>
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                              {session.startTime} - {session.endTime}
                            </span>
                          </div>
                          <div className={`text-sm ${status.color} mt-1`}>
                            {status.message}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                            {session.kickCount}
                          </div>
                          <div className="text-xs text-gray-600 dark:text-gray-400">
                            {session.duration} min
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Recommendations */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Kick Counting Guidelines</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {getRecommendations().map((recommendation, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600 dark:text-gray-400">{recommendation}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Information */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle>When to Count Kicks</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <h4>Best Times for Kick Counting:</h4>
                <ul>
                  <li><strong>After meals:</strong> Baby is often more active</li>
                  <li><strong>Evening:</strong> Many babies are active in the evening</li>
                  <li><strong>When lying down:</strong> You can focus better on movements</li>
                  <li><strong>Same time daily:</strong> Helps establish patterns</li>
                </ul>
                <p className="text-gray-600 dark:text-gray-400 mt-4">
                  Start counting from 28 weeks, though movements are felt earlier. Each baby has their own pattern of activity.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>When to Contact Your Doctor</CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <h4>Contact your healthcare provider if:</h4>
                <ul>
                  <li>Less than 10 movements in 2 hours</li>
                  <li>Significant decrease in usual movement patterns</li>
                  <li>No movements for several hours when baby is usually active</li>
                  <li>You're concerned about any changes</li>
                </ul>
                <div className="bg-red-50 dark:bg-red-900 border border-red-200 dark:border-red-700 rounded-lg p-4 mt-4">
                  <div className="flex items-start">
                    <AlertTriangle className="h-5 w-5 text-red-600 mr-2 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-red-800 dark:text-red-200 m-0">
                      <strong>Trust your instincts:</strong> If you're worried about your baby's movements, contact your healthcare provider immediately.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
