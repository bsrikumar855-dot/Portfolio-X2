"use client";

import Image from "next/image";
import { useState } from "react";
import type { LaunchVideo } from "@/data/videos";

/** Launch video for a case study: a poster with a play pill. Nothing downloads until the visitor presses play. */
export function ProjectVideo({ video, title }: { video: LaunchVideo; title: string }) {
  const [on, setOn] = useState(false);
  return (
    <div className="pvid">
      {on ? (
        <video src={video.src} poster={video.poster} controls autoPlay playsInline preload="auto" aria-label={`${title} launch video`} />
      ) : (
        <button type="button" className="pvid__btn" onClick={() => setOn(true)} aria-label={`Play the ${title} launch video, ${video.duration}`}>
          <Image src={video.poster} alt="" fill sizes="(min-width: 1560px) 1500px, 100vw" priority />
          <span className="pvid__pill" aria-hidden="true">
            <span className="pvid__tri" />
            Play launch video · {video.duration}
          </span>
        </button>
      )}
    </div>
  );
}
