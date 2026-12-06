export const brand = { name: 'Audio Reverser', mark: '♫', action: 'Give a try' };

export const navLinks = [
  { label: 'Try it', href: '#tool' },
  { label: 'How it works', href: '#how' },
  { label: 'Features', href: '#features' },
  { label: 'FAQ', href: '#faq' },
];

export const hero = {
  eyebrow: 'Reverse audio online',
  title: 'A different direction for your sound.',
  description: 'Turn a familiar sound into something unexpected. Choose a file name or a sample, then compare both directions.',
  tip: 'Study shell: nothing is uploaded, and no real audio is processed.',
  primary: 'Give a try',
  secondary: 'How it works',
};

export const samples = [
  { id: 'voice', label: 'Soft voice', seconds: 4 },
  { id: 'drum', label: 'Drum hit', seconds: 2 },
  { id: 'melody', label: 'Tiny melody', seconds: 6 },
];

export const sections = [
  {
    id: 'explore',
    kind: 'cards',
    title: 'One sound. Two ways to play.',
    description: 'The full site has a reverse singing challenge. This study page only shows the idea.',
    items: [
      { title: 'Reverse Singing Challenge', description: 'Keep the original, practice the backwards shape, then reveal another take.' },
      { title: 'Hear a sample first', description: 'Try a built-in example before choosing a file from your computer.' },
      { title: 'Stay with the homepage', description: 'This project does not include the extra challenge page.' },
    ],
  },
  {
    id: 'gallery',
    kind: 'cards',
    kicker: 'Sound studies',
    title: 'Familiar sounds. Unfamiliar shapes.',
    description: 'A voice becomes a texture. A beat becomes a swell. A tiny melody feels new again.',
    items: [
      { title: 'A voice, reimagined', description: 'A spoken sentence turns into texture when time runs backward.' },
      { title: 'Turn decay into a swell', description: 'The ending of a note can arrive before the attack.' },
      { title: 'Every beat has another side', description: 'A short hit can bloom into a tail.' },
      { title: 'Two channels, still together', description: 'The real tool keeps stereo positions. This demo only draws bars.' },
      { title: 'The shape of a whisper', description: 'Quiet sounds get a new outline.' },
      { title: 'Hear the echo first', description: 'The room can speak before the voice.' },
    ],
  },
  {
    id: 'introduce',
    kind: 'steps',
    kicker: 'Your sound, your pace',
    title: 'A simple audio reverser. Room to explore.',
    description: 'A file, a voice note, a few sung notes. Compare the original with its reverse.',
    items: [
      { title: 'Bring a file', description: 'The real tool accepts local audio the browser can decode, up to about 25 MB and 5 minutes.' },
      { title: 'Make a sound', description: 'The real tool can record a short clip. This demo only loads a pretend voice note.' },
      { title: 'Hear both directions', description: 'Switch between original and reversed. The bars flip to show the idea.' },
      { title: 'Keep the reverse', description: 'The real tool downloads WAV. This demo stops at a message instead of creating a file.' },
    ],
  },
  {
    id: 'benefits',
    kind: 'cards',
    kicker: 'Built around the sound',
    title: 'Less getting ready. More listening.',
    description: 'Small details from the homepage, shown here as plain cards.',
    items: [
      { title: 'Your audio stays with you', description: 'On the real site, reversal happens in the browser. Here, the file contents are not even read.' },
      { title: 'Focus on the good part', description: 'Start and end fields show how a section could be chosen.' },
      { title: 'Curiosity has a next step', description: 'If the reverse is interesting, the singing challenge is another page on the real site.' },
    ],
  },
  {
    id: 'how',
    kind: 'steps',
    title: 'How to reverse audio online',
    description: 'From the first click to a sound worth keeping. You can try a sample before choosing a file.',
    items: [
      { title: 'Choose or record', description: 'Pick a local file name, use the voice demo, or tap a sample.' },
      { title: 'Listen backwards', description: 'Press Play reversed, then compare it with Play original.' },
      { title: 'Pick your moment', description: 'Enter start and end seconds. In this demo they only update the status line.' },
      { title: 'Download your WAV', description: 'The button explains that a study page does not export audio.' },
    ],
  },
  {
    id: 'features',
    kind: 'cards',
    title: 'Everything the core task needs',
    description: 'Straightforward controls for a sound that runs the other way.',
    items: [
      { title: 'Local file input', description: 'Shows the selected file name and nothing more.' },
      { title: 'Voice recording', description: 'A demo button stands in for the microphone, without asking permission.' },
      { title: 'A waveform', description: 'Bars are drawn from the name, not from real peaks.' },
      { title: 'Original / reverse', description: 'Both directions stay available. The source label is not replaced.' },
      { title: 'Optional section', description: 'Start and end fields are ordinary number inputs.' },
      { title: 'WAV download', description: 'Present as a button only. No file is generated.' },
    ],
  },
];

export const faqIntro = {
  kicker: 'A few practical answers',
  title: 'Reverse audio: questions, answered',
  description: 'What goes in, what comes out, and what this study page refuses to do.',
};

export const faqs = [
  { question: 'How can I reverse audio online?', answer: 'On the real site, choose a file or record a clip, then press Play reversed. This study page only imitates those controls.' },
  { question: 'Can I reverse MP3 audio or a voice recording?', answer: 'The real tool depends on the browser for MP3, WAV, and some other formats, then exports WAV. This demo does not decode any format.' },
  { question: 'Is my audio uploaded?', answer: 'No. Choosing a file here reads only the file name inside the page. It is not sent anywhere.' },
  { question: 'Why is there no download?', answer: 'A learning shell should not pretend to create a real WAV. The button tells you that directly.' },
  { question: 'What are the limits on the real tool?', answer: 'The homepage describes roughly 25 MB, 5 minutes, and a 60-second recording. Those limits are text here, not enforced code.' },
  { question: 'Where is the reverse singing challenge?', answer: 'It is another page on the original site. This project stops at the homepage.' },
];

export const cta = {
  title: 'You know the sound. Meet its other side.',
  description: 'Start with a few seconds. You might want to listen twice.',
  button: 'Back to the tool',
};

export const footer = {
  blurb: 'A different direction for your sound. This copy is a short homepage stand-in for class.',
  note: 'No server, no microphone permission, no environment variables, and no payment or contact links.',
};
