"use client";

import React, { useMemo } from "react";
import { Player } from "@remotion/player";
import { Sequence, Audio } from "remotion";
import { SceneRenderer, SceneData } from "./SceneRenderer";

export const FPS = 30;

export interface SyncedSceneData extends SceneData {
  audio_src?: string | null;
}

interface MainVideoProps {
  scenes: SyncedSceneData[];
  topicId: string;
  backendUrl: string;
}

const MainVideo: React.FC<MainVideoProps> = ({ scenes = [], topicId, backendUrl }) => {
  return (
    <>
      {scenes.map((scene) => {
        const startFrame = Math.round(scene.start_time * FPS);
        const durationInFrames = Math.max(
          FPS,
          Math.round((scene.end_time - scene.start_time) * FPS)
        );
        const audioUrl = scene.narration
          ? `${backendUrl}/api/audio/${encodeURIComponent(topicId)}/${encodeURIComponent(String(scene.scene_id))}`
          : null;

        return (
          <Sequence
            key={scene.scene_id}
            from={startFrame}
            durationInFrames={durationInFrames}
          >
            <SceneRenderer scene={scene} />
            {audioUrl && <Audio src={audioUrl} />}
          </Sequence>
        );
      })}
    </>
  );
};

interface LiveVideoPlayerProps {
  topicId: string;
  scenes: SyncedSceneData[];
}

export const LiveVideoPlayer: React.FC<LiveVideoPlayerProps> = ({ topicId, scenes }) => {
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000";

  const durationInFrames = useMemo(() => {
    if (!scenes || scenes.length === 0) return FPS * 50;
    const lastScene = scenes[scenes.length - 1];
    const totalDurationSec = lastScene?.end_time || 50;
    return Math.max(FPS, Math.ceil(totalDurationSec * FPS));
  }, [scenes]);

  return (
    <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-black aspect-video shadow-2xl">
      <Player
        component={MainVideo}
        inputProps={{ scenes, topicId, backendUrl }}
        durationInFrames={durationInFrames}
        compositionWidth={1920}
        compositionHeight={1080}
        fps={FPS}
        style={{ width: "100%", height: "100%" }}
        controls
        clickToPlay
        doubleClickToFullscreen
        allowFullscreen
        showPlaybackRateControl
        numberOfSharedAudioTags={Math.max(4, scenes.length)}
        acknowledgeRemotionLicense
        errorFallback={({ error }) => (
          <div className="w-full h-full flex flex-col items-center justify-center bg-slate-950 text-slate-300 p-6 text-center space-y-2">
            <span className="text-2xl">⚠️</span>
            <p className="text-sm font-semibold">Unable to initialize video player</p>
            <p className="text-xs text-slate-500">{error.message}</p>
          </div>
        )}
      />
    </div>
  );
};
