export function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function getVideoDurationFromSrc(src) {
  return new Promise((resolve) => {
    const video = document.createElement('video');
    video.preload = 'metadata';
    video.src = src;
    video.onloadedmetadata = () => {
      const seconds = Math.round(video.duration || 0);
      const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
      const ss = String(seconds % 60).padStart(2, '0');
      resolve(`${mm}:${ss}`);
    };
    video.onerror = () => resolve('—');
  });
}


