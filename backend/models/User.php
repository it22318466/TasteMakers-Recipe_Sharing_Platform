<?php
require_once 'Model.php';

class User extends Model
{
    protected $table = 'users';

    public function __construct()
    {
        parent::__construct();
    }

    public function login($email, $password)
    {
        try {
            $stmt = $this->db->prepare("SELECT * FROM users WHERE email = ?");
            $stmt->execute([$email]);
            $user = $stmt->fetch(PDO::FETCH_ASSOC);

            if ($user && password_verify($password, $user['password'])) {
                unset($user['password']); // Don't return the password hash
                return $user;
            }

            return false;
        } catch (PDOException $e) {
            error_log("Database error in login: " . $e->getMessage());
            return false;
        }
    }

    public function register($data)
    {
        try {
            // Check if email already exists
            if ($this->findByEmail($data['email'])) {
                throw new Exception('Email already in use');
            }

            // Check if username already exists
            if ($this->findByUsername($data['username'])) {
                throw new Exception('Username already taken');
            }

            $query = "INSERT INTO " . $this->table . " 
                     (username, email, password, created_at, updated_at) 
                     VALUES (:username, :email, :password, NOW(), NOW())";

            $stmt = $this->db->prepare($query);

            // Sanitize and validate data
            $username = htmlspecialchars(strip_tags($data['username']));
            $email = htmlspecialchars(strip_tags($data['email']));
            $password = password_hash($data['password'], PASSWORD_BCRYPT);

            $stmt->bindParam(':username', $username);
            $stmt->bindParam(':email', $email);
            $stmt->bindParam(':password', $password);

            if ($stmt->execute()) {
                return $this->db->lastInsertId();
            }

            return false;
        } catch (PDOException $e) {
            error_log("Database error in register: " . $e->getMessage());
            throw new Exception('Database error during registration');
        } catch (Exception $e) {
            throw $e; // Re-throw validation errors
        }
    }

    public function create($data)
    {
        return $this->register($data);
    }

    public function findByEmail($email)
    {
        try {
            $query = "SELECT * FROM " . $this->table . " WHERE email = :email LIMIT 1";
            $stmt = $this->db->prepare($query);
            $stmt->bindParam(':email', $email);
            $stmt->execute();
            return $stmt->fetch(PDO::FETCH_ASSOC);
        } catch (PDOException $e) {
            error_log("Database error in findByEmail: " . $e->getMessage());
            return false;
        }
    }

    public function findByUsername($username)
    {
        try {
            $query = "SELECT * FROM " . $this->table . " WHERE username = :username LIMIT 1";
            $stmt = $this->db->prepare($query);
            $stmt->bindParam(':username', $username);
            $stmt->execute();
            return $stmt->fetch(PDO::FETCH_ASSOC);
        } catch (PDOException $e) {
            error_log("Database error in findByUsername: " . $e->getMessage());
            return false;
        }
    }

    public function findById($id)
    {
        try {
            // Include role so callers can check permissions
            $query = "SELECT id, username, email, role, created_at, updated_at FROM " . $this->table . " WHERE id = :id LIMIT 1";
            $stmt = $this->db->prepare($query);
            $stmt->bindParam(':id', $id);
            $stmt->execute();
            return $stmt->fetch(PDO::FETCH_ASSOC);
        } catch (PDOException $e) {
            error_log("Database error in findById: " . $e->getMessage());
            return false;
        }
    }

    public function getAll()
    {
        try {
            $query = "SELECT id, username, email, role, created_at, updated_at FROM " . $this->table . " ORDER BY created_at DESC";
            $stmt = $this->db->prepare($query);
            $stmt->execute();
            return $stmt->fetchAll(PDO::FETCH_ASSOC);
        } catch (PDOException $e) {
            error_log("Database error in getAll: " . $e->getMessage());
            return [];
        }
    }

    public function updateRole($id, $role)
    {
        try {
            $allowed = ['user', 'admin'];
            if (!in_array($role, $allowed)) {
                throw new Exception('Invalid role');
            }

            $query = "UPDATE " . $this->table . " SET role = :role, updated_at = NOW() WHERE id = :id";
            $stmt = $this->db->prepare($query);
            $stmt->bindParam(':role', $role);
            $stmt->bindParam(':id', $id);
            return $stmt->execute();
        } catch (PDOException $e) {
            error_log("Database error in updateRole: " . $e->getMessage());
            return false;
        }
    }
}
