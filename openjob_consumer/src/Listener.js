class Listener {
  constructor(applicationService, mailSender) {
    this._applicationService = applicationService;
    this._mailSender = mailSender;

    this.listen = this.listen.bind(this);
  }

  async listen(message) {
    try {
      const { application_id } = JSON.parse(message.content.toString());

      console.log(`[Listener] Memproses application_id: ${application_id}`);

      const data = await this._applicationService.getApplicationWithOwner(application_id);

      if (!data) {
        console.warn(`[Listener] Data tidak ditemukan untuk application_id: ${application_id}`);
        return;
      }

      if (!data.owner_email) {
        console.warn(`[Listener] Pemilik job tidak memiliki email, skip.`);
        return;
      }

      const result = await this._mailSender.sendEmail(data);
      console.log(`[Listener] Email terkirim ke ${data.owner_email}`, result.messageId);
    } catch (error) {
      console.error('[Listener] Error:', error.message);
    }
  }
}

export default Listener;
