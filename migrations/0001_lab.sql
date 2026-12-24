CREATE TABLE IF NOT EXISTS public_checks (
 id INTEGER PRIMARY KEY,
 source TEXT NOT NULL,
 target TEXT NOT NULL,
 result TEXT NOT NULL,
 published INTEGER NOT NULL DEFAULT 0 CHECK (published IN (0,1))
);
INSERT OR IGNORE INTO public_checks VALUES
 (1,'Regular Wi-Fi','DHCP lease','VLAN 100',1),
 (2,'Management Wi-Fi','DHCP lease','VLAN 60',1),
 (3,'Management Wi-Fi','HP 2920 without management cable','Reachable',1),
 (4,'Regular Wi-Fi','FortiGate admin interface','Blocked',1);
