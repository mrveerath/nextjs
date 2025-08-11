export async function sendWhatsAppMessage(phone: string, templateName: string, placeholders: string[]): Promise<boolean> {
    const API_URL = "https://qdv83w.api.infobip.com/whatsapp/1/message/template";
    const AUTHORIZATION_KEY = process.env.INFOBIP_API_KEY as string; // Store in .env
    const FROM_NUMBER = process.env.INFOBIP_WHATSAPP_NUMBER as string; // Store in .env

    const headers = new Headers();
    headers.append("Authorization", `App ${AUTHORIZATION_KEY}`);
    headers.append("Content-Type", "application/json");
    headers.append("Accept", "application/json");

    const requestBody = JSON.stringify({
        messages: [
            {
                from: FROM_NUMBER,
                to: phone,
                messageId: crypto.randomUUID(), // Generate a unique message ID
                content: {
                    templateName: templateName,
                    templateData: {
                        body: {
                            placeholders: placeholders
                        }
                    },
                    language: "en"
                }
            }
        ]
    });

    const requestOptions = {
        method: "POST",
        headers: headers,
        body: requestBody,
        redirect: "follow" as RequestRedirect
    };

    try {
        const response = await fetch(API_URL, requestOptions);
        const result = await response.json();
        console.log("WhatsApp API Response:", result);

        return response.ok;
    } catch (error) {
        console.error("WhatsApp Message Error:", error);
        return false;
    }
}
