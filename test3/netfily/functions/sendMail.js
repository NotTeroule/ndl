const nodemailer = require("nodemailer");

exports.handler = async (event) => {
  const data = JSON.parse(event.body);
  const { email, message } = data;

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS
      }
    });

    await transporter.sendMail({
      from: process.env.MAIL_USER,
      to: email,
      subject: "Message du site",
      text: message
    });

    return {
      statusCode: 200,
      body: "Message envoyé ! 🎉"
    };

  } catch (err) {
    console.error(err);
    return {
      statusCode: 500,
      body: "Erreur lors de l’envoi 😢"
    };
  }
};
