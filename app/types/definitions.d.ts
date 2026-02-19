/* interfaz de propiedades o inferencia de tipos */
interface LocationProps {
  ip: string;
  city: { name: string; postalCode: string };
  country: { name: string; timezone: string; emojiFlag: string };
  sysInfo: {
    system: string;
    webBrowser: {
      browser: string;
      version: string;
    };
  };
}

export { LocationProps };
