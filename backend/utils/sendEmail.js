import nodemailer from 'nodemailer';

const sendEmail = async (options) => {
  try {
    console.log('📧 Preparing to send email to:', options.email);
    console.log('🔧 Email config - Host:', process.env.EMAIL_HOST);
    console.log('🔧 Email config - Port:', process.env.EMAIL_PORT);
    console.log('🔧 Email config - Username:', process.env.EMAIL_USERNAME);
    
    // Check if email credentials are available
    if (!process.env.EMAIL_USERNAME || !process.env.EMAIL_PASSWORD) {
      throw new Error('Email credentials not configured');
    }

    // Create transporter
    const transporter = nodemailer.createTransporter({
      host: process.env.EMAIL_HOST,
      port: process.env.EMAIL_PORT,
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.EMAIL_USERNAME,
        pass: process.env.EMAIL_PASSWORD,
      },
    });

    // Verify connection configuration
    await transporter.verify();
    console.log('✅ SMTP connection verified');

    // Define email options
    const mailOptions = {
      from: `CakeUp <${process.env.EMAIL_USERNAME}>`,
      to: options.email,
      subject: options.subject,
      text: options.message,
      // You can add HTML version later
      // html: options.html,
    };

    // Send email
    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Email sent successfully. Message ID:', info.messageId);
    
    return info;
  } catch (error) {
    console.error('❌ Error in sendEmail utility:', error.message);
    console.error('Full error:', error);
    throw new Error(`Email could not be sent: ${error.message}`);
  }
};

export default sendEmail;