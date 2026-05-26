import nodemailer from 'nodemailer';

class MailSender {
  constructor() {
    this._transporter = nodemailer.createTransport({
      host: process.env.MAIL_HOST,
      port: Number(process.env.MAIL_PORT) || 587,
      secure: Number(process.env.MAIL_PORT) === 465,
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASSWORD,
      },
    });
  }

  sendEmail(data) {
    const message = {
      from: `"OpenJob Notification" <${process.env.MAIL_USER}>`,
      to: data.owner_email,
      subject: `OpenJob: Lamaran Baru untuk Posisi "${data.job_title}"`,
      html: this._buildEmailHtml(data),
    };

    return this._transporter.sendMail(message);
  }

  _buildEmailHtml(data) {
    const applyDate = new Date(data.apply_date).toLocaleDateString('id-ID', {
      day: 'numeric', month: 'long', year: 'numeric',
    });

    return `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px;">
        <h2 style="color: #2563eb;">Notifikasi Lamaran Baru OpenJob</h2>
        <p>Halo <strong>${data.owner_name}</strong>,</p>
        <p>Ada kandidat baru yang melamar lowongan pekerjaan Anda:</p>
        <table style="border-collapse: collapse; width: 100%; margin: 16px 0;">
          <tr style="background: #f3f4f6;">
            <td style="padding: 10px; border: 1px solid #e5e7eb; font-weight: bold; width: 40%;">Posisi Dilamar</td>
            <td style="padding: 10px; border: 1px solid #e5e7eb;">${data.job_title}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #e5e7eb; font-weight: bold;">Nama Pelamar</td>
            <td style="padding: 10px; border: 1px solid #e5e7eb;">${data.applicant_name}</td>
          </tr>
          <tr style="background: #f3f4f6;">
            <td style="padding: 10px; border: 1px solid #e5e7eb; font-weight: bold;">Email Pelamar</td>
            <td style="padding: 10px; border: 1px solid #e5e7eb;">
              <a href="mailto:${data.applicant_email}">${data.applicant_email}</a>
            </td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #e5e7eb; font-weight: bold;">Tanggal Melamar</td>
            <td style="padding: 10px; border: 1px solid #e5e7eb;">${applyDate}</td>
          </tr>
        </table>
        <p>Silakan login ke platform OpenJob untuk melihat detail lamaran.</p>
        <hr style="margin: 24px 0; border: none; border-top: 1px solid #e5e7eb;" />
        <p style="font-size: 12px; color: #6b7280;">
          Email ini dikirim otomatis oleh sistem OpenJob. Jangan balas email ini.
        </p>
      </div>
    `;
  }
}

export default MailSender;
