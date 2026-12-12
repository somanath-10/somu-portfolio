import type { PointerEvent } from "react";
import { motion, useSpring } from "motion/react";
import { MapPinIcon } from "@phosphor-icons/react/MapPin";
import { profile } from "../../data/portfolio";
import { Monogram } from "../motion/Effects";
import { BadgeBarcode } from "./BadgeArt";

// A fan of engraved ellipses echoes the wire sculpture in the hero.
function Engraving() {
  return (
    <svg className="pass-engraving" viewBox="0 0 320 266" aria-hidden="true" fill="none" stroke="currentColor">
      <g transform="translate(160 157) rotate(-22)" strokeWidth=".85">
        {Array.from({ length: 44 }, (_, i) => (
          <ellipse key={i} rx="189" ry="81" transform={`rotate(${i * 1.5 - 32})`} />
        ))}
      </g>
      <path d="M12 60h12m-6-6v12m278-6h12m-6-6v12M12 244h12m-6-6v12m278-6h12m-6-6v12" />
    </svg>
  );
}

export default function ProfilePass({ high }: { high: boolean }) {
  const tilt = { stiffness: 180, damping: 23 };
  const rotateX = useSpring(0, tilt);
  const rotateY = useSpring(0, tilt);

  function point(event: PointerEvent<HTMLDivElement>) {
    if (!high || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    rotateX.set((.5 - (event.clientY - rect.top) / rect.height) * 10);
    rotateY.set(((event.clientX - rect.left) / rect.width - .5) * 14);
  }

  return (
    <div className="pass-holder" onPointerMove={point} onPointerLeave={() => {
      rotateX.set(0);
      rotateY.set(0);
    }}>
      <motion.div className="profile-pass" style={{ rotateX: high ? rotateX : 0, rotateY: high ? rotateY : 0 }}>
        <div className="pass-print">
          <Engraving />
          <img src={profile.portrait} width={1056} height={1056} alt="" />
          <Monogram />
          <span className="pass-slot" aria-hidden="true" />
        </div>
        <div className="pass-identity">
          <h2 id="profile-title" data-autofocus tabIndex={-1}>{profile.name}</h2>
          <p>{profile.role}</p>
        </div>
        <div className="pass-stub">
          <span className="pass-available">{profile.availability}</span>
          <span className="pass-place"><MapPinIcon size={15} weight="bold" />{profile.location}</span>
          <BadgeBarcode />
        </div>
      </motion.div>
    </div>
  );
}
