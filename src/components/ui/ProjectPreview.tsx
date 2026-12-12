import { useState } from "react";
import { PlayIcon } from "@phosphor-icons/react/Play";
import { StopIcon } from "@phosphor-icons/react/Stop";
import { ArrowCounterClockwiseIcon } from "@phosphor-icons/react/ArrowCounterClockwise";
import { MinusIcon } from "@phosphor-icons/react/Minus";
import { PlusIcon } from "@phosphor-icons/react/Plus";
import { CheckIcon } from "@phosphor-icons/react/Check";
import { HandTapIcon } from "@phosphor-icons/react/HandTap";
import type { ProjectId } from "../../data/portfolio";
import { cartTotal, courseProgress, lessons, products, ProjectArt } from "./ProjectArt";

function Meter({ guest = false }: { guest?: boolean }) {
  return (
    <span className="tape-meter" aria-hidden="true">
      {Array.from({ length: 21 }, (_, i) => {
        const seed = Math.abs(Math.sin(i * 0.6 + (guest ? 2 : 1)) * Math.cos(i * 2));
        return <i key={i} style={{ height: 18 + 82 * seed + "%", animationDelay: seed * -.65 + "s" }} />;
      })}
    </span>
  );
}

function PodPreview() {
  const [step, setStep] = useState(0);
  const Icon = [PlayIcon, StopIcon, ArrowCounterClockwiseIcon][step];
  const action = ["Start session", "End session", "Reset session"][step];
  return (
    <div className="device" data-playing={step === 1}>
      <ProjectArt project="podchamber" />
      <div className="device-panel">
        <div className="device-controls">
          <Meter />
          <button type="button" className="device-action" onClick={() => setStep((step + 1) % 3)}>
            <Icon weight="fill" size={16} />{action}
          </button>
          <Meter guest />
        </div>
        <p role="status">{["Host and guest ready", "Recording two sample tracks", "Sample complete · Private delivery"][step]}</p>
      </div>
    </div>
  );
}

function StudyPreview() {
  const [completed, setCompleted] = useState(2);
  return (
    <div className="device">
      <ProjectArt project="studynotion" completed={completed} />
      <div className="device-panel">
        <div className="device-controls">
          <button className="device-key" type="button" aria-label="Undo last lesson" disabled={completed === 0} onClick={() => setCompleted(completed - 1)}>
            <ArrowCounterClockwiseIcon size={17} />
          </button>
          <button className="device-action" type="button" onClick={() => setCompleted((completed + 1) % (lessons.length + 1))}>
            <CheckIcon size={17} weight="bold" />{completed === lessons.length ? "Restart course" : "Finish lesson"}
          </button>
        </div>
        <p role="status">{courseProgress(completed)}% complete · {completed === lessons.length ? "Course finished" : "Next · " + lessons[completed]}</p>
      </div>
    </div>
  );
}

function CartPreview() {
  const [quantities, setQuantities] = useState([1, 1]);
  const adjust = (index: number, delta: number) => setQuantities(quantities.map((q, i) => i === index ? q + delta : q));
  const subtotal = cartTotal(quantities);
  return (
    <div className="device">
      <ProjectArt project="ecomzy" quantities={quantities} />
      <div className="device-panel">
        <div className="device-controls">
          {products.map(({ name }, i) => (
            <div className="quantity" key={name}>
              <button className="device-key" type="button" aria-label={"Remove one " + name} disabled={!quantities[i]} onClick={() => adjust(i, -1)}><MinusIcon /></button>
              <span>{i === 0 ? "Tote" : name} × {quantities[i]}</span>
              <button className="device-key" type="button" aria-label={"Add one " + name} disabled={quantities[i] >= 9} onClick={() => adjust(i, 1)}><PlusIcon /></button>
            </div>
          ))}
        </div>
        <p role="status">{subtotal === 0 ? "Cart empty · Add an item" : "Subtotal · $" + subtotal}</p>
      </div>
    </div>
  );
}

const previews = { podchamber: PodPreview, studynotion: StudyPreview, ecomzy: CartPreview };

export default function ProjectPreview({ id }: { id: ProjectId }) {
  const Preview = previews[id];
  return (
    <div className="instrument" role="group" aria-label="Interactive preview using sample data">
      <div className="instrument-label"><HandTapIcon size={16} />Interactive sample</div>
      <Preview />
    </div>
  );
}
