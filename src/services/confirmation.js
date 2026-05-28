import nodemailer from "nodemailer";

export const sendConfirmationEmail = async (
  userEmail,
  confirmationCode
) => {

  const transporter =
    nodemailer.createTransport({
      service: "gmail",

      auth: {
        user:
          "daemon11irving@gmail.com",

        pass:
          "aqyyldtknagfiiyn",
      }
    });

    const mailOptions = {

    from:
        "daemon11irving@gmail.com",

    to: userEmail,

    subject:
        "Verify Your Scheme Setu Account",

    html: `
    
        <div style="
        font-family: Arial, sans-serif;
        padding: 24px;
        background: #f8fafc;
        color: #0f172a;
        ">

        <h2 style="
            margin-bottom: 12px;
            color: #2563eb;
        ">
            Welcome to Scheme Setu
        </h2>

        <p>
            Your verification code is:
        </p>

        <div style="
            font-size: 28px;
            font-weight: bold;
            letter-spacing: 6px;
            margin: 24px 0;
            color: #111827;
        ">
            ${confirmationCode}
        </div>

        <p>
            Enter this code to verify your account.
        </p>

        <p style="
            margin-top: 32px;
            font-size: 13px;
            color: #64748b;
        ">
            If you did not create this account,
            you can safely ignore this email.
        </p>

        <p style="
            margin-top: 24px;
            font-weight: 600;
        ">
            — Team Scheme Setu
        </p>

        </div>
    `,
    };

  try {

    await transporter.sendMail(
      mailOptions
    );

    console.log(
      "Email sent successfully!"
    );

  } catch (error) {

    console.error(
      "Error sending email:",
      error
    );
  }
};