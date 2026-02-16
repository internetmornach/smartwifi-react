
-- SmartWiFi Control System PostgreSQL Schema (3NF)

-- 1. Administrator Table
CREATE TABLE Administrator (
    AdminID SERIAL PRIMARY KEY,
    Name VARCHAR(100) NOT NULL,
    Role VARCHAR(50) NOT NULL CHECK (Role IN ('SuperAdmin', 'Operator', 'Viewer')),
    Password VARCHAR(255) NOT NULL, -- Hashed
    Email VARCHAR(100) UNIQUE NOT NULL,
    LastLogin TIMESTAMP DEFAULT NULL
);

-- 2. Subscriber Table
CREATE TABLE Subscriber (
    SubscriberID SERIAL PRIMARY KEY,
    Name VARCHAR(100) NOT NULL,
    ContactNumber VARCHAR(20) NOT NULL,
    Email VARCHAR(100) UNIQUE,
    Address VARCHAR(255),
    SubscriptionStatus VARCHAR(20) CHECK (SubscriptionStatus IN ('Active', 'Suspended'))
);

-- 3. Device Table
CREATE TABLE Device (
    DeviceID SERIAL PRIMARY KEY,
    MACAddress VARCHAR(17) UNIQUE NOT NULL,
    SubscriberID INTEGER REFERENCES Subscriber(SubscriberID) ON DELETE CASCADE,
    DeviceType VARCHAR(50) NOT NULL,
    RegistrationDate DATE DEFAULT CURRENT_DATE,
    Status VARCHAR(20) CHECK (Status IN ('Authorized', 'Blocked'))
);

-- 4. Subscription Table
CREATE TABLE Subscription (
    SubscriptionID SERIAL PRIMARY KEY,
    SubscriberID INTEGER REFERENCES Subscriber(SubscriberID) ON DELETE CASCADE,
    PlanType VARCHAR(50) NOT NULL,
    BandwidthLimit INTEGER NOT NULL CHECK (BandwidthLimit > 0),
    StartDate DATE NOT NULL,
    EndDate DATE,
    PaymentStatus VARCHAR(20) DEFAULT 'Pending'
);

-- 5. Policy Table
CREATE TABLE Policy (
    PolicyID SERIAL PRIMARY KEY,
    SubscriptionID INTEGER REFERENCES Subscription(SubscriptionID) ON DELETE CASCADE,
    QoSRule VARCHAR(255) NOT NULL,
    BandwidthCap INTEGER NOT NULL,
    EffectiveDate DATE NOT NULL,
    ModifiedBy INTEGER REFERENCES Administrator(AdminID)
);

-- 6. Session Table
CREATE TABLE Session (
    SessionID SERIAL PRIMARY KEY,
    DeviceID INTEGER REFERENCES Device(DeviceID) ON DELETE CASCADE,
    StartTime TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    EndTime TIMESTAMP DEFAULT NULL,
    DataUsed FLOAT DEFAULT 0, -- In MB
    Latency FLOAT DEFAULT 0, -- In ms
    Status VARCHAR(20) CHECK (Status IN ('Active', 'Ended'))
);

-- 7. Log Table
CREATE TABLE Log (
    LogID SERIAL PRIMARY KEY,
    EventType VARCHAR(50) NOT NULL,
    Timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UserID INTEGER, -- Can be AdminID or SubscriberID
    Description TEXT NOT NULL
);

-- 8. RouterAP Table
CREATE TABLE RouterAP (
    RouterID SERIAL PRIMARY KEY,
    Location VARCHAR(100) NOT NULL,
    Model VARCHAR(50) NOT NULL,
    Status VARCHAR(20) CHECK (Status IN ('Online', 'Offline')),
    ConnectedDeviceCount INTEGER DEFAULT 0
);
