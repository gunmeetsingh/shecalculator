import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import SEO from "@/components/SEO";
import AdSenseSlot from "@/components/AdSenseSlot";
import { Activity, Play, Pause, RotateCcw, Clock, AlertTriangle, CheckCircle } from "lucide-react";

interface KickSession {
  date: Date;
  kicks: number;
  duration: number; // in minutes
  completed: boolean;
}

export default function KickCounterCalculator() {
  const [kicks, setKicks] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [startTime, setStartTime] = useState<Date | null>(null);
  const [duration, setDuration] = useState(0);
  const [sessions, setSessions] = useState<KickSession[]>([]);
  const [targetKicks, setTargetKicks] = useState("10");

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    
    if (isActive && startTime) {
      interval = setInterval(() => {
        setDuration(Math.floor((new Date().getTime() - startTime.getTime()) / 1000 / 60));
      }, 1000);
    } else if (!isActive) {
      if (interval) clearInterval(interval);
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, startTime]);

  const startSession = () => {
    setIsActive(true);
    setStartTime(new Date());
    setKicks(0);
    setDuration(0);
  };

  const pauseSession = () => {
    setIsActive(false);
  };

  const resumeSession = () => {
    if (startTime) {
      const pausedTime = duration;
      setStartTime(new Date(new Date().getTime() - (pausedTime * 60 * 1000)));
      setIsActive(true);
    }
  };

  const addKick = () => {
    const newKicks = kicks + 1;
    setKicks(newKicks);
    
    // Auto-complete if target reached
    if (newKicks >= parseInt(targetKicks)) {
      completeSession();
    }
  };

  const completeSession = () => {
    if (startTime) {
      const newSession: KickSession = {
        date: startTime,
        kicks: kicks,
        duration: duration,
        completed: kicks >= parseInt(targetKicks)
      };
      
      setSessions([newSession, ...sessions.slice(0, 9)]); // Keep last 10 sessions
      resetSession();
    }
  };

  const resetSession = () => {
    setIsActive(false);
    setStartTime(null);
    setKicks(0);
    setDuration(0);
  };

  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  const getSessionStatus = (session: KickSession) => {
    if (session.kicks >= parseInt(targetKicks)) {
      if (session.duration <= 60) {
        return { text: "Normal", color: "text-green-600 dark:text-green-400", icon: CheckCircle };
      } else {
        return { text: "Slow but Complete", color: "text-yellow-600 dark:text-yellow-400", icon: AlertTriangle };
      }
    } else {
      return { text: "Incomplete", color: "text-red-600 dark:text-red-400", icon: AlertTriangle };
    }
  };

  return (
    <>
      <SEO
        title="Baby Kick Counter - Track Fetal Movement During Pregnancy"
        description="Track your baby's movements and kicks during pregnancy. Monitor fetal activity patterns and ensure your baby's well-being with our kick counter."
        keywords="kick counter, fetal movement, baby kicks, pregnancy tracker, fetal monitoring"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <Activity className="h-16 w-16 text-primary-500 mx-auto mb-4" />
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Baby Kick Counter
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Track your baby's movements and kicks to monitor fetal activity and ensure your little one's well-being
            </p>
          </div>

          {/* Settings */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-center">Kick Counting Settings</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="max-w-xs mx-auto">
                <Label htmlFor="targetKicks" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Target Kicks
                </Label>
                <Input
                  type="number"
                  id="targetKicks"
                  value={targetKicks}
                  onChange={(e) => setTargetKicks(e.target.value)}
                  min="5"
                  max="20"
                  disabled={isActive}
                />
                <p className="text-xs text-gray-500 mt-1">Most common: 10 kicks in 2 hours</p>
              </div>
            </CardContent>
          </Card>

          {/* Main Counter */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <div className="text-center">
                {/* Timer and Status */}
                <div className="mb-8">
                  <div className="flex items-center justify-center mb-4">
                    <Clock className="h-6 w-6 text-gray-500 mr-2" />
                    <span className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                      {formatTime(duration)}
                    </span>
                  </div>
                  
                  {isActive && (
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-2"></div>
                      Counting active
                    </div>
                  )}
                </div>

                {/* Kick Count */}
                <div className="mb-8">
                  <div className="text-6xl lg:text-8xl font-bold text-primary-500 mb-4">
                    {kicks}
                  </div>
                  <p className="text-xl text-gray-600 dark:text-gray-400">
                    kicks counted
                  </p>
                  <p className="text-sm text-gray-500">
                    Target: {targetKicks} kicks
                  </p>
                </div>

                {/* Control Buttons */}
                <div className="space-y-4">
                  {!isActive && startTime === null && (
                    <Button
                      onClick={startSession}
                      size="lg"
                      className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 text-lg"
                    >
                      <Play className="h-5 w-5 mr-2" />
                      Start Counting
                    </Button>
                  )}

                  {isActive && (
                    <div className="space-x-4">
                      <Button
                        onClick={addKick}
                        size="lg"
                        className="bg-primary-500 hover:bg-primary-600 text-white px-12 py-6 text-xl"
                      >
                        <Activity className="h-6 w-6 mr-2" />
                        KICK!
                      </Button>
                    </div>
                  )}

                  <div className="space-x-4">
                    {isActive && (
                      <Button
                        onClick={pauseSession}
                        variant="outline"
                        size="lg"
                      >
                        <Pause className="h-5 w-5 mr-2" />
                        Pause
                      </Button>
                    )}

                    {!isActive && startTime !== null && (
                      <Button
                        onClick={resumeSession}
                        variant="outline"
                        size="lg"
                      >
                        <Play className="h-5 w-5 mr-2" />
                        Resume
                      </Button>
                    )}

                    {startTime !== null && (
                      <>
                        <Button
                          onClick={completeSession}
                          variant="outline"
                          size="lg"
                          className="text-green-600 border-green-600 hover:bg-green-50"
                        >
                          <CheckCircle className="h-5 w-5 mr-2" />
                          Complete
                        </Button>

                        <Button
                          onClick={resetSession}
                          variant="outline"
                          size="lg"
                          className="text-red-600 border-red-600 hover:bg-red-50"
                        >
                          <RotateCcw className="h-5 w-5 mr-2" />
                          Reset
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Adsense Results Area */}
          <div className="mb-8">
            <AdSenseSlot slot="results" className="flex justify-center" />
          </div>

          {/* Recent Sessions */}
          {sessions.length > 0 && (
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="text-center">Recent Sessions</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {sessions.map((session, index) => {
                    const status = getSessionStatus(session);
                    
                    return (
                      <div key={index} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <div className="flex items-center">
                          <status.icon className={`h-5 w-5 mr-3 ${status.color}`} />
                          <div>
                            <p className="font-medium text-gray-900 dark:text-gray-100">
                              {session.date.toLocaleDateString()} at {session.date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                            </p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {session.kicks} kicks in {formatTime(session.duration)}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className={`text-sm font-medium ${status.color}`}>
                            {status.text}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Educational Content */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Understanding Fetal Movement</h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">When to Start Kick Counting</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Most doctors recommend starting kick counting around 28 weeks of pregnancy, when movements become more regular and predictable.
                  </p>
                  
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Normal Patterns</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400">
                    <li>10 kicks in 2 hours or less is normal</li>
                    <li>Baby is most active in the evening</li>
                    <li>Movement patterns are individual to each baby</li>
                    <li>Some babies are naturally more active than others</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Tips for Kick Counting</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400 mb-4">
                    <li>Choose a time when baby is usually active</li>
                    <li>Sit or lie in a comfortable position</li>
                    <li>Focus on any movement: kicks, rolls, or flutters</li>
                    <li>Count until you reach 10 movements</li>
                    <li>Do this at the same time each day</li>
                  </ul>
                  
                  <div className="bg-red-50 dark:bg-red-900 border border-red-200 dark:border-red-700 rounded-lg p-4">
                    <p className="text-sm text-red-800 dark:text-red-200">
                      <AlertTriangle className="h-4 w-4 inline mr-2" />
                      <strong>When to Call Your Doctor:</strong> If you don't feel 10 movements in 2 hours, or if you notice a significant decrease in your baby's usual movement pattern.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
