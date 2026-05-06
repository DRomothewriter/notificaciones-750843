import { Request, Response } from 'express';
import { sendSaleNotification } from '../services/sns';

/**
 * POST /notify/sale
 *
 * Body esperado:
 * {
 *   "email":            string  (destinatario),
 *   "folio":            string  (folio de la nota),
 *   "nombreComercial":  string  (nombre comercial del cliente),
 *   "downloadUrl":      string  (URL de descarga del PDF)
 * }
 */
export const notifySale = async (req: Request, res: Response) => {
	try {
		const { email, folio, nombreComercial, downloadUrl } = req.body;

		if (!email || !folio || !downloadUrl) {
			return res
				.status(400)
				.json({ error: 'Missing required fields: email, folio, downloadUrl' });
		}

		await sendSaleNotification(
			email,
			folio,
			nombreComercial || 'cliente',
			downloadUrl,
		);

		return res.status(202).json({
			message: 'Notification dispatched',
			folio,
			email,
		});
	} catch (error) {
		console.error('[notificaciones] error:', error);
		return res.status(500).json({
			error: 'Error sending notification',
			detail: (error as Error).message,
		});
	}
};
