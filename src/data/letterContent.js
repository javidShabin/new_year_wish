/**
 * All editable personal content for "A Letter You Didn't Expect".
 * Update the strings below to personalize the experience without touching UI code.
 */

export const letterContent = {
  meta: {
    sealInitial: 'N', // Single letter stamped on the wax seal (e.g. recipient's initial)
    year: '2027',
    dateLabel: 'December 31, 2026',
  },

  welcome: {
    eyebrow: 'New Year · 2027',
    heading: 'A Little Something For You',
    instruction: 'A letter is waiting for you...',
    buttonLabel: 'Open Your Letter',
  },

  story: [
    'Some people enter our lives and quietly become a beautiful part of our story...',
    'Time changes things. People change. Circumstances change...',
    'But some memories remain beautiful, no matter how much time passes.',
  ],

  storyHint: 'Tap anywhere to continue',
  storyContinueLabel: 'Read the Letter',

  // Malayalam personal letter — replace with your own exact words anytime.
  letter: {
    salutation: 'പ്രിയപ്പെട്ട സുഹൃത്തിന്,',
    paragraphs: [
      'പുതിയ വർഷത്തിന്റെ ഈ തുടക്കത്തിൽ, നിനക്കായി കുറച്ച് വാക്കുകൾ എഴുതണമെന്ന് തോന്നി.',
      'ജീവിതത്തിൽ ചില സൗഹൃദങ്ങൾ നമ്മൾ പ്രതീക്ഷിക്കാതെ വന്ന് നമ്മുടെ ദിവസങ്ങളെ മനോഹരമാക്കാറുണ്ട്. അങ്ങനെ കടന്നുവന്ന, ഒരുപാട് നല്ല ഓർമ്മകൾ സമ്മാനിച്ച ഒരാളാണ് നീ.',
      'സമയവും സാഹചര്യങ്ങളും മാറിയപ്പോൾ, പണ്ടത്തെപ്പോലെ അടുത്തില്ലായിരിക്കാം നമ്മൾ. ചെറിയ തെറ്റിദ്ധാരണകളും തിരക്കുകളും അതിനിടയിൽ ഉണ്ടായിട്ടുണ്ടാവാം.',
      'എന്നിരുന്നാലും, പണ്ടത്തെ ആ നല്ല ദിവസങ്ങളെയും നമ്മൾ പങ്കുവെച്ച സന്തോഷങ്ങളെയും ഞാൻ എപ്പോഴും ബഹുമാനത്തോടെയും സ്നേഹത്തോടെയും തന്നെയാണ് ഓർക്കുന്നത്.',
      'നമ്മുടെ വഴികളും സംസാരങ്ങളും പഴയതുപോലെ അല്ലെങ്കിൽപ്പോലും, നിന്റെ സന്തോഷവും സമാധാനവും ഞാൻ എന്നും ആഗ്രഹിക്കുന്നു. അതിന് യാതൊരു മാറ്റവുമില്ല.',
      'ഈ പുതുവർഷം നിന്റെ മനസ്സിലെ എല്ലാ നല്ല ആഗ്രഹങ്ങളും നിറവേറ്റുന്ന, സന്തോഷവും ആരോഗ്യവും പുതിയ അവസരങ്ങളും നിറഞ്ഞ ഒരു വർഷമാകട്ടെ എന്ന് ഹൃദയം നിറഞ്ഞ് ആശംസിക്കുന്നു.',
    ],
    closing: 'സ്നേഹപൂർവ്വം, ബഹുമാനത്തോടെ,',
    signature: 'നിന്റെ പഴയൊരു നല്ല സുഹൃത്ത്', // Replace with your name
    continueLabel: 'Continue to 2027',
  },

  celebration: {
    eyebrow: 'HAPPY NEW YEAR',
    year: '2027',
    introSubtitle: 'My Dear Best Friend',
    message:
      'May this year bring you happiness, peace, beautiful opportunities, and everything your heart wishes for.',
    signature: 'With heartfelt wishes. ❤️',
    tapHint: 'Tap the sky for a wish',
    replayLabel: 'Read Again',
  },

  audio: {
    // Drop an optional MP3 in src/assets/audio/ambient.mp3 and import it in useAudio.js
    // Or provide a public path such as '/audio/ambient.mp3'
    src: null,
  },
}
