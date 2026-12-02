/**
 * STRAWY PHOENIX — Web3Forms Adapter Service
 */

class Web3FormsService {
  static API_URL = "https://api.web3forms.com/submit";
  static DEFAULT_ACCESS_KEY = "e3a9a07e-9f9a-4fb3-9ed5-d539337c17a1";

  static async submit(formElement, rawFields, accessKey) {
    const resolvedKey = (accessKey && accessKey !== "YOUR_WEB3FORMS_ACCESS_KEY")
      ? accessKey
      : this.DEFAULT_ACCESS_KEY;

    if (!resolvedKey) {
      return {
        ok: false,
        message: "CONFIG ERROR // MISSING WEB3FORMS ACCESS KEY."
      };
    }

    const botcheckInput = formElement.querySelector('input[name="botcheck"]');
    if (botcheckInput && botcheckInput.checked) {
      return { ok: false, message: "SPAM BLOCKED // BOT DETECTED." };
    }

    const hCaptchaField = formElement.querySelector('textarea[name="h-captcha-response"]');
    const hCaptchaToken = hCaptchaField ? hCaptchaField.value.trim() : "";
    if (hCaptchaField && !hCaptchaToken) {
      return {
        ok: false,
        message: "SECURITY CHECK // PLEASE COMPLETE THE HCAPTCHA VERIFICATION."
      };
    }

    const subject = rawFields.discipline
      ? `[STRAWY PHOENIX] ${rawFields.discipline} Inquiry — ${rawFields.name}`
      : `[STRAWY PHOENIX] Portfolio Inquiry — ${rawFields.name}`;

    const payload = {
      access_key: resolvedKey,
      subject: subject,
      from_name: "STRAWY PHOENIX PORTFOLIO",
      name: rawFields.name.trim(),
      email: rawFields.email.trim(),
      message: rawFields.message.trim(),
      botcheck: false
    };

    if (rawFields.discipline) {
      payload.discipline = rawFields.discipline;
    }

    if (hCaptchaToken) {
      payload["h-captcha-response"] = hCaptchaToken;
    }

    try {
      const response = await fetch(this.API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (response.ok && result.success) {
        if (window.hcaptcha) {
          try { window.hcaptcha.reset(); } catch (_) {}
        }
        return {
          ok: true,
          message: "TRANSMISSION RECEIVED // STRAWY PHOENIX WILL RESPOND SHORTLY."
        };
      }

      return {
        ok: false,
        message: `ERROR // ${(result.message || "SUBMISSION FAILED").toUpperCase()}`
      };
    } catch (error) {
      return {
        ok: false,
        message: "NETWORK ERROR // UNABLE TO REACH WEB3FORMS SERVER."
      };
    }
  }
}
