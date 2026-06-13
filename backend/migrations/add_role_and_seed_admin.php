<?php
// backend/migrations/add_role_and_seed_admin.php
// Run: php add_role_and_seed_admin.php
// The script will:
//  - add a `role` column to the `users` table if it doesn't exist
//  - create or update an admin user using env vars or defaults

$host = getenv('DB_HOST') ?: '127.0.0.1';
$db = getenv('DB_NAME') ?: 'tastemakers';
$user = getenv('DB_USER') ?: 'root';
$pass = getenv('DB_PASS') ?: '';
$charset = 'utf8mb4';

$adminEmail = getenv('ADMIN_EMAIL') ?: 'chef@example.com';
$adminUser = getenv('ADMIN_USERNAME') ?: 'masterchef';
$adminPassword = getenv('ADMIN_PASSWORD') ?: 'password123';

$dsn = "mysql:host={$host};dbname={$db};charset={$charset}";
$options = [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES => false,
];

echo "Connecting to database {$db} at {$host}...\n";
try {
    $pdo = new PDO($dsn, $user, $pass, $options);
} catch (PDOException $e) {
    echo "Failed to connect: " . $e->getMessage() . "\n";
    exit(1);
}

// Ensure users table exists
try {
    $res = $pdo->query("SHOW TABLES LIKE 'users'")->fetchAll();
    if (count($res) === 0) {
        echo "The 'users' table does not exist. Please create the database schema first.\n";
        exit(1);
    }
} catch (Exception $e) {
    echo "Error checking users table: " . $e->getMessage() . "\n";
    exit(1);
}

// Add role column if missing
try {
    $stmt = $pdo->query("SHOW COLUMNS FROM users LIKE 'role'");
    $hasRole = $stmt->rowCount() > 0;

    if ($hasRole) {
        echo "Column 'role' already exists on users table.\n";
    } else {
        echo "Adding 'role' column to users table...\n";
        $pdo->exec("ALTER TABLE users ADD COLUMN role VARCHAR(20) NOT NULL DEFAULT 'user'");
        echo "Added 'role' column.\n";
    }
} catch (Exception $e) {
    echo "Failed to add role column: " . $e->getMessage() . "\n";
    exit(1);
}

// Create or update admin user
try {
    $check = $pdo->prepare("SELECT id, role FROM users WHERE email = ? LIMIT 1");
    $check->execute([$adminEmail]);
    $existing = $check->fetch();

    if ($existing) {
        echo "User with email {$adminEmail} already exists (id={$existing['id']}).\n";

        $updates = [];
        $params = [];

        if (($existing['role'] ?? '') !== 'admin') {
            echo "Updating user role to 'admin'...\n";
            $updates[] = "role = 'admin'";
        }

        $passwordStmt = $pdo->prepare("SELECT password FROM users WHERE id = ? LIMIT 1");
        $passwordStmt->execute([$existing['id']]);
        $passwordRow = $passwordStmt->fetch(PDO::FETCH_ASSOC);

        if (!$passwordRow || !password_verify($adminPassword, $passwordRow['password'])) {
            echo "Updating admin user password...\n";
            $updates[] = "password = ?";
            $params[] = password_hash($adminPassword, PASSWORD_BCRYPT);
        }

        if (count($updates) > 0) {
            $query = "UPDATE users SET " . implode(', ', $updates) . ", updated_at = NOW() WHERE id = ?";
            $params[] = $existing['id'];
            $upd = $pdo->prepare($query);
            $upd->execute($params);
            echo "Updated admin user id {$existing['id']}.\n";
        } else {
            echo "Admin user already has correct role and password.\n";
        }
    } else {
        echo "Creating new admin user {$adminUser} <{$adminEmail}>...\n";
        $hash = password_hash($adminPassword, PASSWORD_BCRYPT);
        $ins = $pdo->prepare("INSERT INTO users (username, email, password, role, created_at, updated_at) VALUES (?, ?, ?, 'admin', NOW(), NOW())");
        $ins->execute([$adminUser, $adminEmail, $hash]);
        $newId = $pdo->lastInsertId();
        echo "Created admin user with id {$newId}.\n";
    }
} catch (Exception $e) {
    echo "Failed to create or update admin user: " . $e->getMessage() . "\n";
    exit(1);
}

echo "Migration completed successfully.\n";
echo "Admin login: {$adminEmail}\n";
echo "Admin password: (value of ADMIN_PASSWORD env or default 'password123')\n";

?>