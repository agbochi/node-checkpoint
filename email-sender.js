const nodemailer = require('nodemailer');

// Create a test account
nodemailer.createTestAccount((err, account) => {
  if (err) {
    return console.error('Failed to create a testing account:', err);
  }

  // Create a transporter object using the test account
  let transporter = nodemailer.createTransport({
    host: account.smtp.host,
    port: account.smtp.port,
    secure: account.smtp.secure,
    auth: {
      user: account.user,
      pass: account.pass
    }
  });

  // Setup email options
  let mailOptions = {
    from: '"Node App" <node@example.com>',
    to: 'receiver@example.com', // put your email or a test one here
    subject: 'Hello from Node!',
    text: 'This is a test email sent from Node.js using Nodemailer',
    html: '<b>This is a test email sent from Node.js using Nodemailer</b>'
  };

  // Send the email
  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      return console.error('Error sending mail:', error);
    }

    console.log('Message sent:', info.messageId);
    console.log('Preview URL:', nodemailer.getTestMessageUrl(info));
  });
});
