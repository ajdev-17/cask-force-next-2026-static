'use client'
import { useRef, useState, useEffect } from 'react'
import emailjs from '@emailjs/browser'
import { useTranslations } from 'next-intl'
import { useSearchParams } from 'next/navigation'

export default function ContactForm() {
  const searchParams = useSearchParams()
  const productTitle = searchParams.get('productTitle')

  const t = useTranslations('contact')
  const form = useRef<HTMLFormElement | null>(null)

  const [statusMessage, setStatusMessage] = useState<string | null>(null)
  const [message, setMessage] = useState<string>(
    productTitle ? `Bonjour Cask Force, \nje suis intéressé par l'article : ${productTitle}` : '',
  )

  const serviceID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!
  const templateID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault()
    if (form.current !== null) {
      emailjs
        .sendForm(serviceID, templateID, form.current, {
          publicKey: publicKey,
        })
        .then(
          () => {
            setStatusMessage('Message envoyé avec succès !')
            form.current?.reset()

            // Réinitialiser manuellement le message après l'envoi
            setMessage('')
          },
          (error) => {
            setStatusMessage(`Échec de l'envoi. Veuillez récessayer. `)
          },
        )
    }
  }

  return (
    <form ref={form} onSubmit={sendEmail}>
      <div className="grid grid-cols-1 gap-x-8 gap-y-4 ">
        <div>
          <label
            htmlFor="first_name"
            className="block text-sm font-semibold leading-6 text-gray-900"
          >
            {t('firstName')}
          </label>
          <div className="mt-1">
            <input
              id="first_name"
              required
              defaultValue={''}
              name="first_name"
              type="text"
              autoComplete="given-name"
              className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6"
            />
          </div>
        </div>
        <div>
          <label
            htmlFor="last_name"
            className="block text-sm font-semibold leading-6 text-gray-900"
          >
            {t('lastName')}
          </label>
          <div className="mt-1">
            <input
              id="last_name"
              defaultValue={''}
              required
              name="last_name"
              type="text"
              autoComplete="family-name"
              className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6"
            />
          </div>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="email" className="block text-sm font-semibold leading-6 text-gray-900">
            {t('email')}
          </label>
          <div className="mt-1">
            <input
              id="email"
              defaultValue={''}
              required
              name="email"
              type="email"
              autoComplete="email"
              className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6"
            />
          </div>
        </div>

        <div className="sm:col-span-2">
          <div className="flex justify-between text-sm leading-6">
            <label htmlFor="phone" className="block font-semibold text-gray-900">
              {t('phone')}
            </label>
            <p id="phone-description" className="text-gray-400 text-sm">
              {t('option')}
            </p>
          </div>
          <div className="mt-1">
            <input
              id="phone"
              name="phone"
              type="tel"
              defaultValue={''}
              autoComplete="tel"
              aria-describedby="phone-description"
              className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6"
            />
          </div>
        </div>
        <div className="sm:col-span-2">
          <div className="flex justify-between text-sm leading-6">
            <label
              htmlFor="message"
              className="block text-sm font-semibold leading-6 text-gray-900"
            >
              {t('content')}
            </label>
            <p id="message-description " className="text-gray-400 text-right  text-sm">
              {t('maxCharacter')}
            </p>
          </div>
          <div className="mt-1">
            <textarea
              maxLength={500}
              id="message"
              required
              name="message"
              rows={4}
              aria-describedby="message-description"
              className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6"
              value={message} // Utilisation de l'état pour la valeur du champ message
              onChange={(e) => setMessage(e.target.value)} // Mise à jour de l'état lors du changement
            />
          </div>
        </div>
      </div>
      <div className="mt-10 flex justify-end flex-col border-t border-gray-900/10 pt-8">
        {statusMessage ? (
          <div className="mt-4 text-center text-sm text-gray-700">{statusMessage}</div>
        ) : (
          <button
            type="submit"
            className="rounded-md bg-primary px-3.5 py-2.5 text-center text-sm font-semibold text-white shadow-sm hover:bg-primary_dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {t('send')}
          </button>
        )}
      </div>
    </form>
  )
}
