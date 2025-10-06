import Image from 'next/image';

export default function ImageBackground() {
  return (
    <div className="w-full h-full relative">
      <Image 
        className="px-5 pointer-events-none" 
        src="/next.svg" 
        alt="Wedding invitation background" 
        fill
        priority
      />
    </div>
  );
}