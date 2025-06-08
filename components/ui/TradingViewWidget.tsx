import { useEffect } from "react";

const TradingViewWidget = () => {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-timeline.js";
    script.async = true;
    script.innerHTML = JSON.stringify({
      feedMode: "market",
      market: "stock",
      isTransparent: false,
      width: "100%",
      height: "100%",
      colorTheme: "dark",
      locale: "en",
    });
    const container = document.getElementById("tradingview-widget-container");
    if (container) {
      container.appendChild(script);
    }
  }, []);

  return (
    <div className="tradingview-widget-container border-black" id="tradingview-widget-container">
      <div className="tradingview-widget-container__widget" />
      
    </div>
  );
};

export default TradingViewWidget;
