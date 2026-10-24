import Lottie from 'lottie-react';
import animationData from '@/assets/seach_image.json'; 

const Loading = () => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black z-50 opacity-95"> 
      <div style={{ width: '200px', height: '200px' }}>
        <Lottie animationData={animationData} loop autoplay />
      </div> 
    </div>
  );
};

export default Loading;
