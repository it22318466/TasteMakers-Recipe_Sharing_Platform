<?php
require_once __DIR__ . '/../middleware/AuthMiddleware.php';

class AuthController {
    private $userModel;
    private $auth;

    public function __construct() {
        require_once __DIR__ . '/../models/User.php';
        $this->userModel = new User();
        $this->auth = new AuthMiddleware();
    }

    public function register($data) {
        try {
            // Validate input
            $required = ['username', 'email', 'password'];
            foreach ($required as $field) {
                if (empty($data[$field])) {
                    http_response_code(400);
                    echo json_encode(['error' => "The {$field} field is required"]);
                    return;
                }
            }
            
            // Create user
            $userId = $this->userModel->register([
                'username' => $data['username'],
                'email' => $data['email'],
                'password' => $data['password'] // The model will handle hashing
            ]);
            
            if ($userId) {
                $user = $this->userModel->findById($userId);
                
                if ($user) {
                    $token = $this->auth->generateToken($user['id']);
                    
                    http_response_code(201);
                    echo json_encode([
                        'status' => 'success',
                        'message' => 'Registration successful',
                        'token' => $token,
                        'user' => $user
                    ]);
                } else {
                    throw new Exception('Failed to retrieve user after registration');
                }
            } else {
                throw new Exception('Failed to create user');
            }
        } catch (Exception $e) {
            error_log("Registration error: " . $e->getMessage());
            http_response_code(500);
            echo json_encode(['error' => 'An error occurred during registration. Please try again.']);
        }
    }

    public function login($data) {
        try {
            // Input validation
            if (empty($data['email']) || empty($data['password'])) {
                http_response_code(400);
                echo json_encode(['error' => 'Email and password are required']);
                return;
            }
            $user = $this->userModel->login($data['email'], $data['password']);
            
            if ($user) {
                $token = $this->auth->generateToken($user['id']);
                echo json_encode([
                    'message' => 'Login successful',
                    'token' => $token,
                    'user' => $user
                ]);
            } else {
                http_response_code(401);
                echo json_encode(['error' => 'Invalid email or password']);
            }
        } catch (Exception $e) {
            error_log("Login error: " . $e->getMessage());
            http_response_code(500);
            echo json_encode(['error' => 'An error occurred during login. Please try again.']);
        }
    }

    public function getCurrentUser() {
        $userId = $this->auth->authenticate();
        $user = $this->userModel->findById($userId);
        
        if ($user) {
            echo json_encode($user);
        } else {
            http_response_code(404);
            echo json_encode(['error' => 'User not found']);
        }
    }
}