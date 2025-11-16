// Contact form submission interface
export interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}

// Submit contact form using API route instead of Firebase directly
export const submitContactForm = async (data: ContactFormData): Promise<void> => {
  try {
    const response = await fetch('/api/contacts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        subject: data.subject,
        message: data.message,
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to submit contact form');
    }

    const result = await response.json();
    if (!result.success) {
      throw new Error(result.message || 'Failed to submit contact form');
    }
  } catch (error) {
    console.error('Error submitting contact form:', error);
    throw new Error('Failed to submit contact form');
  }
};
