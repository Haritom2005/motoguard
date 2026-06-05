import { useState } from "react";
import Login from "../components/Login";
import Register from "../components/Register";

export default function Auth({ onAuthSuccess, onMechanicAuthSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [isMechanic, setIsMechanic] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#f5f0e8] font-sans tracking-tight">
      {/* Left Side: Blue Gradient with Graphics (Hidden on mobile) */}
      <div className="hidden lg:flex w-1/2 relative bg-gradient-to-br from-blue-600 to-indigo-700 overflow-hidden items-center justify-center p-12">
        
        {/* Decorative Overlay Circles */}
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-blue-500/30 blur-2xl pointer-events-none"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] rounded-full bg-indigo-500/30 blur-2xl pointer-events-none"></div>
        <div className="absolute top-[20%] right-[10%] w-32 h-32 rounded-full bg-cyan-400/20 blur-xl pointer-events-none"></div>

        <div className="relative z-10 text-white max-w-lg">
          <h1 className="text-5xl font-black mb-4 tracking-tight">
            WELCOME
          </h1>
          <p className="text-xl font-medium text-blue-100 mb-8 max-w-sm">
            {isMechanic ? "To the MotoGuard Mechanic Panel." : "To the MotoGuard Platform."}
          </p>
          <div className="h-1 w-20 bg-white/30 rounded-full"></div>
        </div>
      </div>

      {/* Right Side: Clean White Form Wrapper */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-6 md:p-12 relative bg-white lg:rounded-l-[32px] shadow-2xl">
        <div className="w-full max-w-md">
          {isLogin ? (
            <Login
              onToggle={() => setIsLogin(false)}
              onAuthSuccess={isMechanic ? onMechanicAuthSuccess : onAuthSuccess}
              isMechanic={isMechanic}
              onToggleMechanic={() => setIsMechanic(!isMechanic)}
            />
          ) : (
            <Register
              onToggle={() => setIsLogin(true)}
              onAuthSuccess={isMechanic ? onMechanicAuthSuccess : onAuthSuccess}
              isMechanic={isMechanic}
              onToggleMechanic={() => setIsMechanic(!isMechanic)}
            />
          )}

          <p className="mt-8 text-center text-xs text-slate-400 font-medium">
            By continuing you agree to MotoGuard&apos;s{" "}
            <a href="#" className="text-[#635bff] hover:underline">Terms</a>{" "}
            &amp;{" "}
            <a href="#" className="text-[#635bff] hover:underline">Privacy Policy</a>
          </p>
        </div>
      </div>
    </div>
  );
}
