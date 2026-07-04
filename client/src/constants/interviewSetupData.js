export const SETUP_INSTRUCTIONS = [
  {
    id: 'quiet-env',
    text: 'Ensure you are in a quiet, distraction-free environment with good lighting.',
  },
  {
    id: 'read-carefully',
    text: 'Read each question prompt carefully before giving your response.',
  },
  {
    id: 'speak-clearly',
    text: 'Keep your eyes on the screen and speak clearly into your microphone.',
  },
  {
    id: 'tab-lock',
    text: 'Avoid switching tabs or closing the browser window, as it may terminate the session.',
  },
  {
    id: 'time-limit',
    text: 'You will have up to 2 minutes to record your verbal response for each question.',
  },
];

export const INITIAL_DEVICES = [
  { id: 'camera', name: 'Webcam Camera', type: 'camera', status: 'checking' },
  {
    id: 'microphone',
    name: 'Audio Microphone',
    type: 'microphone',
    status: 'checking',
  },
  {
    id: 'browser',
    name: 'Browser Support',
    type: 'browser',
    status: 'checking',
  },
];

export const CONSENT_TEXT =
  'I understand the interview guidelines and agree to proceed with this mock interview session.';
