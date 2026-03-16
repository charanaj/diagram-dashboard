// Mock API service simulating async data fetch
const MOCK_COMPONENTS = [
  { id: 1, name: "Resistor",    symbol: "Ω", color: "#f59e0b", description: "Limits current flow" },
  { id: 2, name: "Capacitor",   symbol: "C", color: "#10b981", description: "Stores electrical energy" },
  { id: 3, name: "Diode",       symbol: "D", color: "#ef4444", description: "Allows one-way current flow" },
  { id: 4, name: "Transistor",  symbol: "T", color: "#8b5cf6", description: "Amplifies or switches signals" },
  { id: 5, name: "Inductor",    symbol: "L", color: "#06b6d4", description: "Stores energy in magnetic field" },
  { id: 6, name: "Op-Amp",      symbol: "A", color: "#f97316", description: "Operational amplifier" },
  { id: 7, name: "LED",         symbol: "↗", color: "#ec4899", description: "Light emitting diode" },
  { id: 8, name: "Switch",      symbol: "S", color: "#84cc16", description: "Opens or closes a circuit" },
];

export const fetchComponents = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(MOCK_COMPONENTS);
    }, 600);
  });
};
