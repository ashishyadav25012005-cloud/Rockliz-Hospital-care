
<?php
session_start();

// Session ka data clear karein
$_SESSION = [];

// Session cookie delete karein
if (isset($_COOKIE[session_name()])) {
    $params = session_get_cookie_params();

    setcookie(
        session_name(),
        '',
        [
            'expires' => time() - 3600,
            'path' => $params['path'],
            'domain' => $params['domain'],
            'secure' => $params['secure'],
            'httponly' => $params['httponly'],
            'samesite' => 'Lax'
        ]
    );
}

// Session destroy karein
session_destroy();

// Login page par bhejein
header("Location: login.php");
exit;
?>
