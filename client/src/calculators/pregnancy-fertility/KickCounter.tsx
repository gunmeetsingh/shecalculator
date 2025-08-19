import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import SEO from "@/components/SEO";
import { Play, Pause, RotateCcw, Plus, AlertTriangle } from "lucide-react";

interface KickSession {
  startTime: Date;
  endTime?: Date;
  kicks: number;
  duration?: number; // in minutes
}

export default function KickCounter() {
  const [isActive, setIsActive] = useState(false);
  const [kicks, setKicks] = useState(0);
  const [startTime, setStartTime] = useState<Date | null>(null);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [sessions, setSessions] = useState<KickSession[]>([]);
  const [showAlert, setShowAlert] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isActive && startTime) {
      interval = setInterval(() => {
        setElapsedTime(Math.floor((new Date().getTime() - startTime.getTime()) / 1000));
      }, 1000);
    }
    
    return () => clearInterval(interval);
  }, [isActive, startTime]);

  useEffect(() => {
    // Check if it took too long to reach 10 kicks (more than 2 hours)
    if (isActive && elapsedTime > 7200 && kicks < 10) {
      setShowAlert(true);
    }
  }, [elapsedTime, kicks, isActive]);

  const startSession = () => {
    const now = new Date();
    setIsActive(true);
    setStartTime(now);
    setKicks(0);
    setElapsedTime(0);
    setShowAlert(false);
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
      const newKicks = kicks + 1;
      setKicks(newKicks);
      
      // Auto-complete session when reaching 10 kicks
      if (newKicks === 10) {
        completeSession();
      }
    }
  };

  const completeSession = () => {
    if (startTime) {
      const endTime = new Date();
      const duration = Math.floor((endTime.getTime() - startTime.getTime()) / 60000); // minutes
      
      const session: KickSession = {
        startTime,
        endTime,
        kicks,
        duration,
      };
      
      setSessions(prev => [session, ...prev.slice(0, 9)]); // Keep last 10 sessions
      resetSession();
    }
  };

  const resetSession = () => {
    setIsActive(false);
    setKicks(0);
    setStartTime(null);
    setElapsedTime(0);
    setShowAlert(false);
  };

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  const getSessionStatus = (session: KickSession) => {
    if (session.duration && session.duration <= 60) {
      return { text: "Normal", color: "text-green-600 dark:text-green-400" };
    } else if (session.duration && session.duration <= 120) {
      return { text: "Slow", color: "text-yellow-600 dark:text-yellow-400" };
    }
    return { text: "Very Slow", color: "text-red-600 dark:text-red-400" };
  };

  return (
    <>
      <SEO
        title="Kick Counter - Track Your Baby's Movements | SheCalculator"
        description="Track your baby's kicks and movements during pregnancy. Monitor fetal activity with our easy-to-use kick counter tool."
        keywords="kick counter, baby movement tracker, fetal movement counter, baby kicks tracker, pregnancy movement monitor"
      />

      <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <Play className="h-12 w-12 text-blue-500 mr-3" />
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-gray-100">
                Baby Kick Counter
              </h1>
            </div>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Track your baby's movements to monitor fetal activity and well-being.
            </p>
          </div>

          {/* Main Counter */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-center">Current Session</CardTitle>
            </CardHeader>
            <CardContent className="text-center p-8">
              {/* Timer Display */}
              <div className="mb-6">
                <div className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                  {formatTime(elapsedTime)}
                </div>
                <p className="text-gray-600 dark:text-gray-400">Elapsed Time</p>
              </div>

              {/* Kick Count */}
              <div className="mb-8">
                <div className="text-6xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                  {kicks}
                </div>
                <p className="text-lg text-gray-600 dark:text-gray-400">
                  Kicks Counted {kicks >= 10 ? "✓" : ""}
                </p>
              </div>

              {/* Control Buttons */}
              <div className="flex justify-center space-x-4 mb-6">
                {!isActive && kicks === 0 ? (
                  <Button size="lg" onClick={startSession} className="bg-green-500 hover:bg-green-600">
                    <Play className="h-5 w-5 mr-2" />
                    Start Counting
                  </Button>
                ) : (
                  <>
                    {isActive ? (
                      <Button size="lg" onClick={pauseSession} variant="outline">
                        <Pause className="h-5 w-5 mr-2" />
                        Pause
                      </Button>
                    ) : (
                      <Button size="lg" onClick={resumeSession} className="bg-green-500 hover:bg-green-600">
                        <Play className="h-5 w-5 mr-2" />
                        Resume
                      </Button>
                    )}
                    
                    <Button size="lg" onClick={resetSession} variant="outline">
                      <RotateCcw className="h-5 w-5 mr-2" />
                      Reset
                    </Button>
                  </>
                )}
              </div>

              {/* Add Kick Button */}
              {(isActive || (kicks > 0 && kicks < 10)) && (
                <Button
                  size="lg"
                  onClick={addKick}
                  className="w-full bg-blue-500 hover:bg-blue-600 text-xl py-4"
                  disabled={!isActive}
                >
                  <Plus className="h-6 w-6 mr-2" />
                  Add Kick
                </Button>
              )}

              {kicks >= 10 && (
                <div className="mt-4 p-4 bg-green-50 dark:bg-green-900 rounded-lg">
                  <p className="text-green-700 dark:text-green-300 font-semibold">
                    Great! You've counted 10 kicks. Session completed automatically.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Alert for slow movement */}
          {showAlert && (
            <Alert className="mb-8 border-orange-500">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                <strong>Notice:</strong> It's been over 2 hours and fewer than 10 kicks have been counted. 
                Consider contacting your healthcare provider to discuss your baby's movement patterns.
              </AlertDescription>
            </Alert>
          )}

          {/* Recent Sessions */}
          {sessions.length > 0 && (
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Recent Sessions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {sessions.map((session, index) => (
                    <div key={index} className="flex justify-between items-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-gray-100">
                          {session.startTime.toLocaleDateString()} at {session.startTime.toLocaleTimeString()}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {session.kicks} kicks in {session.duration} minutes
                        </p>
                      </div>
                      <div className="text-right">
                        <span className={`font-semibold ${getSessionStatus(session).color}`}>
                          {getSessionStatus(session).text}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Instructions */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>How to Use the Kick Counter</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">When to Count</h3>
                  <ul className="text-gray-600 dark:text-gray-400 space-y-2 text-sm">
                    <li>• Best time is after meals when baby is usually active</li>
                    <li>• Choose a quiet time when you can focus</li>
                    <li>• Count at the same time each day</li>
                    <li>• Start counting from 28 weeks of pregnancy</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">How to Count</h3>
                  <ul className="text-gray-600 dark:text-gray-400 space-y-2 text-sm">
                    <li>• Lie on your left side or sit comfortably</li>
                    <li>• Count all movements (kicks, rolls, jabs)</li>
                    <li>• Press "Add Kick" for each movement felt</li>
                    <li>• Goal is to feel 10 movements within 2 hours</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* SEO Content */}
          <div className="prose prose-lg max-w-none dark:prose-invert">
            <h2>Understanding Fetal Movement Monitoring</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3>Why Track Baby's Movements?</h3>
                <p>
                  Monitoring your baby's movements is an important way to assess fetal well-being. Regular movement patterns indicate that your baby is getting enough oxygen and nutrients and is developing normally.
                </p>
                
                <h3>When Movements Start</h3>
                <ul>
                  <li><strong>18-25 weeks:</strong> First movements felt (quickening)</li>
                  <li><strong>28 weeks:</strong> Regular kick counting recommended</li>
                  <li><strong>32+ weeks:</strong> Movements become more pronounced</li>
                  <li><strong>36+ weeks:</strong> Less space, movements may feel different</li>
                </ul>
              </div>
              
              <div>
                <h3>Normal Movement Patterns</h3>
                <ul>
                  <li>10 movements in 2 hours or less is normal</li>
                  <li>Most active after meals and in evening</li>
                  <li>Quiet periods of 20-40 minutes are normal</li>
                  <li>Each baby has individual patterns</li>
                </ul>
                
                <h3>What Counts as Movement?</h3>
                <ul>
                  <li>Kicks and punches</li>
                  <li>Rolling and turning</li>
                  <li>Jabs and pokes</li>
                  <li>Stretching movements</li>
                </ul>
              </div>
            </div>

            <h3>When to Contact Your Healthcare Provider</h3>
            <Alert className="my-6">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                <strong>Call your healthcare provider if:</strong>
                <ul className="mt-2 ml-4">
                  <li>• It takes longer than 2 hours to feel 10 movements</li>
                  <li>• You notice a significant decrease in movement</li>
                  <li>• No movement felt for several hours</li>
                  <li>• Your baby's pattern changes dramatically</li>
                  <li>• You have any concerns about your baby's well-being</li>
                </ul>
              </AlertDescription>
            </Alert>

            <h3>Tips for Effective Kick Counting</h3>
            <div className="bg-blue-50 dark:bg-blue-900 p-6 rounded-lg">
              <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">Best Practices</h4>
              <ul className="text-gray-700 dark:text-gray-300">
                <li>Find a quiet, comfortable place to lie down or sit</li>
                <li>Choose a time when your baby is usually active</li>
                <li>Avoid caffeine before counting as it can affect movement</li>
                <li>Focus only on your baby's movements</li>
                <li>Keep a record of your counts</li>
              </ul>
            </div>

            <h3>Common Concerns About Fetal Movement</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
              <div className="bg-yellow-50 dark:bg-yellow-900 p-4 rounded-lg">
                <h4 className="font-semibold text-yellow-700 dark:text-yellow-300">Decreased Movement</h4>
                <p className="text-sm mt-2 text-gray-700 dark:text-gray-300">
                  Can be caused by baby's sleep cycle, position, or reduced amniotic fluid. Usually temporary but should be monitored.
                </p>
              </div>
              <div className="bg-green-50 dark:bg-green-900 p-4 rounded-lg">
                <h4 className="font-semibold text-green-700 dark:text-green-300">Increased Movement</h4>
                <p className="text-sm mt-2 text-gray-700 dark:text-gray-300">
                  Usually normal and indicates a healthy, active baby. Can increase after meals or when lying in certain positions.
                </p>
              </div>
            </div>

            <h3>Movement Changes by Trimester</h3>
            <ul>
              <li><strong>Second Trimester:</strong> First movements felt, may be irregular</li>
              <li><strong>Early Third Trimester:</strong> More regular patterns develop</li>
              <li><strong>Late Third Trimester:</strong> Less space, movements feel stronger but less frequent</li>
              <li><strong>Near Term:</strong> Movements may feel different but should not decrease significantly</li>
            </ul>

            <h3>Technology and Movement Monitoring</h3>
            <p>
              While kick counters and movement trackers are helpful tools, they don't replace regular prenatal care. Your healthcare provider may use additional methods to assess fetal well-being:
            </p>
            <ul>
              <li>Non-stress tests (NST)</li>
              <li>Biophysical profiles</li>
              <li>Doppler ultrasounds</li>
              <li>Amniotic fluid level checks</li>
            </ul>

            <Alert className="mt-6">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                <strong>Remember:</strong> This kick counter is a tool to help you monitor your baby's movements, but it doesn't replace professional medical care. Always trust your instincts - if something feels wrong, contact your healthcare provider immediately, even if your kick counts seem normal.
              </AlertDescription>
            </Alert>
          </div>
        </div>
      </div>
    </>
  );
}
