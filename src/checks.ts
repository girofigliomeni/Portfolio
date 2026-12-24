export const checks = [
  { source: "Regular Wi-Fi", target: "DHCP lease", result: "VLAN 100" },
  { source: "Management Wi-Fi", target: "DHCP lease", result: "VLAN 60" },
  {
    source: "Management Wi-Fi",
    target: "HP 2920 without management cable",
    result: "Reachable",
  },
  {
    source: "Regular Wi-Fi",
    target: "FortiGate admin interface",
    result: "Blocked",
  },
];
