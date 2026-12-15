import ReactPlayer from "react-player";

// The rule of thumb is: if changing the value should update what the user sees, use useState; 
// if you just need to keep a reference for your code, consider useRef.
const Video = () => {
  return (
    <div className="video-frame">
      <MyVideo />
    </div>
  );
};

const MyVideo = () => {
  return (
    <ReactPlayer
      src="https://www.youtube.com/watch?v=T8TZQ6k4SLE"
      controls
      width="100%"
      height="100%"
    />
  );
};

export default Video;
