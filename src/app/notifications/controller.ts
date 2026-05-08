import { Request, Response } from 'express';
import { sendSaleNotification } from '../services/sns';
import {
	isEmail,
	isHttpUrl,
	isPlainObject,
	isString,
} from '../lib/validate';

/**
 * POST /notify/sale
 *
 * Body esperado:
 * {
 *   "email":            string  (destinatario, formato email),
 *   "folio":            string  (folio de la nota),
 *   "nombreComercial":  string  (nombre comercial del cliente, opcional),
 *   "downloadUrl":      string  (URL http(s) de descarga del PDF)
 * }
 */
function validateNotifySale(body: unknown): string | null {
	if (!isPlainObject(body)) return 'Body must be a JSON object';
	if (!isEmail(body.email)) return 'email must be a valid email address';
	if (!isString(body.folio)) return 'folio must be a non-empty string';
	if (!isHttpUrl(body.downloadUrl)) return 'downloadUrl must be a valid http(s) URL';
	if (body.nombreComercial !== undefined && !isString(body.nombreComercial)) {
		return 'nombreComercial must be a non-empty string when provided';
	}
	return null;
}

export const notifySale = async (req: Request, res: Response) => {
	try {
		const err = validateNotifySale(req.body);
		if (err) return res.status(400).json({ error: err });

		const { email, folio, nombreComercial, downloadUrl } = req.body;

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
