import 'styled-components';

declare module 'styled-components' {
  export interface DefaultTheme {
    font: string;
    surface: {
      base: string;
      on: string;
      raised: string;
      icon: string;
      hover: string;
      pressed: string;
      sheet: string;
      bar: string;
    };
    text: { primary: string; secondary: string; muted: string };
    colors: {
      temperature: string;
      humidity: string;
      alert: string;
      accent: string;
      warm: string;
      cover: string;
      success: string;
      heat: string;
      cool: string;
      media: string;
    };
    backdrop: string;
  }
}
