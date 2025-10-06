import Link from "next/link";

export default function Home() {
  return (
    <div className="h-screen bg-amber-100 flex justify-center items-center">
      <Link href='/tamu' className='bg-blue-500 text-white font-bold p-2 rounded-xl'>
        MASUK SEBAGAI TAMU
      </Link>
    </div>
  );
}