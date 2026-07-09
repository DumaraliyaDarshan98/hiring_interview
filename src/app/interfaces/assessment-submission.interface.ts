import { BrowserInfo } from './browser-info.interface';
import { Candidate } from './candidate.interface';
import { LocationData } from './location-data.interface';
import { MicrophoneData } from './microphone-data.interface';

export interface AssessmentSubmission {
  candidate: Candidate;
  location: LocationData;
  microphone: MicrophoneData;
  browserInfo: BrowserInfo;
  answers: Record<number, string>;
}
