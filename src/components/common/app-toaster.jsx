"use client";

import { ToastContainer, Slide } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const css = `
@keyframes lt-pop {
  0%   { transform: scale(0.4); opacity: 0; }
  60%  { transform: scale(1.12); opacity: 1; }
  100% { transform: scale(1); }
}
@keyframes lt-draw {
  from { stroke-dashoffset: 24; }
  to   { stroke-dashoffset: 0; }
}
.lt-badge { animation: lt-pop 0.45s cubic-bezier(0.2, 0.9, 0.3, 1.2) both; }
.lt-check {
  stroke-dasharray: 24;
  stroke-dashoffset: 24;
  animation: lt-draw 0.35s 0.25s ease-out forwards;
}
`;

export default function AppToaster() {
  return (
    <>
      <style>{css}</style>
      <ToastContainer
        position="top-center"
        transition={Slide}
        limit={3}
        newestOnTop
        closeOnClick
        pauseOnFocusLoss={false}
      />
    </>
  );
}