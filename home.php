<?php
session_start();
$username = $_SESSION['user_name'] ?? null;
?>
<!DOCTYPE html>
<html lang="en">    
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="theme-color" content="#102b3f">
    <title>Rockliz Hospital Care</title>    
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
    <link rel="stylesheet" href="react-build/assets/app.css">
</head>
<body>
    <div id="root"></div>
    <script>
        window.ROCKLIZ_USER = <?= json_encode($username, JSON_HEX_TAG | JSON_HEX_APOS | JSON_HEX_AMP | JSON_HEX_QUOT) ?>;
    </script>
    <script type="module" src="react-build/assets/app.js"></script>
</body>
</html>
