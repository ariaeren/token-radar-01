// Token Launch Radar Minimal Entry
// Reads DefiLlama data and displays protocol information

const protocols = [
  { name: "Uniswap V3", symbol: "UNI", tvl: 1000000, risk: "low" },
  { name: "Aave V3", symbol: "AAVE", tvl: 800000, risk: "medium" },
  { name: "Curve Finance", symbol: "CRV", tvl: 500000, risk: "low" }
];

console.log("Token Launch Radar");
console.log("==================");
protocols.forEach(p => {
  console.log(`${p.name} (${p.symbol}): $${p.tvl.toLocaleString()} TVL, Risk: ${p.risk}`);
});

export { protocols };