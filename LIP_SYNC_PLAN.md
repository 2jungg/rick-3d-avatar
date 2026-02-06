# Lip-Sync Integration Plan for Rick-3D

To achieve realistic lip-sync for the Rick Sanchez model, we will map real-time audio data to the model's facial blend shapes (morph targets).

## 1. Model Preparation
The Rick model MUST have blend shapes (morph targets) for mouth movements. Ideally:
- `mouthOpen`: A general open/close shape.
- `viseme_AA`, `viseme_OO`, `viseme_EE`: For more detailed phonetic matching (Oculus/Lipsync standards).
- If the model is from a 2D-to-3D tool, we may need to use **Blender** to manually add these or use a tool like **FaceFormer** or **Ready Player Me's** rigging system if applicable.

## 2. Audio Analysis (Web Audio API)
We will use the browser's `AudioContext` and an `AnalyserNode` to get real-time amplitude.

```javascript
const audioContext = new (window.AudioContext || window.webkitAudioContext)();
const analyser = audioContext.createAnalyser();
analyser.fftSize = 256;
const dataArray = new Uint8Array(analyser.frequencyBinCount);

// Connect source (e.g., mic or audio file) to analyser
source.connect(analyser);
analyser.connect(audioContext.destination);

function getVolume() {
    analyser.getByteFrequencyData(dataArray);
    let values = 0;
    for (let i = 0; i < dataArray.length; i++) {
        values += dataArray[i];
    }
    return values / dataArray.length;
}
```

## 3. Mapping Amplitude to Blend Shapes
In the Three.js `animate` loop, we will update the `morphTargetInfluences`.

```javascript
function updateLipSync() {
    const volume = getVolume(); // 0 to 255
    const normalizedVolume = Math.min(volume / 100, 1.0); // Adjust sensitivity

    if (mouthMesh && mouthOpenIndex !== undefined) {
        // Apply a small smoothing factor to avoid jitter
        const targetValue = normalizedVolume;
        mouthMesh.morphTargetInfluences[mouthOpenIndex] = THREE.MathUtils.lerp(
            mouthMesh.morphTargetInfluences[mouthOpenIndex],
            targetValue,
            0.2
        );
    }
}
```

## 4. Advanced: Viseme Matching
For higher quality, we can use a library like `Rhino` (Picovoice) or `Google Cloud Speech-to-Text` (pre-processed) to get visemes (phoneme-to-visual mapping) instead of just volume. This allows Rick to actually "shape" his mouth for different sounds.

## 5. Implementation Steps
1. **Source Model**: Confirm if the downloaded/generated model has `mouthOpen` morph target.
2. **Audio Setup**: Implement the `AudioContext` handler in `main.js`.
3. **Integration**: Link the `getVolume()` output to the model's morph target influence.
