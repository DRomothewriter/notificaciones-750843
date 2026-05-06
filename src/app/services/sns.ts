import {
	SNSClient,
	PublishCommand,
	SubscribeCommand,
} from '@aws-sdk/client-sns';

const sns = new SNSClient({
	region: process.env.AWS_REGION || 'us-east-1',
	credentials: process.env.AWS_SESSION_TOKEN
		? {
				accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
				secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
				sessionToken: process.env.AWS_SESSION_TOKEN,
		  }
		: undefined,
});

/**
 * Publica una notificación de venta al topic SNS configurado.
 *
 * Mantengo el mismo flujo que el examen 1:
 *   1) suscribe el correo del cliente al topic (SNS ignora suscripciones repetidas
 *      pero pide confirmación la primera vez).
 *   2) publica el mensaje al topic.
 */
export const sendSaleNotification = async (
	toEmail: string,
	folio: string,
	nombreComercial: string,
	downloadUrl: string,
): Promise<void> => {
	const topicArn = process.env.SNS_TOPIC_ARN;
	if (!topicArn) {
		throw new Error('SNS_TOPIC_ARN is not configured');
	}

	// 1) Suscribir el correo del cliente al topic.
	await sns.send(
		new SubscribeCommand({
			TopicArn: topicArn,
			Protocol: 'email',
			Endpoint: toEmail,
		}),
	);

	// 2) Publicar la notificación.
	await sns.send(
		new PublishCommand({
			TopicArn: topicArn,
			Subject: `Nota de venta ${folio} - Generada exitosamente`,
			Message: [
				`Hola ${nombreComercial},`,
				``,
				`Se ha generado tu nota de venta con folio: ${folio}.`,
				``,
				`Descarga tu nota de venta en PDF aquí:`,
				downloadUrl,
				``,
				`Este es un mensaje automático.`,
			].join('\n'),
		}),
	);
};
