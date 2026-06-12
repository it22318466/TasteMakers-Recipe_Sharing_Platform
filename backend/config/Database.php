<?php
/**
 * Database Connection Class
 * Handles database connections using PDO
 */
class Database {
    // Database credentials
    private $host = "localhost";
    private $db_name = "tastemakers";
    private $username = "root";
    private $password = "";
    private $conn = null;
    private static $instance = null;

    /**
     * Get database connection instance (Singleton pattern)
     */
    public static function getInstance() {
        if (self::$instance === null) {
            self::$instance = new self();
        }
        return self::$instance;
    }

    /**
     * Get database connection
     */
    public function getConnection() {
        // Return existing connection if available
        if ($this->conn !== null) {
            return $this->conn;
        }

        try {
            // Create PDO instance
            $dsn = "mysql:host={$this->host};dbname={$this->db_name};charset=utf8mb4";
            $options = [
                PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES   => false,
                PDO::ATTR_PERSISTENT         => false,
                PDO::ATTR_TIMEOUT            => 5, // 5 second timeout
            ];

            $this->conn = new PDO($dsn, $this->username, $this->password, $options);
            
            // Test the connection
            $this->conn->query('SELECT 1');
            
            error_log("Database connection established successfully");
            return $this->conn;
            
        } catch (PDOException $e) {
            // Log the full error with stack trace
            error_log("Database Connection Error: " . $e->getMessage());
            error_log("Stack Trace: " . $e->getTraceAsString());
            
            // For development - show detailed error
            if (in_array(getenv('APP_ENV'), ['development', 'local', 'testing'])) {
                die(json_encode([
                    'status' => 'error',
                    'error' => 'Database Connection Error',
                    'message' => $e->getMessage(),
                    'file' => $e->getFile(),
                    'line' => $e->getLine(),
                    'trace' => $e->getTraceAsString()
                ]));
            } else {
                die(json_encode([
                    'status' => 'error',
                    'message' => 'Database connection failed. Please try again later.'
                ]));
            }
        }
    }

    /**
     * Close the database connection
     */
    public function closeConnection() {
        $this->conn = null;
    }

    /**
     * Prevent cloning of the instance
     */
    private function __clone() {}

    /**
     * Prevent unserializing of the instance
     */
    public function __wakeup() {
        throw new Exception("Cannot unserialize singleton");
    }

    /**
     * Execute a query with parameters
     * 
     * @param string $sql The SQL query
     * @param array $params Parameters for the query
     * @return PDOStatement The prepared statement
     */
    public function query($sql, $params = []) {
        try {
            $stmt = $this->getConnection()->prepare($sql);
            $stmt->execute($params);
            return $stmt;
        } catch (PDOException $e) {
            error_log("Query Error: " . $e->getMessage());
            error_log("SQL: $sql");
            error_log("Params: " . print_r($params, true));
            throw $e;
        }
    }

    /**
     * Get a single row
     */
    public function getRow($sql, $params = []) {
        return $this->query($sql, $params)->fetch();
    }

    /**
     * Get multiple rows
     */
    public function getRows($sql, $params = []) {
        return $this->query($sql, $params)->fetchAll();
    }

    /**
     * Get a single value
     */
    public function getValue($sql, $params = []) {
        return $this->query($sql, $params)->fetchColumn();
    }

    /**
     * Get the last insert ID
     */
    public function lastInsertId() {
        return $this->getConnection()->lastInsertId();
    }

    /**
     * Begin a transaction
     */
    public function beginTransaction() {
        $this->getConnection()->beginTransaction();
    }

    /**
     * Commit a transaction
     */
    public function commit() {
        $this->getConnection()->commit();
    }

    /**
     * Rollback a transaction
     */
    public function rollBack() {
        $this->getConnection()->rollBack();
    }
}
