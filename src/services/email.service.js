const sgMail = require('@sendgrid/mail');
const PDFDocument = require('pdfkit');

if (process.env.SENDGRID_API_KEY) {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);
}

class EmailService {

  async sendSubscriptionConfirmation(user, subscription, product) {
    const invoicePdf = await this.generateInvoicePdf(user, subscription, product);

    await sgMail.send({
      to: user.email,
      from: { email: 'no-reply@cyna-it.fr', name: 'CYNA' },
      subject: `Confirmation - Abonnement ${product.name}`,
      html: this._confirmationTemplate(user, subscription, product),
      attachments: [{
        content: invoicePdf.toString('base64'),
        filename: `facture-cyna-${subscription.id}.pdf`,
        type: 'application/pdf',
        disposition: 'attachment',
      }],
    });
  }

  async generateInvoicePdf(user, subscription, product) {
    return new Promise((resolve, reject) => {
      const doc = new PDFDocument({ margin: 50 });
      const chunks = [];

      doc.on('data', chunk => chunks.push(chunk));
      doc.on('end', () => resolve(Buffer.concat(chunks)));
      doc.on('error', reject);

      doc.fontSize(24).font('Helvetica-Bold').text('CYNA', { align: 'right' });
      doc.fontSize(10).font('Helvetica').text('Plateforme SaaS Cybersécurité', { align: 'right' });
      doc.moveDown(2);
      doc.fontSize(18).font('Helvetica-Bold').text('FACTURE', { align: 'center' });
      doc.moveDown();
      doc.fontSize(12).font('Helvetica');
      doc.text(`Client : ${user.prenom} ${user.nom}`);
      doc.text(`Email  : ${user.email}`);
      doc.text(`Date   : ${new Date().toLocaleDateString('fr-FR')}`);
      doc.moveDown();
      doc.font('Helvetica-Bold').text('Détail de la commande :');
      doc.font('Helvetica');
      doc.text(`Service   : ${product.name}`);
      doc.text(`Catégorie : ${product.category}`);
      doc.text(`Plan      : ${subscription.plan_type === 'monthly' ? 'Mensuel' : 'Annuel'}`);
      doc.text(`Montant   : ${product.price} € TTC`);
      doc.moveDown();
      doc.text('Conformément au RGPD, vos données sont traitées de manière sécurisée.');
      doc.end();
    });
  }

  async sendPaymentFailureAlert(user, product) {
    await sgMail.send({
      to: user.email,
      from: { email: 'no-reply@cyna-it.fr', name: 'CYNA' },
      subject: `Échec de paiement - ${product.name}`,
      html: `<h1>Bonjour ${user.prenom},</h1><p>Le paiement pour votre abonnement <strong>${product.name}</strong> a échoué.</p><p>Veuillez mettre à jour vos informations de paiement.</p>`,
    });
  }

  _confirmationTemplate(user, subscription, product) {
    return `
      <h1>Bonjour ${user.prenom},</h1>
      <p>Votre abonnement <strong>${product.name}</strong> est actif.</p>
      <p>Plan : ${subscription.plan_type === 'monthly' ? 'Mensuel' : 'Annuel'}</p>
      <p>Votre facture est jointe à cet email.</p>
      <br/><p>L'équipe CYNA</p>
    `;
  }
}

module.exports = new EmailService();