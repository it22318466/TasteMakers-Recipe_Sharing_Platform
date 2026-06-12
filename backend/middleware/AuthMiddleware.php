<?php
require_once __DIR__ . '/JWT.php';

class AuthMiddleware {
    private $secretKey = "your-secure-secret-key-here"; // Change this to a secure secret key
    
    public function authenticate() {
        // Get all headers
        $headers = getallheaders();
        $token = '';
        
        // Get token from Authorization header
        if (isset($headers['Authorization'])) {
            $authHeader = $headers['Authorization'];
            if (preg_match('/Bearer\s(\S+)/', $authHeader, $matches)) {
                $token = $matches[1];
            }
        }
        
        if (empty($token)) {
            $this->sendUnauthorized('No authentication token provided');
        }
        
        try {
            // Remove 'Bearer ' prefix if present
            $token = str_replace('Bearer ', '', $token);
            
            // Decode the token
            $decoded = JWT::decode($token, $this->secretKey);
            
            // Check if token is expired
            if (isset($decoded->exp) && $decoded->exp < time()) {
                $this->sendUnauthorized('Token has expired');
            }
            
            // Return the user ID from the token
            if (isset($decoded->user_id)) {
                return $decoded->user_id;
            }
            
            $this->sendUnauthorized('Invalid token payload');
            
        } catch (Exception $e) {
            $this->sendUnauthorized('Invalid token: ' . $e->getMessage());
        }
    }
    
    public function generateToken($userId) {
        $payload = [
            'user_id' => $userId,
            'iat' => time(),
            'exp' => time() + (60 * 60 * 24) // Token valid for 24 hours
        ];
        
        return JWT::encode($payload, $this->secretKey);
    }
    
    private function sendUnauthorized($message) {
        header('Content-Type: application/json');
        http_response_code(401);
        echo json_encode([
            'status' => 'error',
            'message' => $message
        ]);
        exit;
    }
}