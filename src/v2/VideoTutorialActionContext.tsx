import { createContext, useContext } from 'react';
import type { TutorialVideoGuideDestination } from './tutorialVideos';

export interface VideoTutorialActions {
  openGlobalSearch: () => void;
  openGuide: (destination: TutorialVideoGuideDestination) => void;
  openGuideWithPathway: (destination: TutorialVideoGuideDestination) => void;
  openSmartPrompt: () => void;
}

const DEFAULT_ACTIONS: VideoTutorialActions = {
  openGlobalSearch: () => {},
  openGuide: () => {},
  openGuideWithPathway: () => {},
  openSmartPrompt: () => {},
};

const VideoTutorialActionContext =
  createContext<VideoTutorialActions>(DEFAULT_ACTIONS);

export const VideoTutorialActionProvider = VideoTutorialActionContext.Provider;

export function useVideoTutorialActions(): VideoTutorialActions {
  return useContext(VideoTutorialActionContext);
}
