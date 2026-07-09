import { BrowserInfo } from './browser-info.interface';
import { Candidate } from './candidate.interface';
import { LocationData } from './location-data.interface';

export interface AssessmentSubmission {
  candidate: Candidate;
  location: LocationData;
  browserInfo: BrowserInfo;
  answers: Record<number, string>;
}
