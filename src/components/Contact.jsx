import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { FaGithub, FaLinkedin, FaEnvelope, FaWhatsapp } from 'react-icons/fa';

export default function Contact({en=false}) {
  const form = useRef();
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus('');

    emailjs.sendForm('service_jhrkaoa', 'template_4arejad', form.current, 'soWz-mxtAizGFq8sw')
      .then(() => {
        setLoading(false);
        setStatus('¡Mensaje enviado con éxito!');
        form.current.reset();
      }, () => {
        setLoading(false);
        setStatus('❌ Ocurrió un error. Intenta de nuevo.');
      });
  };

  return (
    <section id="contact" className="section wrap contact">
      <div className="section-head"><span className="eyebrow">{en ? "04 / CONTACT" : "04 / CONTACTO"}</span><h2>{en ? "Let’s connect." : "Conectemos."}</h2><p>{en ? "Have an idea or an opportunity? Get in touch." : "¿Tienes una idea o una oportunidad? Escríbeme."}</p></div>

      <form ref={form} onSubmit={sendEmail} className="glass contact-form max-w-xl mx-auto flex flex-col gap-4">
        <input type="text" aria-label={en ? "Your name" : "Tu nombre"} name="from_name" placeholder={en ? "Your name" : "Tu nombre"} required className="p-3 rounded bg-gray-100 dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-500 transition" />
        <input type="email" aria-label={en ? "Your email" : "Tu correo"} name="from_email" placeholder={en ? "Your email" : "Tu correo"} required className="p-3 rounded bg-gray-100 dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-500 transition" />
        <textarea aria-label={en ? "Your message" : "Tu mensaje"} rows={5} name="message" placeholder={en ? "Your message" : "Tu mensaje"} required className="p-3 rounded bg-gray-100 dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"></textarea>

        <button type="submit" disabled={loading} className={`bg-purple-600 hover:bg-purple-700 text-white rounded py-2 px-4 transition flex items-center justify-center ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}>
          {loading ? (
            <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
            </svg>
          ) : null}
          {loading ? (en?'Sending...':'Enviando...') : (en?'Send message':'Enviar mensaje')}
        </button>

        {status && (
          <p role="status" className={`text-center font-semibold ${status.includes('éxito') ? 'text-green-500' : 'text-red-500'} animate-fade-in`}>
            {en ? (status.includes('éxito') ? 'Message sent!' : 'Unable to send. Try again.') : status}
          </p>
        )}
      </form>

      <div className="flex justify-center gap-6 text-3xl mt-10">
        <a aria-label="GitHub" href="https://github.com/BrayanAriasPayanene" target="_blank" rel="noopener noreferrer" className="hover:text-purple-400 transition">
          <FaGithub />
        </a>
        <a aria-label="LinkedIn" href="https://linkedin.com/in/brayandavidariaspayanene" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition">
          <FaLinkedin />
        </a>
        <a aria-label="Correo" href="mailto:bra201315@hotmail.com" className="hover:text-red-400 transition">
          <FaEnvelope />
        </a>
        <a aria-label="WhatsApp" href="https://wa.me/573102787261" target="_blank" rel="noopener noreferrer" className="hover:text-green-400 transition">
          <FaWhatsapp />
        </a>
      </div>
    </section>
  );
}
