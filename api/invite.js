export default function handler(req, res) {
  const { token, project } = req.query;

  if (!token || !project) {
    return res.status(400).send("Invalid invite link");
  }

  const appLink = `ccscript://invite?token=${token}&project=${project}`;

  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>CCScript Invite</title>
  <meta property="og:title" content="Join CCScript Project">
  <meta property="og:description" content="You've been invited to collaborate on a project in CCScript">
  <meta property="og:type" content="website">
  <meta property="og:image" content="https://ccscript.cocreate.so/og-image.png">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Join CCScript Project">
  <meta name="twitter:description" content="You've been invited to collaborate on a project in CCScript">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background: linear-gradient(135deg, #1e3a5f 0%, #0f172a 100%);
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
    }
    .container {
      text-align: center;
      padding: 40px;
      max-width: 400px;
    }
    .icon {
      width: 80px;
      height: 80px;
      background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
      border-radius: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 24px;
      font-size: 36px;
    }
    h1 { font-size: 24px; margin-bottom: 12px; font-weight: 600; }
    p { color: #94a3b8; margin-bottom: 32px; line-height: 1.5; }
    .btn {
      display: inline-block;
      background: #3b82f6;
      color: white;
      padding: 16px 32px;
      border-radius: 12px;
      text-decoration: none;
      font-weight: 600;
      margin-bottom: 16px;
      transition: background 0.2s;
    }
    .btn:hover { background: #2563eb; }
    .secondary { color: #64748b; font-size: 14px; }
    .secondary a { color: #3b82f6; text-decoration: none; }
    .secondary a:hover { text-decoration: underline; }
  </style>
</head>
<body>
  <div class="container">
    <div class="icon">🎬</div>
    <h1>Project Invitation</h1>
    <p>You've been invited to collaborate on a CCScript project.</p>
    <a href="${appLink}" class="btn">Open in CCScript</a>
    <p class="secondary">
      Don't have CCScript?<br>
      <a href="https://apps.apple.com/app/ccscript">Download on the App Store</a>
    </p>
  </div>
  <script>
    // Try to open app immediately on mobile
    if (/iPhone|iPad|iPod/.test(navigator.userAgent)) {
      window.location.href = "${appLink}";
    }
  </script>
</body>
</html>`;

  res.setHeader("Content-Type", "text/html");
  res.status(200).send(html);
}
