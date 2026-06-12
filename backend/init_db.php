<?php
// Database connection settings
$host = 'localhost';
$username = 'root';
$password = '';
$dbname = 'tastemakers';

try {
    // Connect to MySQL server
    $pdo = new PDO("mysql:host=$host", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    // Create database if not exists
    $pdo->exec("CREATE DATABASE IF NOT EXISTS `$dbname` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
    
    // Select the database
    $pdo->exec("USE `$dbname`");

    // Read and execute the SQL file
    $sql = file_get_contents(__DIR__ . '/database.sql');
    $pdo->exec($sql);

    echo "Database and tables created successfully!\n";
} catch (PDOException $e) {
    die("Error: " . $e->getMessage() . "\n");
}
?>
