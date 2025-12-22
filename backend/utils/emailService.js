const nodemailer = require('nodemailer');

const sendEmail = async (options) => {
  // Create transporter
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    auth: {
      user: process.env.SMTP_EMAIL,
      pass: process.env.SMTP_PASSWORD
    }
  });

  // Email options
  const mailOptions = {
    from: `"Hara Jewels" <${process.env.SMTP_EMAIL}>`,
    to: options.email,
    subject: options.subject,
    text: options.message,
    html: options.html || `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background-color: #1a237e; padding: 20px; text-align: center;">
          <h1 style="color: white; margin: 0;">Hara Jewels</h1>
        </div>
        <div style="padding: 30px; background-color: #f5f5f5;">
          <div style="background-color: white; padding: 30px; border-radius: 5px;">
            <h2 style="color: #1a237e; margin-top: 0;">${options.subject}</h2>
            <div style="color: #333; line-height: 1.6; white-space: pre-line;">
              ${options.message}
            </div>
            <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
            <div style="color: #666; font-size: 14px;">
              <p>Best regards,<br>The Hara Jewels Team</p>
              <p style="margin-top: 20px; font-size: 12px; color: #999;">
                This is an automated message, please do not reply to this email.
              </p>
            </div>
          </div>
        </div>
        <div style="background-color: #0d1443; padding: 20px; text-align: center; color: white;">
          <p style="margin: 0; font-size: 12px;">
            © ${new Date().getFullYear()} Hara Jewels. All rights reserved.<br>
            Contact: support@harajewels.com | +91 9876543210
          </p>
        </div>
      </div>
    `
  };

  // Send email
  await transporter.sendMail(mailOptions);
};

const sendWelcomeEmail = async (user) => {
  const message = `
    Welcome to Hara Jewels, ${user.name}!

    Thank you for creating an account with us. We're thrilled to have you as part of our jewelry community.

    With your Hara Jewels account, you can:
    • Browse our exclusive collection of fine jewelry
    • Save items to your wishlist
    • Track your orders
    • Request custom jewelry designs
    • Write reviews for your purchases

    Start exploring our collection now and discover the perfect piece for you or your loved ones.

    If you have any questions, feel free to contact our customer support at support@harajewels.com.

    Happy shopping!
  `;

  await sendEmail({
    email: user.email,
    subject: 'Welcome to Hara Jewels!',
    message
  });
};

const sendOrderConfirmationEmail = async (order, user) => {
  const itemsList = order.orderItems.map(item => 
    `• ${item.name} (Qty: ${item.quantity}) - ₹${item.price}`
  ).join('\n');

  const message = `
    Dear ${user.name},

    Thank you for your order with Hara Jewels!

    Order Details:
    Order Number: ${order.orderNumber}
    Order Date: ${new Date(order.createdAt).toLocaleDateString()}
    
    Items Ordered:
    ${itemsList}

    Total Amount: ₹${order.totalPrice}
    Payment Method: ${order.paymentMethod}
    Shipping Address: ${Object.values(order.shippingAddress).join(', ')}

    You can track your order status by logging into your account.

    If you have any questions about your order, please contact us at support@harajewels.com.

    We hope you love your jewelry!
  `;

  await sendEmail({
    email: user.email,
    subject: `Order Confirmation - ${order.orderNumber}`,
    message
  });
};

const sendOrderShippedEmail = async (order, user) => {
  const message = `
    Dear ${user.name},

    Great news! Your order ${order.orderNumber} has been shipped.

    Tracking Number: ${order.trackingNumber}
    Expected Delivery: Within 3-7 business days

    You can track your shipment using the tracking number above on our carrier's website.

    Thank you for shopping with Hara Jewels. We hope you enjoy your purchase!
  `;

  await sendEmail({
    email: user.email,
    subject: `Order Shipped - ${order.orderNumber}`,
    message
  });
};

module.exports = {
  sendEmail,
  sendWelcomeEmail,
  sendOrderConfirmationEmail,
  sendOrderShippedEmail
};