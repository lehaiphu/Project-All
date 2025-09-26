// src/pages/home/VideoPlayer.js
import React from 'react';
import myVideo from '../../assets/img/video.mp4'; // Đảm bảo đường dẫn chính xác

const VideoPlayer = () => {
  const videoStyle = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    minWidth: '100%',
    minHeight: '100%',
    width: 'auto',
    height: 'auto',
    transform: 'translate(-50%, -50%)',
  };

  const containerStyle = {
    position: 'relative',
    width: '100%',
    height: '70vh', // Chiều cao bằng chiều cao của viewport
    overflow: 'hidden', // Ẩn bất kỳ phần nào vượt ra ngoài
  };

  return (
    <div style={containerStyle}>
      <video style={videoStyle} autoPlay muted loop>
        <source src={myVideo} type="video/mp4" />
        Trình duyệt của bạn không hỗ trợ video.
      </video>
    </div>
  );
};

export default VideoPlayer;
