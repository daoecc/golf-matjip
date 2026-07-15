export type NearbySearchMode = "golfCourse" | "cafe";

export interface NaverPlace {
  name: string;
  category: string;
  address: string;
  roadAddress: string;
  lat?: number;
  lng?: number;
}

export interface NaverReview {
  title: string;
  description: string;
  link: string;
  bloggerName: string;
  postDate: string;
}
