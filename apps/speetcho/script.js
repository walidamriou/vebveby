// @File script.js
// @Description This file contains the main script of speetcho project  

let voices = [];
let filteredVoices = [];

// Load available voices and filter by language
function loadVoices() {
    voices = window.speechSynthesis.getVoices();
    const voiceSelect = document.getElementById('voice-select');
    const lang = document.getElementById('language-select').value;

    // Filter voices based on the selected language and natural voices
    filteredVoices = voices.filter(voice => 
        voice.lang.startsWith(lang) && 
        voice.name.toLowerCase().includes('natural')
    );

    // Populate the voice selection dropdown
    voiceSelect.innerHTML = '';
    filteredVoices.forEach(voice => {
        const option = document.createElement('option');
        option.textContent = voice.name;
        option.value = voice.name;
        voiceSelect.appendChild(option);
    });

    // Ensure the selected voice is one of the filtered voices
    const selectedVoiceName = document.getElementById('voice-select').value;
    if (!filteredVoices.some(voice => voice.name === selectedVoiceName)) {
        document.getElementById('voice-select').value = '';
    }
}

// Initialize voices on load
window.speechSynthesis.onvoiceschanged = loadVoices;

// Update text direction based on language selection
function updateTextDirection() {
    const lang = document.getElementById('language-select').value;
    document.querySelector('textarea').style.direction = lang.startsWith('ar') ? 'rtl' : 'ltr';
}

window.onload = () => {
    // Cancel any ongoing speech when the page loads
    window.speechSynthesis.cancel();
};

let isSpeaking = false; // Track if text-to-speech is running
let isRecording = false; // Track if Recording is running
let currentIndex = 0; // Tracks the current word index in the speech
let words = []; // Words to highlight

// Toggle Play/Stop Button for Speech
function toggleSpeech() {
    const playStopButton = document.getElementById("play-stop-button");
    if (!isSpeaking) {
        // Start speech
        speakText();
        playStopButton.textContent = t("stop"); // Change icon to Stop
        playStopButton.title = t("stop");
        isSpeaking = true;
    } else {
        // Stop speech
        stopSpeech();
        playStopButton.textContent = t("speak"); // Change icon to Play
        playStopButton.title = t("speak");
        isSpeaking = false;
    }
}

// Toggle Recording Functionality
function toggleRecording() {
    const recordButton = document.getElementById("record-button");

    if (!isRecording) {
        startRecording();
        recordButton.textContent = t("stopRec");
        recordButton.title = t("stopRec");
        isRecording = true;
    } else {
        stopRecording();
        recordButton.textContent = t("rec");
        recordButton.title = t("rec");
        isRecording = false;
    }
}

function speakText() {
    const textInput = document.getElementById('text-input');
    const highlightedTextDiv = document.getElementById('highlighted-text');
    // Get text from the textarea
    const text = textInput.value.trim();
    if (!text) return; // Stop if there's no text to speak
    // Split the text into words for highlighting
    words = text.split(/\s+/);
    // Populate the `highlighted-text` div with span elements for each word
    highlightedTextDiv.innerHTML = words
        .map(word => `<span class="word">${word}</span>`)
        .join(' ');
    // Hide the textarea and show the highlighted-text div
    textInput.style.display = 'none';
    highlightedTextDiv.style.display = 'block';
    // Get speech settings
    const rate = parseFloat(document.getElementById('rate-slider').value);
    const pitch = parseFloat(document.getElementById('pitch-slider').value);
    const volume = parseFloat(document.getElementById('volume-slider').value);
    // Get language and selected voice
    const lang = document.getElementById('language-select').value;
    const selectedVoiceName = document.getElementById('voice-select').value;
    const voice = filteredVoices.find(v => v.name === selectedVoiceName);
    // Create a SpeechSynthesisUtterance for the entire text
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = rate;
    utterance.pitch = pitch;
    utterance.volume = volume;
    if (voice) utterance.voice = voice;
    isSpeaking = true; // active text-to-speech flag
    // Highlight words based on the word boundary events
    utterance.onboundary = function (event) {
        if (event.name === 'word') {
            // Calculate the word index using the character index
            const charIndex = event.charIndex;
            currentIndex = words.findIndex((_, i) => {
                const wordStartIndex = words.slice(0, i).join(' ').length;
                const wordEndIndex = wordStartIndex + words[i].length;
                return charIndex >= wordStartIndex && charIndex < wordEndIndex;
            });
            // Highlight the current word
            const wordElements = document.querySelectorAll('#highlighted-text .word');
            wordElements.forEach(word => word.classList.remove('is-active'));
            if (wordElements[currentIndex]) {
                wordElements[currentIndex].classList.add('is-active');
            }
        }
    };
    utterance.onend = function () {
        stopSpeech(); // Reset the UI when speech ends
    };
    window.speechSynthesis.speak(utterance);
}

function stopSpeech() {
    isSpeaking = false; // Mark speech as inactive
    window.speechSynthesis.cancel(); // Stop the speech synthesis engine
    // Reset visibility of textarea and highlighted text
    const textInput = document.getElementById('text-input');
    const highlightedTextDiv = document.getElementById('highlighted-text');
    textInput.style.display = 'block';
    highlightedTextDiv.style.display = 'none';
    currentIndex = 0; // Reset the word index
}

let mediaRecorder;
let audioChunks = [];

// Start Recording
function startRecording() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        alert(t("noRec"));
        return;
    }
    navigator.mediaDevices.getUserMedia({ audio: true }).then(stream => {
        mediaRecorder = new MediaRecorder(stream);
        mediaRecorder.start();
        audioChunks = [];
        mediaRecorder.ondataavailable = event => {
            audioChunks.push(event.data);
        };
        mediaRecorder.onstop = () => {
            const audioBlob = new Blob(audioChunks, { type: "audio/wav" });
            const audioUrl = URL.createObjectURL(audioBlob);

            // Display the audio player
            const audioPlayer = document.getElementById("recorded-audio");
            audioPlayer.src = audioUrl;
            audioPlayer.style.display = "block";  // Make the audio player visible now
        };
    }).catch(error => {
        console.error("Error accessing the microphone:", error);
        alert(t("micErr"));
    });
}

// Stop Recording
function stopRecording() {
    if (mediaRecorder && mediaRecorder.state !== "inactive") {
        mediaRecorder.stop();
    }
}

// Event listeners for sliders to update the UI dynamically
document.getElementById('rate-slider').addEventListener('input', function() {
    document.getElementById('rate-value').textContent = this.value;
});

document.getElementById('pitch-slider').addEventListener('input', function() {
    document.getElementById('pitch-value').textContent = this.value;
});

document.getElementById('volume-slider').addEventListener('input', function() {
    document.getElementById('volume-value').textContent = this.value;
});
// Keep dynamic button labels in the chosen UI language
function refreshButtonLabels() {
    const ps = document.getElementById("play-stop-button");
    const rb = document.getElementById("record-button");
    ps.textContent = isSpeaking ? t("stop") : t("speak");
    rb.textContent = isRecording ? t("stopRec") : t("rec");
}
document.addEventListener("vv-lang", refreshButtonLabels);
refreshButtonLabels();
