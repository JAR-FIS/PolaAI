import { createContext, useContext } from 'react';
import type { TutorialVideoGuideDestination } from './tutorialVideos';

export interface VideoTutorialActions {
  openGlobalSearch: () => void;
  openGuideWithPathway: (destination: TutorialVideoGuideDestination) => void;
}

const DEFAULT_ACTIONS: VideoTutorialActions = {
  openGlobalSearch: () => {},
  openGuideWithPathway: () => {},
};

const VideoTutorialActionContext =
  createContext<VideoTutorialActions>(DEFAULT_ACTIONS);

export const VideoTutorialActionProvider = VideoTutorialActionContext.Provider;

export function useVideoTutorialActions(): VideoTutorialActions {
  return useContext(VideoTutorialActionContext);
}
