# EmailJS Setup Guide for Contact Form

Your contact form is now configured to send real emails using EmailJS. Follow these steps to set it up:

## Step 1: Create EmailJS Account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account (allows 200 emails/month)
3. Verify your email address

## Step 2: Add Email Service

1. In your EmailJS dashboard, go to "Email Services"
2. Click "Add New Service"
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the setup instructions to connect your email account
5. Note down your **SERVICE ID** (e.g., "service_abc123")

## Step 3: Create Email Template

1. Go to "Email Templates" in your dashboard
2. Click "Create New Template"
3. Use this template structure:

```
Subject: New Contact Form Message from {{from_name}}

From: {{from_name}}
Email: {{from_email}}

Message:
{{message}}

---
This message was sent through your portfolio contact form.
```

4. Save the template and note down your **TEMPLATE ID** (e.g., "template_xyz789")

## Step 4: Get Your Public Key

1. Go to "Account" → "General" in your EmailJS dashboard
2. Find your **Public Key** (e.g., "abcD_efGhI123456789")

## Step 5: Update Your HTML File

Replace these placeholders in your `index.html` file:

```javascript
// Line 477: Replace YOUR_PUBLIC_KEY
emailjs.init("YOUR_ACTUAL_PUBLIC_KEY_HERE");

// Line 502: Replace YOUR_SERVICE_ID and YOUR_TEMPLATE_ID
emailjs.send(
  "YOUR_ACTUAL_SERVICE_ID_HERE",
  "YOUR_ACTUAL_TEMPLATE_ID_HERE",
  templateParams
);
```

## Example:

```javascript
emailjs.init("abcD_efGhI123456789");
emailjs.send(service_o3wrvgu, template_zcepn4b, templateParams);
```

## Step 6: Test Your Form

1. Open your portfolio website
2. Fill out the contact form
3. Click "Send Message"
4. Check your email inbox - you should receive the message!

## Features Added:

- ✅ Real email sending to your inbox
- ✅ Loading state ("Sending..." button)
- ✅ Success/error messages
- ✅ Form reset after successful send
- ✅ Error handling if email fails

## Alternative Options:

If you prefer not to use EmailJS, you can also use:

- **Formspree**: [https://formspree.io/](https://formspree.io/)
- **Netlify Forms**: If hosting on Netlify
- **Contact form services**: Many hosting providers offer built-in contact forms

---

**Need Help?**

- EmailJS Documentation: [https://www.emailjs.com/docs/](https://www.emailjs.com/docs/)
- If you need assistance with setup, let me know!

