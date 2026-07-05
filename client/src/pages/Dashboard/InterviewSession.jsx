import { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { useParams, useNavigate, Navigate } from 'react-router-dom';
import { getInterviewTemplateById } from '../../constants/interviewData';
import { MOCK_QUESTIONS } from '../../constants/interviewQuestionsData';
import { SessionHeader } from '../../components/interview/SessionHeader';
import { ProgressIndicator } from '../../components/interview/ProgressIndicator';
import { QuestionCard } from '../../components/interview/QuestionCard';
import { SessionTimer } from '../../components/interview/SessionTimer';
import { SessionNavigation } from '../../components/interview/SessionNavigation';
import { EndInterviewDialog } from '../../components/interview/EndInterviewDialog';
import { FinishInterviewDialog } from '../../components/interview/FinishInterviewDialog';
import { VoiceRecorder } from '../../components/interview/VoiceRecorder';
import { CameraRecorder } from '../../components/interview/CameraRecorder';
import { getSupportedVideoMimeType } from '../../utils/helpers';
import { generateDeterministicReport } from '../../utils/reportGenerator';
import * as reportRepository from '../../utils/reportRepository';

export const InterviewSession = () => {
  const { templateId } = useParams();
  const navigate = useNavigate();

  // 1. Resolve template metadata
  const template = useMemo(
    () => getInterviewTemplateById(templateId),
    [templateId]
  );

  // 2. Resolve mock questions
  const questions = useMemo(
    () => MOCK_QUESTIONS[templateId] || [],
    [templateId]
  );

  // State Management
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isEndDialogOpen, setIsEndDialogOpen] = useState(false);
  const [isFinishDialogOpen, setIsFinishDialogOpen] = useState(false);
  const [remainingTime, setRemainingTime] = useState(() => {
    if (!template) return 1500;
    const minutes = parseInt(template.duration, 10) || 25;
    return minutes * 60;
  });
  const [isTimerActive, setIsTimerActive] = useState(true);

  // Resolved question variables placed early to avoid reference hosting issues
  const activeQuestion = questions[currentQuestionIndex];
  const totalQuestions = questions.length;
  const isFirst = currentQuestionIndex === 0;
  const isLast = currentQuestionIndex === totalQuestions - 1;

  // Voice/Video Recording State Management
  const [responses, setResponses] = useState({});
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [recorderError, setRecorderError] = useState(null);

  // Camera specific states
  const [isCameraMode, setIsCameraMode] = useState(false);
  const [isCameraLoading, setIsCameraLoading] = useState(false);

  // Component lifecycle safety flag
  const isMountedRef = useRef(true);
  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  // Refs for audio hardware streams & chunks
  const mediaRecorderRef = useRef(null);
  const streamRef = useRef(null);
  const chunksRef = useRef([]);
  const recordingTimerRef = useRef(null);
  const recordingStartTimeRef = useRef(null);

  // Camera specific refs
  const cameraStreamRef = useRef(null);
  const videoRecorderRef = useRef(null);
  const videoChunksRef = useRef([]);
  const videoPreviewRef = useRef(null);

  // Ref to always access the latest responses on unmount cleanup
  const responsesRef = useRef(responses);
  const isFinishingRef = useRef(false);
  useEffect(() => {
    responsesRef.current = responses;
  }, [responses]);

  const stopAllMediaResources = useCallback(() => {
    // Stop video recorders
    if (
      videoRecorderRef.current &&
      videoRecorderRef.current.state !== 'inactive'
    ) {
      videoRecorderRef.current.stop();
    }
    // Stop audio recorders
    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state !== 'inactive'
    ) {
      mediaRecorderRef.current.stop();
    }
    // Stop audio stream tracks
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    // Stop camera stream tracks
    if (cameraStreamRef.current) {
      cameraStreamRef.current.getTracks().forEach((track) => track.stop());
      cameraStreamRef.current = null;
    }
    // Clear recording timers
    if (recordingTimerRef.current) {
      clearInterval(recordingTimerRef.current);
      recordingTimerRef.current = null;
    }
  }, []);

  // Cleanup all generated object URLs on unmount to prevent memory leaks
  useEffect(() => {
    return () => {
      stopAllMediaResources();
      // Only revoke response URLs if we did NOT finish and generate a persistent report.
      // If we finished, ownership of the URLs is handed off to reportStorage/ReportDetail.
      if (!isFinishingRef.current) {
        Object.values(responsesRef.current).forEach((res) => {
          if (res?.url) {
            try {
              URL.revokeObjectURL(res.url);
            } catch (err) {
              console.warn(
                'Failed to revoke Object URL on session unmount:',
                err
              );
            }
          }
        });
      }
    };
  }, [stopAllMediaResources]);

  // Unified reset utility for temporary state
  const resetRecordingState = useCallback(() => {
    setIsRecording(false);
    setRecordingSeconds(0);
    setRecorderError(null);
    recordingStartTimeRef.current = null;
    chunksRef.current = [];
    videoChunksRef.current = [];
    if (recordingTimerRef.current) {
      clearInterval(recordingTimerRef.current);
      recordingTimerRef.current = null;
    }
  }, []);

  const handleEnableCamera = useCallback(async () => {
    if (isCameraLoading || cameraStreamRef.current) return;
    setRecorderError(null);
    setIsCameraLoading(true);

    const isMediaSupported = !!(navigator.mediaDevices && window.MediaRecorder);
    if (!isMediaSupported) {
      if (isMountedRef.current) {
        setRecorderError(
          'Audio/video recording is not supported by your current browser environment.'
        );
        setIsCameraLoading(false);
      }
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480 },
        audio: true,
      });

      if (!isMountedRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }

      cameraStreamRef.current = stream;
      setIsCameraMode(true);
      setIsCameraLoading(false);
    } catch (err) {
      console.error('Error enabling camera:', err);
      if (isMountedRef.current) {
        setRecorderError(
          'Webcam or microphone access denied. Please ensure permissions are granted.'
        );
        setIsCameraLoading(false);
      }
    }
  }, [isCameraLoading]);

  const handleDisableCamera = useCallback(() => {
    if (cameraStreamRef.current) {
      cameraStreamRef.current.getTracks().forEach((track) => track.stop());
      cameraStreamRef.current = null;
    }
    setIsCameraMode(false);
    resetRecordingState();
  }, [resetRecordingState]);

  const handleStartRecording = useCallback(async () => {
    setRecorderError(null);

    // Browser capability check
    const isRecordingSupported = !!(
      navigator.mediaDevices && window.MediaRecorder
    );
    if (!isRecordingSupported) {
      setRecorderError(
        'Recording is not supported by your current browser environment.'
      );
      return;
    }

    try {
      if (isCameraMode) {
        // Video + Audio Recording Flow
        if (!cameraStreamRef.current) {
          setRecorderError(
            'Camera preview is not active. Please enable the camera feed first.'
          );
          return;
        }

        const mimeType = getSupportedVideoMimeType();
        const options = mimeType ? { mimeType } : undefined;

        const mediaRecorder = new MediaRecorder(
          cameraStreamRef.current,
          options
        );
        videoRecorderRef.current = mediaRecorder;
        videoChunksRef.current = [];

        mediaRecorder.ondataavailable = (e) => {
          if (e.data && e.data.size > 0) {
            videoChunksRef.current.push(e.data);
          }
        };

        mediaRecorder.onstop = () => {
          const blob = new Blob(videoChunksRef.current, {
            type: mimeType || 'video/webm',
          });
          const url = URL.createObjectURL(blob);
          const duration = recordingStartTimeRef.current
            ? Math.round((Date.now() - recordingStartTimeRef.current) / 1000)
            : 0;

          // Save the video response for the active question
          setResponses((prev) => ({
            ...prev,
            [activeQuestion.id]: {
              type: 'video',
              blob,
              url,
              duration,
            },
          }));

          // Reset chunks to free memory
          videoChunksRef.current = [];
        };

        // Reset recording timer and start count-up
        setRecordingSeconds(0);
        recordingStartTimeRef.current = Date.now();
        recordingTimerRef.current = setInterval(() => {
          setRecordingSeconds((prev) => prev + 1);
        }, 1000);

        mediaRecorder.start();
        setIsRecording(true);
      } else {
        // Audio-Only Recording Flow
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: true,
        });

        if (!isMountedRef.current) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }

        streamRef.current = stream;

        const mediaRecorder = new MediaRecorder(stream);
        mediaRecorderRef.current = mediaRecorder;
        chunksRef.current = [];

        mediaRecorder.ondataavailable = (e) => {
          if (e.data && e.data.size > 0) {
            chunksRef.current.push(e.data);
          }
        };

        mediaRecorder.onstop = () => {
          const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
          const url = URL.createObjectURL(blob);
          const duration = recordingStartTimeRef.current
            ? Math.round((Date.now() - recordingStartTimeRef.current) / 1000)
            : 0;

          // Save the audio response for the active question
          setResponses((prev) => ({
            ...prev,
            [activeQuestion.id]: {
              type: 'audio',
              blob,
              url,
              duration,
            },
          }));

          // Reset chunks to free memory
          chunksRef.current = [];
        };

        // Reset recording timer and start count-up
        setRecordingSeconds(0);
        recordingStartTimeRef.current = Date.now();
        recordingTimerRef.current = setInterval(() => {
          setRecordingSeconds((prev) => prev + 1);
        }, 1000);

        mediaRecorder.start();
        setIsRecording(true);
      }
    } catch (err) {
      console.error('Error starting recording:', err);
      if (isMountedRef.current) {
        setRecorderError(
          isCameraMode
            ? 'Failed to start video recording. Please ensure camera and microphone are connected and accessible.'
            : 'Microphone access denied. Please enable permission to record your response.'
        );
      }
    }
  }, [isCameraMode, activeQuestion.id]);

  const handleStopRecording = useCallback(() => {
    if (isCameraMode) {
      if (
        videoRecorderRef.current &&
        videoRecorderRef.current.state !== 'inactive'
      ) {
        videoRecorderRef.current.stop();
      }
      // Stop webcam tracks to release camera hardware light during review
      if (cameraStreamRef.current) {
        cameraStreamRef.current.getTracks().forEach((track) => track.stop());
        cameraStreamRef.current = null;
      }
    } else {
      if (
        mediaRecorderRef.current &&
        mediaRecorderRef.current.state !== 'inactive'
      ) {
        mediaRecorderRef.current.stop();
      }
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      }
    }

    if (recordingTimerRef.current) {
      clearInterval(recordingTimerRef.current);
      recordingTimerRef.current = null;
    }
    recordingStartTimeRef.current = null;
    setIsRecording(false);
  }, [isCameraMode]);

  const handleDeleteResponse = useCallback(() => {
    const currentResponse = responses[activeQuestion.id];
    if (currentResponse?.url) {
      URL.revokeObjectURL(currentResponse.url);
    }
    setResponses((prev) => {
      const updated = { ...prev };
      delete updated[activeQuestion.id];
      return updated;
    });
    resetRecordingState();

    // Auto-restore preview if video mode is enabled
    if (isCameraMode) {
      handleEnableCamera();
    }
  }, [
    activeQuestion.id,
    responses,
    isCameraMode,
    handleEnableCamera,
    resetRecordingState,
  ]);

  // Transition-driven Camera Stream Lifecycle & State Resets
  useEffect(() => {
    resetRecordingState();

    if (isCameraMode && !responses[activeQuestion.id]) {
      if (!cameraStreamRef.current) {
        handleEnableCamera();
      }
    } else {
      if (cameraStreamRef.current) {
        cameraStreamRef.current.getTracks().forEach((track) => track.stop());
        cameraStreamRef.current = null;
      }
    }
  }, [
    currentQuestionIndex,
    isCameraMode,
    responses,
    activeQuestion.id,
    handleEnableCamera,
    resetRecordingState,
  ]);

  // Simulated Timer Engine Countdown
  useEffect(() => {
    if (!isTimerActive || remainingTime <= 0) {
      return;
    }

    const interval = setInterval(() => {
      setRemainingTime((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => clearInterval(interval);
  }, [isTimerActive, remainingTime]);

  // Invalid Template or Questions Redirect Handler
  if (!template || questions.length === 0) {
    return <Navigate to="/dashboard/interviews" replace />;
  }

  // Handler Callbacks
  const handlePrevious = () => {
    if (isFirst) return;
    setCurrentQuestionIndex((prev) => prev - 1);
  };

  const handleNext = () => {
    if (isLast) {
      setIsTimerActive(false); // Pause timer during confirmation dialog
      setIsFinishDialogOpen(true);
    } else {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  };

  const handleEndSessionClick = () => {
    setIsTimerActive(false); // Pause timer during confirmation dialog
    setIsEndDialogOpen(true);
  };

  const handleCancelEnd = () => {
    setIsEndDialogOpen(false);
    setIsTimerActive(true); // Resume timer
  };

  const handleConfirmEnd = () => {
    setIsEndDialogOpen(false);
    stopAllMediaResources();
    navigate('/dashboard/interviews');
  };

  const handleCancelFinish = () => {
    setIsFinishDialogOpen(false);
    setIsTimerActive(true); // Resume timer
  };

  const handleConfirmFinish = async () => {
    setIsFinishDialogOpen(false);
    isFinishingRef.current = true; // Hand over Object URL ownership to Reports dashboard
    stopAllMediaResources();

    try {
      // 1. Generate unique report metadata attributes
      const reportId = reportRepository.generateUUID();
      const createdAt = new Date().toISOString();

      // 2. Build the active Blobs map, including the pre-existing Object URL
      const blobMap = {};
      Object.entries(responses).forEach(([questionId, res]) => {
        if (res?.blob) {
          blobMap[questionId] = {
            blob: res.blob,
            type: res.type,
            url: res.url, // Pass the existing URL to prevent duplicate URL allocation
          };
        }
      });

      // 3. Generate report metadata deterministically
      const report = generateDeterministicReport(
        template,
        responses,
        reportId,
        createdAt
      );

      // 4. Save the report through the repository abstraction layer
      const savedReport = await reportRepository.saveReport(report, blobMap);

      // 5. Cache the saved report ID to auto-load in Reports dashboard
      localStorage.setItem('INTERVIU_ACTIVE_REPORT_ID', savedReport.id);
    } catch (err) {
      console.error('Failed to compile and save interview report:', err);
    }

    navigate('/dashboard/reports');
  };

  const activeResponse = responses[activeQuestion.id] || null;

  // Render camera recorder if there is a saved video response, or if camera mode is enabled with no response yet
  const renderVideoRecorder = activeResponse
    ? activeResponse.type === 'video'
    : isCameraMode;

  return (
    <div className="h-screen w-full overflow-hidden flex flex-col bg-bg-dark text-white select-none">
      {/* Header Panel */}
      <SessionHeader
        title={template.title}
        difficulty={template.difficulty}
        onEndSession={handleEndSessionClick}
      />

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-6 md:p-8 flex flex-col justify-center items-center gap-8 max-w-7xl mx-auto w-full">
        {/* Timer Box */}
        <SessionTimer remainingTime={remainingTime} />

        {/* Progress Bar */}
        <ProgressIndicator
          current={currentQuestionIndex + 1}
          total={totalQuestions}
        />

        {/* Question Display Card */}
        <QuestionCard
          currentNumber={currentQuestionIndex + 1}
          totalQuestions={totalQuestions}
          questionText={activeQuestion.text}
          expectedDuration={activeQuestion.expectedDuration}
        />

        {/* Segmented Mode Selector Tabs (only shown when not actively recording) */}
        {!isRecording && (
          <div className="flex bg-white/[0.02] border border-white/[0.06] p-1 rounded-xl gap-1 select-none">
            <button
              onClick={handleDisableCamera}
              className={`py-1.5 px-4 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer outline-none
                ${
                  !isCameraMode
                    ? 'bg-brand-secondary text-black shadow-md font-bold'
                    : 'text-text-secondary hover:text-white font-medium'
                }
              `}
            >
              Audio Response
            </button>
            <button
              onClick={handleEnableCamera}
              className={`py-1.5 px-4 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer outline-none
                ${
                  isCameraMode
                    ? 'bg-brand-secondary text-black shadow-md font-bold'
                    : 'text-text-secondary hover:text-white font-medium'
                }
              `}
            >
              Video Response
            </button>
          </div>
        )}

        {/* Recording Widget (Voice or Camera) */}
        {renderVideoRecorder ? (
          <CameraRecorder
            videoRef={videoPreviewRef}
            response={activeResponse}
            isCameraActive={isCameraMode}
            isCameraLoading={isCameraLoading}
            isRecording={isRecording}
            recordingSeconds={recordingSeconds}
            error={recorderError}
            stream={cameraStreamRef.current}
            onEnableCamera={handleEnableCamera}
            onDisableCamera={handleDisableCamera}
            onStartRecording={handleStartRecording}
            onStopRecording={handleStopRecording}
            onDeleteResponse={handleDeleteResponse}
          />
        ) : (
          <VoiceRecorder
            response={activeResponse}
            isRecording={isRecording}
            recordingSeconds={recordingSeconds}
            error={recorderError}
            onStartRecording={handleStartRecording}
            onStopRecording={handleStopRecording}
            onDeleteResponse={handleDeleteResponse}
          />
        )}

        {/* Player Navigation Row */}
        <SessionNavigation
          onPrevious={handlePrevious}
          onNext={handleNext}
          isFirst={isFirst}
          isLast={isLast}
          isDisabled={isRecording}
        />
      </main>

      {/* Premature Exit Dialog */}
      <EndInterviewDialog
        isOpen={isEndDialogOpen}
        onClose={handleCancelEnd}
        onConfirm={handleConfirmEnd}
      />

      {/* Completion Dialog */}
      <FinishInterviewDialog
        isOpen={isFinishDialogOpen}
        onClose={handleCancelFinish}
        onConfirm={handleConfirmFinish}
      />
    </div>
  );
};

export default InterviewSession;
