export interface ConferenceSession {
  id: string;
  title: string;
  event: string;
  organization: string;
  date: string;
  location: string;
  topicTags: string[];
  audienceSize: string;
  slidesUrl?: string;
}
