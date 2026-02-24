import { useState, useEffect, useRef, useId } from "react"
import { motion, useSpring, useMotionValue } from "framer-motion"

const DEFAULT_MAX_RADIUS = 14
const BLOB_COUNT = 6

function linearMap(value: number, minA: number, maxA: number, minB: number, maxB: number) {
  const returnVal =
    (1 - (value - minA) / (maxA - minA)) * minB +
    ((value - minA) / (maxA - minA)) * maxB
  if (returnVal < minB) return minB
  if (returnVal > maxB) return maxB
  return returnVal
}

interface GooeyButtonProps {
  label?: string
  maxRadius?: number
  background?: string
  textColor?: string
  font?: React.CSSProperties
  style?: React.CSSProperties
  onClick?: () => void
  type?: "button" | "submit" | "reset"
}

function useButtonGooey(svgSize: { w: number; h: number }) {
  const maskID = useId()
  const ref = useRef<HTMLButtonElement>(null)
  const scale = useMotionValue(0)
  const x = useMotionValue(svgSize.w / 2)
  const y = useMotionValue(svgSize.h / 2)

  const mapPointerToSVG = (pointerX: number, pointerY: number) => {
    if (!ref.current) return
    const {
      x: rectX,
      y: rectY,
      width,
      height,
    } = ref.current.getBoundingClientRect()
    x.set(linearMap(pointerX - rectX, 0, width, 0, svgSize.w))
    y.set(linearMap(pointerY - rectY, 0, height, 0, svgSize.h))
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    const touch = e.touches[0]
    mapPointerToSVG(touch.clientX, touch.clientY)
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    mapPointerToSVG(e.clientX, e.clientY)
  }

  const handleMouseClick = () => {
    scale.set(2)
    setTimeout(() => {
      scale.set(1)
    }, 100)
  }

  const handleMouseLeave = () => {
    scale.set(0)
  }

  const handleMouseEnter = () => {
    scale.set(1)
  }

  return {
    maskID,
    ref,
    scale,
    x,
    y,
    handleTouchMove,
    handleMouseMove,
    handleMouseLeave,
    handleMouseEnter,
    handleMouseClick,
  }
}

function ButtonGooeyBlob({ 
  x, 
  y, 
  radius, 
  scale, 
  stiffness, 
  damping, 
  mass 
}: {
  x: any
  y: any
  radius: number
  scale: any
  stiffness: number
  damping: number
  mass: number
}) {
  const scaleSpring = useSpring(scale, { stiffness, damping, mass })
  const xSpring = useSpring(x, { stiffness, damping, mass })
  const ySpring = useSpring(y, { stiffness, damping, mass })

  return (
    <motion.circle
      cx="0"
      cy="0"
      r={radius}
      fill="black"
      style={{ cx: xSpring, cy: ySpring, scale: scaleSpring }}
    />
  )
}

export default function GooeyButton({
  label = "SEND MESSAGE",
  maxRadius = DEFAULT_MAX_RADIUS,
  background = "#881D1D",
  textColor = "#fff",
  font = {
    fontSize: "18px",
    fontWeight: "600",
    letterSpacing: "0.02em",
  },
  style = {},
  onClick,
  type = "submit"
}: GooeyButtonProps) {
  const [svgSize, setSvgSize] = useState({ w: 200, h: 56 })
  const [isHovered, setIsHovered] = useState(false)

  const {
    maskID,
    ref,
    scale,
    x,
    y,
    handleTouchMove,
    handleMouseMove,
    handleMouseLeave,
    handleMouseEnter,
    handleMouseClick,
  } = useButtonGooey(svgSize)

  useEffect(() => {
    if (!ref.current) return
    function handleResize() {
      if (ref.current) {
        setSvgSize({
          w: ref.current.offsetWidth,
          h: ref.current.offsetHeight,
        })
      }
    }
    handleResize()
    const resizeObserver = new ResizeObserver(handleResize)
    resizeObserver.observe(ref.current)
    return () => resizeObserver.disconnect()
  }, [ref])

  // SVG filter for gooey effect
  const filterId = "gooey"
  const svgDefs = (
    <svg style={{ position: "absolute", width: 0, height: 0 }}>
      <defs>
        <filter id={filterId}>
          <feGaussianBlur
            in="SourceGraphic"
            stdDeviation="6"
            result="blur"
          />
          <feColorMatrix
            in="blur"
            mode="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -10"
          />
        </filter>
      </defs>
    </svg>
  )

  return (
    <>
      {svgDefs}
      <button
        ref={ref}
        type={type}
        onClick={() => {
          handleMouseClick()
          onClick?.()
        }}
        style={{
          position: "relative",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 9999,
          padding: "1rem 4rem",
          cursor: "pointer",
          overflow: "visible",
          border: "none",
          ...style,
        }}
        onTouchMove={handleTouchMove}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => {
          handleMouseLeave()
          setIsHovered(false)
        }}
        onMouseEnter={() => {
          handleMouseEnter()
          setIsHovered(true)
        }}
      >
        <span
          style={{
            pointerEvents: "none",
            position: "relative",
            zIndex: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textTransform: "uppercase",
            color: textColor,
            mixBlendMode: "normal",
            transition: "color 0.2s cubic-bezier(.4,0,.2,1)",
            ...font,
          }}
          className="gooey-button-label"
        >
          {label}
        </span>
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: svgSize.w,
            height: svgSize.h,
            filter: `url(#${filterId})`,
            pointerEvents: "auto",
          }}
        >
          <svg
            viewBox={`0 0 ${svgSize.w} ${svgSize.h}`}
            width={svgSize.w}
            height={svgSize.h}
            style={{ display: "block" }}
          >
            <mask id={maskID}>
              <rect
                x="0"
                y="0"
                width={svgSize.w}
                height={svgSize.h}
                fill="white"
              />
              {[...Array(BLOB_COUNT).keys()].map((i) => (
                <ButtonGooeyBlob
                  key={`${maskID}-blob-${i}`}
                  x={x}
                  y={y}
                  radius={linearMap(i, 6, 0, 6, maxRadius)}
                  scale={scale}
                  stiffness={70 - i * 2}
                  damping={15 + i}
                  mass={1 + i * 0.2}
                />
              ))}
            </mask>
            <rect
              x="0"
              y="0"
              width={svgSize.w}
              height={svgSize.h}
              rx={svgSize.h * 0.5}
              ry={svgSize.h * 0.5}
              style={{ fill: background }}
              mask={`url(#${maskID})`}
            />
          </svg>
        </div>
      </button>
    </>
  )
}