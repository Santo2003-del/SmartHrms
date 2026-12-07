export interface LoginPageParams {
  clientName: string;
  clientId: string;
  redirectUri: string;
  codeChallenge: string;
  state: string;
  scope: string;
  errorMessage?: string;
  prefillEmail?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function renderLoginPage(params: LoginPageParams): string {
  const safeClientName = escapeHtml(params.clientName);
  const safeClientId = escapeHtml(params.clientId);
  const safeRedirectUri = escapeHtml(params.redirectUri);
  const safeCodeChallenge = escapeHtml(params.codeChallenge);
  const safeState = escapeHtml(params.state);
  const safeScope = escapeHtml(params.scope);
  const safeEmail = escapeHtml(params.prefillEmail || "");
  const safeError = params.errorMessage ? escapeHtml(params.errorMessage) : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Authorize SmartHRMS Access</title>
  <style>
    * { box-sizing: border-box; font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif; }
    body {
      margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 20px;
      background: linear-gradient(135deg, #f8fafc 0%, #eff6ff 100%); color: #0f172a;
    }
    .card {
      width: 100%; max-width: 420px; background: #fff; border: 1px solid #e2e8f0;
      border-radius: 16px; padding: 28px; box-shadow: 0 20px 45px rgba(15, 23, 42, 0.08);
    }
    .badge {
      display: inline-block; padding: 4px 10px; border-radius: 999px; font-size: 12px;
      font-weight: 700; background: #fff7ed; color: #ea580c; border: 1px solid #fed7aa;
    }
    h1 { margin: 12px 0 6px; font-size: 20px; font-weight: 800; }
    .sub { margin: 0 0 18px; font-size: 13.5px; color: #475569; line-height: 1.45; }
    .client-box {
      background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px;
      padding: 10px 12px; font-size: 12.5px; color: #334155; margin-bottom: 16px;
    }
    .err {
      background: #fef2f2; border: 1px solid #fecaca; color: #b91c1c;
      padding: 10px 12px; border-radius: 10px; font-size: 13px; font-weight: 600; margin-bottom: 14px;
    }
    label { display: block; font-size: 12.5px; font-weight: 700; color: #334155; margin-bottom: 6px; }
    input[type="email"], input[type="password"] {
      width: 100%; padding: 10px 12px; border: 1px solid #cbd5e1; border-radius: 10px;
      font-size: 14px; margin-bottom: 14px; outline: none;
    }
    input:focus { border-color: #2563eb; box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12); }
    button {
      width: 100%; padding: 11px; border: none; border-radius: 10px; cursor: pointer;
      background: #0f172a; color: #fff; font-size: 14px; font-weight: 700;
    }
    button:hover { background: #1e293b; }
    .foot { margin-top: 14px; font-size: 11.5px; color: #64748b; text-align: center; line-height: 1.4; }
  </style>
</head>
<body>
  <div class="card">
    <span class="badge">SmartHRMS OAuth 2.1</span>
    <h1>Connect AI Assistant</h1>
    <p class="sub">Sign in with your SmartHRMS HR / Company Admin account to authorize read access.</p>

    <div class="client-box">
      <strong>Requesting App:</strong> ${safeClientName}<br/>
      <strong>Scope:</strong> ${safeScope} (Read-only company &amp; employee overview)
    </div>

    ${safeError ? `<div class="err">${safeError}</div>` : ""}

    <form method="POST" action="/oauth/authorize">
      <input type="hidden" name="client_id" value="${safeClientId}" />
      <input type="hidden" name="redirect_uri" value="${safeRedirectUri}" />
      <input type="hidden" name="code_challenge" value="${safeCodeChallenge}" />
      <input type="hidden" name="state" value="${safeState}" />
      <input type="hidden" name="scope" value="${safeScope}" />

      <label for="email">Work Email</label>
      <input id="email" name="email" type="email" required value="${safeEmail}" placeholder="hr@company.com" autocomplete="username" />

      <label for="password">Password</label>
      <input id="password" name="password" type="password" required placeholder="Enter your SmartHRMS password" autocomplete="current-password" />

      <button type="submit">Sign In &amp; Authorize</button>
    </form>

    <div class="foot">
      Your password is verified directly by SmartHRMS and is never shared with the AI client.
    </div>
  </div>
</body>
</html>`;
}