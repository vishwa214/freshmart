const nodemailer = require("nodemailer");

const transporter =
  nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

const sendOrderEmail = async (
  customerEmail,
  order
) => {
  try {
    console.log(
      "Sending email to:",
      customerEmail
    );

    console.log(
      "EMAIL_USER:",
      process.env.EMAIL_USER
    );

    const info =
      await transporter.sendMail({
        from: process.env.EMAIL_USER,

        to: customerEmail,

        subject:
          "🎉 Fresh Mart Order Confirmation",

        html: `
          <h2>🎉 Order Confirmed</h2>

          <p>
            Thank you for shopping with Fresh Mart.
          </p>

          <hr>

          <p>
            <strong>Customer:</strong>
            ${order.customerName}
          </p>

          <p>
            <strong>Order Amount:</strong>
            ₹${order.totalAmount}
          </p>

          <p>
            <strong>Payment Method:</strong>
            ${order.paymentMethod}
          </p>

          <p>
            <strong>Status:</strong>
            ${order.status}
          </p>

          <hr>

          <p>
            We will deliver your order soon.
          </p>

          <p>
            Thanks for choosing Fresh Mart 🛒
          </p>
        `,
      });

    console.log(
      "Email Sent:",
      info.response
    );
  } catch (error) {
    console.error(
      "EMAIL ERROR:",
      error
    );
    throw error;
  }
};

module.exports = {
  sendOrderEmail,
};