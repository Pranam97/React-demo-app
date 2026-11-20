import { useRef } from 'react';

function Audio() {
  const bird1Ref = useRef(null);
  const bird2Ref = useRef(null);

  function toggleAudio(audio) {
    if (audio.paused) {
      audio.play();
    } else {
      audio.pause();
    }
  }

  return (
    <div>
      <audio ref={bird1Ref} src="/bird1.mp3" />
      <audio ref={bird2Ref} src="/bird2.mp3" />
      <button onClick={() => toggleAudio(bird1Ref.current)}>Audio 1</button>
      <button onClick={() => toggleAudio(bird2Ref.current)}>Audio 2</button>
    </div>
  );
}

export default Audio;
