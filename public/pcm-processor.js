// AudioWorklet processor — runs on a separate audio thread, NOT the main thread.
// This prevents the custom cursor and UI from freezing during voice recording.
class PcmProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.buffer = new Int16Array(4096);
    this.bufferSize = 0;
  }

  process(inputs) {
    const input = inputs[0];
    if (input && input[0] && input[0].length > 0) {
      const float32Array = input[0];
      for (let i = 0; i < float32Array.length; i++) {
        const s = Math.max(-1, Math.min(1, float32Array[i]));
        this.buffer[this.bufferSize++] = s < 0 ? s * 0x8000 : s * 0x7FFF;

        // When we accumulate 4096 frames (matching ScriptProcessor node size limit), send to main thread
        if (this.bufferSize >= 4096) {
          const outBuffer = new Int16Array(this.buffer);
          // Transfer ownership to main thread for performance
          this.port.postMessage(outBuffer.buffer, [outBuffer.buffer]);
          this.bufferSize = 0;
        }
      }
    }
    return true;
  }
}

registerProcessor('pcm-processor', PcmProcessor);
