
export interface BannerConfig {
  title: string;
  subtitle: string;
  image: string | null;
  bannerOpacity: number;
  fontSize: number;
  bannerHeight: number;
  textVerticalOffset: number; // Vị trí dọc của tiêu đề (0-100%)
  layout: 'landscape' | 'portrait'; // Chế độ khung hình
}

export interface GeminiHeadlineResponse {
  headlines: string[];
}
