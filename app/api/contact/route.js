export async function POST(request) {
  try {
    const body = await request.json()
    const { name, email, phone, service, message, guests } = body

    if (!name || !email || !message) {
      return Response.json({ error: 'Name, email and message are required.' }, { status: 400 })
    }

    // In production, integrate with email service (Resend, Nodemailer, etc.)
    // For demo: log and return success
    console.log('New enquiry from La Olla Caliente site:', { name, email, phone, service, message, guests })

    const whatsappText = encodeURIComponent(
      `Hello La Olla Caliente!\n\nMy name is ${name}.\nService interest: ${service || 'General enquiry'}\n${guests ? `Guests: ${guests}\n` : ''}Message: ${message}\n\nReach me at: ${email}${phone ? ` / ${phone}` : ''}`
    )

    return Response.json({
      success: true,
      message: 'Thank you! We will be in touch shortly.',
      whatsappUrl: `https://wa.me/2348035904687?text=${whatsappText}`,
    })
  } catch {
    return Response.json({ error: 'Something went wrong. Please try again.' }, { status: 500 })
  }
}
