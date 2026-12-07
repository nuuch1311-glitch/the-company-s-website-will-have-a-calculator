"use client"

import { useId, useState, type MouseEvent } from "react"

export function BrandLogo({ className = "h-12 w-12" }: { className?: string }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })
  const id = useId()
  const goldMain = `${id}-gold3dMain`
  const goldDark = `${id}-gold3dDark`
  const steelDark = `${id}-steelDark`
  const steelLeftFacet = `${id}-steelLeftFacet`

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ rx: -y * 18, ry: x * 18 })
  }

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 })
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(320px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: tilt.rx === 0 && tilt.ry === 0 ? "transform 0.45s ease" : "transform 0.08s ease-out",
      }}
      className={`group relative shrink-0 select-none will-change-transform ${className}`}
    >
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Төгс Тоногт лого"
        className="h-full w-full drop-shadow-[0_6px_14px_rgba(0,0,0,0.3)]"
      >
        <defs>
          <linearGradient id={goldMain} x1="15" y1="10" x2="105" y2="110" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F6DA92" />
            <stop offset="45%" stopColor="#D9AA4C" />
            <stop offset="82%" stopColor="#9E7222" />
            <stop offset="100%" stopColor="#F0C975" />
          </linearGradient>
          <linearGradient id={goldDark} x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7A5614" />
            <stop offset="100%" stopColor="#3E2B08" />
          </linearGradient>
          <linearGradient id={steelDark} x1="20" y1="15" x2="95" y2="105" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#353538" />
            <stop offset="50%" stopColor="#1C1C1E" />
            <stop offset="100%" stopColor="#0D0D0E" />
          </linearGradient>
          <linearGradient id={steelLeftFacet} x1="18" y1="20" x2="62" y2="95" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4A4A4E" />
            <stop offset="100%" stopColor="#232325" />
          </linearGradient>
        </defs>

        <polygon points="60,8 106,34 106,88 60,114 14,88 14,34" fill={`url(#${goldDark})`} />
        <polygon points="60,5 104,31 104,84 60,110 16,84 16,31" fill={`url(#${goldMain})`} />
        <polyline points="16,31 60,5 104,31" stroke="#FFF6DA" strokeWidth="1.4" strokeOpacity="0.85" fill="none" />
        <polygon points="60,12 98,34 98,80 60,102 22,80 22,34" fill={`url(#${steelDark})`} />
        <polygon points="60,12 22,34 22,80 60,102" fill={`url(#${steelLeftFacet})`} opacity="0.65" />
        <line x1="22" y1="57" x2="98" y2="57" stroke="#454548" strokeWidth="0.75" opacity="0.65" />
        <line x1="60" y1="12" x2="60" y2="102" stroke="#0B0B0C" strokeWidth="0.9" opacity="0.85" />
        <polygon points="60,12 98,34 98,80 60,102 22,80 22,34" stroke="#6E521B" strokeWidth="0.9" fill="none" />
        <path d="M37.5 38H87.5V48.5H67.5V89H57.5V48.5H37.5V38Z" fill="#080808" />
        <path d="M36.5 36.8H86.5V47H66.5V87.5H56.5V47H36.5V36.8Z" fill="#8A621A" />
        <path d="M35 35H85V45H65V86H55V45H35V35Z" fill={`url(#${goldMain})`} />
        <path d="M35 35H85L82.5 37.2H37.2V43L35 45V35Z" fill="#FFF6DA" opacity="0.88" />
        <path d="M55 45H57.5V86H55V45Z" fill="#FFF6DA" opacity="0.55" />
        <rect x="40" y="73" width="9" height="3.5" rx="1.5" fill="#D9AA4C" opacity="0.88" />
        <rect x="71" y="73" width="9" height="3.5" rx="1.5" fill="#D9AA4C" opacity="0.88" />
      </svg>
    </div>
  )
}
