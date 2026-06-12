<?php
// Simple JWT implementation
class JWT {
    public static function encode($payload, $key, $alg = 'HS256') {
        $header = json_encode(['typ' => 'JWT', 'alg' => $alg]);
        $payload = json_encode($payload);
        $base64UrlHeader = str_replace(['+', '/', '='], ['-', '_', ''], base64_encode($header));
        $base64UrlPayload = str_replace(['+', '/', '='], ['-', '_', ''], base64_encode($payload));
        $signature = hash_hmac('sha256', $base64UrlHeader . "." . $base64UrlPayload, $key, true);
        $base64UrlSignature = str_replace(['+', '/', '='], ['-', '_', ''], base64_encode($signature));
        return $base64UrlHeader . "." . $base64UrlPayload . "." . $base64UrlSignature;
    }

    public static function decode($jwt, $key) {
        $tokenParts = explode('.', $jwt);
        if (count($tokenParts) !== 3) {
            throw new Exception('Invalid token format');
        }
        
        $header = base64_decode(str_replace(['-', '_'], ['+', '/'], $tokenParts[0]));
        $payload = base64_decode(str_replace(['-', '_'], ['+', '/'], $tokenParts[1]));
        $signature = base64_decode(str_replace(['-', '_'], ['+', '/'], $tokenParts[2]));
        
        $valid = hash_hmac('sha256', $tokenParts[0] . "." . $tokenParts[1], $key, true);
        if (!hash_equals($signature, $valid)) {
            throw new Exception('Invalid token signature');
        }
        
        $payload = json_decode($payload);
        if (json_last_error() !== JSON_ERROR_NONE) {
            throw new Exception('Invalid payload encoding');
        }
        
        return $payload;
    }
}

class Key {
    private $keyMaterial;
    private $algorithm;
    
    public function __construct($keyMaterial, $algorithm) {
        $this->keyMaterial = $keyMaterial;
        $this->algorithm = $algorithm;
    }
    
    public function getKeyMaterial() {
        return $this->keyMaterial;
    }
    
    public function getAlgorithm() {
        return $this->algorithm;
    }
}
