import emailjs from "@emailjs/browser";

type ContactEmailData = {
  name: string;
  email: string;
  topic: string;
  message: string;
};

export async function sendContactEmail(data: ContactEmailData) {
  console.log("sendContactEmail function started");

  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

  console.log("EmailJS Config:", {
    serviceIdExists: Boolean(serviceId),
    templateIdExists: Boolean(templateId),
    publicKeyExists: Boolean(publicKey),
  });

  if (!serviceId || !templateId || !publicKey) {
    throw new Error("EmailJS environment variables are missing.");
  }

  return emailjs.send(
    serviceId,
    templateId,
    {
      from_name: data.name,
      from_email: data.email,
      topic: data.topic,
      message: data.message,
    },
    {
      publicKey,
    }
  );
}
