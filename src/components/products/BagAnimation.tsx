import Image from "next/image";
import { garmentImage } from "@/lib/garment-image";
import "./BagAnimation.css";

export function BagAnimation({ image, onFinish }: { image?: string; onFinish: () => void }) {
  return <div className="bag-motion" aria-hidden="true" onAnimationEnd={event => {
    if (event.target === event.currentTarget) onFinish();
  }}>
    <div className="bag-motion-paper">
      <span className="bag-motion-opening" />
      <span className="bag-motion-handle bag-motion-handle-back" />
      {image && <Image className="bag-motion-product" src={garmentImage(image)} width={110} height={126}
        sizes="110px" loading="eager" alt="" />}
      <span className="bag-motion-face" />
      <span className="bag-motion-handle" />
    </div>
  </div>;
}
