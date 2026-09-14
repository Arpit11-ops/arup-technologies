<?php

declare(strict_types=1);

use PHPMailer\PHPMailer\Exception as MailerException;
use PHPMailer\PHPMailer\PHPMailer;

require __DIR__ . '/vendor/autoload.php';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function respond(int $status, string $message): never
{
    http_response_code($status);
    echo json_encode(['message' => $message], JSON_UNESCAPED_SLASHES);
    exit;
}

function text_length(string $value): int
{
    return function_exists('mb_strlen') ? mb_strlen($value, 'UTF-8') : strlen($value);
}

function clean_line(mixed $value): string
{
    return trim(str_replace(["\r", "\n"], ' ', (string) $value));
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, 'This endpoint accepts contact-form submissions only.');
}

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$allowedOrigins = [
    'https://aruptechnologies.com',
    'https://www.aruptechnologies.com',
    'http://localhost:3000',
];

if ($origin !== '' && !in_array($origin, $allowedOrigins, true)) {
    respond(403, 'This submission did not come from the Arup Technologies website.');
}

$contentType = strtolower($_SERVER['CONTENT_TYPE'] ?? '');
if (strpos($contentType, 'application/json') === false) {
    respond(415, 'The submission format was not accepted. Please refresh and try again.');
}

$rawBody = file_get_contents('php://input');
if ($rawBody === false || strlen($rawBody) > 20000) {
    respond(413, 'The inquiry is too large to send. Please shorten it and try again.');
}

$data = json_decode($rawBody, true);
if (!is_array($data)) {
    respond(400, 'The inquiry could not be read. Please refresh and try again.');
}

if (clean_line($data['website'] ?? '') !== '') {
    respond(200, 'Your inquiry has been sent.');
}

$name = clean_line($data['name'] ?? '');
$email = clean_line($data['email'] ?? '');
$company = clean_line($data['company'] ?? '');
$service = clean_line($data['service'] ?? 'Not sure yet');
$goals = clean_line($data['goals'] ?? '');
$timeline = clean_line($data['timeline'] ?? '');
$message = trim((string) ($data['message'] ?? ''));

if ($name === '' || $email === '' || $message === '') {
    respond(422, 'Please enter your name, email, and project details.');
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL) || text_length($email) > 254) {
    respond(422, 'Please enter a valid work email address.');
}

$limits = [
    'name' => [$name, 120],
    'company' => [$company, 160],
    'service' => [$service, 120],
    'goals' => [$goals, 300],
    'timeline' => [$timeline, 120],
    'message' => [$message, 5000],
];

foreach ($limits as [$value, $maximum]) {
    if (text_length($value) > $maximum) {
        respond(422, 'One of the fields is too long. Please shorten it and try again.');
    }
}

$clientIp = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$ratePath = sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'arup-contact-' . hash('sha256', $clientIp) . '.json';
$rateHandle = @fopen($ratePath, 'c+');

if ($rateHandle !== false && flock($rateHandle, LOCK_EX)) {
    $stored = stream_get_contents($rateHandle);
    $attempts = json_decode($stored ?: '[]', true);
    $attempts = is_array($attempts) ? $attempts : [];
    $cutoff = time() - 900;
    $attempts = array_values(array_filter($attempts, static fn ($time): bool => is_int($time) && $time >= $cutoff));

    if (count($attempts) >= 5) {
        flock($rateHandle, LOCK_UN);
        fclose($rateHandle);
        respond(429, 'Too many inquiries were sent from this connection. Please wait 15 minutes or use WhatsApp.');
    }

    $attempts[] = time();
    ftruncate($rateHandle, 0);
    rewind($rateHandle);
    fwrite($rateHandle, json_encode($attempts));
    fflush($rateHandle);
    flock($rateHandle, LOCK_UN);
    fclose($rateHandle);
}

$recipient = 'contact@aruptechnologies.com';
$subject = 'Website project inquiry from ' . $name;
$bodyLines = [
    'A new project inquiry was submitted at aruptechnologies.com.',
    '',
    'Name: ' . $name,
    'Email: ' . $email,
    'Company: ' . ($company !== '' ? $company : 'Not provided'),
    'Service: ' . ($service !== '' ? $service : 'Not sure yet'),
    'Goals: ' . ($goals !== '' ? $goals : 'Not provided'),
    'Timeline: ' . ($timeline !== '' ? $timeline : 'Not provided'),
    '',
    'Project details:',
    $message,
    '',
    'Submitted: ' . gmdate('Y-m-d H:i:s') . ' UTC',
];

/**
 * Read the Zoho app password from the hosting environment first. On shared
 * HostingRaja plans, a root .htaccess SetEnv directive can be unavailable or
 * can take the entire site down. The private config fallback lives one level
 * above the document root and is never included in the static export.
 */
function smtp_password(): string
{
    $environmentPassword = getenv('ARUP_ZOHO_SMTP_PASSWORD');
    if (is_string($environmentPassword) && trim($environmentPassword) !== '') {
        return trim($environmentPassword);
    }

    $configCandidates = [
        dirname(__DIR__, 2) . DIRECTORY_SEPARATOR . 'arup-contact-config.php',
        dirname(__DIR__) . DIRECTORY_SEPARATOR . 'contact-config.php',
    ];

    foreach ($configCandidates as $configPath) {
        if (!is_file($configPath) || !is_readable($configPath)) {
            continue;
        }

        $config = require $configPath;
        if (is_array($config) && isset($config['smtp_password']) && is_string($config['smtp_password'])) {
            $configuredPassword = trim($config['smtp_password']);
            if ($configuredPassword !== '') {
                return $configuredPassword;
            }
        }
    }

    return '';
}

$smtpPassword = smtp_password();

if ($smtpPassword === '') {
    error_log('Arup contact form: ARUP_ZOHO_SMTP_PASSWORD is not configured.');
    respond(503, 'Email delivery is being configured. Please use WhatsApp for now.');
}

try {
    $mailer = new PHPMailer(true);
    $mailer->isSMTP();
    $mailer->Host = 'smtp.zoho.in';
    $mailer->SMTPAuth = true;
    $mailer->Username = $recipient;
    $mailer->Password = trim($smtpPassword);
    $mailer->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
    $mailer->Port = 465;
    $mailer->Timeout = 15;
    $mailer->CharSet = PHPMailer::CHARSET_UTF8;
    $mailer->setFrom($recipient, 'Arup Technologies Website');
    $mailer->addAddress($recipient, 'Arup Technologies');
    $mailer->addReplyTo($email, $name);
    $mailer->Subject = $subject;
    $mailer->Body = implode("\r\n", $bodyLines);
    $mailer->send();
} catch (MailerException $error) {
    error_log('Arup contact form SMTP failure: ' . $error->getMessage());
    respond(502, 'Zoho could not accept your inquiry right now. Please try again or use WhatsApp.');
}

respond(200, 'Your inquiry has been sent. We will reply within one business day.');
