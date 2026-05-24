import { useEffect, useState } from "react";
import "./App.css";

const stocks = {
  AAPL: {
    ticker: "AAPL",
    name: "Apple Inc.",
    aliases: ["apple", "apple inc", "aapl"],
    price: 190.42,
    per: 28.5,
    pbr: 7.2,
    peg: 1.4,
    roe: 32,
    rsi: 68,
    dcf: 165,
    analysis:
      "Apple has very strong profitability based on its high ROE, but its PER and PBR are also high. This means Apple is a high-quality company, but the stock may already be priced at a premium. Its RSI is close to 70, so it may be approaching a short-term overheated area.",
  },

  TSLA: {
    ticker: "TSLA",
    name: "Tesla Inc.",
    aliases: ["tesla", "tesla inc", "tsla"],
    price: 245.33,
    per: 72.4,
    pbr: 12.6,
    peg: 2.8,
    roe: 18,
    rsi: 61,
    dcf: 190,
    analysis:
      "Tesla has strong growth expectations, but its PER and PBR are very high. This means investors are paying a large premium for future growth. ROE is solid, but the valuation looks expensive. The DCF estimate is below the current price, suggesting the stock may be overvalued in this simple model.",
  },

  NVDA: {
    ticker: "NVDA",
    name: "NVIDIA Corporation",
    aliases: ["nvidia", "nvidia corporation", "nvda"],
    price: 875.2,
    per: 65.8,
    pbr: 38.4,
    peg: 1.9,
    roe: 91,
    rsi: 73,
    dcf: 760,
    analysis:
      "NVIDIA has extremely strong profitability and growth expectations, especially because of demand for AI chips. However, its valuation is very expensive based on PER and PBR. RSI is above 70, which suggests the stock may be overheated in the short term.",
  },

  MSFT: {
    ticker: "MSFT",
    name: "Microsoft Corporation",
    aliases: ["microsoft", "microsoft corporation", "msft"],
    price: 420.15,
    per: 36.2,
    pbr: 11.5,
    peg: 2.1,
    roe: 37,
    rsi: 58,
    dcf: 395,
    analysis:
      "Microsoft is a highly profitable company with strong business stability from cloud, software, and AI. Its ROE is strong, but its PER and PBR show that the stock is not cheap. The company looks high quality, but valuation risk still exists.",
  },

  GOOGL: {
    ticker: "GOOGL",
    name: "Alphabet Inc.",
    aliases: ["google", "alphabet", "alphabet inc", "googl"],
    price: 155.8,
    per: 24.9,
    pbr: 6.4,
    peg: 1.3,
    roe: 27,
    rsi: 52,
    dcf: 170,
    analysis:
      "Alphabet has strong profitability and a more reasonable PER compared with some other large tech companies. Its PEG is also not too high, which may suggest growth is somewhat balanced with valuation. The DCF estimate is above the current price, so it may look fairly attractive in this simple model.",
  },

  AMZN: {
    ticker: "AMZN",
    name: "Amazon.com Inc.",
    aliases: ["amazon", "amazon.com", "amazon.com inc", "amzn"],
    price: 178.66,
    per: 48.7,
    pbr: 8.9,
    peg: 1.7,
    roe: 19,
    rsi: 64,
    dcf: 160,
    analysis:
      "Amazon has strong growth potential from e-commerce, cloud computing, and advertising. Its PER is high, meaning investors expect future earnings growth. ROE is decent, but not as high as some other big tech companies. The stock may be attractive for growth investors, but it is not obviously cheap.",
  },
};

function findStock(searchText) {
  const text = searchText.trim().toLowerCase();

  if (!text) return null;

  return Object.values(stocks).find((stock) =>
    stock.aliases.some((alias) => alias.toLowerCase() === text)
  );
}

function getSuggestions(searchText) {
  const text = searchText.trim().toLowerCase();

  if (!text) return [];

  return Object.values(stocks).filter((stock) =>
    stock.aliases.some((alias) => alias.toLowerCase().startsWith(text))
  );
}

const metricInfo = {
  PER: {
    definition:
      "PER shows how expensive a stock is compared to the company’s earnings. A high PER can mean investors expect growth, but it can also mean the stock is expensive.",
    calculation:
      "PER = Stock Price ÷ Earnings Per Share (EPS)",
    example:
      "Example: If a stock price is $100 and EPS is $5, then PER = 100 ÷ 5 = 20.",
  },

  PBR: {
    definition:
      "PBR compares the stock price to the company’s book value. It helps show whether the market values the company above or below its assets.",
    calculation:
      "PBR = Stock Price ÷ Book Value Per Share",
    example:
      "Example: If a stock price is $50 and book value per share is $25, then PBR = 50 ÷ 25 = 2.",
  },

  PEG: {
    definition:
      "PEG compares a company’s PER to its growth rate. It helps decide if a stock’s price is reasonable compared to how fast the company is growing.",
    calculation:
      "PEG = PER ÷ Earnings Growth Rate",
    example:
      "Example: If PER is 20 and earnings growth is 10%, then PEG = 20 ÷ 10 = 2.",
  },

  ROE: {
    definition:
      "ROE shows how well a company uses shareholder money to make profit. A higher ROE usually means the company is more profitable.",
    calculation:
      "ROE = Net Income ÷ Shareholders’ Equity × 100",
    example:
      "Example: If net income is $10 million and equity is $50 million, then ROE = 10 ÷ 50 × 100 = 20%.",
  },

  RSI: {
    definition:
      "RSI is a technical indicator that shows whether a stock may be overbought or oversold in the short term. Above 70 can mean overheated, and below 30 can mean oversold.",
    calculation:
      "RSI = 100 - [100 ÷ (1 + RS)]",
    example:
      "RS means average gain divided by average loss over a period, often 14 days.",
  },

  DCF: {
    definition:
      "DCF estimates a stock’s fair value by calculating how much the company’s future cash flow is worth today. It depends heavily on assumptions.",
    calculation:
      "DCF Value = Future Cash Flows discounted to today ÷ Shares Outstanding",
    example:
      "Example: If a company’s future cash flows are worth $100 billion today and it has 1 billion shares, fair value per share = $100.",
  },
};

const metricRanges = {
  PER: [
    ["Below 5", "May look very undervalued, but check if earnings are unusual"],
    ["5–10", "Possibly undervalued"],
    ["10–20", "Normal or fair range"],
    ["20–30", "Growth expectations may be priced in"],
    ["Above 30", "Expensive; needs strong future growth"],
  ],

  PBR: [
    ["Below 0.5", "Very cheap compared to assets, but check business risk"],
    ["0.5–1.0", "Possibly undervalued"],
    ["1.0–2.0", "Normal range"],
    ["2.0–4.0", "Acceptable for growth or high-quality companies"],
    ["Above 4.0", "Expensive; needs strong ROE and growth"],
  ],

  PEG: [
    ["Below 0.5", "May look very cheap compared to growth"],
    ["0.5–1.0", "Possibly undervalued compared to growth"],
    ["1.0–1.5", "Normal or fair range"],
    ["1.5–2.0", "Somewhat expensive"],
    ["Above 2.0", "May be expensive compared to growth"],
  ],

  ROE: [
    ["Below 5%", "Weak profitability"],
    ["5–10%", "Below average profitability"],
    ["10–15%", "Decent profitability"],
    ["15–20%", "Good profitability"],
    ["Above 20%", "Very strong profitability, but check if earnings are one-time"],
  ],

  RSI: [
    ["Below 30", "Oversold; the stock may have fallen too much short term"],
    ["30–50", "Weak or neutral momentum"],
    ["50–70", "Positive momentum"],
    ["Above 70", "Overbought; the stock may have risen too much short term"],
  ],

  DCF: [
    ["Price is 30%+ below DCF value", "High undervaluation possibility"],
    ["Price is 10–30% below DCF value", "Some undervaluation possibility"],
    ["Price is close to DCF value", "Near fair value"],
    ["Price is 10–30% above DCF value", "May be somewhat expensive"],
    ["Price is 30%+ above DCF value", "High overvaluation possibility"],
  ],
};

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [query, setQuery] = useState("");
  const [selectedStock, setSelectedStock] = useState(null);
  const [error, setError] = useState("");

  const [showSuggestions, setShowSuggestions] = useState(false);

  const suggestions = getSuggestions(query);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  function handleLogoClick() {
  setQuery("");
  setSelectedStock(null);
  setError("");
}

  if (showSplash) {
    return (
      <div className="splash-screen">
        <div className="splash-logo">E</div>
        <h1>EasyStock</h1>
        <p>Smarter stock analysis made simple</p>
        <div className="loading-bar">
          <div className="loading-fill"></div>
        </div>
      </div>
    );
  }

function analyze() {
  const stock = findStock(query);

  if (stock) {
    setSelectedStock(stock);
    setQuery(stock.ticker);
    setError("");
  } else {
    setSelectedStock(null);
    setError(
      "Stock not found. Try Apple, Tesla, Nvidia, Microsoft, Google, Amazon, or their tickers."
    );
  }
}

function chooseStock(ticker) {
  setQuery(ticker);
  setSelectedStock(stocks[ticker]);
  setError("");
}

  return (
    <div className="app">
      <header className="hero">
        <h1 className="logo-title" onClick={handleLogoClick}>
  EasyStock
</h1>
        <p>Understand stocks in seconds.</p>

        <div
  className="search-area"
  onBlur={() => {
    setTimeout(() => setShowSuggestions(false), 150);
  }}
>
  <div className="search-box">
<input
  placeholder="Search a stock, like Apple or AAPL"
  value={query}
  onFocus={() => setShowSuggestions(true)}
  onChange={(e) => {
    setQuery(e.target.value);
    setShowSuggestions(true);
  }}
  onKeyDown={(e) => {
    if (e.key === "Enter") {
      analyze();
      setShowSuggestions(false);
    }
  }}
/>
    <button onClick={analyze}>Analyze</button>
  </div>

 {showSuggestions && query && suggestions.length > 0 && (
    <div className="suggestions-box">
      {suggestions.map((stock) => (
        <button
          key={stock.ticker}
onMouseDown={() => {
  chooseStock(stock.ticker);
  setShowSuggestions(false);
}}
          className="suggestion-item"
        >
          <span>{stock.name}</span>
          <strong>{stock.ticker}</strong>
        </button>
      ))}
    </div>
  )}
</div>

        <div className="examples">
          <button onClick={() => chooseStock("AAPL")}>AAPL</button>
          <button onClick={() => chooseStock("TSLA")}>TSLA</button>
          <button onClick={() => chooseStock("NVDA")}>NVDA</button>
          <button onClick={() => chooseStock("MSFT")}>MSFT</button>
          <button onClick={() => chooseStock("GOOGL")}>GOOGL</button>
          <button onClick={() => chooseStock("AMZN")}>AMZN</button>
        </div>

        {error && <p className="error-message">{error}</p>}
      </header>

      {selectedStock && (
        <main className="results">
          <section className="company-card">
            <div>
              <p className="ticker">{selectedStock.ticker}</p>
              <h2>{selectedStock.name}</h2>
              <p className="muted">Dummy stock data for prototype testing</p>
            </div>

            <div className="price">
              <p>Current Price</p>
              <h2>${selectedStock.price}</h2>
            </div>
          </section>

          <section className="grid">
            <Metric
              title="PER"
              value={selectedStock.per}
              comment={explainPER(selectedStock.per)}
            />
            <Metric
              title="PBR"
              value={selectedStock.pbr}
              comment={explainPBR(selectedStock.pbr)}
            />
            <Metric
              title="PEG"
              value={selectedStock.peg}
              comment={explainPEG(selectedStock.peg)}
            />
            <Metric
              title="ROE"
              value={`${selectedStock.roe}%`}
              comment={explainROE(selectedStock.roe)}
            />
            <Metric
              title="RSI"
              value={selectedStock.rsi}
              comment={explainRSI(selectedStock.rsi)}
            />
            <Metric
              title="DCF"
              value={`$${selectedStock.dcf}`}
              comment={explainDCF(selectedStock.price, selectedStock.dcf)}
            />
          </section>

          <section className="analysis">
            <h2>Simple Analysis</h2>
            <p>{selectedStock.analysis}</p>
            <p className="disclaimer">
              This is dummy data for testing only. EasyStock is for educational purposes and is not financial advice.
            </p>
          </section>

          <MetricGuide />
        </main>
      )}
    </div>
  );
}

function Metric({ title, value, comment }) {
  const [showInfo, setShowInfo] = useState(false);
  const info = metricInfo[title];

  return (
    <div
      className="metric-card clickable"
      onClick={() => setShowInfo(!showInfo)}
    >
      <p>{title}</p>
      <h3>{value}</h3>
      <span>{comment}</span>

      {showInfo && info && (
        <div className="metric-info">
          <div className="definition-box">
            <strong>What is {title}?</strong>
            <p>{info.definition}</p>
          </div>

          <div className="calculation-box">
            <strong>How to calculate</strong>
            <p>{info.calculation}</p>
            <small>{info.example}</small>
          </div>
        </div>
      )}
    </div>
  );
}

function MetricGuide() {
  const [selectedMetric, setSelectedMetric] = useState("PER");
  const [isOpen, setIsOpen] = useState(false);
  const ranges = metricRanges[selectedMetric];

  return (
    <section className="guide-section">
      <div className="guide-toggle" onClick={() => setIsOpen(!isOpen)}>
        <div>
          <h2>How to Read These Metrics</h2>
          <p>
            Click to see a simple guide for whether each number looks good,
            bad, cheap, expensive, strong, or weak.
          </p>
        </div>

        <button className={`arrow-button ${isOpen ? "open" : ""}`}>
          ▼
        </button>
      </div>

      {isOpen && (
        <div className="guide-content">
          <div className="guide-tabs">
            {Object.keys(metricRanges).map((metric) => (
              <button
                key={metric}
                className={selectedMetric === metric ? "active-tab" : ""}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedMetric(metric);
                }}
              >
                {metric}
              </button>
            ))}
          </div>

          <div className="guide-card">
            <h3>{selectedMetric} Guide</h3>

            <table className="guide-table">
              <thead>
                <tr>
                  <th>Range</th>
                  <th>Meaning</th>
                </tr>
              </thead>

              <tbody>
                {ranges.map((row, index) => (
                  <tr key={index}>
                    <td>{row[0]}</td>
                    <td>{row[1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}

function explainPER(value) {
  if (value < 10) return "Low PER. The stock may be cheap, but check the business quality.";
  if (value <= 25) return "Normal PER range for many companies.";
  if (value <= 40) return "High PER. Investors may expect strong growth.";
  return "Very high PER. The stock may be expensive unless growth is very strong.";
}

function explainPBR(value) {
  if (value < 1) return "Low PBR. Market value is below book value.";
  if (value <= 3) return "Normal PBR range.";
  if (value <= 6) return "High PBR. The company is valued above its assets.";
  return "Very high PBR. Asset-based valuation looks expensive.";
}

function explainPEG(value) {
  if (value < 1) return "PEG below 1 may suggest growth is attractive compared to valuation.";
  if (value <= 2) return "PEG looks fair or slightly expensive.";
  return "PEG above 2 may mean the stock is expensive compared to growth.";
}

function explainROE(value) {
  if (value < 5) return "Weak ROE. Profitability may be low.";
  if (value <= 15) return "Normal ROE. Profitability is acceptable.";
  if (value <= 25) return "Good ROE. The company uses capital well.";
  return "Excellent ROE. Profitability is very strong.";
}

function explainRSI(value) {
  if (value < 30) return "RSI below 30. The stock may be oversold short term.";
  if (value < 50) return "RSI is below neutral. Momentum is not very strong.";
  if (value < 70) return "RSI is positive but not extreme.";
  return "RSI above 70. The stock may be overheated short term.";
}

function explainDCF(price, dcf) {
  if (dcf > price * 1.1) return "DCF is above current price, suggesting possible undervaluation.";
  if (dcf < price * 0.9) return "DCF is below current price, suggesting possible overvaluation.";
  return "DCF is close to the current price, suggesting fair value.";
}

export default App;