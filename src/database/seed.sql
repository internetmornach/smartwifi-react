
-- Seed Data for SmartWiFi

-- 1. Insert Initial Admin
INSERT INTO Administrator (Name, Role, Password, Email)
VALUES ('System Admin', 'SuperAdmin', 'hashed_pass_here', 'admin@smartwifi.com');

-- 2. Insert Initial Router APs
INSERT INTO RouterAP (Location, Model, Status, ConnectedDeviceCount) VALUES
('Gitaru Market Center', 'MikroTik CCR2004', 'Online', 45),
('Waiyaki Way - West', 'Ubiquiti U6-LR', 'Online', 12),
('Mombasa Road Hub', 'Cisco Aironet 2800', 'Offline', 0),
('CBD Entrance', 'OpenWrt AX3000', 'Online', 88);

-- 3. Insert Initial Subscribers
INSERT INTO Subscriber (Name, ContactNumber, Email, Address, SubscriptionStatus) VALUES
('Peter Waweru', '+254711223344', 'peter.w@gmail.com', 'Gitaru, Kiambu', 'Active'),
('Sarah Mureithi', '+254722334455', 'sarah.m@outlook.com', 'Rungiri, Kiambu', 'Active'),
('John Doe', '+254799887766', 'john.doe@example.com', 'Nairobi CBD', 'Suspended');

-- 4. Insert Subscriptions
INSERT INTO Subscription (SubscriberID, PlanType, BandwidthLimit, StartDate, PaymentStatus) VALUES
(1, 'Premium Business', 50, '2025-01-01', 'Paid'),
(2, 'Basic Home', 20, '2025-02-15', 'Paid'),
(3, 'Basic Home', 20, '2025-03-01', 'Pending');
