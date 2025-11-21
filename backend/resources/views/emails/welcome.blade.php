<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Welcome to User Management System</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
        }
        .header {
            background-color: #4CAF50;
            color: white;
            padding: 20px;
            text-align: center;
            border-radius: 5px 5px 0 0;
        }
        .content {
            background-color: #f9f9f9;
            padding: 30px;
            border-radius: 0 0 5px 5px;
        }
        .button {
            display: inline-block;
            padding: 12px 24px;
            background-color: #4CAF50;
            color: white;
            text-decoration: none;
            border-radius: 4px;
            margin-top: 20px;
        }
        .footer {
            margin-top: 30px;
            padding-top: 20px;
            border-top: 1px solid #ddd;
            font-size: 12px;
            color: #777;
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>Welcome!</h1>
    </div>
    <div class="content">
        <h2>Hello {{ $user->name }}!</h2>

        <p>Welcome to the User Management System. Your account has been successfully created.</p>

        <p><strong>Account Details:</strong></p>
        <ul>
            <li><strong>Name:</strong> {{ $user->name }}</li>
            <li><strong>Email:</strong> {{ $user->email }}</li>
            <li><strong>Role:</strong> {{ $user->role->label() }}</li>
        </ul>

        <p>You can now log in to your account and start using our system.</p>

        <div class="footer">
            <p>If you didn't create this account, please contact our support team.</p>
            <p>&copy; {{ date('Y') }} User Management System. All rights reserved.</p>
        </div>
    </div>
</body>
</html>
