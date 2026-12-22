<?php
session_start();

if (isset($_SESSION['user_id'])) {
    header("Location: index.php");
    exit();
}
?>

<!DOCTYPE html>
<html>
<head>
    <title>Rockliz Solution</title>

    <style>
        * {
            box-sizing: border-box;
        }

        body {
            margin: 0;
            font-family: Arial;
            background: #eef2f7;
        }

        .container {
            width: 400px;
            margin: 120px auto;
            background: white;
            padding: 35px;
            text-align: center;
            border-radius: 12px;
            box-shadow: 0 5px 20px #ccc;
        }

        h1 {
            color: #2563eb;
        }

        a {
            display: block;
            padding: 13px;
            margin-top: 18px;
            background: #2563eb;
            color: white;
            text-decoration: none;
            border-radius: 6px;
        }

        a:hover {
            background: #1e40af;
        }
    </style>
</head>

<body>

<div class="container">

    <h1>Rockliz Solution</h1>

    <h3>Welcome to Our Website</h3>

    <p>Please Login or Register</p>

    <a href="login.php">Login</a>

    <a href="insert.php">Register</a>

</div>

</body>
</html>
