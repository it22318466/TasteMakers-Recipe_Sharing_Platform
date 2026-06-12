<?php
require_once __DIR__ . '/../config/Database.php';

class Model {
    protected $db;
    protected $table;

    public function __construct() {
        require_once __DIR__ . '/../config/database.php';
        $database = new Database();
        $this->db = $database->getConnection();
    }

    // Common database operations can be added here
    // For example: find, findAll, create, update, delete
}
?>
